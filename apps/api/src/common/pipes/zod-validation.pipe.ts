import { PipeTransform, BadRequestException } from '@nestjs/common';
import { ZodSchema, ZodIssue } from 'zod';

export interface SanitizedValidationIssue {
  path: string;
  code: string;
  message: string;
}

/**
 * Maps Zod issues to a minimal, safe structure that never exposes raw input secrets,
 * internal stack traces, or schema implementation internals.
 */
export function formatZodIssues(issues: ZodIssue[]): SanitizedValidationIssue[] {
  return issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.join('.') : 'root',
    code: issue.code,
    message: issue.message,
  }));
}

export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodSchema) {}

  transform(value: unknown) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException({
        code: 'VALIDATION_ERROR',
        message: 'Request validation failed',
        details: formatZodIssues(result.error.issues),
      });
    }
    return result.data;
  }
}

export function parseWithZod<T>(schema: ZodSchema<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new BadRequestException({
      code: 'VALIDATION_ERROR',
      message: 'Request validation failed',
      details: formatZodIssues(result.error.issues),
    });
  }
  return result.data;
}
