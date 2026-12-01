'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ALL_STUDIOS,
  Badge,
  Card,
  CardContent,
  EmptyState,
  Input,
  Notification,
  STUDIO_PILLARS,
  StudioPillar,
  Switch,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { useAdminPreview } from '../../context/admin-preview-context';
import { SearchIcon, SparklesIcon } from '../../components/common/admin-icons';

export default function AdminStudiosPage() {
  const { toast } = useToast();
  const { studioConfigs, updateStudioConfig } = useAdminPreview();

  const [query, setQuery] = React.useState('');
  const [pillarFilter, setPillarFilter] = React.useState<'All' | StudioPillar>('All');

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

  const visibleCount = Object.values(studioConfigs).filter((c) => c.visibleInCatalog).length;

  return (
    <AdminShell breadcrumbs={[{ label: 'Studios Catalog' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                28-Studio Catalog Governance
              </h1>
              <Badge variant="primary" size="sm">
                {visibleCount}/{ALL_STUDIOS.length} Visible (Preview)
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Inspect canonical studio metadata, rollout indicators, illustrative 30-day usage, and
              local catalog visibility toggles.
            </p>
          </div>
        </div>

        <Notification variant="info" title="Canonical 28-Studio Registry + Local Config Preview">
          Studio definitions are imported directly from{' '}
          <code className="font-mono text-xs">@aeo-nexus/ui</code> without duplicating slugs.
          Visibility toggles and usage numbers are strictly local preview state.
        </Notification>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="w-full lg:max-w-sm">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search studios by name, slug, or pillar..."
              aria-label="Search 28 AI studios"
              leftIcon={<SearchIcon className="w-4 h-4" />}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter studios by pillar">
            {(['All', ...STUDIO_PILLARS] as const).map((p) => {
              const active = pillarFilter === p;
              return (
                <button
                  key={p}
                  type="button"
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

        {filtered.length === 0 ? (
          <EmptyState
            icon={SparklesIcon}
            title="No studios match your search"
            description="Reset filters to view all 28 canonical studios."
            actionLabel="Reset Filters"
            onAction={() => {
              setQuery('');
              setPillarFilter('All');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((studio) => {
              const cfg = studioConfigs[studio.slug];
              return (
                <Card key={studio.slug} className="flex flex-col justify-between">
                  <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="text-sm font-semibold text-nexus-text">{studio.name}</h2>
                          <p className="text-[11px] font-mono text-nexus-muted">/{studio.slug}</p>
                        </div>
                        <Badge
                          variant={studio.status === 'preview' ? 'primary' : 'outline'}
                          size="sm"
                        >
                          {studio.status === 'preview' ? 'MVP Preview' : 'Roadmap'}
                        </Badge>
                      </div>

                      <p className="text-xs text-nexus-muted leading-relaxed line-clamp-2">
                        {studio.tagline}
                      </p>

                      {cfg && (
                        <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 text-xs space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-nexus-muted">Sample 30d Runs</span>
                            <span className="font-mono font-semibold text-nexus-text">
                              {cfg.illustrativeRuns30d}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-nexus-muted">Sample Active Tenants</span>
                            <span className="font-mono font-semibold text-nexus-text">
                              {cfg.illustrativeActiveWorkspaces}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-nexus-border flex items-center justify-between gap-3">
                      {cfg && (
                        <Switch
                          label="Catalog Visible"
                          checked={cfg.visibleInCatalog}
                          onCheckedChange={(checked) => {
                            updateStudioConfig(studio.slug, { visibleInCatalog: checked });
                            toast({
                              variant: 'info',
                              title: `${studio.name} visibility updated locally`,
                            });
                          }}
                        />
                      )}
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
        )}
      </div>
    </AdminShell>
  );
}
