import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { FaqAccordion } from '../../components/marketing/faq-accordion';
import { CtaBand } from '../../components/marketing/cta-band';
import { FAQ_ITEMS } from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about the AEO Nexus platform, all 28 AI studios, pricing status, credit architecture, and security controls.',
};

export default function FaqPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-4">
          <Badge variant="primary" size="sm">
            FAQ
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-nexus-muted leading-relaxed max-w-2xl">
            Clear, direct answers on AEO Nexus capabilities, the 28-studio rollout model, planned
            credits, and current architectural boundaries.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/docs" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Read Documentation
            </Link>
            <Link href="/support" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Help & Support
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <FaqAccordion items={FAQ_ITEMS} showCategoryFilter />
      </section>

      <CtaBand
        badge="Still Have Questions?"
        title="Talk directly with the AEO Nexus team"
        description="Send us your questions on workspaces, studio architecture, or multi-client agency rollouts."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Browse 28 Studios"
        secondaryHref="/studios"
      />
    </PublicPageShell>
  );
}
