'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  KPIStatCard,
  Notification,
  Progress,
  SkeletonCard,
  buttonVariants,
} from '@aeo-nexus/ui';
import { AdminShell } from '../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../components/common/preview-state-bar';
import { useAdminPreview } from '../context/admin-preview-context';
import {
  FIXTURE_PILLAR_USAGE_CHART,
  FIXTURE_REGISTRATION_SERIES,
} from '../fixtures/admin-fixtures';
import {
  ArrowRightIcon,
  DashboardIcon,
  FileTextIcon,
  LifeBuoyIcon,
} from '../components/common/admin-icons';

export default function AdminDashboardPage() {
  const {
    viewMode,
    setViewMode,
    customers,
    agencies,
    projects,
    subscriptions,
    tickets,
    contentItems,
    auditRecords,
  } = useAdminPreview();

  const activeSubs = subscriptions.filter((s) => s.status === 'ACTIVE_PREVIEW').length;
  const openTickets = tickets.filter((t) => t.status !== 'RESOLVED');
  const draftContent = contentItems.filter((c) => c.status === 'DRAFT');
  const maxReg = Math.max(...FIXTURE_REGISTRATION_SERIES.map((d) => d.customers));

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Platform Administration Dashboard
              </h1>
              <Badge variant="primary" size="sm">
                Governance Plane Preview
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Monitor customer accounts, agency partners, studio adoption, subscriptions, support
              queues, and platform events.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/customers" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              Customer Directory
            </Link>
            <Link href="/support" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Support Queue ({openTickets.length})
            </Link>
            <Link href="/activity" className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
              Audit Activity
            </Link>
          </div>
        </div>

        <AdminPreviewStateBar label="Admin Dashboard" />

        <Notification variant="info" title="Preview Data Disclosure — Isolated Governance Plane">
          All counts, charts, registrations, and platform events below are deterministic local
          fixtures. Platform administration remains isolated from customer private content; live
          telemetry connects after backend integration.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated platform telemetry error">
            Preview of the recoverable error banner displayed when admin metrics cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={DashboardIcon}
            title="No platform activity recorded yet"
            description="Customer registrations, agency verifications, and studio telemetry will populate here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            {/* Top Platform KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPIStatCard
                label="Total Customers (Sample)"
                value={customers.length}
                delta={`${customers.filter((c) => c.status === 'ACTIVE').length} active`}
                trend="up"
                helperText="Individual, Team & Enterprise"
              />
              <KPIStatCard
                label="Registered Agencies"
                value={agencies.length}
                delta={`${agencies.filter((a) => a.status === 'PENDING_VERIFICATION').length} pending`}
                trend="neutral"
                helperText="Multi-client agency partners"
              />
              <KPIStatCard
                label="Platform Projects"
                value={projects.length}
                delta={`${projects.filter((p) => p.status === 'ACTIVE').length} active`}
                trend="up"
                helperText="Across direct & agency tenants"
              />
              <KPIStatCard
                label="Active Subscriptions (Preview)"
                value={activeSubs}
                delta={`${subscriptions.length} total records`}
                trend="neutral"
                helperText="Illustrative billing state (Stripe off)"
              />
            </div>

            {/* Illustrative Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Registration Growth Bar Chart */}
              <Card className="lg:col-span-7">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">
                      Tenant Registration Trend (Illustrative Fixture)
                    </CardTitle>
                    <CardDescription>
                      6-month sample growth across customer and agency accounts.
                    </CardDescription>
                  </div>
                  <Badge variant="outline" size="sm">
                    Sample Chart
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div
                    className="grid grid-cols-6 gap-3 items-end h-48 pt-4"
                    role="img"
                    aria-label="Illustrative 6-month customer and agency registration bar chart"
                  >
                    {FIXTURE_REGISTRATION_SERIES.map((point) => {
                      const heightPct = Math.max(12, Math.round((point.customers / maxReg) * 100));
                      return (
                        <div key={point.label} className="flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[11px] font-mono text-nexus-muted tabular-nums">
                            {point.customers}
                          </span>
                          <div className="w-full max-w-[44px] flex-1 flex items-end">
                            <div
                              className="w-full rounded-t-lg bg-nexus-primary/85 transition-all"
                              style={{ height: `${heightPct}%` }}
                              title={`${point.label}: ${point.customers} customers, ${point.agencies} agencies (sample)`}
                            />
                          </div>
                          <span className="text-xs font-medium text-nexus-text">{point.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Studio Usage by Pillar */}
              <Card className="lg:col-span-5">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">Studio Usage by Pillar (Sample)</CardTitle>
                    <CardDescription>Illustrative 30-day studio activity share.</CardDescription>
                  </div>
                  <Link
                    href="/studios"
                    className="text-xs font-medium text-nexus-primary hover:underline"
                  >
                    28 Studios
                  </Link>
                </CardHeader>
                <CardContent className="space-y-3.5">
                  {FIXTURE_PILLAR_USAGE_CHART.map((row) => (
                    <div key={row.pillar} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-nexus-text">{row.pillar}</span>
                        <span className="text-nexus-muted tabular-nums">
                          {row.sampleRuns.toLocaleString()} runs ({row.sharePct}%)
                        </span>
                      </div>
                      <Progress value={row.sharePct} max={100} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Pending Support & Content Moderation + Recent Registrations & Events */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Recent Registrations */}
              <Card className="lg:col-span-6">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">Recent Registrations</CardTitle>
                    <CardDescription>Newest customer preview accounts.</CardDescription>
                  </div>
                  <Link
                    href="/customers"
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    All Customers <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </CardHeader>
                <CardContent className="divide-y divide-nexus-border">
                  {customers.slice(0, 4).map((c) => (
                    <div
                      key={c.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/customers/${c.id}`}
                          className="text-sm font-semibold text-nexus-text hover:text-nexus-primary transition-colors block truncate"
                        >
                          {c.organization}
                        </Link>
                        <p className="text-xs text-nexus-muted truncate">
                          {c.name} • {c.accountType} • {c.registeredAt}
                        </p>
                      </div>
                      <Badge
                        variant={
                          c.status === 'ACTIVE'
                            ? 'success'
                            : c.status === 'TRIAL'
                              ? 'accent'
                              : 'danger'
                        }
                        size="sm"
                      >
                        {c.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Operations Queues & Platform Events */}
              <div className="lg:col-span-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-nexus-text">
                          <LifeBuoyIcon className="w-4 h-4 text-nexus-primary" />
                          Pending Support
                        </span>
                        <Badge variant="warning" size="sm">
                          {openTickets.length} Open
                        </Badge>
                      </div>
                      <p className="text-xs text-nexus-muted">
                        {tickets.filter((t) => t.priority === 'URGENT' && t.status !== 'RESOLVED').length}{' '}
                        urgent agency/tenant ticket(s) awaiting triage.
                      </p>
                      <Link
                        href="/support"
                        className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
                      >
                        Open Support Desk
                      </Link>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-nexus-text">
                          <FileTextIcon className="w-4 h-4 text-nexus-primary" />
                          Content Queue
                        </span>
                        <Badge variant="accent" size="sm">
                          {draftContent.length} Draft
                        </Badge>
                      </div>
                      <p className="text-xs text-nexus-muted">
                        {contentItems.filter((c) => c.status === 'PUBLISHED_PREVIEW').length} published
                        preview guides, {draftContent.length} awaiting review.
                      </p>
                      <Link
                        href="/content"
                        className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
                      >
                        Manage Content
                      </Link>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader className="pb-2 flex flex-row items-center justify-between gap-2">
                    <CardTitle className="text-sm">Recent Platform Events (Fixture Audit)</CardTitle>
                    <Link
                      href="/activity"
                      className="text-xs font-medium text-nexus-primary hover:underline"
                    >
                      View All
                    </Link>
                  </CardHeader>
                  <CardContent className="divide-y divide-nexus-border">
                    {auditRecords.slice(0, 3).map((ev) => (
                      <div key={ev.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs text-nexus-text truncate">
                            <span className="font-semibold">{ev.actor}</span> — {ev.action}
                          </p>
                          <p className="text-[11px] text-nexus-muted truncate">
                            {ev.target} • {ev.timestamp}
                          </p>
                        </div>
                        <Badge
                          variant={
                            ev.status === 'SUCCESS'
                              ? 'success'
                              : ev.status === 'WARNING'
                                ? 'warning'
                                : 'danger'
                          }
                          size="sm"
                        >
                          {ev.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
