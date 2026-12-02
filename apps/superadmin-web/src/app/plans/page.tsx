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
  KPIStatCard,
  Notification,
  SkeletonTable,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  buttonVariants,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { CheckIcon, CreditCardIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminPlansPage() {
  const { viewMode, setViewMode, plans, tenants } = useSuperAdminPreview();

  const totalPreviewSubs = plans.reduce((acc, p) => acc + p.activeSubscriptionsPreview, 0);

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Plans & Commercial' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Plans &amp; Commercial Configuration
            </h1>
            <Badge variant="warning" size="sm">
              Pricing TBD — Illustrative Only
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            Global commercial plan definitions, feature comparison matrix, usage quota previews,
            and subscription distribution across tenants.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Plans & Commercial" />

        <Notification
          variant="warning"
          title="No Stripe or Billing Provider Connected — Unconfirmed Pricing Marked TBD"
        >
          Commercial pricing has <strong>not</strong> been finalized and no payment processor is
          connected. Displayed plan quotas, subscription counts, and commercial summaries are
          strictly illustrative previews.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated commercial catalog error">
            Preview of the error notice when commercial plan blueprints cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={CreditCardIcon}
            title="No commercial plans configured"
            description="Platform tiers, quota limits, and subscription distribution will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <KPIStatCard
                label="Configured Plan Tiers"
                value={plans.length}
                delta="Starter / Growth / Enterprise"
                trend="neutral"
                helperText="Commercial pricing TBD"
              />
              <KPIStatCard
                label="Sample Active Subscriptions"
                value={totalPreviewSubs}
                delta={`${tenants.length} fixture tenants`}
                trend="up"
                helperText="Illustrative distribution"
              />
              <KPIStatCard
                label="Live Revenue / MRR"
                value="TBD"
                delta="Stripe Not Connected"
                trend="neutral"
                helperText="No approved live pricing"
              />
            </div>

            {/* Plan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <Card key={plan.id} className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base">{plan.name}</CardTitle>
                      <Badge variant="primary" size="sm">
                        {plan.activeSubscriptionsPreview} tenant(s)
                      </Badge>
                    </div>
                    <CardDescription>{plan.audience}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 space-y-1">
                      <p className="text-lg font-bold text-nexus-text">{plan.commercialPriceLabel}</p>
                      <p className="text-xs text-nexus-muted">{plan.illustrativeRevenueNote}</p>
                    </div>

                    <dl className="space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-nexus-muted">Seat Limit</dt>
                        <dd className="font-medium text-nexus-text">{plan.seatLimitLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-nexus-muted">Workspaces</dt>
                        <dd className="font-medium text-nexus-text">{plan.workspaceLimitLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-nexus-muted">Quota Preview</dt>
                        <dd className="font-medium text-nexus-text">{plan.monthlyUnitQuotaLabel}</dd>
                      </div>
                    </dl>

                    <Link
                      href={`/plans/${plan.id}`}
                      className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
                    >
                      Inspect Plan &amp; Quotas
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Plan Feature Comparison Matrix */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Plan Feature Comparison Matrix (Preview)</CardTitle>
                <CardDescription>
                  Entitlement blueprint comparing Starter, Growth, and Agency &amp; Enterprise tiers.
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Platform Capability</TableHead>
                      {plans.map((p) => (
                        <TableHead key={p.id}>{p.name}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(
                      [
                        { key: 'multiWorkspace', label: 'Multi-Workspace Partitions' },
                        { key: 'agencyDelegation', label: 'Agency Partner Delegation' },
                        { key: 'customRbac', label: 'Custom RBAC & Approval Gates' },
                        { key: 'dedicatedSupportSla', label: 'Dedicated Escalation SLA' },
                        { key: 'ssoPreview', label: 'Enterprise SAML / SSO (Planned)' },
                      ] as const
                    ).map((row) => (
                      <TableRow key={row.key}>
                        <TableCell className="font-medium text-nexus-text">{row.label}</TableCell>
                        {plans.map((p) => (
                          <TableCell key={p.id}>
                            {p.features[row.key] ? (
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-primary">
                                <CheckIcon className="w-3.5 h-3.5" /> Included (Preview)
                              </span>
                            ) : (
                              <span className="text-xs text-nexus-muted">—</span>
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </SuperAdminShell>
  );
}
