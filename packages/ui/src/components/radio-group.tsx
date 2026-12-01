'use client';

import * as React from 'react';
import { cn } from '../lib/utils';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  label?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: RadioOption[];
  variant?: 'list' | 'cards';
  className?: string;
}

export function RadioGroup({
  name,
  label,
  value,
  onValueChange,
  options,
  variant = 'list',
  className,
}: RadioGroupProps) {
  const groupId = React.useId();

  return (
    <fieldset className={cn('space-y-2', className)}>
      {label && <legend className="text-sm font-medium text-nexus-text mb-1.5">{label}</legend>}
      <div
        role="radiogroup"
        className={cn(
          variant === 'cards' ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-2',
        )}
      >
        {options.map((opt) => {
          const optionId = `${groupId}-${opt.value}`;
          const isChecked = value === opt.value;

          return (
            <label
              key={opt.value}
              htmlFor={optionId}
              className={cn(
                'flex items-start gap-3 cursor-pointer select-none transition-colors',
                variant === 'cards'
                  ? cn(
                      'rounded-xl border p-3.5',
                      isChecked
                        ? 'border-nexus-primary bg-nexus-light-teal'
                        : 'border-nexus-border bg-nexus-surface hover:bg-nexus-surface-hover',
                    )
                  : 'py-0.5',
                opt.disabled && 'opacity-50 cursor-not-allowed',
              )}
            >
              <input
                id={optionId}
                type="radio"
                name={name}
                value={opt.value}
                checked={isChecked}
                disabled={opt.disabled}
                onChange={() => onValueChange(opt.value)}
                className="mt-0.5 h-4 w-4 text-nexus-primary accent-nexus-primary border-nexus-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
              />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-nexus-text">{opt.label}</span>
                {opt.description && (
                  <span className="block text-xs text-nexus-muted mt-0.5 leading-relaxed">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
