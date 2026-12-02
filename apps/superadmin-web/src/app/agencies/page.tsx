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
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { AgencyOperationalStatus, SuperAdminAgency } from '../../fixtures/superadmin-fixtures';
import { BriefcaseIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminAgenciesPage() {
  const { viewMode, setViewMode, agencies, updateAgencyStatus } = useSuperAdminPreview();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | AgencyOperationalStatus>('ALL');
  const [confirmTarget, setConfirmTarget] = React.useState<{
    agency: SuperAdminAgency;
    status: AgencyOperationalStatus;
    verified?: boolean;
  } | null>(null);

  const filtered = React.useMemo(
    () => (statusFilter === 'ALL' ? agencies : agencies.filter((a) => a.status === statusFilter)),
    [agencies, statusFilter],
  );

  const columns: DataTableColumn<SuperAdminAgency>[] = [
    {
      key: 'name',
      header: 'Agency Partner',
      sortable: true,
      sortValue: (a) => a.name,
      render: (a) => (
        <div>
          <Link
            href={`/agencies/${a.id}`}
            className="font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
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
      header: 'Operational Status',
      sortable: true,
      sortValue: (a) => a.status,
      render: (a) => (
        <div className="flex flex-wrap items-center gap-1.5">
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
            {a.status.replace('_', ' ')}
          </Badge>
          {a.verified && (
            <Badge variant="primary" size="sm">
              Verified
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'tenants',
      header: 'Managed Tenants & Projects',
      sortable: true,
      sortValue: (a) => a.tenantIds.length,
      render: (a) => (
        <div className="text-xs">
          <p className="font-medium text-nexus-text">{a.tenantIds.length} linked tenant(s)</p>
          <p className="text-nexus-muted">
            {a.activeProjectsCount} active projects • {a.staffCount} staff
          </p>
        </div>
      ),
    },
    {
      key: 'onboarding',
      header: 'Onboarding',
      sortable: true,
      sortValue: (a) => a.onboardingPct,
      render: (a) => (
        <div className="w-28">
          <Progress value={a.onboardingPct} max={100} showValue />
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Oversight',
      render: (a) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/agencies/${a.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Inspect
          </Link>
          {!a.verified && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => setConfirmTarget({ agency: a, status: 'ACTIVE', verified: true })}
            >
              Verify
            </Button>
          )}
          {a.status === 'SUSPENDED' ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setConfirmTarget({ agency: a, status: 'ACTIVE' })}
            >
              Restore
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setConfirmTarget({ agency: a, status: 'SUSPENDED' })}
            >
              Suspend
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Agency Oversight' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Global Agency Oversight
          </h1>
          <p className="text-sm text-nexus-muted">
            Monitor multi-tenant agency partners, partner verification checklists, delegated client
            tenants, and operational status.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Agency Oversight" />

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated agency registry error">
            Preview of the error notice when global agency partner records cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BriefcaseIcon}
            title="No agency partners found"
            description="Verified and onboarding partner agencies will appear in this global directory."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter agencies by status">
              {(
                [
                  { value: 'ALL', label: `All (${agencies.length})` },
                  { value: 'ACTIVE', label: 'Active' },
                  { value: 'PENDING_VERIFICATION', label: 'Pending Verification' },
                  { value: 'SUSPENDED', label: 'Suspended' },
                ] as const
              ).map((pill) => {
                const active = statusFilter === pill.value;
                return (
                  <button
                    key={pill.value}
                    type="button"
                    aria-pressed={active}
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
              searchPlaceholder="Search agencies by partner name, contact, or region..."
              pageSize={8}
            />
          </>
        )}
      </div>

      <AlertDialog
        isOpen={Boolean(confirmTarget)}
        onClose={() => setConfirmTarget(null)}
        variant={confirmTarget?.status === 'SUSPENDED' ? 'danger' : 'default'}
        title={`Update "${confirmTarget?.agency.name ?? ''}" status (Preview)?`}
        description="Modifies this agency partner record in local React preview memory only. No live partner entitlement or tenant binding is altered."
        confirmLabel="Confirm Preview Action"
        onConfirm={() => {
          if (!confirmTarget) return;
          updateAgencyStatus(confirmTarget.agency.id, confirmTarget.status, confirmTarget.verified);
          toast({
            variant: confirmTarget.status === 'SUSPENDED' ? 'warning' : 'success',
            title: `${confirmTarget.agency.name} updated locally`,
          });
          setConfirmTarget(null);
        }}
      />
    </SuperAdminShell>
  );
}
