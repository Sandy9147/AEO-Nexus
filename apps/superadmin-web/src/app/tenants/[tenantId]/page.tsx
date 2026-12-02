'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  KPIStatCard,
  Notification,
  Progress,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../../context/superadmin-preview-context';
import { TenantStatus } from '../../../fixtures/superadmin-fixtures';
import { BuildingIcon } from '../../../components/common/superadmin-icons';

export default function SuperAdminTenantDetailPage({
  params,
}: {
  params: { tenantId: string };
}) {
  const { tenants, agencies, users, updateTenantStatus } = useSuperAdminPreview();
  const { toast } = useToast();
  const [confirmNext, setConfirmNext] = React.useState<TenantStatus | null>(null);

  const tenant = tenants.find((t) => t.id === params.tenantId);

  if (!tenant) {
    return (
      <SuperAdminShell
        breadcrumbs={[
          { label: 'Tenant Management', href: '/tenants' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={BuildingIcon}
          title="Tenant record not found"
          description="This tenant identifier does not exist in the local Superadmin preview fixtures."
        />
        <div className="flex justify-center">
          <Link href="/tenants" className={buttonVariants({ variant: 'primary' })}>
            Back to Tenant Directory
          </Link>
        </div>
      </SuperAdminShell>
    );
  }

  const agency = agencies.find((a) => a.id === tenant.agencyId);
  const tenantUsers = users.filter((u) => u.tenantId === tenant.id);
  const usagePct = Math.min(
    100,
    Math.round((tenant.illustrativeUnitsUsed / tenant.illustrativeUnitsQuota) * 100),
  );

  return (
    <SuperAdminShell
      breadcrumbs={[
        { label: 'Tenant Management', href: '/tenants' },
        { label: tenant.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{tenant.name}</h1>
              <Badge
                variant={
                  tenant.status === 'ACTIVE'
                    ? 'success'
                    : tenant.status === 'TRIAL'
                      ? 'primary'
                      : tenant.status === 'UNDER_REVIEW'
                        ? 'warning'
                        : 'danger'
                }
                size="sm"
              >
                {tenant.status.replace('_', ' ')}
              </Badge>
              <Badge variant="outline" size="sm">
                {tenant.planName}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Slug: <code className="font-mono text-xs">{tenant.slug}</code> • Region:{' '}
              {tenant.region} • Created: {tenant.createdAt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setConfirmNext('UNDER_REVIEW')}>
              Flag for Review
            </Button>
            {tenant.status === 'SUSPENDED' ? (
              <Button variant="primary" size="sm" onClick={() => setConfirmNext('ACTIVE')}>
                Reactivate Tenant
              </Button>
            ) : (
              <Button variant="danger" size="sm" onClick={() => setConfirmNext('SUSPENDED')}>
                Suspend Tenant
              </Button>
            )}
          </div>
        </div>

        <Notification variant="info" title="Local Root Governance Preview">
          Lifecycle changes on this page update local React preview memory only and reset on reload.
        </Notification>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <KPIStatCard
            label="Tenant Users"
            value={tenant.userCount}
            delta={`${tenantUsers.length} sampled`}
            trend="neutral"
            helperText="Active & invited seats"
          />
          <KPIStatCard
            label="Projects"
            value={tenant.projectCount}
            delta={tenant.lastActive}
            trend="up"
            helperText="Cross-studio initiatives"
          />
          <KPIStatCard
            label="Illustrative Units"
            value={`${tenant.illustrativeUnitsUsed.toLocaleString()} / ${tenant.illustrativeUnitsQuota.toLocaleString()}`}
            delta={`${usagePct}% of quota`}
            trend="neutral"
            helperText="Sample preview metering"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle className="text-base">Tenant Profile &amp; Governance Notes</CardTitle>
              <CardDescription>Owner, agency delegation, and usage consumption.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                  <dt className="text-xs text-nexus-muted">Tenant Owner</dt>
                  <dd className="font-semibold text-nexus-text mt-0.5">{tenant.ownerName}</dd>
                  <dd className="text-xs text-nexus-muted">{tenant.ownerEmail}</dd>
                </div>
                <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                  <dt className="text-xs text-nexus-muted">Associated Agency</dt>
                  <dd className="font-semibold text-nexus-text mt-0.5">
                    {agency ? (
                      <Link
                        href={`/agencies/${agency.id}`}
                        className="text-nexus-primary hover:underline"
                      >
                        {agency.name}
                      </Link>
                    ) : (
                      'Direct Customer Account'
                    )}
                  </dd>
                  <dd className="text-xs text-nexus-muted">
                    {agency ? `${agency.region} • ${agency.verified ? 'Verified' : 'Pending'}` : 'No agency delegation'}
                  </dd>
                </div>
              </dl>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-nexus-text">Illustrative Quota Utilization</span>
                  <span className="text-nexus-muted tabular-nums">{usagePct}%</span>
                </div>
                <Progress value={usagePct} max={100} />
              </div>

              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <p className="text-xs font-semibold text-nexus-text mb-1">Governance Notes</p>
                <p className="text-xs text-nexus-muted leading-relaxed">{tenant.governanceNotes}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-base">Recent Projects &amp; Sample Users</CardTitle>
              <CardDescription>Snapshot of tenant workspaces and linked members.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                  Projects ({tenant.recentProjects.length})
                </p>
                {tenant.recentProjects.map((prj) => (
                  <div
                    key={prj.id}
                    className="rounded-xl border border-nexus-border bg-nexus-bg p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-semibold text-nexus-text">{prj.name}</p>
                      <p className="text-[11px] text-nexus-muted">{prj.studiosCount} studios used</p>
                    </div>
                    <Badge variant="outline" size="sm">
                      {prj.status}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-nexus-border">
                <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                  Associated Users ({tenantUsers.length})
                </p>
                {tenantUsers.map((u) => (
                  <Link
                    key={u.id}
                    href={`/users/${u.id}`}
                    className="flex items-center justify-between rounded-xl border border-nexus-border bg-nexus-bg px-3 py-2 hover:border-nexus-primary transition-colors"
                  >
                    <div>
                      <p className="text-xs font-semibold text-nexus-text">{u.name}</p>
                      <p className="text-[11px] text-nexus-muted">{u.role.replace('_', ' ')}</p>
                    </div>
                    <Badge variant={u.status === 'ACTIVE' ? 'success' : 'warning'} size="sm">
                      {u.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog
        isOpen={Boolean(confirmNext)}
        onClose={() => setConfirmNext(null)}
        variant={confirmNext === 'SUSPENDED' ? 'danger' : 'default'}
        title={`Change ${tenant.name} status to ${confirmNext?.replace('_', ' ') ?? ''} (Preview)?`}
        description="Updates this tenant record in local preview memory only. No backend partition or authentication session is affected."
        confirmLabel="Confirm Preview Change"
        onConfirm={() => {
          if (!confirmNext) return;
          updateTenantStatus(tenant.id, confirmNext);
          toast({
            variant: confirmNext === 'SUSPENDED' ? 'warning' : 'success',
            title: `${tenant.name} updated to ${confirmNext.replace('_', ' ')} (Preview)`,
          });
          setConfirmNext(null);
        }}
      />
    </SuperAdminShell>
  );
}
