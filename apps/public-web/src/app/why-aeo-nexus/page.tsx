import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Badge,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  buttonVariants,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: 'Why AEO Nexus',
  description:
    'Understand how AEO Nexus replaces disconnected AI tools and spreadsheets with one governed, context-aware business operating system.',
};

const COMPARISON_ROWS = [
  {
    dimension: 'Business & Brand Context',
    fragmented: 'Re-pasted manually into every prompt window and tool.',
    nexus: 'Stored once in your Workspace Business Profile, Brand Kit, and Knowledge Base.',
  },
  {
    dimension: 'Workspace Ergonomics',
    fragmented: 'Generic chat boxes forced onto writing, research, planning, and ops tasks.',
    nexus: '28 canonical AI studios built across 8 task-specific workspace templates.',
  },
  {
    dimension: 'Access & Governance',
    fragmented: 'Shared logins or isolated per-app permissions with no unified audit view.',
    nexus: 'Multi-tenant workspaces with Owner, Admin, Manager, Editor, and Viewer RBAC.',
  },
  {
    dimension: 'Search & AI Discovery',
    fragmented: 'Disconnected SEO spreadsheets detached from website pages and copy.',
    nexus: 'Integrated Discover, SEO & AEO Intelligence, Plan, and Website Builder lifecycle.',
  },
  {
    dimension: 'Agency & Enterprise Scale',
    fragmented: 'Duplicate accounts and messy browser profiles across client organizations.',
    nexus: 'Dedicated portal separation for Customer, Agency, Admin, and Superadmin roles.',
  },
];

const DIFFERENTIATORS = [
  {
    title: 'Built Around Workspaces, Not One-Off Prompts',
    description:
      'Workspaces act as the durable container for business identity, team roles, projects, assets, and studio outputs.',
  },
  {
    title: 'Honest, Inspectable Engineering',
    description:
      'Every studio explicitly communicates whether it is an interactive preview or a roadmap wave—never disguising unbuilt backends as live magic.',
  },
  {
    title: 'Consistent Design System Everywhere',
    description:
      'Shared tokens, accessible keyboard navigation, and calm visual hierarchy reduce cognitive fatigue across every tool.',
  },
];

export default function WhyAeoNexusPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Why AEO Nexus
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Replace tool sprawl with one structured AI operating system.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Point AI apps optimize isolated prompts. AEO Nexus is designed around the complete
            operating loop—from company context and research to planning, creation, and governed
            execution.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Explore All 28 Studios
            </Link>
            <Link href="/platform" className={buttonVariants({ variant: 'outline', size: 'md' })}>
              Platform Architecture
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
            Fragmented AI Stack vs. AEO Nexus Architecture
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted">
            A structural comparison of how context, governance, and daily workflows behave.
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Dimension</TableHead>
              <TableHead>Fragmented Point Tools</TableHead>
              <TableHead>AEO Nexus Operating System</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPARISON_ROWS.map((row) => (
              <TableRow key={row.dimension}>
                <TableCell className="font-semibold text-nexus-text whitespace-nowrap">
                  {row.dimension}
                </TableCell>
                <TableCell className="text-nexus-muted">{row.fragmented}</TableCell>
                <TableCell className="text-nexus-text font-medium">{row.nexus}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section className="border-t border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
            Three pillars of long-term operational trust
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((item) => (
              <Card key={item.title} className="p-6 space-y-2.5 bg-nexus-bg">
                <h3 className="text-base font-semibold text-nexus-text">{item.title}</h3>
                <p className="text-sm text-nexus-muted leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        badge="Evaluate"
        title="Ready to inspect the platform in detail?"
        description="Browse the 28-studio catalog or reach out to discuss your organization's workflow needs."
        primaryLabel="View 28 Studios"
        primaryHref="/studios"
        secondaryLabel="Contact Team"
        secondaryHref="/contact"
      />
    </PublicPageShell>
  );
}
