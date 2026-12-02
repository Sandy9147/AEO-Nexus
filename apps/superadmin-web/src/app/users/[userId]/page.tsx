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
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../../context/superadmin-preview-context';
import { GlobalUserStatus } from '../../../fixtures/superadmin-fixtures';
import { UsersIcon } from '../../../components/common/superadmin-icons';

export default function SuperAdminUserDetailPage({
  params,
}: {
  params: { userId: string };
}) {
  const { users, updateUserStatus } = useSuperAdminPreview();
  const { toast } = useToast();
  const [confirmNext, setConfirmNext] = React.useState<GlobalUserStatus | null>(null);

  const user = users.find((u) => u.id === params.userId);

  if (!user) {
    return (
      <SuperAdminShell
        breadcrumbs={[
          { label: 'Global Users', href: '/users' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={UsersIcon}
          title="User profile not found"
          description="This user identifier does not exist in the local Superadmin preview fixtures."
        />
        <div className="flex justify-center">
          <Link href="/users" className={buttonVariants({ variant: 'primary' })}>
            Back to Global Users
          </Link>
        </div>
      </SuperAdminShell>
    );
  }

  return (
    <SuperAdminShell
      breadcrumbs={[
        { label: 'Global Users', href: '/users' },
        { label: user.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{user.name}</h1>
              <Badge
                variant={
                  user.status === 'ACTIVE'
                    ? 'success'
                    : user.status === 'INVITED'
                      ? 'warning'
                      : 'danger'
                }
                size="sm"
              >
                {user.status}
              </Badge>
              <Badge variant="outline" size="sm">
                {user.role.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              {user.email} • Region: {user.region} • Joined: {user.joinedAt}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {user.status === 'SUSPENDED' ? (
              <Button variant="primary" size="sm" onClick={() => setConfirmNext('ACTIVE')}>
                Restore Account Preview
              </Button>
            ) : (
              <Button variant="danger" size="sm" onClick={() => setConfirmNext('SUSPENDED')}>
                Suspend Account Preview
              </Button>
            )}
          </div>
        </div>

        <Notification variant="info" title="Preview Identity Profile Only">
          No live identity provider, password store, or JWT session is modified from this screen.
        </Notification>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tenant Association &amp; Security Posture</CardTitle>
            <CardDescription>Cross-tenant scope mapping and sample MFA status.</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <dt className="text-xs text-nexus-muted">Primary Tenant</dt>
                <dd className="font-semibold mt-0.5">
                  <Link
                    href={`/tenants/${user.tenantId}`}
                    className="text-nexus-primary hover:underline"
                  >
                    {user.tenantName}
                  </Link>
                </dd>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <dt className="text-xs text-nexus-muted">Agency Association</dt>
                <dd className="font-semibold text-nexus-text mt-0.5">
                  {user.agencyName ?? 'Direct Customer'}
                </dd>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <dt className="text-xs text-nexus-muted">MFA Status</dt>
                <dd className="font-semibold text-nexus-text mt-0.5">{user.mfaStatus}</dd>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3">
                <dt className="text-xs text-nexus-muted">Last Active (Sample)</dt>
                <dd className="font-semibold text-nexus-text mt-0.5">{user.lastActive}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      <AlertDialog
        isOpen={Boolean(confirmNext)}
        onClose={() => setConfirmNext(null)}
        variant={confirmNext === 'SUSPENDED' ? 'danger' : 'default'}
        title={`Update ${user.name} status to ${confirmNext ?? ''} (Preview)?`}
        description="Local state update only — no real authentication or authorization mutation occurs."
        confirmLabel="Confirm Preview Change"
        onConfirm={() => {
          if (!confirmNext) return;
          updateUserStatus(user.id, confirmNext);
          toast({
            variant: confirmNext === 'SUSPENDED' ? 'warning' : 'success',
            title: `${user.name} marked ${confirmNext} (Preview)`,
          });
          setConfirmNext(null);
        }}
      />
    </SuperAdminShell>
  );
}
