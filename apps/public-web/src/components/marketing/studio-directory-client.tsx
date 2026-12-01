'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ALL_STUDIOS,
  Badge,
  Button,
  EmptyState,
  Input,
  STUDIO_PILLARS,
  StudioCard,
  StudioPillar,
  StudioStatus,
  cn,
} from '@aeo-nexus/ui';

type PillarFilter = 'All' | StudioPillar;
type StatusFilter = 'all' | StudioStatus;

export function StudioDirectoryClient() {
  const [query, setQuery] = React.useState('');
  const [selectedPillar, setSelectedPillar] = React.useState<PillarFilter>('All');
  const [selectedStatus, setSelectedStatus] = React.useState<StatusFilter>('all');

  const filteredStudios = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STUDIOS.filter((studio) => {
      if (selectedPillar !== 'All' && studio.pillar !== selectedPillar) return false;
      if (selectedStatus !== 'all' && studio.status !== selectedStatus) return false;
      if (!q) return true;
      return (
        studio.name.toLowerCase().includes(q) ||
        studio.tagline.toLowerCase().includes(q) ||
        studio.description.toLowerCase().includes(q) ||
        studio.pillar.toLowerCase().includes(q) ||
        studio.keyFeatures.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [query, selectedPillar, selectedStatus]);

  const pillarCounts = React.useMemo(() => {
    const map: Record<string, number> = { All: ALL_STUDIOS.length };
    for (const pillar of STUDIO_PILLARS) {
      map[pillar] = ALL_STUDIOS.filter((s) => s.pillar === pillar).length;
    }
    return map;
  }, []);

  const previewCount = React.useMemo(
    () => ALL_STUDIOS.filter((s) => s.status === 'preview').length,
    [],
  );
  const plannedCount = React.useMemo(
    () => ALL_STUDIOS.filter((s) => s.status === 'planned').length,
    [],
  );

  const hasActiveFilters =
    query.trim().length > 0 || selectedPillar !== 'All' || selectedStatus !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSelectedPillar('All');
    setSelectedStatus('all');
  };

  return (
    <div className="space-y-8">
      {/* Search & Status Controls */}
      <div className="rounded-2xl border border-nexus-border bg-nexus-surface p-4 sm:p-5 shadow-card space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex-1">
            <Input
              type="search"
              aria-label="Search all 28 studios"
              placeholder="Search 28 studios by name, capability, or pillar..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div
            role="group"
            aria-label="Filter studios by release status"
            className="flex items-center flex-wrap gap-1.5"
          >
            {(
              [
                ['all', `All (${ALL_STUDIOS.length})`],
                ['preview', `MVP Preview (${previewCount})`],
                ['planned', `Roadmap (${plannedCount})`],
              ] as const
            ).map(([statusKey, label]) => {
              const active = selectedStatus === statusKey;
              return (
                <button
                  key={statusKey}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedStatus(statusKey)}
                  className={cn(
                    'rounded-lg px-3 py-2 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    active
                      ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                      : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Five Canonical Pillar Filter Pills */}
        <div
          role="group"
          aria-label="Filter studios by pillar"
          className="flex flex-wrap items-center gap-2 pt-1 border-t border-nexus-border/70"
        >
          {(['All', ...STUDIO_PILLARS] as PillarFilter[]).map((pillar) => {
            const active = selectedPillar === pillar;
            return (
              <button
                key={pillar}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPillar(pillar)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                  active
                    ? 'bg-nexus-light-teal text-nexus-primary border-nexus-primary font-semibold'
                    : 'bg-nexus-surface text-nexus-muted border-nexus-border hover:text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                <span>{pillar}</span>
                <span className="text-[10px] opacity-80">({pillarCounts[pillar]})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-nexus-muted">
        <p aria-live="polite">
          Showing <span className="font-semibold text-nexus-text">{filteredStudios.length}</span> of{' '}
          <span className="font-semibold text-nexus-text">{ALL_STUDIOS.length}</span> canonical AI
          studios
        </p>
        <div className="flex items-center gap-2">
          <Badge variant="outline" size="sm">
            Canonical Registry
          </Badge>
          {hasActiveFilters && (
            <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Studio Cards Grid */}
      {filteredStudios.length === 0 ? (
        <EmptyState
          title="No studios match your current filter"
          description="Try broadening your search keywords or resetting the pillar and status filters to browse all 28 studios."
          actionLabel="Reset All Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudios.map((studio) => (
            <StudioCard
              key={studio.id}
              studio={studio}
              renderLink={({ href, className, children }) => (
                <Link href={href} className={className}>
                  {children}
                </Link>
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
