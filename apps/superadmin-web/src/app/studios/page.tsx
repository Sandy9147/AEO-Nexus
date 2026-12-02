'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ALL_STUDIOS,
  STUDIO_PILLARS,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Notification,
  Switch,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { SearchIcon, SparklesIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminStudiosRegistryPage() {
  const { studioConfigs, updateStudioConfig } = useSuperAdminPreview();
  const { toast } = useToast();

  const [query, setQuery] = React.useState('');
  const [pillarFilter, setPillarFilter] = React.useState<string>('All');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STUDIOS.filter((s) => {
      if (pillarFilter !== 'All' && s.pillar !== pillarFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        s.pillar.toLowerCase().includes(q)
      );
    });
  }, [query, pillarFilter]);

  const groupedByPillar = React.useMemo(() => {
    const pillarsToShow =
      pillarFilter === 'All' ? STUDIO_PILLARS : STUDIO_PILLARS.filter((p) => p === pillarFilter);
    return pillarsToShow
      .map((pillar) => ({
        pillar,
        studios: filtered.filter((s) => s.pillar === pillar),
      }))
      .filter((g) => g.studios.length > 0);
  }, [filtered, pillarFilter]);

  const visibleCount = Object.values(studioConfigs).filter((c) => c.visibleGlobally).length;

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Platform Studio Registry' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                28-Studio Platform Registry
              </h1>
              <Badge variant="primary" size="sm">
                {visibleCount}/{ALL_STUDIOS.length} Globally Visible (Preview)
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Root visibility, rollout stages, and illustrative adoption metrics across all five
              canonical studio pillars.
            </p>
          </div>
        </div>

        <Notification variant="info" title="Canonical 28-Studio Registry (@aeo-nexus/ui)">
          All 28 studio definitions and 5 pillar groupings are imported directly from{' '}
          <code className="font-mono text-xs">@aeo-nexus/ui</code> with zero duplicated registry
          definitions. Visibility switches and adoption numbers remain strictly local preview state.
        </Notification>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="w-full lg:max-w-sm">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 28 studios by name, slug, or pillar..."
              aria-label="Search 28 platform studios"
              leftIcon={<SearchIcon className="w-4 h-4" />}
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter studios by pillar"
          >
            {(['All', ...STUDIO_PILLARS] as const).map((p) => {
              const active = pillarFilter === p;
              return (
                <button
                  key={p}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPillarFilter(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                    active
                      ? 'bg-nexus-primary text-white border-nexus-primary'
                      : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        {groupedByPillar.length === 0 ? (
          <EmptyState
            icon={SparklesIcon}
            title="No studios match your search"
            description="Clear the search filter or select All pillars to inspect the full 28-studio catalog."
            actionLabel="Reset Filters"
            onAction={() => {
              setQuery('');
              setPillarFilter('All');
            }}
          />
        ) : (
          <div className="space-y-8">
            {groupedByPillar.map((group) => (
              <section key={group.pillar} className="space-y-3">
                <div className="flex items-center justify-between border-b border-nexus-border pb-2">
                  <h2 className="text-base font-bold text-nexus-text">{group.pillar}</h2>
                  <Badge variant="outline" size="sm">
                    {group.studios.length} studios
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {group.studios.map((studio) => {
                    const cfg = studioConfigs[studio.slug];
                    return (
                      <Card key={studio.slug} className="flex flex-col justify-between">
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <CardTitle className="text-sm truncate">{studio.name}</CardTitle>
                              <p className="text-[11px] font-mono text-nexus-muted mt-0.5">
                                {studio.slug}
                              </p>
                            </div>
                            <Badge
                              variant={
                                cfg?.rolloutStage === 'GA_PREVIEW'
                                  ? 'success'
                                  : cfg?.rolloutStage === 'BETA_COHORT'
                                    ? 'primary'
                                    : cfg?.rolloutStage === 'CANARY'
                                      ? 'warning'
                                      : 'outline'
                              }
                              size="sm"
                            >
                              {cfg?.rolloutStage.replace('_', ' ') ?? 'PLANNED'}
                            </Badge>
                          </div>
                          <CardDescription className="line-clamp-2 pt-1">
                            {studio.tagline}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-3 pt-2">
                          <div className="flex items-center justify-between text-xs text-nexus-muted border-y border-nexus-border py-2 tabular-nums">
                            <span>
                              Sample runs: <strong className="text-nexus-text">{cfg?.illustrativeMonthlyRuns.toLocaleString()}</strong>
                            </span>
                            <span>
                              Rollout: <strong className="text-nexus-text">{cfg?.rolloutPct ?? 0}%</strong>
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <Switch
                              label="Global Visible"
                              checked={cfg?.visibleGlobally ?? false}
                              onCheckedChange={(checked) => {
                                updateStudioConfig(studio.slug, { visibleGlobally: checked });
                                toast({
                                  variant: 'info',
                                  title: `${studio.name} ${checked ? 'shown' : 'hidden'} in local preview`,
                                });
                              }}
                            />
                            <Link
                              href={`/studios/${studio.slug}`}
                              className={buttonVariants({ variant: 'outline', size: 'sm' })}
                            >
                              Configure
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </SuperAdminShell>
  );
}
