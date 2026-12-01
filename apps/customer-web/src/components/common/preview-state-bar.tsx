'use client';

import * as React from 'react';
import { Badge, cn } from '@aeo-nexus/ui';
import { useCustomerPreview } from '../../context/customer-preview-context';
import type { PreviewViewMode } from '../../fixtures/customer-fixtures';

const MODES: Array<{ value: PreviewViewMode; label: string }> = [
  { value: 'populated', label: 'Populated' },
  { value: 'empty', label: 'Empty' },
  { value: 'loading', label: 'Loading' },
  { value: 'error', label: 'Error' },
];

export interface PreviewStateBarProps {
  label?: string;
}

export function PreviewStateBar({
  label = 'Local Preview State',
}: PreviewStateBarProps) {
  const { viewMode, setViewMode } = useCustomerPreview();

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-nexus-border bg-nexus-surface px-3.5 py-2 text-xs">
      <div className="flex items-center gap-2">
        <Badge variant="primary" size="sm">
          {label}
        </Badge>
        <span className="text-nexus-muted hidden sm:inline">
          Preview deterministic UI states without backend calls:
        </span>
      </div>
      <div role="group" aria-label="Preview UI state" className="flex items-center gap-1">
        {MODES.map((m) => {
          const active = viewMode === m.value;
          return (
            <button
              key={m.value}
              type="button"
              aria-pressed={active}
              onClick={() => setViewMode(m.value)}
              className={cn(
                'px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                active
                  ? 'bg-nexus-primary text-nexus-primary-fg font-semibold'
                  : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover',
              )}
            >
              {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
