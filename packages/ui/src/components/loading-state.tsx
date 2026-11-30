'use client';

import * as React from 'react';
import { RefreshCw } from 'lucide-react';

export interface LoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LoadingState({
  title = 'Synthesizing workspace data...',
  description = 'Connecting to enterprise telemetry and foundation models.',
  className = '',
}: LoadingStateProps) {
  return (
    <div className={`p-12 text-center rounded-2xl border border-nexus-border bg-nexus-surface flex flex-col items-center justify-center space-y-3 ${className}`}>
      <div className="w-10 h-10 rounded-xl bg-nexus-primary/10 text-nexus-primary flex items-center justify-center animate-spin">
        <RefreshCw className="w-5 h-5" />
      </div>
      <div className="space-y-1 max-w-sm">
        <h4 className="text-sm font-bold text-nexus-text">{title}</h4>
        <p className="text-xs text-nexus-muted">{description}</p>
      </div>
    </div>
  );
}
