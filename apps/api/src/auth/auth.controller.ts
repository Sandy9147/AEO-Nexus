import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Req,
  Res,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { JwtAuthGuard, RequestWithUser } from './guards/jwt-auth.guard';
import { RateLimiterGuard, RateLimit } from './guards/rate-limiter.guard';
import {
  LoginRequest,
  LoginRequestSchema,
  RegisterRequest,
  RegisterRequestSchema,
  VerifyEmailRequest,
  VerifyEmailRequestSchema,
  ResendVerificationRequest,
  ResendVerificationRequestSchema,
  ForgotPasswordRequest,
  ForgotPasswordRequestSchema,
  ResetPasswordRequest,
  ResetPasswordRequestSchema,
  RefreshTokenRequest,
  MfaLoginRequest,
  MfaLoginRequestSchema,
  MfaVerifyRequest,
  MfaVerifyRequestSchema,
  MfaDisableRequest,
  MfaDisableRequestSchema,
  RegenerateRecoveryCodesRequest,
  RegenerateRecoveryCodesRequestSchema,
  AdminSetupInitiateRequest,
  AdminSetupInitiateRequestSchema,
} from '@aeo-nexus/contracts';
import { z } from 'zod';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { REFRESH_COOKIE_NAME, REFRESH_TOKEN_TTL_SECONDS } from '@aeo-nexus/auth';

