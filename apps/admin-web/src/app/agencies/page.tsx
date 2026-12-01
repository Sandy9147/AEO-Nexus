'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertDialog,
  Badge,
  Button,
  DataTable,
  DataTableColumn,
  EmptyState,
  Notification,
  Progress,
  SkeletonTable,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import { AdminAgencyRecord, AgencyStatus } from '../../fixtures/admin-fixtures';
import { BuildingIcon } from '../../components/common/admin-icons';

export default function AdminAgenciesPage() {
  const { toast } = useToast();
  const { agencies, updateAgencyStatus, viewMode, setViewMode } = useAdminPreview();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | AgencyStatus>('ALL');
  const [confirmAction, setConfirmAction] = React.useState<{
    agency: AdminAgencyRecord;
    status: AgencyStatus;
    verify?: boolean;
  } | null>(null);

  const filtered = React.useMemo(
    () => (statusFilter === 'ALL' ? agencies : agencies.filter((a) => a.status === statusFilter)),
    [agencies, statusFilter],
  );

  const columns: DataTableColumn<AdminAgencyRecord>[] = [
    {
      key: 'name',
      header: 'Agency Organization',
      sortable: true,
      sortValue: (a) => a.name,
      render: (a) => (
        <div>
          <Link
            href={`/agencies/${a.id}`}
            className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
          >
            {a.name}
          </Link>
          <p className="text-xs text-nexus-muted">
            {a.primaryContact} • {a.region}
          </p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Verification & Status',
      sortable: true,
      sortValue: (a) => a.status,
      render: (a) => (
        <Badge
          variant={
            a.status === 'ACTIVE'
              ? 'success'
              : a.status === 'PENDING_VERIFICATION'
                ? 'warning'
                : 'danger'
          }
          size="sm"
        >
          {a.verificationLabel}
        </Badge>
      ),
    },
    {
      key: 'onboarding',
      header: 'Onboarding',
      sortable: true,
      sortValue: (a) => a.onboardingPct,
      render: (a) => (
        <div className="w-24">
          <Progress value={a.onboardingPct} max={100} showValue />
        </div>
      ),
    },
    {
      key: 'tenants',
      header: 'Scope',
      render: (a) => (
        <span className="text-xs text-nexus-text-secondary">
          {a.customerIds.length} client(s) • {a.memberCount} staff • {a.workspaceCount} ws
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (a) => (
        <div className="flex items-center gap-1.5">
          <Link
            href={`/agencies/${a.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Inspect
          </Link>
          {a.status === 'PENDING_VERIFICATION' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setConfirmAction({ agency: a, status: 'ACTIVE', verify: true })}
            >
              Verify
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Agencies' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Agency Partner Directory
          </h1>
          <p className="text-sm text-nexus-muted">
            Inspect multi-client agency partners, onboarding verification readiness, and tenant
            allocations.
          </p>
        </div>

        <AdminPreviewStateBar label="Agency Management" />

        {viewMode === 'loading' ? (
          <SkeletonTable rows={4} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated agency directory error">
            Preview of the error state when partner agency records cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BuildingIcon}
            title="No agency partners registered"
            description="Partner agencies managing multiple customer tenants will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter agencies by status">
              {(
                [
                  { value: 'ALL', label: `All (${agencies.length})` },
                  { value: 'ACTIVE', label: 'Verified Active' },
                  { value: 'PENDING_VERIFICATION', label: 'Pending Verification' },
                  { value: 'SUSPENDED', label: 'Suspended' },
                ] as const
              ).map((pill) => {
                const active = statusFilter === pill.value;
                return (
                  <button
                    key={pill.value}
                    type="button"
                    onClick={() => setStatusFilter(pill.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                      active
                        ? 'bg-nexus-primary text-white border-nexus-primary'
                        : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search agencies by name, contact, or region..."
              pageSize={8}
            />
          </>
        )}
      </div>

      <AlertDialog
        isOpen={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        title={`Verify ${confirmAction?.agency.name ?? ''} (Preview)?`}
        description="Marks this agency partner as Verified in local preview memory only. No production authorization or partner record is mutated."
        confirmLabel="Confirm Verification Preview"
        onConfirm={() => {
          if (!confirmAction) return;
          updateAgencyStatus(confirmAction.agency.id, confirmAction.status, confirmAction.verify);
          toast({ variant: 'success', title: `${confirmAction.agency.name} verified locally` });
          setConfirmAction(null);
        }}
      />
    </AdminShell>
  );
}
