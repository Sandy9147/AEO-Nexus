import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  options?: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      error,
      hint,
      placeholder,
      options,
      children,
      id,
      required,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const selectId =
      id || (label ? `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${generatedId}` : generatedId);
    const errorId = error ? `${selectId}-error` : undefined;
    const hintId = hint && !error ? `${selectId}-hint` : undefined;
    const describedBy = [ariaDescribedBy, errorId, hintId].filter(Boolean).join(' ') || undefined;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-nexus-text">
            {label}
            {required && (
              <span className="text-nexus-danger-text ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        <div className="relative">
          <select
            id={selectId}
            ref={ref}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              'flex h-10 w-full appearance-none rounded-lg border border-nexus-border bg-nexus-surface pl-3 pr-9 py-2 text-sm text-nexus-text focus:border-nexus-border-focus focus:outline-none focus:ring-2 focus:ring-nexus-primary/20 disabled:cursor-not-allowed disabled:bg-nexus-disabled disabled:text-nexus-disabled-text transition-colors cursor-pointer',
              error && 'border-nexus-danger focus:border-nexus-danger focus:ring-nexus-danger/20',
              className,
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-nexus-muted"
            aria-hidden="true"
          />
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

Select.displayName = 'Select';
