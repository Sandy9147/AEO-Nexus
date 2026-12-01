'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  pageSize?: number;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  className,
}: PaginationProps) {
  const safeTotal = Math.max(1, totalPages);
  const safePage = Math.min(Math.max(1, page), safeTotal);

  const pages = React.useMemo(() => {
    const result: Array<number | 'ellipsis'> = [];
    if (safeTotal <= 7) {
      for (let i = 1; i <= safeTotal; i++) result.push(i);
      return result;
    }
    result.push(1);
    if (safePage > 3) result.push('ellipsis');
    const start = Math.max(2, safePage - 1);
    const end = Math.min(safeTotal - 1, safePage + 1);
    for (let i = start; i <= end; i++) result.push(i);
    if (safePage < safeTotal - 2) result.push('ellipsis');
    result.push(safeTotal);
    return result;
  }, [safePage, safeTotal]);

  const startItem = totalItems && pageSize ? (safePage - 1) * pageSize + 1 : undefined;
  const endItem =
    totalItems && pageSize ? Math.min(safePage * pageSize, totalItems) : undefined;

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex flex-col sm:flex-row items-center justify-between gap-3', className)}
    >
      {totalItems !== undefined && startItem !== undefined && endItem !== undefined ? (
        <p className="text-xs text-nexus-muted">
          Showing <span className="font-semibold text-nexus-text">{startItem}</span>–
          <span className="font-semibold text-nexus-text">{endItem}</span> of{' '}
          <span className="font-semibold text-nexus-text">{totalItems}</span>
        </p>
      ) : (
        <p className="text-xs text-nexus-muted">
          Page <span className="font-semibold text-nexus-text">{safePage}</span> of{' '}
          <span className="font-semibold text-nexus-text">{safeTotal}</span>
        </p>
      )}

      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Prev</span>
        </Button>

        {pages.map((item, idx) =>
          item === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-xs text-nexus-muted" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === safePage ? 'page' : undefined}
              className={cn(
                'h-8 min-w-[2rem] px-2 rounded-lg text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                item === safePage
                  ? 'bg-nexus-primary text-nexus-primary-fg font-semibold'
                  : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover',
              )}
            >
              {item}
            </button>
          ),
        )}

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={safePage >= safeTotal}
          onClick={() => onPageChange(safePage + 1)}
          aria-label="Next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
