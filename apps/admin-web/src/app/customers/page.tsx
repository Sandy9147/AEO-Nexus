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
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import {
  AdminCustomerRecord,
  CustomerAccountType,
  CustomerStatus,
} from '../../fixtures/admin-fixtures';
import { UsersIcon } from '../../components/common/admin-icons';

export default function AdminCustomersPage() {
  const { toast } = useToast();
  const { customers, updateCustomerStatus, viewMode, setViewMode } = useAdminPreview();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | CustomerStatus>('ALL');
  const [typeFilter, setTypeFilter] = React.useState<'ALL' | CustomerAccountType>('ALL');
  const [dateFilter, setDateFilter] = React.useState<'ALL' | '7d' | '30d' | '90d'>('ALL');
  const [confirmTarget, setConfirmTarget] = React.useState<{
    customer: AdminCustomerRecord;
    nextStatus: CustomerStatus;
  } | null>(null);

  const filtered = React.useMemo(() => {
    return customers.filter((c) => {
      if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
      if (typeFilter !== 'ALL' && c.accountType !== typeFilter) return false;
      if (dateFilter === '7d' && c.registrationBucket !== '7d') return false;
      if (dateFilter === '30d' && !['7d', '30d'].includes(c.registrationBucket)) return false;
      if (dateFilter === '90d' && !['7d', '30d', '90d'].includes(c.registrationBucket)) return false;
      return true;
    });
  }, [customers, statusFilter, typeFilter, dateFilter]);

  const columns: DataTableColumn<AdminCustomerRecord>[] = [
    {
      key: 'organization',
      header: 'Customer / Organization',
      sortable: true,
      sortValue: (c) => c.organization,
      render: (c) => (
        <div>
          <Link
            href={`/customers/${c.id}`}
            className="text-sm font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
          >
            {c.organization}
          </Link>
          <p className="text-xs text-nexus-muted">
            {c.name} • {c.email}
          </p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Account Type',
      sortable: true,
      sortValue: (c) => c.accountType,
      render: (c) => (
        <Badge variant="outline" size="sm">
          {c.accountType}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (c) => c.status,
      render: (c) => (
        <Badge
          variant={
            c.status === 'ACTIVE' ? 'success' : c.status === 'TRIAL' ? 'accent' : 'danger'
          }
          size="sm"
        >
          {c.status}
        </Badge>
      ),
    },
    {
      key: 'registered',
      header: 'Registered',
      sortable: true,
      sortValue: (c) => c.registeredAt,
      render: (c) => <span className="text-xs font-mono text-nexus-muted">{c.registeredAt}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-1.5">
          <Link
            href={`/customers/${c.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Inspect
          </Link>
          {c.status === 'SUSPENDED' ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setConfirmTarget({ customer: c, nextStatus: 'ACTIVE' })}
            >
              Reactivate
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmTarget({ customer: c, nextStatus: 'SUSPENDED' })}
              className="text-nexus-danger-text hover:text-nexus-danger-text"
            >
              Suspend
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Customers' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Customer Directory &amp; Account Governance
          </h1>
          <p className="text-sm text-nexus-muted">
            Search customer tenants, filter by account type or registration date, and preview
            suspend/reactivate lifecycle controls.
          </p>
        </div>

        <AdminPreviewStateBar label="Customer Management" />

        <Notification variant="info" title="Preview Customer Records Only">
          Customer records and suspend/reactivate controls operate solely in local React state. No
          live user sessions, database rows, or authentication tokens are affected.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={6} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated customer directory error">
            Preview of the error notice when customer records cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={UsersIcon}
            title="No customer accounts found"
            description="Registered individual, team, and enterprise accounts will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Select
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | CustomerStatus)}
                  options={[
                    { value: 'ALL', label: 'All Statuses' },
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'TRIAL', label: 'Trial' },
                    { value: 'SUSPENDED', label: 'Suspended' },
                  ]}
                />
                <Select
                  label="Account Type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'ALL' | CustomerAccountType)}
                  options={[
                    { value: 'ALL', label: 'All Account Types' },
                    { value: 'Individual', label: 'Individual' },
                    { value: 'Team', label: 'Team' },
                    { value: 'Enterprise', label: 'Enterprise' },
                  ]}
                />
                <Select
                  label="Registration Date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value as 'ALL' | '7d' | '30d' | '90d')}
                  options={[
                    { value: 'ALL', label: 'Any Registration Date' },
                    { value: '7d', label: 'Last 7 Days (Sample)' },
                    { value: '30d', label: 'Last 30 Days (Sample)' },
                    { value: '90d', label: 'Last 90 Days (Sample)' },
                  ]}
                />
              </CardContent>
            </Card>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search customers by organization, name, or email..."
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
            ? `Suspend ${confirmTarget.customer.organization} (Preview)?`
            : `Reactivate ${confirmTarget?.customer.organization ?? ''} (Preview)?`
        }
        description="This consequential action updates the customer status in local preview state only. No production tenant access or authentication session is changed."
        confirmLabel={
          confirmTarget?.nextStatus === 'SUSPENDED' ? 'Suspend Preview' : 'Reactivate Preview'
        }
        onConfirm={() => {
          if (!confirmTarget) return;
          updateCustomerStatus(confirmTarget.customer.id, confirmTarget.nextStatus);
          toast({
            variant: confirmTarget.nextStatus === 'SUSPENDED' ? 'warning' : 'success',
            title: `${confirmTarget.customer.organization} marked ${confirmTarget.nextStatus} (Preview)`,
          });
          setConfirmTarget(null);
        }}
      />
    </AdminShell>
  );
}
