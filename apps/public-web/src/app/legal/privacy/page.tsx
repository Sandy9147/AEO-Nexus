import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';

export const metadata: Metadata = {
  title: 'Privacy Policy (Draft)',
  description:
    'Draft privacy policy placeholder for AEO Nexus pending formal legal counsel review prior to general commercial availability.',
};

export default function PrivacyPolicyPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <Badge variant="warning" size="sm">
            Draft Legal Placeholder
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
            Privacy Policy
          </h1>
          <p className="text-sm text-nexus-muted">
            Status: Draft Placeholder — Subject to formal legal review before general availability.
          </p>
          <Notification variant="warning" title="Not Final Legal Counsel Text">
            This document is a structural draft placeholder created during frontend development. It
            does not constitute finalized legal commitments or regulatory certifications.
          </Notification>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-6 sm:p-10 space-y-8 text-sm text-nexus-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">1. Scope of This Draft</h2>
            <p>
              This placeholder outlines the categories of information AEO Nexus expects to govern
              when workspace services enter live production, including account credentials,
              workspace configuration data, and operational logs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">
              2. Account & Workspace Information
            </h2>
            <p>
              When live workspace registration is enabled, AEO Nexus collects account registration
              details (such as name and email address) and workspace-scoped business or brand
              profiles voluntarily entered by authorized workspace members.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">3. Multi-Tenant Isolation</h2>
            <p>
              Workspace resources—including projects, assets, knowledge documents, and AI
              conversations—are architecturally scoped to individual tenant workspace identifiers
              and gated by role-based membership checks.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">
              4. Browser Storage & Cookies
            </h2>
            <p>
              See our draft{' '}
              <Link href="/legal/cookies" className="text-nexus-primary font-medium hover:underline">
                Cookie Policy
              </Link>{' '}
              for details on theme preferences and authentication cookie mechanics.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">5. Privacy Inquiries</h2>
            <p>
              For questions about planned data handling practices prior to launch, please reach out
              through our{' '}
              <Link href="/contact" className="text-nexus-primary font-medium hover:underline">
                Contact page
              </Link>{' '}
              or review our{' '}
              <Link href="/security" className="text-nexus-primary font-medium hover:underline">
                Security Overview
              </Link>
              .
            </p>
          </section>
        </Card>
      </section>
    </PublicPageShell>
  );
}
