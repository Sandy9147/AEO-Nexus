'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  DataTable,
  DataTableColumn,
  EmptyState,
  Notification,
  Progress,
  Select,
  SkeletonTable,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { SuperAdminTenant, TenantStatus } from '../../fixtures/superadmin-fixtures';
import { BuildingIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminTenantsPage() {
  const { viewMode, setViewMode, tenants, agencies, updateTenantStatus } = useSuperAdminPreview();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | TenantStatus>('ALL');
  const [planFilter, setPlanFilter] = React.useState<string>('ALL');
  const [confirmAction, setConfirmAction] = React.useState<{
    tenant: SuperAdminTenant;
    nextStatus: TenantStatus;
  } | null>(null);

  const filtered = React.useMemo(
    () =>
      tenants.filter((t) => {
        if (statusFilter !== 'ALL' && t.status !== statusFilter) return false;
        if (planFilter !== 'ALL' && t.planId !== planFilter) return false;
        return true;
      }),
    [tenants, statusFilter, planFilter],
  );

  const columns: DataTableColumn<SuperAdminTenant>[] = [
    {
      key: 'name',
      header: 'Tenant',
      sortable: true,
      sortValue: (t) => t.name,
      render: (t) => (
        <div>
          <Link
            href={`/tenants/${t.id}`}
            className="font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
          >
            {t.name}
          </Link>
          <p className="text-xs text-nexus-muted">
            Owner: {t.ownerName} • {t.region}
          </p>
        </div>
      ),
    },
    {
      key: 'plan',
      header: 'Plan & Agency',
      sortable: true,
      sortValue: (t) => t.planName,
      render: (t) => {
        const ag = agencies.find((a) => a.id === t.agencyId);
        return (
          <div className="text-xs">
            <p className="font-medium text-nexus-text">{t.planName}</p>
            <p className="text-nexus-muted">{ag ? `Agency: ${ag.name}` : 'Direct Tenant'}</p>
          </div>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (t) => t.status,
      render: (t) => (
        <Badge
          variant={
            t.status === 'ACTIVE'
              ? 'success'
              : t.status === 'TRIAL'
                ? 'primary'
                : t.status === 'UNDER_REVIEW'
                  ? 'warning'
                  : 'danger'
          }
          size="sm"
        >
          {t.status.replace('_', ' ')}
        </Badge>
      ),
    },
    {
      key: 'usage',
      header: 'Users / Usage (Sample)',
      sortable: true,
      sortValue: (t) => t.illustrativeUnitsUsed,
      render: (t) => {
        const pct = Math.min(
          100,
          Math.round((t.illustrativeUnitsUsed / t.illustrativeUnitsQuota) * 100),
        );
        return (
          <div className="w-32 space-y-1">
            <div className="flex justify-between text-[11px] text-nexus-muted tabular-nums">
              <span>{t.userCount} users</span>
              <span>{pct}%</span>
            </div>
            <Progress value={pct} max={100} />
          </div>
        );
      },
    },
    {
      key: 'actions',
      header: 'Governance',
      render: (t) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/tenants/${t.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Inspect
          </Link>
          {t.status === 'SUSPENDED' ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setConfirmAction({ tenant: t, nextStatus: 'ACTIVE' })}
            >
              Reactivate
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setConfirmAction({ tenant: t, nextStatus: 'SUSPENDED' })}
            >
              Suspend
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Tenant Management' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Global Tenant Management
          </h1>
          <p className="text-sm text-nexus-muted">
            Inspect multi-tenant partitions, associated agencies, plans, illustrative usage, and
            lifecycle status controls.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Tenant Management" />

        {viewMode === 'loading' ? (
          <SkeletonTable rows={6} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated tenant registry error">
            Preview of the error state when global tenant partitions cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BuildingIcon}
            title="No tenant partitions found"
            description="Registered customer organizations and workspaces will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Tenant Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | TenantStatus)}
                  options={[
                    { value: 'ALL', label: 'All Statuses' },
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'TRIAL', label: 'Trial' },
                    { value: 'UNDER_REVIEW', label: 'Under Review' },
                    { value: 'SUSPENDED', label: 'Suspended' },
                  ]}
                />
                <Select
                  label="Commercial Plan"
                  value={planFilter}
                  onChange={(e) => setPlanFilter(e.target.value)}
                  options={[
                    { value: 'ALL', label: 'All Plans' },
                    { value: 'plan-starter', label: 'Starter Workspace' },
                    { value: 'plan-growth', label: 'Growth & Teams' },
                    { value: 'plan-enterprise', label: 'Agency & Enterprise' },
                  ]}
                />
              </CardContent>
            </Card>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search tenants by name, owner, slug, or region..."
              pageSize={8}
            />
          </>
        )}
      </div>

      <AlertDialog
        isOpen={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        variant={confirmAction?.nextStatus === 'SUSPENDED' ? 'danger' : 'default'}
        title={
          confirmAction?.nextStatus === 'SUSPENDED'
            ? `Suspend tenant "${confirmAction.tenant.name}" (Preview)?`
            : `Reactivate tenant "${confirmAction?.tenant.name ?? ''}" (Preview)?`
        }
        description="Consequential root action preview: updates this tenant status in local React state only. No production tenant partition, database row, or user session is modified."
        confirmLabel={
          confirmAction?.nextStatus === 'SUSPENDED' ? 'Suspend Preview' : 'Reactivate Preview'
        }
        onConfirm={() => {
          if (!confirmAction) return;
          updateTenantStatus(confirmAction.tenant.id, confirmAction.nextStatus);
          toast({
            variant: confirmAction.nextStatus === 'SUSPENDED' ? 'warning' : 'success',
            title: `${confirmAction.tenant.name} marked ${confirmAction.nextStatus} (Preview)`,
          });
          setConfirmAction(null);
        }}
      />
    </SuperAdminShell>
  );
}
