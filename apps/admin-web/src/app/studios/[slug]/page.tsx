'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Notification,
  Select,
  StudioWorkspaceDispatcher,
  Switch,
  Tabs,
  buttonVariants,
  getStudioBySlug,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../../components/layout/admin-shell';
import { useAdminPreview } from '../../../context/admin-preview-context';
import { StudioAdminConfigPreview } from '../../../fixtures/admin-fixtures';
import { SparklesIcon } from '../../../components/common/admin-icons';

export default function AdminStudioDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { toast } = useToast();
  const { studioConfigs, updateStudioConfig } = useAdminPreview();
  const [tab, setTab] = React.useState('config');

  const studio = getStudioBySlug(params.slug);

  if (!studio) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Studios Catalog', href: '/studios' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={SparklesIcon}
          title="Studio slug not found"
          description="This slug is not registered in the canonical 28-studio registry."
        />
        <div className="flex justify-center">
          <Link href="/studios" className={buttonVariants({ variant: 'primary' })}>
            Back to 28 Studios
          </Link>
        </div>
      </AdminShell>
    );
  }

  const cfg = studioConfigs[studio.slug];

  const configTab = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle className="text-base">Local Rollout &amp; Visibility Preview</CardTitle>
          <CardDescription>
            Adjust studio catalog availability and rate-limit tier labels in local preview state.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {cfg && (
            <>
              <Switch
                label="Visible in Customer & Agency Studio Directories"
                description="Controls local preview catalog visibility only."
                checked={cfg.visibleInCatalog}
                onCheckedChange={(checked) => {
                  updateStudioConfig(studio.slug, { visibleInCatalog: checked });
                  toast({ variant: 'info', title: 'Studio visibility updated locally' });
                }}
              />
              <Select
                label="Availability Mode (Preview)"
                value={cfg.availabilityMode}
                onChange={(e) => {
                  updateStudioConfig(studio.slug, {
                    availabilityMode: e.target.value as StudioAdminConfigPreview['availabilityMode'],
                  });
                  toast({ variant: 'success', title: 'Studio rollout mode updated locally' });
                }}
                options={[
                  { value: 'MVP_PREVIEW', label: 'MVP Preview' },
                  { value: 'BETA_PREVIEW', label: 'Beta Cohort Preview' },
                  { value: 'ROADMAP_LOCKED', label: 'Roadmap (Planned)' },
                ]}
              />
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3.5 text-xs space-y-1">
                <p className="font-semibold text-nexus-text">Canonical Registry Metadata</p>
                <p className="text-nexus-muted">Pillar: {studio.pillar}</p>
                <p className="text-nexus-muted">Template Type: {studio.templateType}</p>
                <p className="text-nexus-muted">Canonical Route: {studio.route}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle className="text-base">Illustrative Usage Summary</CardTitle>
          <CardDescription>Fixture metrics — live metering connects later.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-4">
            <p className="text-xs text-nexus-muted">Sample 30-Day Runs</p>
            <p className="text-2xl font-bold text-nexus-text mt-1">
              {cfg?.illustrativeRuns30d ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-4">
            <p className="text-xs text-nexus-muted">Sample Active Workspaces</p>
            <p className="text-2xl font-bold text-nexus-text mt-1">
              {cfg?.illustrativeActiveWorkspaces ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-4">
            <p className="text-xs text-nexus-muted">Quota Policy Label</p>
            <p className="text-sm font-semibold text-nexus-text mt-1">
              {cfg?.rateLimitTierLabel ?? 'Standard'}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Studios Catalog', href: '/studios' },
        { label: studio.name },
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{studio.name}</h1>
            <Badge variant="primary" size="sm">
              {studio.pillar}
            </Badge>
            <Badge variant="outline" size="sm">
              /{studio.slug}
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">{studio.description}</p>
        </div>

        <Notification variant="info" title="Studio Configuration Preview Only">
          Configuration edits stay in browser memory. Live studio feature flags and AI provider
          quotas will persist via backend configuration endpoints.
        </Notification>

        <Tabs
          ariaLabel="Studio admin detail tabs"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'config', label: 'Governance & Usage', content: configTab },
            {
              value: 'workspace',
              label: 'Workspace Template Preview',
              content: <StudioWorkspaceDispatcher slug={studio.slug} />,
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
