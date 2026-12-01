'use client';

import * as React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { Theme, useTheme } from './theme-provider';

export interface ThemeToggleProps {
  variant?: 'icon' | 'segmented';
  className?: string;
}

const CYCLE_ORDER: Theme[] = ['light', 'dark', 'system'];

export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();

  if (variant === 'segmented') {
    const options: Array<{ value: Theme; label: string; icon: React.ReactNode }> = [
      { value: 'light', label: 'Light', icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
      { value: 'dark', label: 'Dark', icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
      { value: 'system', label: 'System', icon: <Monitor className="w-3.5 h-3.5" aria-hidden="true" /> },
    ];

    return (
      <div
        role="group"
        aria-label="Color theme"
        className={cn(
          'inline-flex items-center rounded-lg border border-nexus-border bg-nexus-bg p-0.5',
          className,
        )}
      >
        {options.map((opt) => {
          const active = theme === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTheme(opt.value)}
              aria-pressed={active}
              className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                active
                  ? 'bg-nexus-surface text-nexus-primary shadow-sm font-semibold'
                  : 'text-nexus-muted hover:text-nexus-text',
              )}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const handleCycle = () => {
    const nextIdx = (CYCLE_ORDER.indexOf(theme) + 1) % CYCLE_ORDER.length;
    setTheme(CYCLE_ORDER[nextIdx]);
  };

  return (
    <button
      type="button"
      onClick={handleCycle}
      aria-label={`Switch theme (current: ${theme})`}
      title={`Theme: ${theme}`}
      className={cn(
        'inline-flex items-center justify-center h-9 w-9 rounded-lg border border-nexus-border bg-nexus-surface text-nexus-muted hover:text-nexus-primary hover:bg-nexus-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer',
        className,
      )}
    >
      {theme === 'system' ? (
        <Monitor className="w-4 h-4" aria-hidden="true" />
      ) : resolvedTheme === 'dark' ? (
        <Moon className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Sun className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
