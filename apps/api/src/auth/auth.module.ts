import { Global, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { MfaService } from './mfa.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { WorkspaceMembershipGuard } from './guards/workspace.guard';
import { PlatformRoleGuard } from './guards/platform-role.guard';
import { WorkspaceRoleGuard } from './guards/workspace-role.guard';
import { RateLimiterGuard } from './guards/rate-limiter.guard';
import { EmailModule } from '../email/email.module';

@Global()
@Module({
  imports: [EmailModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    MfaService,
    JwtAuthGuard,
    WorkspaceMembershipGuard,
    PlatformRoleGuard,
    WorkspaceRoleGuard,
    RateLimiterGuard,
  ],
  exports: [
    AuthService,
    MfaService,
    JwtAuthGuard,
    WorkspaceMembershipGuard,
    PlatformRoleGuard,
    WorkspaceRoleGuard,
    RateLimiterGuard,
  ],
})
export class AuthModule {}
