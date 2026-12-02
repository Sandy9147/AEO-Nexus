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
  Progress,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../../context/superadmin-preview-context';
import { AgencyOperationalStatus } from '../../../fixtures/superadmin-fixtures';
import { BriefcaseIcon } from '../../../components/common/superadmin-icons';

export default function SuperAdminAgencyDetailPage({
  params,
}: {
  params: { agencyId: string };
}) {
  const { agencies, tenants, updateAgencyStatus } = useSuperAdminPreview();
  const { toast } = useToast();
  const [confirmAction, setConfirmAction] = React.useState<{
    status: AgencyOperationalStatus;
    verified?: boolean;
  } | null>(null);

  const agency = agencies.find((a) => a.id === params.agencyId);

  if (!agency) {
    return (
      <SuperAdminShell
        breadcrumbs={[
          { label: 'Agency Oversight', href: '/agencies' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={BriefcaseIcon}
          title="Agency record not found"
          description="This agency identifier does not exist in the local Superadmin preview fixtures."
        />
        <div className="flex justify-center">
          <Link href="/agencies" className={buttonVariants({ variant: 'primary' })}>
            Back to Agency Oversight
          </Link>
        </div>
      </SuperAdminShell>
    );
  }

  const linkedTenants = tenants.filter((t) => agency.tenantIds.includes(t.id));

  return (
    <SuperAdminShell
      breadcrumbs={[
        { label: 'Agency Oversight', href: '/agencies' },
        { label: agency.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{agency.name}</h1>
              <Badge
                variant={
                  agency.status === 'ACTIVE'
                    ? 'success'
                    : agency.status === 'PENDING_VERIFICATION'
                      ? 'warning'
                      : 'danger'
                }
                size="sm"
              >
                {agency.status.replace('_', ' ')}
              </Badge>
              {agency.verified && (
                <Badge variant="primary" size="sm">
                  Verified Partner
                </Badge>
              )}
            </div>
            <p className="text-sm text-nexus-muted">
              Primary Contact: {agency.primaryContact} ({agency.email}) • {agency.region}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!agency.verified && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setConfirmAction({ status: 'ACTIVE', verified: true })}
              >
                Approve Verification
              </Button>
            )}
            {agency.status === 'SUSPENDED' ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConfirmAction({ status: 'ACTIVE' })}
              >
                Reactivate Partner
              </Button>
            ) : (
              <Button
                variant="danger"
                size="sm"
                onClick={() => setConfirmAction({ status: 'SUSPENDED' })}
              >
                Suspend Partner
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <KPIStatCard
            label="Managed Tenants"
            value={linkedTenants.length}
            delta={agency.region}
            trend="neutral"
            helperText="Delegated customer partitions"
          />
          <KPIStatCard
            label="Agency Staff"
            value={agency.staffCount}
            delta={`${agency.onboardingPct}% onboarded`}
            trend="up"
            helperText="Partner workspace seats"
          />
          <KPIStatCard
            label="Active Projects"
            value={agency.activeProjectsCount}
            delta="Cross-tenant delivery"
            trend="up"
            helperText="Sample preview total"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle className="text-base">Associated Client Tenants</CardTitle>
              <CardDescription>
                Customer tenants delegated to this partner under isolated workspace boundaries.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {linkedTenants.length === 0 ? (
                <p className="text-xs text-nexus-muted py-4 text-center">
                  No tenants currently linked to this partner in sample fixtures.
                </p>
              ) : (
                linkedTenants.map((t) => (
                  <Link
                    key={t.id}
                    href={`/tenants/${t.id}`}
                    className="flex items-center justify-between rounded-xl border border-nexus-border bg-nexus-bg p-3 hover:border-nexus-primary transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-nexus-text">{t.name}</p>
                      <p className="text-xs text-nexus-muted">
                        {t.planName} • {t.userCount} users • {t.projectCount} projects
                      </p>
                    </div>
                    <Badge
                      variant={t.status === 'ACTIVE' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {t.status}
                    </Badge>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-base">Onboarding &amp; Recent Activity</CardTitle>
              <CardDescription>Partner readiness score and recent fixture events.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-nexus-text">Partner Readiness Checklist</span>
                  <span className="text-nexus-muted tabular-nums">{agency.onboardingPct}%</span>
                </div>
                <Progress value={agency.onboardingPct} max={100} />
              </div>

              <div className="space-y-2 pt-2 border-t border-nexus-border">
                {agency.recentActivity.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-xl border border-nexus-border bg-nexus-bg p-3"
                  >
                    <p className="text-xs font-medium text-nexus-text">{ev.summary}</p>
                    <p className="text-[11px] text-nexus-muted mt-0.5">{ev.timestamp}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog
        isOpen={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        variant={confirmAction?.status === 'SUSPENDED' ? 'danger' : 'default'}
        title={`Confirm partner update for ${agency.name} (Preview)?`}
        description="Updates local preview memory only. No live partner provisioning or tenant access is changed."
        confirmLabel="Apply Preview Change"
        onConfirm={() => {
          if (!confirmAction) return;
          updateAgencyStatus(agency.id, confirmAction.status, confirmAction.verified);
          toast({ variant: 'success', title: `${agency.name} updated locally` });
          setConfirmAction(null);
        }}
      />
    </SuperAdminShell>
  );
}
