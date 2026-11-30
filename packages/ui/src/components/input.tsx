import * as React from 'react';
import { cn } from '../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[#17212B]">
            {label}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          ref={ref}
          className={cn(
            'flex h-9.5 w-full rounded-lg border border-[#E6EBE9] bg-white px-3 py-2 text-sm text-[#17212B] placeholder:text-[#98A2B3] focus:border-[#087F75] focus:outline-none focus:ring-2 focus:ring-[#087F75]/15 disabled:cursor-not-allowed disabled:opacity-50 transition-all',
            error && 'border-[#D9534F] focus:border-[#D9534F] focus:ring-[#D9534F]/20',
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-[#D9534F] font-medium">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
