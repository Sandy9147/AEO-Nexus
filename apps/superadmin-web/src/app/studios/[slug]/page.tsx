'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  StudioWorkspaceDispatcher,
  getStudioBySlug,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Notification,
  Progress,
  Select,
  Switch,
  Tabs,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../../context/superadmin-preview-context';
import { StudioRolloutStage } from '../../../fixtures/superadmin-fixtures';
import { SparklesIcon } from '../../../components/common/superadmin-icons';

export default function SuperAdminStudioDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { studioConfigs, updateStudioConfig } = useSuperAdminPreview();
  const { toast } = useToast();
  const [tab, setTab] = React.useState('rollout');

  const studio = getStudioBySlug(params.slug);

  if (!studio) {
    return (
      <SuperAdminShell
        breadcrumbs={[
          { label: 'Platform Studio Registry', href: '/studios' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={SparklesIcon}
          title="Studio slug not found"
          description="This slug is not registered in the canonical 28-studio registry."
        />
        <div className="flex justify-center">
          <Link href="/studios" className={buttonVariants({ variant: 'primary' })}>
            Back to 28-Studio Registry
          </Link>
        </div>
      </SuperAdminShell>
    );
  }

  const cfg = studioConfigs[studio.slug];

  const rolloutPanel = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle className="text-base">Global Rollout &amp; Visibility Controls (Preview)</CardTitle>
          <CardDescription>
            Adjust studio rollout stage, percentage exposure, and catalog visibility in local React
            state.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {cfg && (
            <>
              <Switch
                label="Globally Visible Across Customer & Agency Portals"
                description="Local preview toggle only — resets on full page reload."
                checked={cfg.visibleGlobally}
                onCheckedChange={(checked) => {
                  updateStudioConfig(studio.slug, { visibleGlobally: checked });
                  toast({ variant: 'info', title: `${studio.name} visibility updated locally` });
                }}
              />

              <Select
                label="Global Rollout Stage (Preview)"
                value={cfg.rolloutStage}
                onChange={(e) => {
                  updateStudioConfig(studio.slug, {
                    rolloutStage: e.target.value as StudioRolloutStage,
                  });
                  toast({ variant: 'success', title: 'Rollout stage updated locally' });
                }}
                options={[
                  { value: 'GA_PREVIEW', label: 'GA Preview' },
                  { value: 'BETA_COHORT', label: 'Beta Cohort' },
                  { value: 'CANARY', label: 'Canary' },
                  { value: 'PLANNED', label: 'Planned Roadmap' },
                ]}
              />

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="studio-rollout-range" className="font-medium text-nexus-text">
                    Tenant Rollout Percentage (Preview)
                  </label>
                  <span className="font-mono font-semibold text-nexus-primary">
                    {cfg.rolloutPct}%
                  </span>
                </div>
                <input
                  id="studio-rollout-range"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={cfg.rolloutPct}
                  onChange={(e) =>
                    updateStudioConfig(studio.slug, { rolloutPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#087F75]"
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle className="text-base">Illustrative Adoption Metrics</CardTitle>
          <CardDescription>Fixture summary — live studio telemetry connects post-backend.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
            <p className="text-xs text-nexus-muted">Canonical Pillar</p>
            <p className="font-semibold text-nexus-text mt-0.5">{studio.pillar}</p>
          </div>
          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
            <p className="text-xs text-nexus-muted">Illustrative 30-Day Runs</p>
            <p className="font-semibold text-nexus-text mt-0.5 tabular-nums">
              {cfg?.illustrativeMonthlyRuns.toLocaleString() ?? 0} runs
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-nexus-muted">Sample Tenant Adoption</span>
              <span className="font-medium text-nexus-text">
                {cfg?.activeTenantsSample ?? 0} / 6 tenants
              </span>
            </div>
            <Progress value={cfg?.activeTenantsSample ?? 0} max={6} />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const workspacePreview = (
    <div className="space-y-3">
      <Notification variant="info" title="Embedded Shared Studio Workspace Preview">
        Rendered from the canonical <code className="font-mono text-xs">@aeo-nexus/ui</code>{' '}
        StudioWorkspaceDispatcher for Superadmin inspection.
      </Notification>
      <StudioWorkspaceDispatcher slug={studio.slug} />
    </div>
  );

  return (
    <SuperAdminShell
      breadcrumbs={[
        { label: 'Platform Studio Registry', href: '/studios' },
        { label: studio.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{studio.name}</h1>
              <Badge variant="primary" size="sm">
                {studio.pillar}
              </Badge>
              <Badge variant="outline" size="sm">
                {studio.slug}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">{studio.tagline}</p>
          </div>
          <Link href="/studios" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            All 28 Studios
          </Link>
        </div>

        <Tabs
          ariaLabel="Studio governance detail tabs"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'rollout', label: 'Rollout & Visibility', content: rolloutPanel },
            { value: 'workspace', label: 'Inspect Workspace UI', content: workspacePreview },
          ]}
        />
      </div>
    </SuperAdminShell>
  );
}
