'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  DataTable,
  DataTableColumn,
  EmptyState,
  Notification,
  Select,
  SkeletonTable,
  buttonVariants,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import {
  SuperAdminSupportTicket,
  SupportPriority,
  SupportTicketStatus,
} from '../../fixtures/superadmin-fixtures';
import { LifeBuoyIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminSupportPage() {
  const { viewMode, setViewMode, tickets } = useSuperAdminPreview();

  const [queueFilter, setQueueFilter] = React.useState<'ALL' | 'ESCALATED'>('ALL');
  const [priorityFilter, setPriorityFilter] = React.useState<'ALL' | SupportPriority>('ALL');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | SupportTicketStatus>('ALL');

  const filtered = React.useMemo(
    () =>
      tickets.filter((t) => {
        if (queueFilter === 'ESCALATED' && !t.escalated) return false;
        if (priorityFilter !== 'ALL' && t.priority !== priorityFilter) return false;
        if (statusFilter !== 'ALL' && t.status !== statusFilter) return false;
        return true;
      }),
    [tickets, queueFilter, priorityFilter, statusFilter],
  );

  const columns: DataTableColumn<SuperAdminSupportTicket>[] = [
    {
      key: 'subject',
      header: 'Ticket & Tenant',
      sortable: true,
      sortValue: (t) => t.subject,
      render: (t) => (
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              href={`/support/${t.id}`}
              className="font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
            >
              {t.subject}
            </Link>
            {t.escalated && (
              <Badge variant="danger" size="sm">
                Escalated
              </Badge>
            )}
          </div>
          <p className="text-xs text-nexus-muted">
            {t.id} • {t.tenantName} • {t.requesterName}
          </p>
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      sortValue: (t) => t.priority,
      render: (t) => (
        <Badge
          variant={
            t.priority === 'CRITICAL' || t.priority === 'HIGH'
              ? 'danger'
              : t.priority === 'MEDIUM'
                ? 'warning'
                : 'outline'
          }
          size="sm"
        >
          {t.priority}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (t) => t.status,
      render: (t) => (
        <Badge
          variant={
            t.status === 'RESOLVED'
              ? 'success'
              : t.status === 'ESCALATED'
                ? 'danger'
                : t.status === 'IN_PROGRESS'
                  ? 'primary'
                  : 'warning'
          }
          size="sm"
        >
          {t.status.replace('_', ' ')}
        </Badge>
      ),
    },
    {
      key: 'assignee',
      header: 'Assignee',
      render: (t) => <span className="text-xs text-nexus-text-secondary">{t.assigneeName}</span>,
    },
    {
      key: 'actions',
      header: 'Inspect',
      render: (t) => (
        <Link
          href={`/support/${t.id}`}
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          Open Thread
        </Link>
      ),
    },
  ];

  const escalatedCount = tickets.filter((t) => t.escalated).length;

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Support & Escalations' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Global Support &amp; Escalations
            </h1>
            <Badge variant="danger" size="sm">
              {escalatedCount} Tier-0 Escalations
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            Cross-tenant support directory, Tier-0 escalation queue, priority filtering, and local
            assignment preview.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Support & Escalations" />

        <Notification variant="info" title="Fixture Support Queue — No External Email Delivery">
          Assignments, status updates, and replies update local preview memory only. No customer
          emails, Slack alerts, or webhook notifications are sent.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated escalation queue error">
            Preview of the error notice when global support tickets cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={LifeBuoyIcon}
            title="No support tickets or escalations"
            description="Global customer tickets and Tier-0 security escalations will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Switch ticket queue">
              <button
                type="button"
                aria-pressed={queueFilter === 'ALL'}
                onClick={() => setQueueFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                  queueFilter === 'ALL'
                    ? 'bg-nexus-primary text-white border-nexus-primary'
                    : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                }`}
              >
                All Tickets ({tickets.length})
              </button>
              <button
                type="button"
                aria-pressed={queueFilter === 'ESCALATED'}
                onClick={() => setQueueFilter('ESCALATED')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                  queueFilter === 'ESCALATED'
                    ? 'bg-nexus-primary text-white border-nexus-primary'
                    : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                }`}
              >
                Tier-0 Escalation Queue ({escalatedCount})
              </button>
            </div>

            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Priority"
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as 'ALL' | SupportPriority)}
                  options={[
                    { value: 'ALL', label: 'All Priorities' },
                    { value: 'CRITICAL', label: 'Critical' },
                    { value: 'HIGH', label: 'High' },
                    { value: 'MEDIUM', label: 'Medium' },
                    { value: 'LOW', label: 'Low' },
                  ]}
                />
                <Select
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | SupportTicketStatus)}
                  options={[
                    { value: 'ALL', label: 'All Statuses' },
                    { value: 'ESCALATED', label: 'Escalated' },
                    { value: 'OPEN', label: 'Open' },
                    { value: 'IN_PROGRESS', label: 'In Progress' },
                    { value: 'RESOLVED', label: 'Resolved' },
                  ]}
                />
              </CardContent>
            </Card>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search tickets by subject, tenant, requester, or ID..."
              pageSize={8}
            />
          </>
        )}
      </div>
    </SuperAdminShell>
  );
}
