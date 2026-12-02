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
  Select,
  SkeletonTable,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import {
  GlobalUserScopeRole,
  GlobalUserStatus,
  SuperAdminGlobalUser,
} from '../../fixtures/superadmin-fixtures';
import { UsersIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminGlobalUsersPage() {
  const { viewMode, setViewMode, users, updateUserStatus } = useSuperAdminPreview();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | GlobalUserStatus>('ALL');
  const [roleFilter, setRoleFilter] = React.useState<'ALL' | GlobalUserScopeRole>('ALL');
  const [confirmTarget, setConfirmTarget] = React.useState<{
    user: SuperAdminGlobalUser;
    nextStatus: GlobalUserStatus;
  } | null>(null);

  const filtered = React.useMemo(
    () =>
      users.filter((u) => {
        if (statusFilter !== 'ALL' && u.status !== statusFilter) return false;
        if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
        return true;
      }),
    [users, statusFilter, roleFilter],
  );

  const columns: DataTableColumn<SuperAdminGlobalUser>[] = [
    {
      key: 'name',
      header: 'User',
      sortable: true,
      sortValue: (u) => u.name,
      render: (u) => (
        <div>
          <Link
            href={`/users/${u.id}`}
            className="font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
          >
            {u.name}
          </Link>
          <p className="text-xs text-nexus-muted">{u.email}</p>
        </div>
      ),
    },
    {
      key: 'tenant',
      header: 'Tenant & Agency',
      sortable: true,
      sortValue: (u) => u.tenantName,
      render: (u) => (
        <div className="text-xs">
          <Link
            href={`/tenants/${u.tenantId}`}
            className="font-medium text-nexus-primary hover:underline"
          >
            {u.tenantName}
          </Link>
          <p className="text-nexus-muted">{u.agencyName ?? 'Direct Customer'}</p>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Scope Role',
      sortable: true,
      sortValue: (u) => u.role,
      render: (u) => (
        <Badge variant="outline" size="sm">
          {u.role.replace('_', ' ')}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Account Status',
      sortable: true,
      sortValue: (u) => u.status,
      render: (u) => (
        <Badge
          variant={
            u.status === 'ACTIVE' ? 'success' : u.status === 'INVITED' ? 'warning' : 'danger'
          }
          size="sm"
        >
          {u.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Preview Action',
      render: (u) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/users/${u.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Profile
          </Link>
          {u.status === 'SUSPENDED' ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setConfirmTarget({ user: u, nextStatus: 'ACTIVE' })}
            >
              Restore
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setConfirmTarget({ user: u, nextStatus: 'SUSPENDED' })}
            >
              Suspend
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Global Users' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Global User Management
          </h1>
          <p className="text-sm text-nexus-muted">
            Cross-tenant user directory with tenant associations, scope roles, MFA status, and
            preview account controls.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Global Users" />

        <Notification variant="info" title="No Real Identity or Authorization Mutation">
          Status actions update deterministic fixture records in local browser memory only. Real
          identity provisioning and session revocation require backend authentication integration.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={6} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated global user directory error">
            Preview of the error notice when cross-tenant user records cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={UsersIcon}
            title="No global users found"
            description="Customer, workspace, and agency accounts across tenants will populate here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Account Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | GlobalUserStatus)}
                  options={[
                    { value: 'ALL', label: 'All Account Statuses' },
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'INVITED', label: 'Invited' },
                    { value: 'SUSPENDED', label: 'Suspended' },
                  ]}
                />
                <Select
                  label="Scope Role"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value as 'ALL' | GlobalUserScopeRole)}
                  options={[
                    { value: 'ALL', label: 'All Scope Roles' },
                    { value: 'TENANT_OWNER', label: 'Tenant Owner' },
                    { value: 'WORKSPACE_ADMIN', label: 'Workspace Admin' },
                    { value: 'AGENCY_PARTNER', label: 'Agency Partner' },
                    { value: 'MEMBER', label: 'Member' },
                    { value: 'VIEWER', label: 'Viewer' },
                  ]}
                />
              </CardContent>
            </Card>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search users by name, email, tenant, or agency..."
              pageSize={8}
            />
          </>
        )}
      </div>

      <AlertDialog
        isOpen={Boolean(confirmTarget)}
        onClose={() => setConfirmTarget(null)}
        variant={confirmTarget?.nextStatus === 'SUSPENDED' ? 'danger' : 'default'}
        title={
          confirmTarget?.nextStatus === 'SUSPENDED'
            ? `Suspend ${confirmTarget.user.name} (Preview)?`
            : `Restore ${confirmTarget?.user.name ?? ''} (Preview)?`
        }
        description="Updates this cross-tenant user record in local React state only. No production identity, JWT, or authorization binding is mutated."
        confirmLabel="Confirm Preview Status"
        onConfirm={() => {
          if (!confirmTarget) return;
          updateUserStatus(confirmTarget.user.id, confirmTarget.nextStatus);
          toast({
            variant: confirmTarget.nextStatus === 'SUSPENDED' ? 'warning' : 'success',
            title: `${confirmTarget.user.name} marked ${confirmTarget.nextStatus} (Preview)`,
          });
          setConfirmTarget(null);
        }}
      />
    </SuperAdminShell>
  );
}
