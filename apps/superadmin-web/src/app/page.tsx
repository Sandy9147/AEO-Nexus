'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ALL_STUDIOS,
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
  SkeletonTable,
  buttonVariants,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../context/superadmin-preview-context';
import {
  FIXTURE_HEALTH_SERVICES,
  FIXTURE_PILLAR_USAGE,
  FIXTURE_REGISTRATION_SERIES,
} from '../fixtures/superadmin-fixtures';
import { GlobeIcon } from '../components/common/superadmin-icons';

export default function SuperAdminOverviewPage() {
  const {
    viewMode,
    setViewMode,
    tenants,
    agencies,
    plans,
    featureFlags,
    tickets,
    activityRecords,
    notifications,
  } = useSuperAdminPreview();

  const totalProjects = tenants.reduce((acc, t) => acc + t.projectCount, 0);
  const totalUsers = tenants.reduce((acc, t) => acc + t.userCount, 0);
  const activeSubscriptions = plans.reduce((acc, p) => acc + p.activeSubscriptionsPreview, 0);
  const totalPillarRuns = FIXTURE_PILLAR_USAGE.reduce((acc, p) => acc + p.runs, 0);
  const maxRegTenants = Math.max(...FIXTURE_REGISTRATION_SERIES.map((d) => d.tenants));
  const pendingAlerts = notifications.filter((n) => !n.read);
  const escalatedCount = tickets.filter((t) => t.escalated && t.status !== 'RESOLVED').length;

  return (
    <SuperAdminShell>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Superadmin Platform Overview
              </h1>
              <Badge variant="primary" size="sm">
                Tier-0 Root Authority (Preview)
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Unified platform-wide governance across tenants, agencies, 28 AI studios, commercial
              tiers, feature rollouts, security, and illustrative system health.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/tenants" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              Manage Tenants
            </Link>
            <Link href="/feature-flags" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Feature Flags ({featureFlags.filter((f) => f.enabled).length}/{featureFlags.length})
            </Link>
            <Link href="/health" className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
              System Health
            </Link>
          </div>
        </div>

        <SuperAdminPreviewStateBar label="Platform Overview" />

        <Notification
          variant="info"
          title="Tier-0 Superadmin Frontend Preview — Illustrative Operational Metrics"
        >
          This interface demonstrates root platform-level authority distinct from standard Admin and
          Agency portals. All tenant metrics, health indicators, usage charts, and audit entries are
          deterministic local fixtures; no backend services or privileged controls are connected.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={6} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated platform telemetry interruption">
            Preview of the alert surface when root platform overview aggregates cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={GlobeIcon}
            title="No platform telemetry records available"
            description="Global tenant, agency, studio, and health summaries will populate here once connected."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            {/* Platform KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <KPIStatCard
                label="Total Tenants"
                value={tenants.length}
                delta={`${tenants.filter((t) => t.status === 'ACTIVE').length} active`}
                trend="up"
                helperText="Cross-region fixture partitions"
              />
              <KPIStatCard
                label="Global Users"
                value={totalUsers}
                delta="Across 6 tenants"
                trend="up"
                helperText="Customer & agency seats"
              />
              <KPIStatCard
                label="Agency Partners"
                value={agencies.length}
                delta={`${agencies.filter((a) => a.verified).length} verified`}
                trend="up"
                helperText="Multi-tenant partners"
              />
              <KPIStatCard
                label="Platform Projects"
                value={totalProjects}
                delta={`${ALL_STUDIOS.length} Studios`}
                trend="neutral"
                helperText="Canonical 5-pillar catalog"
              />
              <KPIStatCard
                label="Active Preview Plans"
                value={activeSubscriptions}
                delta="Pricing TBD"
                trend="neutral"
                helperText="Illustrative — no live billing"
              />
            </div>

            {/* Charts Row: Registrations + 5-Pillar Studio Usage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-6">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">
                      New Tenant &amp; Agency Registrations (Sample)
                    </CardTitle>
                    <Badge variant="outline" size="sm">
                      6-Month Fixture
                    </Badge>
                  </div>
                  <CardDescription>
                    Cumulative monthly tenant and agency partner onboarding trajectory.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div
                    className="grid grid-cols-6 gap-3 items-end h-44 pt-4"
                    role="img"
                    aria-label="Bar chart showing monthly tenant and agency registrations from March to August"
                  >
                    {FIXTURE_REGISTRATION_SERIES.map((pt) => {
                      const pct = Math.round((pt.tenants / maxRegTenants) * 100);
                      return (
                        <div key={pt.month} className="flex flex-col items-center gap-1.5 h-full justify-end">
                          <span className="text-[11px] font-semibold text-nexus-text tabular-nums">
                            {pt.tenants}
                          </span>
                          <div className="w-full max-w-[36px] bg-nexus-primary-muted rounded-t-lg overflow-hidden flex items-end h-28">
                            <div
                              className="w-full bg-nexus-primary rounded-t-lg transition-all"
                              style={{ height: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-nexus-muted">{pt.month}</span>
                          <span className="text-[10px] text-nexus-primary font-medium">
                            {pt.agencies} ag.
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-6">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">
                      Studio Usage Across 5 Pillars (Illustrative)
                    </CardTitle>
                    <Badge variant="outline" size="sm">
                      {totalPillarRuns.toLocaleString()} runs
                    </Badge>
                  </div>
                  <CardDescription>
                    Illustrative 30-day workspace runs grouped by canonical studio pillar.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3.5">
                  {FIXTURE_PILLAR_USAGE.map((row) => (
                    <div key={row.pillar} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-nexus-text">{row.pillar}</span>
                        <span className="text-nexus-muted tabular-nums">
                          {row.runs.toLocaleString()} runs ({row.sharePct}%)
                        </span>
                      </div>
                      <Progress value={row.sharePct} max={40} />
                    </div>
                  ))}
                  <div className="pt-2 flex justify-end">
                    <Link
                      href="/studios"
                      className="text-xs font-medium text-nexus-primary hover:underline"
                    >
                      Open 28-Studio Platform Registry →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System Health Summary + Pending Operational Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-7">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">
                      System Health Summary (Illustrative Fixtures)
                    </CardTitle>
                    <CardDescription>
                      Not live monitoring — representative status panels for API, workers, DB, and
                      queues.
                    </CardDescription>
                  </div>
                  <Link
                    href="/health"
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Full Health View
                  </Link>
                </CardHeader>
                <CardContent className="divide-y divide-nexus-border">
                  {FIXTURE_HEALTH_SERVICES.map((svc) => (
                    <div
                      key={svc.id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-nexus-text truncate">{svc.name}</p>
                        <p className="text-xs text-nexus-muted">{svc.component}</p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-xs font-mono text-nexus-muted">
                          {svc.latencySampleMs > 0 ? `${svc.latencySampleMs}ms` : 'Standby'}
                        </span>
                        <Badge
                          variant={
                            svc.status === 'HEALTHY_SAMPLE'
                              ? 'success'
                              : svc.status === 'DEGRADED_SAMPLE'
                                ? 'warning'
                                : 'outline'
                          }
                          size="sm"
                        >
                          {svc.status === 'HEALTHY_SAMPLE'
                            ? 'Healthy (Sample)'
                            : svc.status === 'DEGRADED_SAMPLE'
                              ? 'Warning (Sample)'
                              : 'Not Connected'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="lg:col-span-5">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">Pending Platform Alerts</CardTitle>
                    <CardDescription>
                      {escalatedCount} escalated ticket(s) &amp; {pendingAlerts.length} unread alert(s)
                    </CardDescription>
                  </div>
                  <Link
                    href="/notifications"
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    All Alerts
                  </Link>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pendingAlerts.length === 0 ? (
                    <p className="text-xs text-nexus-muted py-4 text-center">
                      All local preview operational alerts have been acknowledged.
                    </p>
                  ) : (
                    pendingAlerts.map((alert) => (
                      <Link
                        key={alert.id}
                        href={alert.href}
                        className="block rounded-xl border border-nexus-border bg-nexus-bg p-3 hover:border-nexus-primary transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <Badge
                            variant={
                              alert.severity === 'danger'
                                ? 'danger'
                                : alert.severity === 'warning'
                                  ? 'warning'
                                  : 'primary'
                            }
                            size="sm"
                          >
                            {alert.category}
                          </Badge>
                          <span className="text-[11px] text-nexus-muted">{alert.timestamp}</span>
                        </div>
                        <p className="text-xs font-semibold text-nexus-text">{alert.title}</p>
                        <p className="text-xs text-nexus-muted mt-0.5 line-clamp-2">
                          {alert.description}
                        </p>
                      </Link>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Read-Only Platform Events */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base">Recent Platform Events (Read-Only Fixtures)</CardTitle>
                  <CardDescription>
                    Cross-platform audit trail preview; local UI changes do not append to immutable logs.
                  </CardDescription>
                </div>
                <Link href="/activity" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                  View Full Audit Log
                </Link>
              </CardHeader>
              <CardContent className="divide-y divide-nexus-border">
                {activityRecords.slice(0, 5).map((ev) => (
                  <div
                    key={ev.id}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-nexus-text">
                        {ev.actor}{' '}
                        <span className="text-nexus-muted font-normal">— {ev.action}</span>
                      </p>
                      <p className="text-xs text-nexus-muted">
                        Target: <span className="font-mono">{ev.target}</span> • {ev.actorTier}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant={
                          ev.outcome === 'SUCCESS'
                            ? 'success'
                            : ev.outcome === 'WARNING'
                              ? 'warning'
                              : 'danger'
                        }
                        size="sm"
                      >
                        {ev.outcome}
                      </Badge>
                      <span className="text-xs text-nexus-muted">{ev.timestamp}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </SuperAdminShell>
  );
}
