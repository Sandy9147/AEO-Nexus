import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Badge,
  Card,
  Notification,
  buttonVariants,
  getStudioBySlug,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';
import { CtaBand } from '../../../components/marketing/cta-band';
import { PublicBreadcrumbs } from '../../../components/marketing/public-breadcrumbs';
import { PublicStudioCard } from '../../../components/marketing/public-studio-card';
import { SOLUTION_BLUEPRINTS, getSolutionBySlug } from '../../../fixtures/public-content';

interface SolutionPageProps {
  params: { industry: string };
}

export function generateStaticParams() {
  return SOLUTION_BLUEPRINTS.map((sol) => ({ industry: sol.slug }));
}

export function generateMetadata({ params }: SolutionPageProps): Metadata {
  const sol = getSolutionBySlug(params.industry);
  if (!sol) return { title: 'Solution Not Found' };
  return {
    title: sol.name,
    description: `${sol.tagline} ${sol.summary}`,
  };
}

export default function SolutionDetailPage({ params }: SolutionPageProps) {
  const sol = getSolutionBySlug(params.industry);
  if (!sol) {
    notFound();
  }

  const relatedStudios = sol.relatedStudioSlugs
    .map((slug) => getStudioBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <PublicPageShell>
      {/* Header */}
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <PublicBreadcrumbs
            items={[{ label: 'Solutions', href: '/solutions' }, { label: sol.name }]}
          />

          <div className="space-y-4 max-w-3xl">
            <Badge variant="primary" size="sm">
              {sol.badge}
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
              {sol.name}
            </h1>
            <p className="text-base sm:text-lg text-nexus-muted leading-relaxed">{sol.tagline}</p>
            <p className="text-sm sm:text-base text-nexus-text/90 leading-relaxed">{sol.summary}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'md' })}>
                Explore Related Studios
              </Link>
              <Link href="/contact" className={buttonVariants({ variant: 'outline', size: 'md' })}>
                Discuss Your Workflow
              </Link>
            </div>
          </div>

          <Notification variant="info" title="Implementation Scope Note">
            {sol.readinessNote}
          </Notification>
        </div>
      </section>

      {/* Challenges vs Capabilities */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-nexus-text">Challenges Addressed</h2>
            <ul className="space-y-3 text-sm text-nexus-muted">
              {sol.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5">
                  <span className="text-nexus-danger font-bold" aria-hidden="true">
                    •
                  </span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 space-y-4 border-nexus-secondary bg-nexus-light-teal/40">
            <h2 className="text-lg font-semibold text-nexus-text">
              Intended AEO Nexus Capabilities
            </h2>
            <ul className="space-y-3 text-sm text-nexus-text">
              {sol.intendedCapabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5">
                  <span className="text-nexus-success font-bold" aria-hidden="true">
                    ✓
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Workflow Steps */}
        <div className="space-y-5">
          <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
            How the workflow operates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sol.workflowSteps.map((ws) => (
              <Card key={ws.step} className="p-5 space-y-2">
                <h3 className="text-sm font-semibold text-nexus-primary">{ws.step}</h3>
                <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">{ws.detail}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Related Canonical Studios */}
        {relatedStudios.length > 0 && (
          <div className="space-y-5 pt-4 border-t border-nexus-border">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
                Canonical Studios Powering {sol.name}
              </h2>
              <Link href="/studios" className="text-xs font-semibold text-nexus-primary hover:underline">
                View all 28 studios →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedStudios.map((studio) => (
                <PublicStudioCard key={studio.id} studio={studio} />
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaBand
        badge="Next Step"
        title="Ready to map AEO Nexus to your team?"
        description="Explore all 28 studios or get in touch with our team for architecture questions."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="All Solutions"
        secondaryHref="/solutions"
      />
    </PublicPageShell>
  );
}
