import * as React from 'react';
import { cn } from '../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      id,
      required,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || (label ? `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${generatedId}` : generatedId);
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint && !error ? `${inputId}-hint` : undefined;
    const describedBy = [ariaDescribedBy, errorId, hintId].filter(Boolean).join(' ') || undefined;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-nexus-text">
            {label}
            {required && (
              <span className="text-nexus-danger-text ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className="pointer-events-none absolute left-3 text-nexus-muted flex items-center"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}
          <input
            id={inputId}
            type={type}
            ref={ref}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              'flex h-10 w-full rounded-lg border border-nexus-border bg-nexus-surface px-3 py-2 text-sm text-nexus-text placeholder:text-nexus-text-tertiary focus:border-nexus-border-focus focus:outline-none focus:ring-2 focus:ring-nexus-primary/20 disabled:cursor-not-allowed disabled:bg-nexus-disabled disabled:text-nexus-disabled-text transition-colors',
              leftIcon && 'pl-9',
              rightIcon && 'pr-9',
              error && 'border-nexus-danger focus:border-nexus-danger focus:ring-nexus-danger/20',
              className,
            )}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-3 text-nexus-muted flex items-center">{rightIcon}</span>
          )}
        </div>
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

Input.displayName = 'Input';
