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
import { SubscriptionStatus } from '../../../fixtures/admin-fixtures';
import { CreditCardIcon } from '../../../components/common/admin-icons';

export default function AdminSubscriptionDetailPage({
  params,
}: {
  params: { subscriptionId: string };
}) {
  const { toast } = useToast();
  const { subscriptions, customers, updateSubscriptionStatus } = useAdminPreview();

  const sub = subscriptions.find((s) => s.id === params.subscriptionId);
  const [confirmNext, setConfirmNext] = React.useState<SubscriptionStatus | null>(null);

  if (!sub) {
    return (
      <AdminShell
        breadcrumbs={[
          { label: 'Subscriptions & Plans', href: '/subscriptions' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={CreditCardIcon}
          title="Subscription record not found"
          description="Return to Subscriptions to inspect available local preview records."
        />
        <div className="flex justify-center">
          <Link href="/subscriptions" className={buttonVariants({ variant: 'primary' })}>
            Back to Subscriptions
          </Link>
        </div>
      </AdminShell>
    );
  }

  const customer = customers.find((c) => c.id === sub.customerId);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Subscriptions & Plans', href: '/subscriptions' },
        { label: sub.id },
      ]}
    >
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                {customer?.organization ?? sub.customerId} — {sub.planName}
              </h1>
              <Badge variant="primary" size="sm">
                {sub.status.replace('_PREVIEW', '')}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Record ID: <code className="font-mono text-xs">{sub.id}</code> • {sub.commercialLabel}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {sub.status !== 'ACTIVE_PREVIEW' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setConfirmNext('ACTIVE_PREVIEW')}
              >
                Activate Preview
              </Button>
            )}
            {sub.status !== 'PAUSED_PREVIEW' && (
              <Button variant="danger" size="sm" onClick={() => setConfirmNext('PAUSED_PREVIEW')}>
                Pause Preview
              </Button>
            )}
          </div>
        </div>

        <Notification variant="warning" title="Illustrative Subscription Record Only">
          No Stripe customer, payment method, or live billing cycle is connected to this record.
        </Notification>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Allocation &amp; Renewal Summary</CardTitle>
            <CardDescription>
              Billing Cadence: {sub.billingCycle} • Renewal Date: {sub.renewalDate}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <Progress
              value={sub.seatsUsed}
              max={sub.seatsQuota}
              label={`Seats Used: ${sub.seatsUsed} / ${sub.seatsQuota}`}
              showValue
            />
            <Progress
              value={sub.illustrativeCreditsUsed}
              max={sub.illustrativeCreditsQuota}
              label={`Illustrative Credits: ${sub.illustrativeCreditsUsed.toLocaleString()} / ${sub.illustrativeCreditsQuota.toLocaleString()} units (TBD)`}
              showValue
            />
            {customer && (
              <div className="pt-3 border-t border-nexus-border flex items-center justify-between">
                <span className="text-xs text-nexus-muted">
                  Customer Account: {customer.organization}
                </span>
                <Link
                  href={`/customers/${customer.id}`}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Open Customer Profile
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AlertDialog
        isOpen={Boolean(confirmNext)}
        onClose={() => setConfirmNext(null)}
        variant={confirmNext === 'PAUSED_PREVIEW' ? 'danger' : 'default'}
        title="Confirm Preview Subscription Change"
        description="Updates subscription state in browser memory only. No external payment provider is called."
        confirmLabel="Confirm Preview Update"
        onConfirm={() => {
          if (!confirmNext) return;
          updateSubscriptionStatus(sub.id, confirmNext);
          toast({ variant: 'success', title: 'Subscription status updated locally' });
          setConfirmNext(null);
        }}
      />
    </AdminShell>
  );
}
