'use client';

import * as React from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  DataTableColumn,
  EmptyState,
  Input,
  KPIStatCard,
  Modal,
  Notification,
  Progress,
  Select,
  SkeletonCard,
  Textarea,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyReportRecord } from '../../fixtures/agency-fixtures';
import { BarChartIcon, PlusIcon } from '../../components/common/agency-icons';

export default function AgencyReportsPage() {
  const { toast } = useToast();
  const {
    reports,
    clients,
    selectedClientId,
    createReportPreview,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [createOpen, setCreateOpen] = React.useState(false);
  const [exportTarget, setExportTarget] = React.useState<AgencyReportRecord | null>(null);
  const [title, setTitle] = React.useState('');
  const [clientId, setClientId] = React.useState(clients[0]?.id ?? '');
  const [periodLabel, setPeriodLabel] = React.useState('Sep 2026 (Sample)');
  const [summary, setSummary] = React.useState('');

  const scoped = React.useMemo(
    () =>
      selectedClientId === 'ALL'
        ? reports
        : reports.filter((r) => r.clientId === selectedClientId),
    [reports, selectedClientId],
  );

  const avgAeo =
    scoped.length > 0
      ? Math.round(scoped.reduce((acc, r) => acc + r.aeoReadinessIndex, 0) / scoped.length)
      : 0;
  const avgSla =
    scoped.length > 0
      ? Math.round(scoped.reduce((acc, r) => acc + r.slaOnTimePct, 0) / scoped.length)
      : 0;
  const totalDeliverables = scoped.reduce((acc, r) => acc + r.deliverablesCompleted, 0);

  const columns: DataTableColumn<AgencyReportRecord>[] = [
    {
      key: 'title',
      header: 'Report Title',
      sortable: true,
      sortValue: (r) => r.title,
      render: (r) => {
        const client = clients.find((c) => c.id === r.clientId);
        return (
          <div>
            <p className="text-sm font-semibold text-nexus-text">{r.title}</p>
            <p className="text-xs text-nexus-muted">
              {client?.name ?? 'Client'} • {r.periodLabel}
            </p>
          </div>
        );
      },
    },
    {
      key: 'aeo',
      header: 'AEO Readiness (Sample)',
      sortable: true,
      sortValue: (r) => r.aeoReadinessIndex,
      render: (r) => (
        <div className="w-28">
          <Progress value={r.aeoReadinessIndex} max={100} showValue />
        </div>
      ),
    },
    {
      key: 'sla',
      header: 'SLA Adherence',
      sortable: true,
      sortValue: (r) => r.slaOnTimePct,
      render: (r) => (
        <Badge variant={r.slaOnTimePct >= 90 ? 'success' : 'warning'} size="sm">
          {r.slaOnTimePct}%
        </Badge>
      ),
    },
    {
      key: 'deliverables',
      header: 'Deliverables',
      sortable: true,
      sortValue: (r) => r.deliverablesCompleted,
      render: (r) => <span className="text-sm tabular-nums text-nexus-text">{r.deliverablesCompleted}</span>,
    },
    {
      key: 'actions',
      header: 'Preview',
      render: (r) => (
        <Button variant="outline" size="sm" onClick={() => setExportTarget(r)}>
          Inspect
        </Button>
      ),
    },
  ];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createReportPreview({
      clientId: clientId || clients[0]?.id || 'cli-veridian-cloud',
      title: title.trim(),
      periodLabel: periodLabel.trim() || 'Sample Period',
      summary: summary.trim() || 'Illustrative executive summary prepared in local preview.',
    });
    setTitle('');
    setSummary('');
    setCreateOpen(false);
    toast({ variant: 'success', title: 'Sample report record added locally' });
  };

  return (
    <AgencyShell breadcrumbs={[{ label: 'Reports & Analytics' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Reports, Analytics &amp; Performance Summaries
            </h1>
            <p className="text-sm text-nexus-muted">
              Review illustrative AEO readiness indices, deliverable throughput, and client SLA
              scorecards.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Prepare Report Preview
          </Button>
        </div>

        <AgencyPreviewStateBar label="Reports & SLA" />

        <Notification variant="info" title="Illustrative Analytics & Scorecard Preview">
          All AEO readiness scores and SLA percentages are sample frontend fixtures. Live telemetry
          and scheduled PDF exports will connect to{' '}
          <code className="font-mono text-xs">GET /agency/reports</code> in backend stages.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated analytics query failed">
            Preview of the error notice when agency analytics cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BarChartIcon}
            title="No client scorecards generated yet"
            description="Prepare your first executive scorecard preview to inspect client delivery metrics."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <KPIStatCard
                label="Avg. AEO Readiness (Sample)"
                value={`${avgAeo}%`}
                trend="up"
                helperText="Across scoped client scorecards"
              />
              <KPIStatCard
                label="On-Time SLA Adherence (Sample)"
                value={`${avgSla}%`}
                trend={avgSla >= 90 ? 'up' : 'down'}
                helperText="Deliverables cleared on schedule"
              />
              <KPIStatCard
                label="Sample Deliverables Logged"
                value={totalDeliverables}
                trend="neutral"
                helperText="Current reporting period fixtures"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Client Performance Scorecards</CardTitle>
                <CardDescription>
                  Sort by AEO readiness, SLA adherence, or deliverable throughput.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable
                  data={scoped}
                  columns={columns}
                  getRowKey={(r) => r.id}
                  searchable
                  searchPlaceholder="Search reports by title or period..."
                  pageSize={8}
                />
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <Modal
        isOpen={Boolean(exportTarget)}
        onClose={() => setExportTarget(null)}
        title={exportTarget?.title ?? 'Scorecard Preview'}
        description="Illustrative client-ready summary — PDF generation is deferred to backend workers."
      >
        {exportTarget && (
          <div className="space-y-4">
            <p className="text-sm text-nexus-text-secondary leading-relaxed">
              {exportTarget.summary}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <p className="text-xs text-nexus-muted">AEO Readiness (Sample)</p>
                <p className="text-xl font-bold text-nexus-text">{exportTarget.aeoReadinessIndex}%</p>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <p className="text-xs text-nexus-muted">SLA On-Time (Sample)</p>
                <p className="text-xl font-bold text-nexus-text">{exportTarget.slaOnTimePct}%</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setExportTarget(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setExportTarget(null);
                  toast({
                    variant: 'info',
                    title: 'PDF export is a preview placeholder',
                    description: 'Server-side PDF rendering activates after backend integration.',
                  });
                }}
              >
                Export PDF Preview
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Prepare Report Preview">
        <form onSubmit={handleCreate} className="space-y-4">
          <Select
            label="Client Organization"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            options={clients.map((c) => ({ value: c.id, label: c.name }))}
          />
          <Input
            label="Report Title"
            placeholder="e.g., September Executive AEO Review"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            label="Period Label"
            value={periodLabel}
            onChange={(e) => setPeriodLabel(e.target.value)}
          />
          <Textarea
            label="Executive Summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Report Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AgencyShell>
  );
}
