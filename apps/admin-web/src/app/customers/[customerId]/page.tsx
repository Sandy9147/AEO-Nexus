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
import { CustomerStatus } from '../../../fixtures/admin-fixtures';
import { UsersIcon } from '../../../components/common/admin-icons';

export default function AdminCustomerDetailPage({
  params,
}: {
  params: { customerId: string };
}) {
  const { toast } = useToast();
  const { customers, agencies, projects, subscriptions, updateCustomerStatus } = useAdminPreview();

  const customer = customers.find((c) => c.id === params.customerId);
  const [confirmNextStatus, setConfirmNextStatus] = React.useState<CustomerStatus | null>(null);

  if (!customer) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Customers', href: '/customers' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={UsersIcon}
          title="Customer record not found"
          description="The requested customer ID is not in the local Admin Portal preview dataset."
        />
        <div className="flex justify-center">
          <Link href="/customers" className={buttonVariants({ variant: 'primary' })}>
            Back to Customers
          </Link>
        </div>
      </AdminShell>
    );
  }

  const agency = customer.agencyId ? agencies.find((a) => a.id === customer.agencyId) : null;
  const sub = subscriptions.find((s) => s.id === customer.subscriptionId);
  const linkedProjects = projects.filter((p) => p.customerId === customer.id);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Customers', href: '/customers' },
        { label: customer.organization },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                {customer.organization}
              </h1>
              <Badge
                variant={
                  customer.status === 'ACTIVE'
                    ? 'success'
                    : customer.status === 'TRIAL'
                      ? 'accent'
                      : 'danger'
                }
                size="sm"
              >
                {customer.status}
              </Badge>
              <Badge variant="outline" size="sm">
                {customer.accountType}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Primary Contact: {customer.name} ({customer.email}) • Region: {customer.region}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {customer.status !== 'ACTIVE' && (
              <Button variant="primary" size="sm" onClick={() => setConfirmNextStatus('ACTIVE')}>
                Reactivate Preview
              </Button>
            )}
            {customer.status !== 'SUSPENDED' && (
              <Button variant="danger" size="sm" onClick={() => setConfirmNextStatus('SUSPENDED')}>
                Suspend Preview
              </Button>
            )}
          </div>
        </div>

        <Notification variant="info" title="Tenant Data Separation & Preview Mode">
          Admin Console displays governance metadata only — private customer documents and studio
          generations remain isolated. Status changes are local preview state only.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle className="text-base">Account Profile &amp; Governance Summary</CardTitle>
              <CardDescription>Registered {customer.registeredAt} • Last active {customer.lastActive}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-nexus-muted">Workspaces Provisioned</p>
                  <p className="font-semibold text-nexus-text">{customer.workspaceCount} workspace(s)</p>
                </div>
                <div>
                  <p className="text-xs text-nexus-muted">Associated Agency Partner</p>
                  {agency ? (
                    <Link
                      href={`/agencies/${agency.id}`}
                      className="font-semibold text-nexus-primary hover:underline"
                    >
                      {agency.name}
                    </Link>
                  ) : (
                    <p className="font-medium text-nexus-text">Direct Self-Serve Account</p>
                  )}
                </div>
              </div>
              <div className="pt-3 border-t border-nexus-border">
                <p className="text-xs text-nexus-muted mb-1">Admin Governance Notes</p>
                <p className="text-sm text-nexus-text-secondary leading-relaxed">{customer.notes}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-base">Subscription Preview</CardTitle>
              <CardDescription>{sub?.commercialLabel ?? 'No subscription linked'}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sub ? (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-nexus-text">{sub.planName}</span>
                    <Badge variant="outline" size="sm">
                      {sub.status.replace('_PREVIEW', '')}
                    </Badge>
                  </div>
                  <Progress
                    value={sub.illustrativeCreditsUsed}
                    max={sub.illustrativeCreditsQuota}
                    label="Illustrative Credits"
                    showValue
                  />
                  <Link
                    href={`/subscriptions/${sub.id}`}
                    className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
                  >
                    Inspect Subscription Details
                  </Link>
                </>
              ) : (
                <p className="text-xs text-nexus-muted">No preview subscription record attached.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Associated Projects ({linkedProjects.length})</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {linkedProjects.length === 0 ? (
                <p className="text-xs text-nexus-muted">No projects associated with this tenant.</p>
              ) : (
                linkedProjects.map((proj) => (
                  <div key={proj.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/projects/${proj.id}`}
                        className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
                      >
                        {proj.name}
                      </Link>
                      <Badge variant="outline" size="sm">
                        {proj.status}
                      </Badge>
                    </div>
                    <Progress value={proj.progress} max={100} showValue />
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Account Activity (Preview)</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {customer.recentActivity.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm text-nexus-text">{item.summary}</p>
                  <p className="text-xs text-nexus-muted mt-0.5">{item.timestamp}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog
        isOpen={Boolean(confirmNextStatus)}
        onClose={() => setConfirmNextStatus(null)}
        variant={confirmNextStatus === 'SUSPENDED' ? 'danger' : 'default'}
        title={`Confirm ${confirmNextStatus ?? ''} Status Change (Preview)`}
        description={`Change ${customer.organization} to ${confirmNextStatus ?? ''} in local preview memory only. No backend user record or login session is modified.`}
        confirmLabel="Confirm Preview Update"
        onConfirm={() => {
          if (!confirmNextStatus) return;
          updateCustomerStatus(customer.id, confirmNextStatus);
          toast({ variant: 'success', title: `Customer status updated to ${confirmNextStatus}` });
          setConfirmNextStatus(null);
        }}
      />
    </AdminShell>
  );
}
