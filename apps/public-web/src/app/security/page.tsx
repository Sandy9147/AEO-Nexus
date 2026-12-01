import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: 'Security Overview',
  description:
    'Transparent overview of AEO Nexus architectural security controls, workspace RBAC, authentication design, and current certification status.',
};

const SECURITY_CONTROLS = [
  {
    title: 'Multi-Tenant Workspace Isolation',
    description:
      'Workspace-scoped routes verify membership against the route workspace identifier and reject mismatched workspace headers to prevent cross-tenant access.',
  },
  {
    title: 'Role-Based Access Control (RBAC)',
    description:
      'Workspace actions enforce canonical role tiers (Owner, Admin, Manager, Editor, Viewer) so read-only viewers cannot mutate resources and administrative settings remain restricted.',
  },
  {
    title: 'Authentication & Session Architecture',
    description:
      'Designed around short-lived JWT access tokens, hashed refresh tokens with session revocation support, bcrypt password hashing, and TOTP multi-factor authentication support.',
  },
  {
    title: 'Input Validation & Rate-Limit Design',
    description:
      'API endpoints validate incoming request schemas at runtime, return sanitized error structures without stack traces, and enforce sliding-window rate limiting on auth and AI routes.',
  },
  {
    title: 'Secret & Provider Hygiene',
    description:
      'External provider credentials are configured through validated server environment variables and transmitted via request headers rather than query strings.',
  },
  {
    title: 'Human-in-the-Loop Agent Approvals',
    description:
      'AI agent workflows are structured to log tool steps and pause sensitive actions for explicit manager or admin review.',
  },
];

export default function SecurityPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Trust & Security Architecture
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Security engineered with transparency—never exaggerated claims.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            We document the concrete security controls built into the AEO Nexus platform architecture
            and clearly distinguish implemented controls from future compliance milestones.
          </p>
          <Notification variant="warning" title="Certification Status Disclosure">
            AEO Nexus does <strong>not</strong> currently hold or claim SOC 2, ISO 27001, HIPAA, or
            PCI-DSS third-party certifications. Formal external audits are planned prior to general
            enterprise launch.
          </Notification>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
          Core Architectural Security Controls
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECURITY_CONTROLS.map((ctrl) => (
            <Card key={ctrl.title} className="p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-nexus-text">{ctrl.title}</h3>
              <p className="text-sm text-nexus-muted leading-relaxed">{ctrl.description}</p>
            </Card>
          ))}
        </div>

        <Card className="p-6 bg-nexus-bg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-nexus-text">
              Review Draft Legal Policies
            </h3>
            <p className="text-xs text-nexus-muted">
              Inspect our draft Privacy Policy, Terms of Service, and Cookie Policy placeholders.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/legal/privacy"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Privacy (Draft)
            </Link>
            <Link
              href="/legal/terms"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Terms (Draft)
            </Link>
            <Link
              href="/legal/cookies"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Cookies (Draft)
            </Link>
          </div>
        </Card>
      </section>

      <CtaBand
        badge="Security Questions"
        title="Need additional architectural details?"
        description="Contact our team with specific security architecture or workspace isolation questions."
        primaryLabel="Contact Team"
        primaryHref="/contact"
        secondaryLabel="Read Documentation"
        secondaryHref="/docs"
      />
    </PublicPageShell>
  );
}
