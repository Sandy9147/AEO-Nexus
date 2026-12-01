import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Badge,
  Card,
  Notification,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';

export const metadata: Metadata = {
  title: 'Cookie Policy (Draft)',
  description:
    'Draft cookie and browser storage policy placeholder for AEO Nexus.',
};

const STORAGE_ENTRIES = [
  {
    key: 'aeo_nexus_theme',
    mechanism: 'localStorage',
    category: 'Preference',
    purpose: 'Stores your selected Light, Dark, or System color theme preference.',
  },
  {
    key: 'aeo_nexus_refresh_token',
    mechanism: 'HTTP-only Cookie (Auth API)',
    category: 'Strictly Necessary (Authenticated Portals)',
    purpose: 'Used by the authentication service to maintain signed-in portal sessions when live.',
  },
];

export default function CookiePolicyPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <Badge variant="warning" size="sm">
            Draft Legal Placeholder
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
            Cookie & Local Storage Policy
          </h1>
          <p className="text-sm text-nexus-muted">
            Status: Draft Placeholder — Subject to formal legal review before commercial launch.
          </p>
          <Notification variant="warning" title="Draft Policy Disclosure">
            This public website does not load third-party advertising trackers. Final cookie
            disclosures and consent controls will be finalized prior to commercial deployment.
          </Notification>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Card className="p-6 sm:p-8 space-y-6 text-sm text-nexus-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-nexus-text">
              How AEO Nexus Uses Browser Storage
            </h2>
            <p>
              We aim to keep browser storage minimal and functional—focused on theme accessibility
              preferences on the public site and secure session cookies across authenticated
              portals.
            </p>
          </section>

          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Identifier</TableHead>
                <TableHead>Mechanism</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Purpose</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {STORAGE_ENTRIES.map((row) => (
                <TableRow key={row.key}>
                  <TableCell className="font-mono text-xs text-nexus-text">{row.key}</TableCell>
                  <TableCell className="text-xs text-nexus-muted">{row.mechanism}</TableCell>
                  <TableCell className="text-xs text-nexus-text">{row.category}</TableCell>
                  <TableCell className="text-xs text-nexus-muted">{row.purpose}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <p className="text-xs text-nexus-muted">
            Related documents:{' '}
            <Link href="/legal/privacy" className="text-nexus-primary hover:underline">
              Privacy Policy (Draft)
            </Link>{' '}
            ·{' '}
            <Link href="/legal/terms" className="text-nexus-primary hover:underline">
              Terms of Service (Draft)
            </Link>
          </p>
        </Card>
      </section>
    </PublicPageShell>
  );
}
