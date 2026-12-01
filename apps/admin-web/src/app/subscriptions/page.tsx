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
  DataTable,
  DataTableColumn,
  EmptyState,
  KPIStatCard,
  Notification,
  Progress,
  SkeletonTable,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import {
  AdminSubscriptionRecord,
  FIXTURE_PLANS,
  SubscriptionStatus,
} from '../../fixtures/admin-fixtures';
import { CheckIcon, CreditCardIcon } from '../../components/common/admin-icons';

export default function AdminSubscriptionsPage() {
  const { toast } = useToast();
  const {
    subscriptions,
    customers,
    updateSubscriptionStatus,
    viewMode,
    setViewMode,
  } = useAdminPreview();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | SubscriptionStatus>('ALL');
  const [confirmTarget, setConfirmTarget] = React.useState<{
    sub: AdminSubscriptionRecord;
    nextStatus: SubscriptionStatus;
  } | null>(null);

  const filtered = React.useMemo(
    () =>
      statusFilter === 'ALL'
        ? subscriptions
        : subscriptions.filter((s) => s.status === statusFilter),
    [subscriptions, statusFilter],
  );

  const totalCreditsUsed = subscriptions.reduce((sum, s) => sum + s.illustrativeCreditsUsed, 0);

  const columns: DataTableColumn<AdminSubscriptionRecord>[] = [
    {
      key: 'customer',
      header: 'Customer',
      render: (s) => {
        const cust = customers.find((c) => c.id === s.customerId);
        return (
          <div>
            <Link
              href={`/subscriptions/${s.id}`}
              className="text-sm font-semibold text-nexus-text hover:text-nexus-primary"
            >
              {cust?.organization ?? s.customerId}
            </Link>
            <p className="text-xs text-nexus-muted">{s.commercialLabel}</p>
          </div>
        );
      },
    },
    {
      key: 'plan',
      header: 'Plan Blueprint',
      sortable: true,
      sortValue: (s) => s.planName,
      render: (s) => (
        <Badge variant="outline" size="sm">
          {s.planName}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status (Preview)',
      sortable: true,
      sortValue: (s) => s.status,
      render: (s) => (
        <Badge
          variant={
            s.status === 'ACTIVE_PREVIEW'
              ? 'success'
              : s.status === 'TRIAL_PREVIEW'
                ? 'accent'
                : 'warning'
          }
          size="sm"
        >
          {s.status.replace('_PREVIEW', '')}
        </Badge>
      ),
    },
    {
      key: 'usage',
      header: 'Illustrative Credits',
      sortable: true,
      sortValue: (s) => s.illustrativeCreditsUsed,
      render: (s) => (
        <div className="w-28">
          <Progress
            value={s.illustrativeCreditsUsed}
            max={s.illustrativeCreditsQuota}
            showValue
          />
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (s) => (
        <div className="flex items-center gap-1.5">
          <Link
            href={`/subscriptions/${s.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Inspect
          </Link>
          {s.status === 'PAUSED_PREVIEW' ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setConfirmTarget({ sub: s, nextStatus: 'ACTIVE_PREVIEW' })}
            >
              Resume
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmTarget({ sub: s, nextStatus: 'PAUSED_PREVIEW' })}
            >
              Pause
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Subscriptions & Plans' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Subscription &amp; Plan Operations
              </h1>
              <Badge variant="warning" size="sm">
                Illustrative Billing Preview
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Inspect planned commercial tiers, preview tenant subscriptions, and review
              illustrative credit consumption.
            </p>
          </div>
        </div>

        <AdminPreviewStateBar label="Subscriptions" />

        <Notification
          variant="warning"
          title="No Live Stripe Connection — Illustrative Metrics Only"
        >
          Commercial pricing is currently <strong>TBD / Custom</strong>, and no Stripe or payment
          provider is connected. None of the displayed subscription counts, renewal dates, or usage
          totals represent live revenue or real charges.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated billing ledger unavailable">
            Preview of the error state when subscription records cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={CreditCardIcon}
            title="No subscription records found"
            description="Customer subscriptions and plan allocations will populate here once billing connects."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <KPIStatCard
                label="Active Preview Plans"
                value={subscriptions.filter((s) => s.status === 'ACTIVE_PREVIEW').length}
                delta="No live billing"
                trend="neutral"
                helperText="Local fixture records only"
              />
              <KPIStatCard
                label="Commercial Revenue"
                value="TBD"
                delta="Stripe Not Connected"
                trend="neutral"
                helperText="Pricing pending GA launch"
              />
              <KPIStatCard
                label="Illustrative Units Metered"
                value={totalCreditsUsed.toLocaleString()}
                delta="Sample units"
                trend="up"
                helperText="Final unit schedules TBD"
              />
            </div>

            {/* Plan Blueprints */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FIXTURE_PLANS.map((plan) => (
                <Card key={plan.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base">{plan.name}</CardTitle>
                      <Badge variant="outline" size="sm">
                        {plan.activePreviewCount} tenant(s)
                      </Badge>
                    </div>
                    <CardDescription>{plan.audience}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-nexus-text">{plan.priceLabel}</span>
                      <span className="text-xs text-nexus-muted">{plan.seatLimitLabel}</span>
                    </div>
                    <ul className="space-y-1.5 pt-2 border-t border-nexus-border">
                      {plan.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-nexus-text-secondary">
                          <CheckIcon className="w-3.5 h-3.5 text-nexus-primary shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter subscriptions by status">
              {(
                [
                  { value: 'ALL', label: 'All' },
                  { value: 'ACTIVE_PREVIEW', label: 'Active' },
                  { value: 'TRIAL_PREVIEW', label: 'Trial' },
                  { value: 'PAUSED_PREVIEW', label: 'Paused' },
                ] as const
              ).map((pill) => {
                const active = statusFilter === pill.value;
                return (
                  <button
                    key={pill.value}
                    type="button"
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
              searchPlaceholder="Search subscriptions by plan or status..."
              pageSize={8}
            />
          </>
        )}
      </div>

      <AlertDialog
        isOpen={Boolean(confirmTarget)}
        onClose={() => setConfirmTarget(null)}
        variant={confirmTarget?.nextStatus === 'PAUSED_PREVIEW' ? 'danger' : 'default'}
        title={`Confirm Subscription ${confirmTarget?.nextStatus === 'PAUSED_PREVIEW' ? 'Pause' : 'Resume'} (Preview)`}
        description="Updates subscription preview status in local memory only. No Stripe subscription, invoice, or payment method is affected."
        confirmLabel="Confirm Preview Update"
        onConfirm={() => {
          if (!confirmTarget) return;
          updateSubscriptionStatus(confirmTarget.sub.id, confirmTarget.nextStatus);
          toast({ variant: 'success', title: 'Subscription preview status updated locally' });
          setConfirmTarget(null);
        }}
      />
    </AdminShell>
  );
}
