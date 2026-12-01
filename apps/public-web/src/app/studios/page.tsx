import * as React from 'react';
import type { Metadata } from 'next';
import { ALL_STUDIOS, Badge, Notification } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { StudioDirectoryClient } from '../../components/marketing/studio-directory-client';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: '28 AI Studios Directory',
  description:
    'Search and filter all 28 canonical AEO Nexus AI studios across Creation, Intelligence & Research, Operations & Business OS, Agents & Automation, and Developer & Integration.',
};

export default function StudiosDirectoryPage() {
  const previewCount = ALL_STUDIOS.filter((s) => s.status === 'preview').length;
  const plannedCount = ALL_STUDIOS.filter((s) => s.status === 'planned').length;

  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" size="sm">
              Canonical Studio Catalog
            </Badge>
            <Badge variant="warning" size="sm">
              {previewCount} MVP Preview
            </Badge>
            <Badge variant="outline" size="sm">
              {plannedCount} Roadmap
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text max-w-4xl">
            All 28 AEO Nexus AI Studios
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Explore every studio in the canonical AEO Nexus registry. Filter by pillar, search by
            capability, and inspect each studio&apos;s workspace blueprint and honest rollout stage.
          </p>

          <Notification variant="info" title="Transparent Rollout Status">
            Studios labeled <strong>Preview</strong> provide interactive frontend workspace
            previews; studios labeled <strong>Roadmap</strong> document planned capabilities and
            interface specifications ahead of live AI provider integration.
          </Notification>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <StudioDirectoryClient />
      </section>

      <CtaBand
        badge="Platform Architecture"
        title="See how the 28 studios share one workspace context"
        description="Learn how business profiles, brand kits, knowledge documents, and role permissions flow across every studio."
        primaryLabel="Platform Overview"
        primaryHref="/platform"
        secondaryLabel="View Pricing Status"
        secondaryHref="/pricing"
      />
    </PublicPageShell>
  );
}
