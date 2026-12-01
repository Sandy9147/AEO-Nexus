import * as React from 'react';
import { cn } from '../lib/utils';

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

const BAR_CLASSES = {
  primary: 'bg-nexus-primary',
  success: 'bg-nexus-success',
  warning: 'bg-nexus-warning',
  danger: 'bg-nexus-danger',
} as const;

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  variant = 'primary',
  className,
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(0, value), safeMax);
  const pct = Math.round((clamped / safeMax) * 100);

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-nexus-text">{label}</span>}
          {showValue && <span className="text-nexus-muted tabular-nums">{pct}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? 'Progress'}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        className="h-2 w-full overflow-hidden rounded-full bg-nexus-border"
      >
        <div
          className={cn('h-full rounded-full transition-all duration-300', BAR_CLASSES[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
