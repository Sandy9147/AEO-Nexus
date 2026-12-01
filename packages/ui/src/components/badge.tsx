import * as React from 'react';
import { cn } from '../lib/utils';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline' | 'accent';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-nexus-light-teal text-nexus-secondary-fg border-nexus-secondary',
  secondary: 'bg-nexus-secondary text-nexus-secondary-fg border-transparent',
  success: 'bg-nexus-success-muted text-nexus-success border-nexus-success/30',
  warning: 'bg-nexus-warning-muted text-nexus-warning-text border-nexus-warning/30',
  danger: 'bg-nexus-danger-muted text-nexus-danger-text border-nexus-danger/30',
  accent: 'bg-nexus-accent-muted text-nexus-accent border-nexus-accent/30',
  outline: 'border-nexus-border text-nexus-muted bg-transparent',
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-nexus-primary',
  secondary: 'bg-nexus-secondary-fg',
  success: 'bg-nexus-success',
  warning: 'bg-nexus-warning',
  danger: 'bg-nexus-danger',
  accent: 'bg-nexus-accent',
  outline: 'bg-nexus-muted',
};

export function Badge({
  className,
  variant = 'primary',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-semibold transition-colors whitespace-nowrap',
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', DOT_CLASSES[variant])} aria-hidden="true" />}
      {children}
    </span>
  );
}
