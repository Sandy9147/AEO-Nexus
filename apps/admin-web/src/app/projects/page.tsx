'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  DataTable,
  DataTableColumn,
  EmptyState,
  Notification,
  Progress,
  SkeletonTable,
  buttonVariants,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import { AdminProjectRecord, AdminProjectStatus } from '../../fixtures/admin-fixtures';
import { FolderIcon } from '../../components/common/admin-icons';

export default function AdminProjectsPage() {
  const { projects, customers, agencies, viewMode, setViewMode } = useAdminPreview();
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | AdminProjectStatus>('ALL');

  const filtered = React.useMemo(
    () => (statusFilter === 'ALL' ? projects : projects.filter((p) => p.status === statusFilter)),
    [projects, statusFilter],
  );

  const columns: DataTableColumn<AdminProjectRecord>[] = [
    {
      key: 'name',
      header: 'Project',
      sortable: true,
      sortValue: (p) => p.name,
      render: (p) => (
        <div>
          <Link
            href={`/projects/${p.id}`}
            className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
          >
            {p.name}
          </Link>
          <p className="text-xs text-nexus-muted line-clamp-1">{p.summary}</p>
        </div>
      ),
    },
    {
      key: 'tenant',
      header: 'Customer & Agency',
      render: (p) => {
        const cust = customers.find((c) => c.id === p.customerId);
        const ag = p.agencyId ? agencies.find((a) => a.id === p.agencyId) : null;
        return (
          <div className="text-xs">
            <p className="font-medium text-nexus-text">{cust?.organization ?? 'Customer'}</p>
            <p className="text-nexus-muted">{ag ? `Agency: ${ag.name}` : 'Direct Account'}</p>
          </div>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (p) => p.status,
      render: (p) => (
        <Badge
          variant={
            p.status === 'COMPLETED'
              ? 'success'
              : p.status === 'ACTIVE'
                ? 'primary'
                : p.status === 'IN_REVIEW'
                  ? 'warning'
                  : 'outline'
          }
          size="sm"
        >
          {p.status.replace('_', ' ')}
        </Badge>
      ),
    },
    {
      key: 'progress',
      header: 'Progress',
      sortable: true,
      sortValue: (p) => p.progress,
      render: (p) => (
        <div className="w-24">
          <Progress value={p.progress} max={100} showValue />
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Inspect',
      render: (p) => (
        <Link
          href={`/projects/${p.id}`}
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          Details
        </Link>
      ),
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Projects' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Platform Project Directory
          </h1>
          <p className="text-sm text-nexus-muted">
            Monitor cross-tenant project metadata, delivery status, and agency associations.
          </p>
        </div>

        <AdminPreviewStateBar label="Project Management" />

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated project index error">
            Preview of the error notice when project metadata cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={FolderIcon}
            title="No platform projects found"
            description="Active customer and agency projects will appear in this governance table."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by status">
              {(['ALL', 'ACTIVE', 'PLANNING', 'IN_REVIEW', 'COMPLETED', 'PAUSED'] as const).map(
                (st) => {
                  const active = statusFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        active
                          ? 'bg-nexus-primary text-white border-nexus-primary'
                          : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                      }`}
                    >
                      {st === 'ALL' ? 'All' : st.replace('_', ' ')}
                    </button>
                  );
                },
              )}
            </div>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search projects by title or summary..."
              pageSize={8}
            />
          </>
        )}
      </div>
    </AdminShell>
  );
}
