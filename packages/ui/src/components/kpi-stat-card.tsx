import * as React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '../lib/utils';
import { Card } from './card';

export interface KPIStatCardProps {
  label: string;
  value: string | number;
  helperText?: string;
  delta?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  className?: string;
}

export function KPIStatCard({
  label,
  value,
  helperText,
  delta,
  trend = 'neutral',
  icon,
  className,
}: KPIStatCardProps) {
  const TrendIcon = trend === 'up' ? ArrowUpRight : trend === 'down' ? ArrowDownRight : Minus;
  const trendClasses =
    trend === 'up'
      ? 'bg-nexus-success-muted text-nexus-success'
      : trend === 'down'
        ? 'bg-nexus-danger-muted text-nexus-danger-text'
        : 'bg-nexus-bg text-nexus-muted';

  return (
    <Card className={cn('p-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium text-nexus-muted">{label}</p>
        {icon && (
          <span
            className="w-8 h-8 rounded-lg bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
      </div>

      <div className="mt-2 flex items-baseline justify-between gap-2">
        <p className="text-2xl font-bold tracking-tight text-nexus-text tabular-nums">{value}</p>
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold',
              trendClasses,
            )}
          >
            <TrendIcon className="w-3 h-3" aria-hidden="true" />
            <span>{delta}</span>
          </span>
        )}
      </div>

      {helperText && <p className="mt-1.5 text-xs text-nexus-muted">{helperText}</p>}
    </Card>
  );
}
