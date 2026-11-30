'use client';

import * as React from 'react';
import { Button } from './button';
import { LucideIcon, Sparkles } from 'lucide-react';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = Sparkles,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`p-8 sm:p-12 text-center rounded-2xl border border-dashed border-nexus-border bg-nexus-surface flex flex-col items-center justify-center space-y-4 ${className}`}>
      <div className="w-12 h-12 rounded-2xl bg-nexus-mint/60 dark:bg-nexus-mint text-nexus-primary flex items-center justify-center">
        <Icon className="w-6 h-6 text-nexus-primary" />
      </div>

      <div className="space-y-1 max-w-sm">
        <h3 className="text-base font-bold text-nexus-text">{title}</h3>
        <p className="text-xs text-nexus-muted leading-relaxed">{description}</p>
      </div>

      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm" className="text-xs">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
