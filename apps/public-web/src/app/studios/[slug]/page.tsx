import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ALL_STUDIOS,
  Badge,
  Card,
  Notification,
  StudioIcon,
  buttonVariants,
  getStudioBySlug,
  getStudiosByPillar,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';
import { CtaBand } from '../../../components/marketing/cta-band';
import { PublicBreadcrumbs } from '../../../components/marketing/public-breadcrumbs';
import { PublicStudioCard } from '../../../components/marketing/public-studio-card';

interface StudioDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return ALL_STUDIOS.map((studio) => ({ slug: studio.slug }));
}

export function generateMetadata({ params }: StudioDetailPageProps): Metadata {
  const studio = getStudioBySlug(params.slug);
  if (!studio) {
    return { title: 'Studio Not Found' };
  }
  return {
    title: `${studio.name} — AI Studio Overview`,
    description: `${studio.tagline} ${studio.description}`,
  };
}

const TEMPLATE_LABELS: Record<string, string> = {
  conversational: 'Template A — Conversational Workspace',
  'creative-generation': 'Template B — Creative Generation Studio',
  editor: 'Template C — Structured Document & Canvas Editor',
  builder: 'Template D — Modular Builder & Sandbox',
  'research-intelligence': 'Template E — Research & Intelligence Dossier',
  'campaign-marketing': 'Template F — Campaign & Channel Workspace',
  workflow: 'Template G — Workflow & Automation Sequencer',
  'business-management': 'Template H — Business Management Board',
};

export default function StudioDetailPage({ params }: StudioDetailPageProps) {
  const studio = getStudioBySlug(params.slug);
  if (!studio) {
    notFound();
  }

  const relatedStudios = getStudiosByPillar(studio.pillar)
    .filter((item) => item.id !== studio.id)
    .slice(0, 3);

  return (
    <PublicPageShell>
      {/* Hero Header */}
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <PublicBreadcrumbs
            items={[{ label: 'AI Studios', href: '/studios' }, { label: studio.name }]}
          />

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="sm">
                  {studio.pillar}
                </Badge>
                {studio.status === 'preview' ? (
                  <Badge variant="warning" size="sm">
                    MVP Preview Interface
                  </Badge>
                ) : (
                  <Badge variant="outline" size="sm">
                    {studio.badge ?? 'Roadmap Architecture'}
                  </Badge>
                )}
                <Badge variant="secondary" size="sm">
                  {studio.defaultCreditsCost}
                </Badge>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0 shadow-sm">
                  <StudioIcon name={studio.iconName} className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
                    {studio.name}
                  </h1>
                  <p className="text-base text-nexus-muted leading-relaxed">{studio.tagline}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <Link href="/register" className={buttonVariants({ variant: 'primary', size: 'md' })}>
                Request Workspace Access
              </Link>
              <Link href="/studios" className={buttonVariants({ variant: 'outline', size: 'md' })}>
                Back to All 28 Studios
              </Link>
            </div>
          </div>

          <Notification
            variant={studio.status === 'preview' ? 'info' : 'warning'}
            title={
              studio.status === 'preview'
                ? 'Interactive Preview Status'
                : 'Planned Roadmap Studio'
            }
          >
            {studio.status === 'preview'
              ? 'This studio has an interactive frontend preview workspace in the Customer Portal. Live backend AI model execution and external provider orchestration are scheduled for upcoming backend milestones.'
              : 'This studio is part of the canonical 28-studio AEO Nexus roadmap. Capabilities, target engines, and estimated credit weights shown below describe the planned architecture and are not yet live.'}
          </Notification>
        </div>
      </section>

      {/* Studio Specification Details */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Primary Overview */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-nexus-text">Studio Purpose & Overview</h2>
              <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
                {studio.description}
              </p>
            </Card>

            <Card className="p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-nexus-text">Planned Core Capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {studio.keyFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-xl border border-nexus-border bg-nexus-bg p-4 flex items-start gap-2.5"
                  >
                    <span className="text-nexus-success font-bold text-sm" aria-hidden="true">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-nexus-text">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Technical Spec Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <Card className="p-5 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-nexus-muted">
                Workspace Specification
              </h2>

              <dl className="space-y-3 text-xs sm:text-sm">
                <div className="pb-3 border-b border-nexus-border">
                  <dt className="text-nexus-muted">Studio Identifier</dt>
                  <dd className="font-mono text-nexus-text mt-0.5">{studio.id}</dd>
                </div>
                <div className="pb-3 border-b border-nexus-border">
                  <dt className="text-nexus-muted">Workspace Template</dt>
                  <dd className="font-medium text-nexus-text mt-0.5">
                    {TEMPLATE_LABELS[studio.templateType] ?? studio.templateType}
                  </dd>
                </div>
                <div className="pb-3 border-b border-nexus-border">
                  <dt className="text-nexus-muted">Estimated Credit Weight</dt>
                  <dd className="font-medium text-nexus-text mt-0.5">
                    {studio.defaultCreditsCost}{' '}
                    <span className="text-nexus-muted font-normal">(Illustrative)</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-nexus-muted mb-1.5">Primary Studio Actions</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {studio.contextualActions.map((act) => (
                      <Badge key={act.actionId} variant={act.primary ? 'primary' : 'outline'} size="sm">
                        {act.label}
                      </Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </Card>

            <Card className="p-5 space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-nexus-muted">
                Target / Planned Engines
              </h2>
              <p className="text-xs text-nexus-muted leading-relaxed">
                Planned provider targets for backend integration (not live in public marketing view):
              </p>
              <ul className="space-y-1.5">
                {studio.supportedEngines.map((engine) => (
                  <li
                    key={engine}
                    className="rounded-lg border border-nexus-border bg-nexus-bg px-3 py-2 text-xs font-mono text-nexus-text"
                  >
                    {engine}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Related Studios in Same Pillar */}
        {relatedStudios.length > 0 && (
          <div className="space-y-5 pt-6 border-t border-nexus-border">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-nexus-text">
                More in {studio.pillar}
              </h2>
              <Link href="/studios" className="text-xs font-semibold text-nexus-primary hover:underline">
                Browse all 28 studios →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedStudios.map((rel) => (
                <PublicStudioCard key={rel.id} studio={rel} />
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaBand
        badge="Explore More"
        title="See how this studio connects with the rest of AEO Nexus"
        description="Inspect pricing architecture or reach out to discuss upcoming workspace deployments."
        primaryLabel="View Pricing Status"
        primaryHref="/pricing"
        secondaryLabel="Contact Team"
        secondaryHref="/contact"
      />
    </PublicPageShell>
  );
}
