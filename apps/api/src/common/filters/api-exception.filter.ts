import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { ZodError } from 'zod';
import { formatZodIssues, SanitizedValidationIssue } from '../pipes/zod-validation.pipe';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const timestamp = new Date().toISOString();

    // 1. Direct Zod validation errors (from inline Schema.parse() calls) -> HTTP 400
    if (exception instanceof ZodError) {
      const details = formatZodIssues(exception.issues);
      response.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'Request validation failed',
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Request validation failed',
          details,
        },
        timestamp,
      });
      return;
    }

    // 2. Known NestJS HttpExceptions -> structured safe error envelope
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const rawResponse = exception.getResponse();

      let code = this.defaultCodeForStatus(status);
      let message = 'Request failed';
      let details: SanitizedValidationIssue[] | undefined;

      if (typeof rawResponse === 'string') {
        message = rawResponse;
      } else if (rawResponse && typeof rawResponse === 'object') {
        const obj = rawResponse as Record<string, unknown>;
        if (typeof obj.code === 'string' && obj.code.trim().length > 0) {
          code = obj.code;
        }
        if (typeof obj.message === 'string') {
          message = obj.message;
        } else if (Array.isArray(obj.message) && obj.message.length > 0) {
          message = String(obj.message[0]);
        }
        if (Array.isArray(obj.details)) {
          details = obj.details as SanitizedValidationIssue[];
        }
      }

      // Never return internal 5xx details to clients
      if (status >= 500) {
        this.logger.error(`HTTP ${status} exception occurred (${code})`);
        if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
          message = 'Internal server error';
          details = undefined;
        }
      }

      response.status(status).json({
        success: false,
        statusCode: status,
        message,
        error: {
          code,
          message,
          ...(details ? { details } : {}),
        },
        timestamp,
      });
      return;
    }

    // 3. Unexpected non-HTTP exceptions -> sanitized HTTP 500 (never leak stack traces or DB internals)
    this.logger.error(
      `Unhandled internal exception: ${exception instanceof Error ? exception.name : 'UnknownError'}`,
    );

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Internal server error',
      },
      timestamp,
    });
  }

  private defaultCodeForStatus(status: number): string {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return 'BAD_REQUEST';
      case HttpStatus.UNAUTHORIZED:
        return 'UNAUTHORIZED';
      case HttpStatus.FORBIDDEN:
        return 'FORBIDDEN';
      case HttpStatus.NOT_FOUND:
        return 'NOT_FOUND';
      case HttpStatus.CONFLICT:
        return 'CONFLICT';
      case HttpStatus.TOO_MANY_REQUESTS:
        return 'TOO_MANY_REQUESTS';
      case HttpStatus.SERVICE_UNAVAILABLE:
        return 'SERVICE_UNAVAILABLE';
      default:
        return status >= 500 ? 'INTERNAL_SERVER_ERROR' : 'REQUEST_ERROR';
    }
  }
}