const AdminSetupCompleteSchema = z.object({
  ticket: z.string().min(10, 'MFA setup ticket is required'),
  code: z.string().min(6, 'Verification code is required').max(32),
});

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private extractClientInfo(req: Request) {
    // Rely on Express-resolved req.ip (governed by deliberate `trust proxy`), never raw spoofable x-forwarded-for
    const ipAddress = req.ip || req.socket.remoteAddress || '127.0.0.1';
    const userAgent = (req.headers['user-agent'] as string) || 'unknown';
    return { ipAddress, userAgent };
  }

  private setRefreshCookie(res: Response, refreshToken: string) {
    const isProd = process.env.NODE_ENV === 'production';
    res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: REFRESH_TOKEN_TTL_SECONDS * 1000,
    });
  }

  private clearRefreshCookie(res: Response) {
    res.clearCookie(REFRESH_COOKIE_NAME, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
    });
  }

  private extractRefreshToken(req: Request, body?: { refreshToken?: string }): string | undefined {
    if (body?.refreshToken) {
      return body.refreshToken;
    }
    const cookieHeader = req.headers.cookie;
    if (cookieHeader) {
      const match = cookieHeader.match(new RegExp(`(^|;\\s*)${REFRESH_COOKIE_NAME}=([^;]+)`));
      if (match) {
        return decodeURIComponent(match[2]);
      }
    }
    return (req as unknown as { cookies?: Record<string, string> }).cookies?.[REFRESH_COOKIE_NAME];
  }

  @Post('register')
  @UseGuards(RateLimiterGuard)
  @RateLimit(5, 60)
  async register(
    @Req() req: Request,
    @Body(new ZodValidationPipe(RegisterRequestSchema)) body: RegisterRequest,
  ) {
    const clientInfo = this.extractClientInfo(req);
    const result = await this.authService.register(body, clientInfo);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(10, 60)
  async login(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body(new ZodValidationPipe(LoginRequestSchema)) body: LoginRequest,
  ) {
    const clientInfo = this.extractClientInfo(req);
    const result = await this.authService.login(body, clientInfo);

    if ('tokens' in result && result.tokens?.refreshToken) {
      this.setRefreshCookie(res, result.tokens.refreshToken);
    }

    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/login')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(10, 60)
  async mfaLogin(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body(new ZodValidationPipe(MfaLoginRequestSchema)) body: MfaLoginRequest,
  ) {
    const clientInfo = this.extractClientInfo(req);
    const result = await this.authService.mfaLogin(body, clientInfo);

    if (result.tokens?.refreshToken) {
      this.setRefreshCookie(res, result.tokens.refreshToken);
    }

    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/admin-setup/initiate')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(10, 60)
  async adminMfaSetupInitiate(
    @Body(new ZodValidationPipe(AdminSetupInitiateRequestSchema)) body: AdminSetupInitiateRequest,
  ) {
    const result = await this.authService.initiateAdminMfaSetup(body.ticket);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/admin-setup')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(10, 60)
  async adminMfaSetup(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body(new ZodValidationPipe(AdminSetupCompleteSchema)) body: { ticket: string; code: string },
  ) {
    const clientInfo = this.extractClientInfo(req);
    const result = await this.authService.completeAdminMfaSetup(body.ticket, body.code, clientInfo);

    if (result.tokens?.refreshToken) {
      this.setRefreshCookie(res, result.tokens.refreshToken);
    }

    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(30, 60)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() body: RefreshTokenRequest,
  ) {
    const clientInfo = this.extractClientInfo(req);
    const token = this.extractRefreshToken(req, body);
    const result = await this.authService.refresh(token || '', clientInfo);

    if (result.tokens.refreshToken) {
      this.setRefreshCookie(res, result.tokens.refreshToken);
    }

    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/setup')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  async setupMfa(@Req() req: RequestWithUser) {
    const result = await this.authService.setupMfa(req.user.id);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/enable')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  async enableMfa(
    @Req() req: RequestWithUser,
    @Body(new ZodValidationPipe(MfaVerifyRequestSchema)) body: MfaVerifyRequest,
  ) {
    const result = await this.authService.verifyAndEnableMfa(req.user.id, body.code);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/disable')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  async disableMfa(
    @Req() req: RequestWithUser,
    @Body(new ZodValidationPipe(MfaDisableRequestSchema)) body: MfaDisableRequest,
  ) {
    const result = await this.authService.disableMfa(req.user.id, body);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('mfa/regenerate-recovery-codes')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard, RateLimiterGuard)
  @RateLimit(5, 60)
  async regenerateRecoveryCodes(
    @Req() req: RequestWithUser,
    @Body(new ZodValidationPipe(RegenerateRecoveryCodesRequestSchema)) body: RegenerateRecoveryCodesRequest,
  ) {
    const result = await this.authService.regenerateRecoveryCodes(req.user.id, body);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() body: RefreshTokenRequest,
  ) {
    const token = this.extractRefreshToken(req, body);
    await this.authService.logout(token);
    this.clearRefreshCookie(res);

    return {
      success: true,
      data: { loggedOut: true },
      timestamp: new Date().toISOString(),
    };
  }

  @Post('verify-email')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(10, 60)
  async verifyEmail(@Body(new ZodValidationPipe(VerifyEmailRequestSchema)) body: VerifyEmailRequest) {
    const result = await this.authService.verifyEmail(body.token);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('resend-verification')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(3, 60)
  async resendVerification(
    @Body(new ZodValidationPipe(ResendVerificationRequestSchema)) body: ResendVerificationRequest,
  ) {
    const result = await this.authService.resendVerification(body.email);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(5, 60)
  async forgotPassword(
    @Body(new ZodValidationPipe(ForgotPasswordRequestSchema)) body: ForgotPasswordRequest,
  ) {
    const result = await this.authService.forgotPassword(body.email);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RateLimiterGuard)
  @RateLimit(5, 60)
  async resetPassword(
    @Body(new ZodValidationPipe(ResetPasswordRequestSchema)) body: ResetPasswordRequest,
  ) {
    const result = await this.authService.resetPassword(body.token, body.newPassword);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@Req() req: RequestWithUser) {
    const profile = await this.authService.getProfile(req.user.id);
    return {
      success: true,
      data: profile,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('sessions')
  @UseGuards(JwtAuthGuard)
  async listSessions(@Req() req: RequestWithUser) {
    const cookieToken = this.extractRefreshToken(req as unknown as Request);
    const sessions = await this.authService.listSessions(req.user.id, cookieToken);
    return {
      success: true,
      data: sessions,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete('sessions/:id')
  @UseGuards(JwtAuthGuard)
  async revokeSession(@Req() req: RequestWithUser, @Param('id') sessionId: string) {
    const result = await this.authService.revokeSession(req.user.id, sessionId);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete('sessions')
  @UseGuards(JwtAuthGuard)
  async revokeAllOtherSessions(@Req() req: RequestWithUser) {
    const cookieToken = this.extractRefreshToken(req as unknown as Request);
    const result = await this.authService.revokeAllOtherSessions(req.user.id, cookieToken);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }
}
