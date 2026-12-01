'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  ALL_STUDIOS,
  Badge,
  EmptyState,
  Input,
  Notification,
  STUDIO_PILLARS,
  StudioCard,
  StudioPillar,
  StudioStatus,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { SearchIcon, SparklesIcon } from '../../components/common/agency-icons';

export default function AgencyStudiosPage() {
  const router = useRouter();
  const { clients, selectedClientId } = useAgencyPreview();
  const [query, setQuery] = React.useState('');
  const [pillar, setPillar] = React.useState<'All' | StudioPillar>('All');
  const [status, setStatus] = React.useState<'all' | StudioStatus>('all');

  const activeClient =
    selectedClientId === 'ALL' ? null : clients.find((c) => c.id === selectedClientId) ?? null;

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STUDIOS.filter((studio) => {
      if (pillar !== 'All' && studio.pillar !== pillar) return false;
      if (status !== 'all' && studio.status !== status) return false;
      if (!q) return true;
      return (
        studio.name.toLowerCase().includes(q) ||
        studio.tagline.toLowerCase().includes(q) ||
        studio.pillar.toLowerCase().includes(q)
      );
    });
  }, [query, pillar, status]);

  return (
    <AgencyShell breadcrumbs={[{ label: 'AI Studios' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                28 AI Studios — Agency Launchpad
              </h1>
              <Badge variant="primary" size="sm">
                {activeClient ? `Context: ${activeClient.name}` : 'All Clients'}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Launch canonical AEO Nexus studio previews scoped to your active client workspace
              context.
            </p>
          </div>
        </div>

        <Notification variant="info" title="Canonical 28-Studio Frontend Directory">
          Studios below are loaded from the canonical <code className="font-mono text-xs">@aeo-nexus/ui</code>{' '}
          registry. Interactive studios run in frontend preview mode until backend AI orchestration
          connects.
        </Notification>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="w-full lg:max-w-sm">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all 28 studios..."
              aria-label="Search AI studios"
              leftIcon={<SearchIcon className="w-4 h-4" />}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by studio pillar">
            {(['All', ...STUDIO_PILLARS] as const).map((p) => {
              const active = pillar === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPillar(p)}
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

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by studio status">
          {(
            [
              { value: 'all', label: `All (${ALL_STUDIOS.length})` },
              { value: 'preview', label: 'MVP Preview' },
              { value: 'planned', label: 'Roadmap' },
            ] as const
          ).map((item) => {
            const active = status === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setStatus(item.value)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                  active
                    ? 'bg-nexus-light-teal text-nexus-primary border-nexus-primary'
                    : 'bg-nexus-surface text-nexus-muted border-nexus-border hover:text-nexus-text'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={SparklesIcon}
            title="No studios match your filter"
            description="Reset your search query or pillar selection to browse all 28 studios."
            actionLabel="Reset Filters"
            onAction={() => {
              setQuery('');
              setPillar('All');
              setStatus('all');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((studio) => (
              <StudioCard
                key={studio.slug}
                studio={studio}
                onLaunch={() => router.push(`/studios/${studio.slug}`)}
              />
            ))}
          </div>
        )}
      </div>
    </AgencyShell>
  );
}
