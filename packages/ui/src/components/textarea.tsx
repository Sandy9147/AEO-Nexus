import * as React from 'react';
import { cn } from '../lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      hint,
      showCount = false,
      id,
      required,
      maxLength,
      value,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const textareaId =
      id || (label ? `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${generatedId}` : generatedId);
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint && !error ? `${textareaId}-hint` : undefined;
    const describedBy = [ariaDescribedBy, errorId, hintId].filter(Boolean).join(' ') || undefined;
    const currentLen = typeof value === 'string' ? value.length : undefined;

    return (
      <div className="w-full space-y-1.5">
        {(label || (showCount && maxLength !== undefined)) && (
          <div className="flex items-center justify-between gap-2">
            {label && (
              <label htmlFor={textareaId} className="block text-sm font-medium text-nexus-text">
                {label}
                {required && (
                  <span className="text-nexus-danger-text ml-0.5" aria-hidden="true">
                    *
                  </span>
                )}
              </label>
            )}
            {showCount && maxLength !== undefined && currentLen !== undefined && (
              <span className="text-xs text-nexus-muted tabular-nums">
                {currentLen}/{maxLength}
              </span>
            )}
          </div>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          required={required}
          maxLength={maxLength}
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'flex min-h-[88px] w-full rounded-lg border border-nexus-border bg-nexus-surface px-3 py-2 text-sm text-nexus-text placeholder:text-nexus-text-tertiary focus:border-nexus-border-focus focus:outline-none focus:ring-2 focus:ring-nexus-primary/20 disabled:cursor-not-allowed disabled:bg-nexus-disabled disabled:text-nexus-disabled-text transition-colors',
            error && 'border-nexus-danger focus:border-nexus-danger focus:ring-nexus-danger/20',
            className,
          )}
          {...props}
        />
        {error && (
          <p id={errorId} role="alert" className="text-xs text-nexus-danger-text font-medium">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="text-xs text-nexus-muted">
            {hint}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
