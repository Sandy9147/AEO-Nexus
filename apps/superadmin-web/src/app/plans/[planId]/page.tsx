'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Notification,
  buttonVariants,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../../context/superadmin-preview-context';
import { CreditCardIcon } from '../../../components/common/superadmin-icons';

export default function SuperAdminPlanDetailPage({
  params,
}: {
  params: { planId: string };
}) {
  const { plans, tenants } = useSuperAdminPreview();
  const plan = plans.find((p) => p.id === params.planId);

  if (!plan) {
    return (
      <SuperAdminShell
        breadcrumbs={[
          { label: 'Plans & Commercial', href: '/plans' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={CreditCardIcon}
          title="Commercial plan not found"
          description="This plan identifier does not exist in the local Superadmin commercial fixtures."
        />
        <div className="flex justify-center">
          <Link href="/plans" className={buttonVariants({ variant: 'primary' })}>
            Back to Plans
          </Link>
        </div>
      </SuperAdminShell>
    );
  }

  const assignedTenants = tenants.filter((t) => t.planId === plan.id);

  return (
    <SuperAdminShell
      breadcrumbs={[
        { label: 'Plans & Commercial', href: '/plans' },
        { label: plan.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{plan.name}</h1>
              <Badge variant="warning" size="sm">
                {plan.commercialPriceLabel}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">{plan.audience}</p>
          </div>
          <Link href="/plans" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            All Plans
          </Link>
        </div>

        <Notification variant="warning" title="Commercial Schedule TBD — No Live Billing">
          No Stripe product IDs or approved live prices are configured in this frontend-only stage.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-6">
            <CardHeader>
              <CardTitle className="text-base">Quota &amp; Entitlement Summary</CardTitle>
              <CardDescription>{plan.illustrativeRevenueNote}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 flex justify-between">
                <span className="text-nexus-muted">Seat Allocation</span>
                <span className="font-semibold text-nexus-text">{plan.seatLimitLabel}</span>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 flex justify-between">
                <span className="text-nexus-muted">Workspaces</span>
                <span className="font-semibold text-nexus-text">{plan.workspaceLimitLabel}</span>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 flex justify-between">
                <span className="text-nexus-muted">Monthly Unit Quota</span>
                <span className="font-semibold text-nexus-text">{plan.monthlyUnitQuotaLabel}</span>
              </div>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 flex justify-between">
                <span className="text-nexus-muted">Studio Access</span>
                <span className="font-semibold text-nexus-text">{plan.studioAccessLabel}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-6">
            <CardHeader>
              <CardTitle className="text-base">
                Assigned Sample Tenants ({assignedTenants.length})
              </CardTitle>
              <CardDescription>Tenants mapped to this tier in deterministic fixtures.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {assignedTenants.map((t) => (
                <Link
                  key={t.id}
                  href={`/tenants/${t.id}`}
                  className="flex items-center justify-between rounded-xl border border-nexus-border bg-nexus-bg p-3 hover:border-nexus-primary transition-colors"
                >
                  <div>
                    <p className="text-sm font-semibold text-nexus-text">{t.name}</p>
                    <p className="text-xs text-nexus-muted">
                      {t.illustrativeUnitsUsed.toLocaleString()} /{' '}
                      {t.illustrativeUnitsQuota.toLocaleString()} sample units
                    </p>
                  </div>
                  <Badge variant={t.status === 'ACTIVE' ? 'success' : 'warning'} size="sm">
                    {t.status}
                  </Badge>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </SuperAdminShell>
  );
}
