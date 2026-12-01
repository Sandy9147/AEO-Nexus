import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: 'Agency Partner OS',
  description:
    'Explore the planned AEO Nexus Agency Partner Portal architecture for managing multi-client workspaces, role boundaries, and shared studio workflows.',
};

const AGENCY_PILLARS = [
  {
    title: 'Isolated Client Workspaces',
    description:
      'Keep every client brand kit, knowledge base, research dossier, and website project strictly separated inside dedicated tenant boundaries.',
  },
  {
    title: 'Agency Team Role Governance',
    description:
      'Designed around Agency Owner, Agency Admin, Agency Manager, Agency Editor, and Client Reviewer role levels.',
  },
  {
    title: '28-Studio Delivery Toolkit',
    description:
      'Deliver AEO intelligence, copywriting, campaign planning, websites, and automation blueprints from one repeatable interface.',
  },
  {
    title: 'Planned Consolidated Quotas & Branding',
    description:
      'Roadmap architecture includes pooled credit allocation per client workspace and custom white-label presentation controls.',
  },
];

export default function AgencyPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Agency & Partner Portal
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Multi-client AI operations built for modern agencies.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            The AEO Nexus Agency Partner Portal separates client delivery from single-company
            workspaces—giving digital agencies structured governance, repeatable studio workflows,
            and clean tenant isolation.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/contact" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Inquire About Agency Access
            </Link>
            <Link href="/studios" className={buttonVariants({ variant: 'outline', size: 'md' })}>
              Explore All 28 Studios
            </Link>
          </div>
          <Notification variant="info" title="Agency Portal Roadmap Status">
            The Agency Partner Portal frontend is scheduled in our upcoming portal implementation
            stage, followed by dedicated multi-client backend APIs and quota controls.
          </Notification>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AGENCY_PILLARS.map((item) => (
            <Card key={item.title} className="p-6 space-y-2.5">
              <h2 className="text-lg font-semibold text-nexus-text">{item.title}</h2>
              <p className="text-sm text-nexus-muted leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <CtaBand
        badge="Partner With Us"
        title="Planning multi-client AEO and AI studio delivery?"
        description="Review our planned Agency & Enterprise tier structure or send us your agency workflow requirements."
        primaryLabel="Contact Sales"
        primaryHref="/contact"
        secondaryLabel="Pricing Overview"
        secondaryHref="/pricing"
      />
    </PublicPageShell>
  );
}
