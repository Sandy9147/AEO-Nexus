'use client';

import * as React from 'react';
import { cn } from '@aeo-nexus/ui';
import type { FaqItem } from '../../fixtures/public-content';

export interface FaqAccordionProps {
  items: FaqItem[];
  showCategoryFilter?: boolean;
  defaultOpenId?: string;
}

export function FaqAccordion({
  items,
  showCategoryFilter = false,
  defaultOpenId,
}: FaqAccordionProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>(() =>
    defaultOpenId ? { [defaultOpenId]: true } : items[0] ? { [items[0].id]: true } : {},
  );

  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['All', ...unique];
  }, [items]);

  const visibleItems = React.useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {showCategoryFilter && categories.length > 2 && (
        <div
          role="group"
          aria-label="Filter FAQ by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                  active
                    ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                    : 'bg-nexus-surface text-nexus-muted border-nexus-border hover:text-nexus-text hover:border-nexus-border-strong',
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-nexus-border rounded-2xl border border-nexus-border bg-nexus-surface shadow-card overflow-hidden">
        {visibleItems.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const buttonId = `faq-trigger-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div key={item.id}>
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-nexus-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-nexus-primary cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-nexus-text">
                    {item.question}
                  </span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                    className={cn(
                      'w-4 h-4 text-nexus-primary shrink-0 transition-transform duration-150',
                      isOpen && 'rotate-180',
                    )}
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-5 sm:px-6 pb-5 pt-1 text-sm text-nexus-muted leading-relaxed"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
