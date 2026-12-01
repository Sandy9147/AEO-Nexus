import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';

export const metadata: Metadata = {
  title: 'Terms of Service (Draft)',
  description:
    'Draft terms of service placeholder for AEO Nexus pending formal legal counsel review.',
};

export default function TermsOfServicePage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <Badge variant="warning" size="sm">
            Draft Legal Placeholder
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
            Terms of Service
          </h1>
          <p className="text-sm text-nexus-muted">
            Status: Draft Placeholder — Subject to formal legal review before commercial launch.
          </p>
          <Notification variant="warning" title="Draft Terms Notice">
            These terms are a structural placeholder provided for frontend completeness. Final
            binding Terms of Service will be published upon formal legal review and commercial
            release.
          </Notification>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-6 sm:p-10 space-y-8 text-sm text-nexus-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">1. Preview Evaluation Scope</h2>
            <p>
              This public website and any linked frontend preview workspaces are provided to
              communicate AEO Nexus&apos;s architecture and user experience. Features labeled as
              Preview or Roadmap are subject to change before general availability.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">
              2. Account & Role Responsibility
            </h2>
            <p>
              Workspace owners and administrators are responsible for managing member invitations,
              assigning least-privilege workspace roles, and maintaining credential hygiene for
              their accounts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">
              3. Acceptable Use & Rate Governance
            </h2>
            <p>
              Users may not attempt to bypass workspace boundaries, circumvent API rate limits,
              probe unauthorized tenant resources, or misuse platform endpoints.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">
              4. Pricing & Billing Availability
            </h2>
            <p>
              No commercial billing, subscription commitments, or payment processing terms are
              active on this site today. Final commercial terms will accompany finalized pricing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">5. Questions</h2>
            <p>
              For inquiries regarding upcoming commercial terms, please visit our{' '}
              <Link href="/contact" className="text-nexus-primary font-medium hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </Card>
      </section>
    </PublicPageShell>
  );
}
