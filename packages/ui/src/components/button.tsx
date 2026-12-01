import * as React from 'react';
import { cn } from '../lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const BASE_STYLES =
  'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-nexus-surface disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-nexus-primary hover:bg-nexus-primary-hover active:bg-nexus-primary-pressed text-nexus-primary-fg shadow-sm focus-visible:ring-nexus-primary',
  secondary:
    'bg-nexus-light-teal hover:bg-nexus-secondary text-nexus-secondary-fg border border-nexus-secondary font-medium focus-visible:ring-nexus-primary',
  outline:
    'border border-nexus-border bg-nexus-surface hover:bg-nexus-surface-hover text-nexus-text shadow-sm focus-visible:ring-nexus-primary',
  ghost:
    'hover:bg-nexus-light-teal text-nexus-muted hover:text-nexus-primary focus-visible:ring-nexus-primary',
  danger:
    'bg-nexus-danger hover:bg-nexus-danger-hover text-nexus-danger-fg shadow-sm focus-visible:ring-nexus-danger',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-9 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-base gap-2.5',
  icon: 'h-9 w-9 p-0',
};

/**
 * Generates AEO Nexus button utility classes so anchor `<Link>` elements can be
 * styled identically to `<Button>` without nesting `<button>` inside `<a>`.
 */
export function buttonVariants({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(BASE_STYLES, VARIANT_STYLES[variant], SIZE_STYLES[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={buttonVariants({ variant, size, className })}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-0.5 h-4 w-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
