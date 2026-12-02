'use client';

import * as React from 'react';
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
  SkeletonTable,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import {
  FIXTURE_HEALTH_SERVICES,
  FIXTURE_LATENCY_SERIES,
} from '../../fixtures/superadmin-fixtures';
import { ServerIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminSystemHealthPage() {
  const { viewMode, setViewMode, activityRecords } = useSuperAdminPreview();

  const maxLatency = Math.max(...FIXTURE_LATENCY_SERIES.map((d) => d.p95LatencyMs));

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'System Health & Operations' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              System Health &amp; Operations
            </h1>
            <Badge variant="warning" size="sm">
              Illustrative Fixtures — Not Live Monitoring
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            API health, BullMQ worker pools, database &amp; Redis queues, object storage preview,
            and error/latency trend charts backed by local fixture values.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="System Health" />

        <Notification
          variant="warning"
          title="Illustrative System Health Preview — Not Connected to Live Telemetry"
        >
          Every service status, latency number, queue depth, storage percentage, and operational
          event on this screen is deterministic local fixture data. Live probes and infrastructure
          alerts connect after backend integration.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated telemetry probe unavailable">
            Preview of the error notice when health-check aggregators cannot be reached.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={ServerIcon}
            title="No system health telemetry fixtures loaded"
            description="Restore the populated preview to inspect API, worker, database, and queue fixtures."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPIStatCard
                label="API Gateway (Sample)"
                value="42 ms"
                delta="99.98% sample uptime"
                trend="up"
                helperText="Illustrative p95 fixture"
              />
              <KPIStatCard
                label="BullMQ Workers (Sample)"
                value="4 / 4 Pools"
                delta="12,900 sample jobs"
                trend="up"
                helperText="Illustrative queue drain"
              />
              <KPIStatCard
                label="DB Pool (Sample)"
                value="24 / 100"
                delta="9 ms query avg"
                trend="neutral"
                helperText="Zero live DB connection"
              />
              <KPIStatCard
                label="Storage Partition"
                value="Standby"
                delta="R2 / S3 Not Connected"
                trend="neutral"
                helperText="41% illustrative quota bar"
              />
            </div>

            {/* Service Status Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Infrastructure Services &amp; Queue Health (Illustrative)
                </CardTitle>
                <CardDescription>
                  Representative health states including a simulated Redis warning state.
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Component</TableHead>
                      <TableHead>Status (Illustrative)</TableHead>
                      <TableHead>Sample Latency</TableHead>
                      <TableHead>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {FIXTURE_HEALTH_SERVICES.map((svc) => (
                      <TableRow key={svc.id}>
                        <TableCell className="font-semibold text-nexus-text">{svc.name}</TableCell>
                        <TableCell className="text-xs text-nexus-muted">{svc.component}</TableCell>
                        <TableCell>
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
                        </TableCell>
                        <TableCell className="font-mono text-xs text-nexus-text">
                          {svc.latencySampleMs > 0 ? `${svc.latencySampleMs} ms` : '—'}
                        </TableCell>
                        <TableCell className="text-xs text-nexus-muted">{svc.detail}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Latency & Error Trend + Storage Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-7">
                <CardHeader>
                  <CardTitle className="text-base">
                    24-Hour Latency &amp; Error Rate Trend (Illustrative)
                  </CardTitle>
                  <CardDescription>
                    Deterministic 4-hour sample windows showing p95 latency (ms) and error rate (%).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    className="grid grid-cols-6 gap-3 items-end h-44 pt-4"
                    role="img"
                    aria-label="Illustrative bar chart of 24-hour p95 latency and error rates"
                  >
                    {FIXTURE_LATENCY_SERIES.map((pt) => {
                      const heightPct = Math.round((pt.p95LatencyMs / maxLatency) * 100);
                      return (
                        <div
                          key={pt.window}
                          className="flex flex-col items-center gap-1.5 h-full justify-end"
                        >
                          <span className="text-[11px] font-mono font-semibold text-nexus-text">
                            {pt.p95LatencyMs}ms
                          </span>
                          <div className="w-full max-w-[36px] bg-nexus-primary-muted rounded-t-lg overflow-hidden flex items-end h-24">
                            <div
                              className={`w-full rounded-t-lg ${
                                pt.p95LatencyMs >= 60 ? 'bg-amber-500' : 'bg-nexus-primary'
                              }`}
                              style={{ height: `${heightPct}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-nexus-muted">{pt.window}</span>
                          <span className="text-[10px] text-nexus-muted">{pt.errorRatePct}% err</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-5">
                <CardHeader>
                  <CardTitle className="text-base">Storage &amp; Operational Events (Sample)</CardTitle>
                  <CardDescription>
                    Illustrative partition capacity and recent fixture events.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-nexus-text">Tenant Exports Partition</span>
                      <span className="text-nexus-muted">41% (Sample)</span>
                    </div>
                    <Progress value={41} max={100} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-nexus-text">Studio Media Cache</span>
                      <span className="text-nexus-muted">28% (Sample)</span>
                    </div>
                    <Progress value={28} max={100} />
                  </div>
                  <div className="space-y-2 pt-2 border-t border-nexus-border">
                    {activityRecords.slice(0, 3).map((ev) => (
                      <div key={ev.id} className="text-xs">
                        <p className="font-medium text-nexus-text">{ev.action}</p>
                        <p className="text-[11px] text-nexus-muted">
                          {ev.target} • {ev.timestamp}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </SuperAdminShell>
  );
}
