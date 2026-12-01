import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: 'About AEO Nexus',
  description:
    'Learn about the vision, architectural principles, and multi-portal design behind AEO Nexus.',
};

const PRINCIPLES = [
  {
    title: 'Context Before Generation',
    description:
      'AI tools are only as useful as the operational context behind them. AEO Nexus anchors every studio to structured business profiles, brand guidelines, and curated knowledge.',
  },
  {
    title: 'Specialized Ergonomics',
    description:
      'Writing long-form copy, inspecting research dossiers, designing websites, and managing pipelines each demand dedicated workspace layouts—not a single generic prompt box.',
  },
  {
    title: 'Governance & Honesty',
    description:
      'We build explicit role boundaries, approval checkpoints, and clear preview-vs-roadmap status labels so teams always understand what is live and what is planned.',
  },
  {
    title: 'Multi-Portal Clarity',
    description:
      'Separating customer workspaces, agency client operations, admin governance, superadmin infrastructure, and mobile companion workflows keeps each experience focused.',
  },
];

const ECOSYSTEM_SURFACES = [
  {
    name: 'Public Website',
    scope: 'Platform overview, 28-studio directory, solutions, documentation, and trust pages.',
  },
  {
    name: 'Customer Workspace Portal',
    scope: 'Day-to-day workspaces, projects, assets, knowledge, AI studios, Discover, Plan, and Build.',
  },
  {
    name: 'Agency Partner Portal',
    scope: 'Planned multi-client workspace management, team seats, reporting, and white-label settings.',
  },
  {
    name: 'Admin & Superadmin Consoles',
    scope: 'Planned operational governance, audit trails, provider telemetry, and platform configuration.',
  },
  {
    name: 'Flutter Mobile Companion',
    scope: 'Planned thumb-zone mobile experience for quick prompts, briefings, library review, and tasks.',
  },
];

export default function AboutPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            About AEO Nexus
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Building a calmer, unified operating system for AI-native businesses.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Modern teams juggle dozens of disconnected SaaS subscriptions and ad-hoc AI tabs. AEO
            Nexus is architected to consolidate AI studios, strategic planning, business workflows,
            and Answer Engine Optimization into one structured multi-tenant platform.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/platform" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Explore Platform Architecture
            </Link>
            <Link href="/why-aeo-nexus" className={buttonVariants({ variant: 'outline', size: 'md' })}>
              Why AEO Nexus
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
            Product & Engineering Principles
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted max-w-2xl">
            Every design and engineering decision in AEO Nexus prioritizes long-term clarity,
            accessibility, and tenant isolation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINCIPLES.map((principle) => (
            <Card key={principle.title} className="p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-nexus-text">{principle.title}</h3>
              <p className="text-sm text-nexus-muted leading-relaxed">{principle.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              The AEO Nexus Ecosystem
            </h2>
            <p className="text-sm sm:text-base text-nexus-muted max-w-2xl">
              One cohesive design system and canonical domain model spanning web portals and mobile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ECOSYSTEM_SURFACES.map((surface) => (
              <Card key={surface.name} className="p-5 bg-nexus-bg">
                <h3 className="text-sm font-semibold text-nexus-text">{surface.name}</h3>
                <p className="text-xs sm:text-sm text-nexus-muted mt-1 leading-relaxed">
                  {surface.scope}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        badge="Connect"
        title="Have questions about our platform roadmap or partnership plans?"
        description="Explore our documentation or send an inquiry to our team."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Read Documentation"
        secondaryHref="/docs"
      />
    </PublicPageShell>
  );
}
