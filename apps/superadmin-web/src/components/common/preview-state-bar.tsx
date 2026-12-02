'use client';

import * as React from 'react';
import { Badge, Button, useToast } from '@aeo-nexus/ui';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { SuperAdminPreviewViewMode } from '../../fixtures/superadmin-fixtures';

const MODES: Array<{ value: SuperAdminPreviewViewMode; label: string }> = [
  { value: 'populated', label: 'Populated' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

export function SuperAdminPreviewStateBar({ label }: { label: string }) {
  const { viewMode, setViewMode, resetPreviewState } = useSuperAdminPreview();
  const { toast } = useToast();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-nexus-border bg-nexus-surface px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-nexus-muted">
        <Badge variant="outline" size="sm">
          Frontend Preview Only
        </Badge>
        <span>
          <strong className="text-nexus-text">{label}:</strong> All edits stay in local React state
          and reset on reload.
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div
          className="inline-flex items-center rounded-lg border border-nexus-border bg-nexus-bg p-0.5"
          role="group"
          aria-label={`Preview state switcher for ${label}`}
        >
          {MODES.map((m) => {
            const active = viewMode === m.value;
            return (
              <button
                key={m.value}
                type="button"
                aria-pressed={active}
                onClick={() => setViewMode(m.value)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                  active
                    ? 'bg-nexus-primary text-white'
                    : 'text-nexus-muted hover:text-nexus-text'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            resetPreviewState();
            toast({
              variant: 'info',
              title: 'Local superadmin preview reset to default fixtures',
            });
          }}
        >
          Reset Fixtures
        </Button>
      </div>
    </div>
  );
}
