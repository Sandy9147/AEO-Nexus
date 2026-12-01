'use client';

import * as React from 'react';
import { Button } from './button';
import { LucideIcon, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = Sparkles,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'p-8 sm:p-12 text-center rounded-2xl border border-dashed border-nexus-border bg-nexus-surface flex flex-col items-center justify-center space-y-4',
        className,
      )}
    >
      <div
        className="w-12 h-12 rounded-2xl bg-nexus-mint/70 dark:bg-nexus-mint text-nexus-primary flex items-center justify-center"
        aria-hidden="true"
      >
        <Icon className="w-6 h-6 text-nexus-primary" />
      </div>

      <div className="space-y-1 max-w-sm">
        <h3 className="text-base font-semibold text-nexus-text">{title}</h3>
        <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">{description}</p>
      </div>

      {(actionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {actionLabel && onAction && (
            <Button type="button" onClick={onAction} size="sm">
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <Button type="button" variant="outline" onClick={onSecondaryAction} size="sm">
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
