import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_STUDIOS, Badge, Card, STUDIO_PILLARS, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: 'Platform Overview',
  description:
    'Explore the AEO Nexus unified AI platform architecture: multi-tenant workspaces, lifecycle modules, 28 AI studios, and governed automation.',
};

const LIFECYCLE_STAGES = [
  {
    step: '01',
    name: 'Discover',
    summary:
      'Organize market investigations, competitor benchmarks, audience profiles, and AEO buyer questions.',
    href: '/solutions/seo-and-aeo',
  },
  {
    step: '02',
    name: 'Plan',
    summary:
      'Structure strategic plans, goals, initiatives, milestones, and roadmap reviews tied back to research.',
    href: '/solutions/research-and-productivity',
  },
  {
    step: '03',
    name: 'Build',
    summary:
      'Assemble brand-aligned websites, editorial copy, campaigns, and creative deliverables inside dedicated studios.',
    href: '/solutions/content-and-marketing',
  },
  {
    step: '04',
    name: 'Operate & Automate',
    summary:
      'Coordinate projects, tasks, knowledge documents, governed AI agents, and repeatable business workflows.',
    href: '/solutions/business-automation',
  },
];

const ARCHITECTURE_LAYERS = [
  {
    title: 'Multi-Tenant Workspace Core',
    description:
      'Every workspace isolates business profiles, brand kits, knowledge docs, projects, and AI conversations with explicit Owner, Admin, Manager, Editor, and Viewer role boundaries.',
  },
  {
    title: '28 Studios on 8 Reusable Templates',
    description:
      'Consistent ergonomics across Conversational, Creative Generation, Editorial, Builder, Research Intelligence, Campaign Marketing, Workflow, and Business Management workspaces.',
  },
  {
    title: 'Shared Brand & Knowledge Grounding',
    description:
      'Store visual palette tokens, voice guidelines, and versioned company documents once so downstream studios reference the same source of truth.',
  },
  {
    title: 'Transparent Staged Rollout',
    description:
      'Frontend workspaces and interactive previews are developed and verified systematically alongside clear indicators of backend and provider readiness.',
  },
];

export default function PlatformPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            AI Platform Overview
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text max-w-4xl">
            A unified workspace architecture from discovery to automated execution.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            AEO Nexus organizes AI-assisted creation, research, business operations, autonomous
            agents, and developer workflows around one shared workspace model.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Explore All 28 Studios
            </Link>
            <Link href="/features" className={buttonVariants({ variant: 'outline', size: 'md' })}>
              Inspect Core Features
            </Link>
          </div>
        </div>
      </section>

      {/* Operating Lifecycle */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
            Four connected stages of workspace execution
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted">
            Research findings inform strategic plans, which drive web and content builds, tracked
            through projects and governed workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LIFECYCLE_STAGES.map((stage) => (
            <Card key={stage.step} interactive className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <span className="inline-flex items-center justify-center rounded-lg bg-nexus-light-teal px-2.5 py-1 text-xs font-mono font-bold text-nexus-primary">
                  {stage.step}
                </span>
                <h3 className="text-base font-semibold text-nexus-text">{stage.name}</h3>
                <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">
                  {stage.summary}
                </p>
              </div>
              <Link
                href={stage.href}
                className="text-xs font-semibold text-nexus-primary hover:underline"
              >
                Explore capability →
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Five Studio Pillars Breakdown */}
      <section className="border-y border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="secondary" size="sm">
                Five Canonical Pillars
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
                How the 28 AI Studios are structured
              </h2>
            </div>
            <Link href="/studios" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Open Full Directory
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STUDIO_PILLARS.map((pillar) => {
              const studios = ALL_STUDIOS.filter((s) => s.pillar === pillar);
              return (
                <Card key={pillar} className="p-5 space-y-3 bg-nexus-bg">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-nexus-text">{pillar}</h3>
                    <Badge variant="primary" size="sm">
                      {studios.length}
                    </Badge>
                  </div>
                  <ul className="space-y-1 text-xs text-nexus-muted">
                    {studios.map((studio) => (
                      <li key={studio.id}>
                        <Link
                          href={studio.route}
                          className="hover:text-nexus-primary transition-colors"
                        >
                          {studio.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture Layers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
          Architectural Foundations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <Card key={layer.title} className="p-6 space-y-2">
              <h3 className="text-base font-semibold text-nexus-text">{layer.title}</h3>
              <p className="text-sm text-nexus-muted leading-relaxed">{layer.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <CtaBand
        badge="Next Step"
        title="See how each studio fits your team's workflows"
        description="Filter all 28 studios by pillar or review our security and pricing documentation."
        primaryLabel="Browse 28 Studios"
        primaryHref="/studios"
        secondaryLabel="Security Overview"
        secondaryHref="/security"
      />
    </PublicPageShell>
  );
}
