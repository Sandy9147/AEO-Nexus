import * as React from 'react';
import { cn } from '../lib/utils';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-lg bg-nexus-border/70', className)}
      {...props}
    />
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-xl border border-nexus-border bg-nexus-surface p-5 space-y-3 shadow-card',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      <Skeleton className="h-7 w-28" />
      <Skeleton className="h-3 w-40" />
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-nexus-border bg-nexus-surface overflow-hidden shadow-card"
    >
      <div className="bg-nexus-bg border-b border-nexus-border px-4 py-3 flex gap-4">
        {Array.from({ length: cols }).map((_, idx) => (
          <Skeleton key={`h-${idx}`} className="h-3.5 flex-1" />
        ))}
      </div>
      <div className="divide-y divide-nexus-border">
        {Array.from({ length: rows }).map((_, rIdx) => (
          <div key={`r-${rIdx}`} className="px-4 py-3.5 flex gap-4 items-center">
            {Array.from({ length: cols }).map((__, cIdx) => (
              <Skeleton key={`c-${rIdx}-${cIdx}`} className="h-4 flex-1" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
