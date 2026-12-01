'use client';

import * as React from 'react';
import { cn } from '../lib/utils';

export interface TabItem {
  value: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
  content?: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  variant?: 'underline' | 'pills';
  className?: string;
  listClassName?: string;
  panelClassName?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  ariaLabel = 'Tabs',
  variant = 'underline',
  className,
  listClassName,
  panelClassName,
}: TabsProps) {
  const baseId = React.useId();
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? items.find((i) => !i.disabled)?.value ?? items[0]?.value ?? '',
  );

  const activeValue = value ?? internalValue;

  const selectTab = (next: string) => {
    setInternalValue(next);
    onValueChange?.(next);
  };

  const enabledItems = items.filter((item) => !item.disabled);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentVal: string) => {
    const idx = enabledItems.findIndex((item) => item.value === currentVal);
    if (idx === -1 || enabledItems.length === 0) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % enabledItems.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + enabledItems.length) % enabledItems.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = enabledItems.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextValue = enabledItems[nextIdx].value;
      selectTab(nextValue);
      const nextBtn = document.getElementById(`${baseId}-tab-${nextValue}`);
      nextBtn?.focus();
    }
  };

  const activeItem = items.find((i) => i.value === activeValue);

  return (
    <div className={cn('w-full', className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          'flex items-center overflow-x-auto',
          variant === 'underline'
            ? 'gap-1 border-b border-nexus-border'
            : 'gap-1 p-1 rounded-xl bg-nexus-bg border border-nexus-border inline-flex',
          listClassName,
        )}
      >
        {items.map((item) => {
          const isActive = item.value === activeValue;
          return (
            <button
              key={item.value}
              id={`${baseId}-tab-${item.value}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${item.value}`}
              tabIndex={isActive ? 0 : -1}
              disabled={item.disabled}
              onClick={() => selectTab(item.value)}
              onKeyDown={(e) => handleKeyDown(e, item.value)}
              className={cn(
                'inline-flex items-center gap-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary disabled:opacity-40 disabled:pointer-events-none cursor-pointer',
                variant === 'underline'
                  ? cn(
                      'px-3.5 py-2.5 border-b-2 -mb-px',
                      isActive
                        ? 'border-nexus-primary text-nexus-primary font-semibold'
                        : 'border-transparent text-nexus-muted hover:text-nexus-text hover:border-nexus-border-strong',
                    )
                  : cn(
                      'px-3 py-1.5 rounded-lg',
                      isActive
                        ? 'bg-nexus-surface text-nexus-primary shadow-sm font-semibold'
                        : 'text-nexus-muted hover:text-nexus-text',
                    ),
              )}
            >
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
                    isActive
                      ? 'bg-nexus-primary/15 text-nexus-primary'
                      : 'bg-nexus-surface-hover text-nexus-muted',
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeItem?.content !== undefined && (
        <div
          id={`${baseId}-panel-${activeItem.value}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.value}`}
          tabIndex={0}
          className={cn('pt-4 outline-none', panelClassName)}
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
