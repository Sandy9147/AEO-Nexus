import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';
import { SOLUTION_BLUEPRINTS } from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Solutions & Use Cases',
  description:
    'Discover AEO Nexus solutions for AI agents, AI workflows, business automation, content and marketing, research and productivity, SEO and AEO, and key industries.',
};

export default function SolutionsPage() {
  const capabilities = SOLUTION_BLUEPRINTS.filter((s) => s.group === 'capability');
  const industries = SOLUTION_BLUEPRINTS.filter((s) => s.group === 'industry');

  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-4">
          <Badge variant="primary" size="sm">
            Solutions
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text max-w-4xl">
            Structured solutions by capability and industry.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Explore how AEO Nexus connects studios, workspace governance, and lifecycle modules for
            specific operational domains and business models.
          </p>
        </div>
      </section>

      {/* Capability Solutions */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-1.5">
          <Badge variant="secondary" size="sm">
            Product & Capability Solutions
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
            Core Operating Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((sol) => (
            <Card key={sol.slug} interactive className="p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <Badge variant="primary" size="sm">
                  {sol.badge}
                </Badge>
                <h3 className="text-lg font-semibold text-nexus-text">{sol.name}</h3>
                <p className="text-sm text-nexus-muted leading-relaxed">{sol.tagline}</p>
              </div>
              <Link
                href={`/solutions/${sol.slug}`}
                className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
              >
                Explore {sol.name}
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Industry Blueprints + Agency */}
      <section className="border-t border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="space-y-1.5">
            <Badge variant="outline" size="sm">
              Industry & Partner Blueprints
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Tailored for your operating model
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((sol) => (
              <Card key={sol.slug} interactive className="p-6 bg-nexus-bg flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-nexus-text">{sol.name}</h3>
                  <p className="text-sm text-nexus-muted leading-relaxed">{sol.tagline}</p>
                </div>
                <div>
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    View Blueprint
                  </Link>
                </div>
              </Card>
            ))}

            <Card interactive className="p-6 bg-nexus-light-teal/60 border-nexus-secondary md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <Badge variant="primary" size="sm">
                  Dedicated Partner Portal
                </Badge>
                <h3 className="text-lg font-semibold text-nexus-text">Agency & Partner OS</h3>
                <p className="text-sm text-nexus-muted leading-relaxed">
                  Dedicated multi-client workspace management, role governance, and consolidated
                  operations designed for digital agencies and consultancies.
                </p>
              </div>
              <Link href="/agency" className={buttonVariants({ variant: 'primary', size: 'md', className: 'shrink-0' })}>
                Explore Agency OS
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <CtaBand
        badge="28 Studios"
        title="Inspect every studio behind these solutions"
        description="Search the full canonical 28-studio directory to see exact capabilities and rollout status."
        primaryLabel="Browse 28 Studios"
        primaryHref="/studios"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </PublicPageShell>
  );
}
