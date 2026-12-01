'use client';

import * as React from 'react';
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
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import { AdminAuditRecord } from '../../fixtures/admin-fixtures';
import { ActivityIcon } from '../../components/common/admin-icons';

export default function AdminActivityPage() {
  const { auditRecords, viewMode, setViewMode } = useAdminPreview();

  const [categoryFilter, setCategoryFilter] = React.useState<'ALL' | AdminAuditRecord['category']>('ALL');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | AdminAuditRecord['status']>('ALL');

  const filtered = React.useMemo(
    () =>
      auditRecords.filter((rec) => {
        if (categoryFilter !== 'ALL' && rec.category !== categoryFilter) return false;
        if (statusFilter !== 'ALL' && rec.status !== statusFilter) return false;
        return true;
      }),
    [auditRecords, categoryFilter, statusFilter],
  );

  const columns: DataTableColumn<AdminAuditRecord>[] = [
    {
      key: 'actor',
      header: 'Actor & Role',
      sortable: true,
      sortValue: (r) => r.actor,
      render: (r) => (
        <div>
          <p className="text-sm font-semibold text-nexus-text">{r.actor}</p>
          <p className="text-[11px] font-mono text-nexus-muted">{r.actorRole}</p>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action & Target',
      render: (r) => (
        <div>
          <p className="text-sm text-nexus-text">{r.action}</p>
          <p className="text-xs text-nexus-muted">{r.target}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Domain',
      sortable: true,
      sortValue: (r) => r.category,
      render: (r) => (
        <Badge variant="outline" size="sm">
          {r.category}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Outcome',
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge
          variant={
            r.status === 'SUCCESS' ? 'success' : r.status === 'WARNING' ? 'warning' : 'danger'
          }
          size="sm"
        >
          {r.status}
        </Badge>
      ),
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      sortable: true,
      sortValue: (r) => r.timestamp,
      render: (r) => <span className="text-xs font-mono text-nexus-muted">{r.timestamp}</span>,
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Platform Activity & Audit' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Platform Activity &amp; Audit View
            </h1>
            <Badge variant="outline" size="sm">
              Read-Only Fixture Log
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            Inspect administrative activity, RBAC enforcement samples, and tenant lifecycle events.
          </p>
        </div>

        <AdminPreviewStateBar label="Audit Activity" />

        <Notification
          variant="warning"
          title="Read-Only Fixture Audit Records — Not Permanent Security Logs"
        >
          Records displayed below are static read-only fixture examples. Local preview interactions
          performed elsewhere in the Admin Portal are intentionally <strong>not</strong> written to
          this log and do not represent immutable production security audit entries.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={6} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated audit store error">
            Preview of the error state displayed when audit records cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={ActivityIcon}
            title="No audit activity records"
            description="Immutable security and operational events will appear here once backend audit logging connects."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Domain"
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value as 'ALL' | AdminAuditRecord['category'])
                  }
                  options={[
                    { value: 'ALL', label: 'All Domains' },
                    { value: 'tenant', label: 'Tenant Lifecycle' },
                    { value: 'studio', label: 'Studios' },
                    { value: 'billing', label: 'Billing' },
                    { value: 'security', label: 'Security / RBAC' },
                    { value: 'support', label: 'Support' },
                    { value: 'content', label: 'Content' },
                  ]}
                />
                <Select
                  label="Outcome"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'ALL' | AdminAuditRecord['status'])
                  }
                  options={[
                    { value: 'ALL', label: 'All Outcomes' },
                    { value: 'SUCCESS', label: 'Success' },
                    { value: 'WARNING', label: 'Warning' },
                    { value: 'DENIED', label: 'Denied' },
                  ]}
                />
              </CardContent>
            </Card>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search fixture audit events by actor, action, or target..."
              pageSize={10}
            />
          </>
        )}
      </div>
    </AdminShell>
  );
}
