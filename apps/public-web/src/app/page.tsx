import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ALL_STUDIOS,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  STUDIO_PILLARS,
  StudioIcon,
  buttonVariants,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../components/marketing/page-shell';
import { CtaBand } from '../components/marketing/cta-band';
import { FaqAccordion } from '../components/marketing/faq-accordion';
import { FAQ_ITEMS, SOLUTION_BLUEPRINTS } from '../fixtures/public-content';

export const metadata: Metadata = {
  title: 'AEO Nexus — Unified AI Business Operating System',
  description:
    'Unify 28 purpose-built AI studios, business workflows, autonomous agents, projects, knowledge workspaces, and Answer Engine Optimization in one operating system.',
};

const FEATURED_SLUGS = [
  'ai-chat',
  'ai-writing',
  'ai-research',
  'seo-aeo',
  'business-os',
  'ai-agents',
];

export default function HomePage() {
  const previewStudiosCount = ALL_STUDIOS.filter((s) => s.status === 'preview').length;
  const plannedStudiosCount = ALL_STUDIOS.filter((s) => s.status === 'planned').length;
  const featuredStudios = FEATURED_SLUGS.map((slug) =>
    ALL_STUDIOS.find((s) => s.slug === slug),
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const capabilitySolutions = SOLUTION_BLUEPRINTS.filter((s) => s.group === 'capability');

  return (
    <PublicPageShell>
      {/* Hero Section */}
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" dot>
                  28 Canonical AI Studios
                </Badge>
                <Badge variant="outline">Multi-Tenant Business OS</Badge>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text leading-[1.12]">
                One operating system for AI studios, workflows, agents, and answer-engine growth.
              </h1>

              <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-2xl">
                AEO Nexus brings business context, brand identity, projects, knowledge, and 28
                purpose-built AI studios into one governed workspace—replacing scattered prompt tabs
                with structured execution.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/studios"
                  className={buttonVariants({ variant: 'primary', size: 'lg' })}
                >
                  Explore All 28 Studios
                </Link>
                <Link
                  href="/platform"
                  className={buttonVariants({ variant: 'outline', size: 'lg' })}
                >
                  Explore Platform Architecture
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-nexus-border max-w-xl">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-nexus-text tabular-nums">
                    {ALL_STUDIOS.length}
                  </p>
                  <p className="text-xs text-nexus-muted mt-0.5">Canonical AI Studios</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-nexus-primary tabular-nums">
                    {previewStudiosCount}
                  </p>
                  <p className="text-xs text-nexus-muted mt-0.5">MVP Preview Interfaces</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-nexus-text tabular-nums">5</p>
                  <p className="text-xs text-nexus-muted mt-0.5">Dedicated Web Portals</p>
                </div>
              </div>
            </div>

            {/* Clean Interface Architecture Preview Card */}
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-nexus-border bg-nexus-bg shadow-modal">
                <div className="px-4 py-3 border-b border-nexus-border bg-nexus-surface flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-nexus-primary" aria-hidden="true" />
                    <span className="text-xs font-semibold text-nexus-text">
                      Workspace Architecture Preview
                    </span>
                  </div>
                  <Badge variant="outline" size="sm">
                    Frontend Spec
                  </Badge>
                </div>

                <div className="p-5 space-y-4">
                  <div className="rounded-xl border border-nexus-border bg-nexus-surface p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-nexus-text">Five Studio Pillars</span>
                      <span className="text-nexus-muted">28 Studios Total</span>
                    </div>
                    <div className="space-y-2">
                      {STUDIO_PILLARS.map((pillar) => {
                        const count = ALL_STUDIOS.filter((s) => s.pillar === pillar).length;
                        const pct = Math.round((count / ALL_STUDIOS.length) * 100);
                        return (
                          <div key={pillar} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-nexus-text font-medium">{pillar}</span>
                              <span className="text-nexus-muted tabular-nums">{count} studios</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-nexus-border overflow-hidden">
                              <div
                                className="h-full rounded-full bg-nexus-primary"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-nexus-border bg-nexus-surface p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
                        Lifecycle
                      </p>
                      <p className="text-xs font-semibold text-nexus-text mt-1">
                        Discover → Plan → Build → Operate
                      </p>
                    </div>
                    <div className="rounded-xl border border-nexus-border bg-nexus-surface p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
                        Governance
                      </p>
                      <p className="text-xs font-semibold text-nexus-text mt-1">
                        Role-Based Workspace Isolation
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] text-nexus-muted leading-relaxed">
                    Honest release visibility: {previewStudiosCount} studios are currently in
                    interactive MVP Preview and {plannedStudiosCount} are in Roadmap architecture.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Six Core Capability Solutions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="secondary" size="sm">
              Core Capabilities
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Designed for end-to-end business execution
            </h2>
            <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
              Every capability connects to the same workspace context—business profile, brand
              guidelines, assets, and member permissions.
            </p>
          </div>
          <Link href="/solutions" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            View All Solutions
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilitySolutions.map((sol) => (
            <Card key={sol.slug} interactive className="flex flex-col justify-between">
              <CardHeader>
                <div className="mb-1">
                  <Badge variant="primary" size="sm">
                    {sol.badge}
                  </Badge>
                </div>
                <CardTitle>{sol.name}</CardTitle>
                <CardDescription>{sol.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                <ul className="space-y-1.5 text-xs text-nexus-muted">
                  {sol.intendedCapabilities.slice(0, 3).map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-nexus-success font-bold mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/solutions/${sol.slug}`}
                  className={buttonVariants({ variant: 'secondary', size: 'sm', className: 'w-full' })}
                >
                  Explore {sol.name}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Studios Preview */}
      <section className="border-y border-nexus-border bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="primary" size="sm">
                Canonical Studio Directory
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
                Purpose-built workspaces across five pillars
              </h2>
              <p className="text-sm sm:text-base text-nexus-muted">
                Browse featured studios below or filter the full 28-studio catalog by pillar,
                keyword, and rollout stage.
              </p>
            </div>
            <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              Browse All 28 Studios
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredStudios.map((studio) => (
              <Card key={studio.id} interactive className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
                      {studio.pillar}
                    </span>
                    <Badge variant={studio.status === 'preview' ? 'warning' : 'outline'} size="sm">
                      {studio.status === 'preview' ? 'MVP Preview' : 'Roadmap'}
                    </Badge>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0">
                      <StudioIcon name={studio.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-nexus-text">{studio.name}</h3>
                      <p className="text-xs text-nexus-muted mt-0.5 line-clamp-2">
                        {studio.tagline}
                      </p>
                    </div>
                  </div>
                </div>
                <Link
                  href={studio.route}
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
                >
                  View Studio Overview
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why AEO Nexus Snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <Badge variant="secondary" size="sm">
              Why AEO Nexus
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Built for teams that value clarity over AI hype
            </h2>
            <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
              We focus on durable workspace architecture: clean tenant separation, role-based access
              controls, structured studio ergonomics, and transparent engineering milestones.
            </p>
            <div className="pt-2">
              <Link
                href="/why-aeo-nexus"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                Read the Full Comparison
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Shared Workspace Context',
                body: 'Business profiles, brand tokens, and versioned knowledge documents stay anchored to one tenant instead of being re-pasted into every prompt.',
              },
              {
                title: 'Role-Enforced Governance',
                body: 'Distinct Owner, Admin, Manager, Editor, and Viewer permissions control configuration changes, approvals, and workspace mutations.',
              },
              {
                title: 'Dedicated Portal Separation',
                body: 'Separate surfaces for Customer Workspaces, Agency Partners, Operations Admins, Superadmins, and Mobile keep responsibilities clean.',
              },
              {
                title: 'Transparent Release Status',
                body: 'Every studio and capability clearly distinguishes interactive MVP previews from planned roadmap milestones.',
              },
            ].map((item) => (
              <Card key={item.title} className="p-5 space-y-2">
                <h3 className="text-sm font-semibold text-nexus-text">{item.title}</h3>
                <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">{item.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions Preview */}
      <section className="border-t border-nexus-border bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="outline" size="sm">
                FAQ
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
                Common questions about AEO Nexus
              </h2>
            </div>
            <Link href="/faq" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              View All FAQs
            </Link>
          </div>

          <FaqAccordion items={FAQ_ITEMS.slice(0, 4)} />
        </div>
      </section>

      <CtaBand
        badge="Get Started"
        title="Ready to explore the AEO Nexus workspace architecture?"
        description="Browse all 28 canonical AI studios, review our documentation, or connect with our team to discuss upcoming workspace and agency rollouts."
        primaryLabel="Explore 28 Studios"
        primaryHref="/studios"
        secondaryLabel="Contact Team"
        secondaryHref="/contact"
      />
    </PublicPageShell>
  );
}
