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
  Notification,
  Progress,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../../components/layout/admin-shell';
import { useAdminPreview } from '../../../context/admin-preview-context';
import { AgencyStatus } from '../../../fixtures/admin-fixtures';
import { BuildingIcon } from '../../../components/common/admin-icons';

export default function AdminAgencyDetailPage({
  params,
}: {
  params: { agencyId: string };
}) {
  const { toast } = useToast();
  const { agencies, customers, projects, updateAgencyStatus } = useAdminPreview();

  const agency = agencies.find((a) => a.id === params.agencyId);
  const [confirmState, setConfirmState] = React.useState<{
    status: AgencyStatus;
    verify?: boolean;
  } | null>(null);

  if (!agency) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Agencies', href: '/agencies' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={BuildingIcon}
          title="Agency record not found"
          description="Return to the Agency Directory to browse registered partner organizations."
        />
        <div className="flex justify-center">
          <Link href="/agencies" className={buttonVariants({ variant: 'primary' })}>
            Back to Agencies
          </Link>
        </div>
      </AdminShell>
    );
  }

  const associatedCustomers = customers.filter((c) => agency.customerIds.includes(c.id));
  const associatedProjects = projects.filter((p) => p.agencyId === agency.id);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Agencies', href: '/agencies' },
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
                {agency.verificationLabel}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Primary Contact: {agency.primaryContact} ({agency.email}) • Region: {agency.region}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {agency.status !== 'ACTIVE' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setConfirmState({ status: 'ACTIVE', verify: true })}
              >
                Approve &amp; Verify Preview
              </Button>
            )}
            {agency.status !== 'SUSPENDED' && (
              <Button
                variant="danger"
                size="sm"
                onClick={() => setConfirmState({ status: 'SUSPENDED' })}
              >
                Suspend Preview
              </Button>
            )}
          </div>
        </div>

        <Notification variant="info" title="Agency Partner Governance Preview">
          Verification and suspension controls update local React state only. Live partner
          entitlements connect in backend integration stages.
        </Notification>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-5">
              <p className="text-xs text-nexus-muted">Agency Staff Seats</p>
              <p className="text-2xl font-bold text-nexus-text mt-1">{agency.memberCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="text-xs text-nexus-muted">Managed Workspaces</p>
              <p className="text-2xl font-bold text-nexus-text mt-1">{agency.workspaceCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 space-y-2">
              <p className="text-xs text-nexus-muted">Onboarding &amp; Verification</p>
              <Progress value={agency.onboardingPct} max={100} showValue />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Associated Customers ({associatedCustomers.length})
              </CardTitle>
              <CardDescription>{agency.notes}</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {associatedCustomers.length === 0 ? (
                <p className="text-xs text-nexus-muted">No customer accounts linked yet.</p>
              ) : (
                associatedCustomers.map((c) => (
                  <div key={c.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                    <div>
                      <Link
                        href={`/customers/${c.id}`}
                        className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
                      >
                        {c.organization}
                      </Link>
                      <p className="text-xs text-nexus-muted">{c.accountType}</p>
                    </div>
                    <Badge variant={c.status === 'ACTIVE' ? 'success' : 'warning'} size="sm">
                      {c.status}
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Associated Projects ({associatedProjects.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {associatedProjects.length === 0 ? (
                <p className="text-xs text-nexus-muted">No projects managed under this agency yet.</p>
              ) : (
                associatedProjects.map((p) => (
                  <div key={p.id} className="py-3 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/projects/${p.id}`}
                        className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
                      >
                        {p.name}
                      </Link>
                      <Badge variant="outline" size="sm">
                        {p.status}
                      </Badge>
                    </div>
                    <Progress value={p.progress} max={100} showValue />
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog
        isOpen={Boolean(confirmState)}
        onClose={() => setConfirmState(null)}
        variant={confirmState?.status === 'SUSPENDED' ? 'danger' : 'default'}
        title={`Confirm Agency Status Change (${confirmState?.status ?? ''})`}
        description={`Update ${agency.name} in local preview memory only. No backend partner tenant records are changed.`}
        confirmLabel="Confirm Preview Change"
        onConfirm={() => {
          if (!confirmState) return;
          updateAgencyStatus(agency.id, confirmState.status, confirmState.verify);
          toast({ variant: 'success', title: `${agency.name} updated in local preview` });
          setConfirmState(null);
        }}
      />
    </AdminShell>
  );
}
