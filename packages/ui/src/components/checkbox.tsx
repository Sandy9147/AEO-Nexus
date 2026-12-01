import * as React from 'react';
import { cn } from '../lib/utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;
    const descId = description ? `${checkboxId}-desc` : undefined;
    const errorId = error ? `${checkboxId}-error` : undefined;
    const describedBy = [descId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className={cn('space-y-1', className)}>
        <div className="flex items-start gap-2.5">
          <input
            id={checkboxId}
            ref={ref}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className="mt-0.5 h-4 w-4 rounded border-nexus-border-strong bg-nexus-surface text-nexus-primary accent-nexus-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary focus-visible:ring-offset-2 focus-visible:ring-offset-nexus-surface disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            {...props}
          />
          {(label || description) && (
            <div className="text-sm leading-snug">
              {label && (
                <label
                  htmlFor={checkboxId}
                  className="font-medium text-nexus-text cursor-pointer select-none"
                >
                  {label}
                </label>
              )}
              {description && (
                <p id={descId} className="text-xs text-nexus-muted mt-0.5">
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
        {error && (
          <p id={errorId} role="alert" className="text-xs text-nexus-danger-text font-medium pl-6">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
