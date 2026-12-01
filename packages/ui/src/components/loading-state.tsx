'use client';

import * as React from 'react';
import { RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export interface LoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LoadingState({
  title = 'Loading workspace data...',
  description = 'Preparing your workspace view.',
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={cn(
        'p-12 text-center rounded-2xl border border-nexus-border bg-nexus-surface flex flex-col items-center justify-center space-y-3',
        className,
      )}
    >
      <div
        className="w-10 h-10 rounded-xl bg-nexus-primary/10 text-nexus-primary flex items-center justify-center"
        aria-hidden="true"
      >
        <RefreshCw className="w-5 h-5 animate-spin" />
      </div>
      <div className="space-y-1 max-w-sm">
        <p className="text-sm font-semibold text-nexus-text">{title}</p>
        <p className="text-xs text-nexus-muted">{description}</p>
      </div>
    </div>
  );
}
