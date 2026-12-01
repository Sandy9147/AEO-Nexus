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
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import {
  AdminSupportTicket,
  SupportPriority,
  SupportStatus,
} from '../../fixtures/admin-fixtures';
import { LifeBuoyIcon } from '../../components/common/admin-icons';

export default function AdminSupportPage() {
  const { tickets, customers, viewMode, setViewMode } = useAdminPreview();

  const [priorityFilter, setPriorityFilter] = React.useState<'ALL' | SupportPriority>('ALL');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | SupportStatus>('ALL');

  const filtered = React.useMemo(
    () =>
      tickets.filter((t) => {
        if (priorityFilter !== 'ALL' && t.priority !== priorityFilter) return false;
        if (statusFilter !== 'ALL' && t.status !== statusFilter) return false;
        return true;
      }),
    [tickets, priorityFilter, statusFilter],
  );

  const columns: DataTableColumn<AdminSupportTicket>[] = [
    {
      key: 'ticket',
      header: 'Ticket & Requester',
      sortable: true,
      sortValue: (t) => t.id,
      render: (t) => {
        const cust = customers.find((c) => c.id === t.customerId);
        return (
          <div>
            <Link
              href={`/support/${t.id}`}
              className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
            >
              {t.subject}
            </Link>
            <p className="text-xs text-nexus-muted">
              <span className="font-mono">{t.id}</span> • {cust?.organization ?? t.requesterEmail} •{' '}
              {t.category}
            </p>
          </div>
        );
      },
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      sortValue: (t) => t.priority,
      render: (t) => (
        <Badge
          variant={
            t.priority === 'URGENT' || t.priority === 'HIGH'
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
              : t.status === 'OPEN'
                ? 'warning'
                : 'accent'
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
      header: 'Open',
      render: (t) => (
        <Link
          href={`/support/${t.id}`}
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          View Thread
        </Link>
      ),
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Support Tickets' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Support Ticket Directory
          </h1>
          <p className="text-sm text-nexus-muted">
            Triage tenant questions, agency verifications, and billing inquiries in local preview
            mode.
          </p>
        </div>

        <AdminPreviewStateBar label="Support Desk" />

        <Notification variant="info" title="Fixture Support Tickets & Conversations">
          All support tickets and message threads are sample fixture data. Replies and status
          changes remain in local React state and do not send customer emails.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={4} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated support desk load error">
            Preview of the error notice when support queues cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={LifeBuoyIcon}
            title="Support queue is empty"
            description="Customer and agency support tickets will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Priority"
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as 'ALL' | SupportPriority)}
                  options={[
                    { value: 'ALL', label: 'All Priorities' },
                    { value: 'URGENT', label: 'Urgent' },
                    { value: 'HIGH', label: 'High' },
                    { value: 'MEDIUM', label: 'Medium' },
                    { value: 'LOW', label: 'Low' },
                  ]}
                />
                <Select
                  label="Ticket Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | SupportStatus)}
                  options={[
                    { value: 'ALL', label: 'All Statuses' },
                    { value: 'OPEN', label: 'Open' },
                    { value: 'IN_PROGRESS', label: 'In Progress' },
                    { value: 'WAITING_CUSTOMER', label: 'Waiting on Customer' },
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
              searchPlaceholder="Search tickets by subject, ID, or category..."
              pageSize={8}
            />
          </>
        )}
      </div>
    </AdminShell>
  );
}
