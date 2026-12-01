'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Clock, Search, Sparkles, Star } from 'lucide-react';
import {
  ALL_STUDIOS,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Notification,
  STUDIO_PILLARS,
  StudioCard,
  StudioDefinition,
  StudioIcon,
  StudioPillar,
  StudioStatus,
  cn,
  getStudioBySlug,
  getStudiosByPillar,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { useCustomerPreview } from '../../context/customer-preview-context';

function StudiosDirectoryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPillar = searchParams.get('pillar') as StudioPillar | null;
  const initialStatus = searchParams.get('status');
  const initialQuery = searchParams.get('q') ?? '';

  const {
    favoriteStudioSlugs,
    recentStudioSlugs,
    toggleFavoriteStudio,
    recordStudioVisit,
  } = useCustomerPreview();

  const [selectedPillar, setSelectedPillar] = React.useState<StudioPillar | 'All'>(
    initialPillar && STUDIO_PILLARS.includes(initialPillar) ? initialPillar : 'All',
  );
  const [selectedStatus, setSelectedStatus] = React.useState<StudioStatus | 'all'>(
    initialStatus === 'preview' || initialStatus === 'planned' ? initialStatus : 'all',
  );
  const [viewFilter, setViewFilter] = React.useState<'all' | 'favorites' | 'recent'>('all');
  const [query, setQuery] = React.useState(initialQuery);

  const handleLaunch = (studio: StudioDefinition) => {
    recordStudioVisit(studio.slug);
    router.push(studio.route);
  };

  const recentStudios = React.useMemo(
    () =>
      recentStudioSlugs
        .map((slug) => getStudioBySlug(slug))
        .filter((s): s is StudioDefinition => Boolean(s)),
    [recentStudioSlugs],
  );

  const filteredStudios = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STUDIOS.filter((studio) => {
      if (viewFilter === 'favorites' && !favoriteStudioSlugs.includes(studio.slug)) return false;
      if (viewFilter === 'recent' && !recentStudioSlugs.includes(studio.slug)) return false;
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
  }, [viewFilter, favoriteStudioSlugs, recentStudioSlugs, selectedPillar, selectedStatus, query]);

  const previewCount = ALL_STUDIOS.filter((s) => s.status === 'preview').length;
  const plannedCount = ALL_STUDIOS.filter((s) => s.status === 'planned').length;

  const resetFilters = () => {
    setSelectedPillar('All');
    setSelectedStatus('all');
    setViewFilter('all');
    setQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>Canonical 28-Studio Catalog</span>
              </Badge>
              <Badge variant="warning" size="sm">
                {previewCount} MVP Preview
              </Badge>
              <Badge variant="outline" size="sm">
                {plannedCount} Roadmap
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              AI Studios Directory
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">
              Launch any of the 28 canonical AI studios across five operating pillars. Pin favorites
              and jump back into recently visited workspaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Studio collection filter">
            {(
              [
                ['all', `All (${ALL_STUDIOS.length})`],
                ['favorites', `Favorites (${favoriteStudioSlugs.length})`],
                ['recent', `Recent (${recentStudios.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={viewFilter === key}
                onClick={() => setViewFilter(key)}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                  viewFilter === key
                    ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                    : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Notification variant="info" title="Studio Execution Scope">
        Studios labeled <strong>Preview</strong> open interactive frontend workspace templates;
        studios labeled <strong>Roadmap</strong> present architectural workspace layouts ahead of
        Stage F7 studio specialization and future backend provider wiring.
      </Notification>

      {/* Recently Used Strip */}
      {recentStudios.length > 0 && viewFilter === 'all' && !query && selectedPillar === 'All' && (
        <section aria-label="Recently used studios" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-nexus-muted">
            <Clock className="w-3.5 h-3.5 text-nexus-primary" aria-hidden="true" />
            <span>Recently Visited</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentStudios.slice(0, 4).map((studio) => (
              <button
                key={studio.id}
                type="button"
                onClick={() => handleLaunch(studio)}
                className="text-left rounded-xl border border-nexus-border bg-nexus-surface hover:border-nexus-primary/60 p-3.5 flex items-center gap-3 shadow-card transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
              >
                <div className="w-9 h-9 rounded-lg bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0">
                  <StudioIcon name={studio.iconName} className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-nexus-text truncate">{studio.name}</p>
                  <p className="text-[11px] text-nexus-muted truncate">{studio.pillar}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search, Pillar & Status Filters */}
      <Card className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex-1">
            <Input
              type="search"
              aria-label="Search 28 studios"
              placeholder="Search studios by name, pillar, or capability..."
              leftIcon={<Search className="w-4 h-4" />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div role="group" aria-label="Filter by rollout status" className="flex items-center flex-wrap gap-1.5">
            {(
              [
                ['all', `All (${ALL_STUDIOS.length})`],
                ['preview', `MVP Preview (${previewCount})`],
                ['planned', `Roadmap (${plannedCount})`],
              ] as const
            ).map(([statusKey, label]) => (
              <button
                key={statusKey}
                type="button"
                aria-pressed={selectedStatus === statusKey}
                onClick={() => setSelectedStatus(statusKey)}
                className={cn(
                  'rounded-lg px-3 py-2 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                  selectedStatus === statusKey
                    ? 'bg-nexus-light-teal text-nexus-primary border-nexus-primary font-semibold'
                    : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by studio pillar"
          className="flex flex-wrap items-center gap-2 pt-3 border-t border-nexus-border"
        >
          {(['All', ...STUDIO_PILLARS] as Array<'All' | StudioPillar>).map((pillar) => {
            const count = pillar === 'All' ? ALL_STUDIOS.length : getStudiosByPillar(pillar).length;
            const active = selectedPillar === pillar;
            return (
              <button
                key={pillar}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPillar(pillar)}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                  active
                    ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                    : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                )}
              >
                {pillar} ({count})
              </button>
            );
          })}
        </div>
      </Card>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-nexus-muted">
        <p aria-live="polite">
          Showing <span className="font-semibold text-nexus-text">{filteredStudios.length}</span> of{' '}
          <span className="font-semibold text-nexus-text">{ALL_STUDIOS.length}</span> studios
        </p>
        {(selectedPillar !== 'All' || selectedStatus !== 'all' || viewFilter !== 'all' || query) && (
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            Reset filters
          </Button>
        )}
      </div>

      {/* Studio Cards Grid with Favorite Toggle */}
      {filteredStudios.length === 0 ? (
        <EmptyState
          title="No studios match your filter"
          description="Try clearing your search or switching back to All Studios to explore the full 28-studio catalog."
          actionLabel="Clear Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudios.map((studio) => {
            const isFav = favoriteStudioSlugs.includes(studio.slug);
            return (
              <div key={studio.id} className="relative flex flex-col">
                <StudioCard studio={studio} onLaunch={handleLaunch} className="flex-1" />
                <button
                  type="button"
                  onClick={() => toggleFavoriteStudio(studio.slug)}
                  aria-label={isFav ? `Remove ${studio.name} from favorites` : `Favorite ${studio.name}`}
                  aria-pressed={isFav}
                  className={cn(
                    'absolute top-3.5 right-3.5 p-1.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    isFav
                      ? 'bg-nexus-warning-muted border-nexus-warning/40 text-nexus-warning'
                      : 'bg-nexus-surface/90 border-nexus-border text-nexus-muted hover:text-nexus-text',
                  )}
                >
                  <Star className={cn('w-3.5 h-3.5', isFav && 'fill-current')} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function StudiosCatalogPage() {
  return (
    <CustomerShell breadcrumbs={[{ label: 'AI Studios' }]}>
      <React.Suspense
        fallback={
          <div className="p-8 text-center text-sm text-nexus-muted">Loading 28-studio directory...</div>
        }
      >
        <StudiosDirectoryContent />
      </React.Suspense>
    </CustomerShell>
  );
}
