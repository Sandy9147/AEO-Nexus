import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';
import { DOC_TRACKS } from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Documentation & Getting Started',
  description:
    'Getting-started guide, 28-studio taxonomy overview, and workspace role-based access documentation for AEO Nexus.',
};

export default function DocsPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Documentation
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            AEO Nexus Documentation & Getting Started
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Understand how workspaces, the canonical 28-studio architecture, and role-based access
            controls work together across the AEO Nexus platform.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              Browse 28 Studios
            </Link>
            <Link href="/security" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Security Overview
            </Link>
            <Link href="/faq" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              FAQ
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        {DOC_TRACKS.map((track, idx) => (
          <Card key={track.id} className="p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-nexus-light-teal text-xs font-mono font-bold text-nexus-primary">
                  0{idx + 1}
                </span>
                <h2 className="text-xl font-bold text-nexus-text">{track.title}</h2>
              </div>
              <Badge variant="secondary" size="sm">
                {track.badge}
              </Badge>
            </div>

            <p className="text-sm text-nexus-muted leading-relaxed">{track.description}</p>

            <ol className="space-y-2.5 pt-2">
              {track.steps.map((step, sIdx) => (
                <li
                  key={sIdx}
                  className="rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-xs sm:text-sm text-nexus-text flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-semibold text-nexus-primary shrink-0 mt-0.5">
                    {sIdx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </section>

      <CtaBand
        badge="Need Guidance?"
        title="Have an architecture or onboarding question?"
        description="Visit our Help & Support hub or reach out via the Contact page."
        primaryLabel="Help & Support"
        primaryHref="/support"
        secondaryLabel="Contact Team"
        secondaryHref="/contact"
      />
    </PublicPageShell>
  );
}
