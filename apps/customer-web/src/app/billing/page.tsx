'use client';

import * as React from 'react';
import {
  CheckCircle2,
  Coins,
  CreditCard,
  FileText,
  Info,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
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
  Input,
  Modal,
  Notification,
  Progress,
  SkeletonCard,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import { FIXTURE_BILLING_PREVIEW } from '../../fixtures/customer-fixtures';

type UsageRow = (typeof FIXTURE_BILLING_PREVIEW.usageHistory)[number];

export default function BillingPage() {
  const { toast } = useToast();
  const { activeWorkspace, viewMode, setViewMode } = useCustomerPreview();

  const [paymentModalOpen, setPaymentModalOpen] = React.useState(false);
  const [upgradeModalTier, setUpgradeModalTier] = React.useState<string | null>(null);
  const [billingEmail, setBillingEmail] = React.useState('billing@acme-growth.example');
  const [orgLegalName, setOrgLegalName] = React.useState(activeWorkspace.name);

  const usageColumns: DataTableColumn<UsageRow>[] = [
    {
      key: 'date',
      header: 'Timestamp',
      sortable: true,
      sortValue: (row) => row.date,
      render: (row) => <span className="text-xs font-mono text-nexus-muted">{row.date}</span>,
    },
    {
      key: 'studio',
      header: 'Studio',
      sortable: true,
      sortValue: (row) => row.studio,
      render: (row) => <span className="text-sm font-medium text-nexus-text">{row.studio}</span>,
    },
    {
      key: 'action',
      header: 'Sample Action',
      render: (row) => <span className="text-sm text-nexus-muted">{row.action}</span>,
    },
    {
      key: 'actor',
      header: 'Member',
      render: (row) => <span className="text-sm text-nexus-text-secondary">{row.actor}</span>,
    },
    {
      key: 'units',
      header: 'Illustrative Units',
      render: (row) => (
        <Badge variant="outline" size="sm">
          {row.illustrativeUnits}
        </Badge>
      ),
    },
  ];

  const handlePaymentPreviewSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentModalOpen(false);
    toast({
      variant: 'info',
      title: 'Billing contact preview noted locally',
      description:
        'No payment method was tokenized or sent to Stripe. Live checkout activates after backend billing integration.',
    });
  };

  const handlePlanPreviewRequest = () => {
    const selected = upgradeModalTier;
    setUpgradeModalTier(null);
    toast({
      variant: 'info',
      title: `Plan preview noted (${selected ?? 'Workspace Tier'})`,
      description:
        'Subscription changes are disabled until pricing is finalized and Stripe billing endpoints are integrated.',
    });
  };

  return (
    <CustomerShell breadcrumbs={[{ label: 'Credits & Billing' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Credits &amp; Billing
              </h1>
              <Badge variant="warning" size="sm">
                Illustrative Preview
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Review workspace credit metering architecture, planned subscription tiers, and billing
              surfaces for {activeWorkspace.name}.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={() => setPaymentModalOpen(true)}>
            <CreditCard className="w-4 h-4" /> Billing Profile Preview
          </Button>
        </div>

        <PreviewStateBar label="Credits & Billing view" />

        <Notification
          variant="warning"
          title="Illustrative Preview — No Live Stripe or Payment Processing"
        >
          Final subscription pricing, currency amounts, credit conversion rates, and live invoices
          are not finalized yet. All balances and unit counts below are illustrative UI placeholders
          only. Future backend dependencies:{' '}
          <code className="font-mono text-xs">GET /billing/credits</code>,{' '}
          <code className="font-mono text-xs">GET /billing/usage</code>, and Stripe Checkout /
          Customer Portal integration.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated billing service unavailable">
            Preview of the recoverable error notice displayed if credit balance or subscription
            metadata cannot be fetched from the billing service.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={Coins}
            title="No credit activity recorded yet"
            description="Once AI studio metering and workspace billing are enabled, monthly credit allocations and usage ledgers will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            {/* Top summary: Current Plan & Illustrative Credit Balance */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-5">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">Workspace Subscription Architecture</CardTitle>
                    <Badge variant="accent" size="sm">
                      Rates TBD
                    </Badge>
                  </div>
                  <CardDescription>{FIXTURE_BILLING_PREVIEW.planStatus}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border border-nexus-border bg-nexus-bg p-4 space-y-2">
                    <p className="text-xs font-medium uppercase tracking-wider text-nexus-muted">
                      Preview Workspace Tier
                    </p>
                    <p className="text-lg font-semibold text-nexus-text">
                      {FIXTURE_BILLING_PREVIEW.planName}
                    </p>
                    <p className="text-xs text-nexus-muted leading-relaxed">
                      Final monthly/annual pricing and studio credit weights will be announced prior
                      to general availability.
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-nexus-muted pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
                      Payment processor: Planned (Stripe — Not Connected)
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-7">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">
                      Illustrative Monthly Credit Allocation
                    </CardTitle>
                    <Badge variant="outline" size="sm">
                      Sample Metering Only
                    </Badge>
                  </div>
                  <CardDescription>
                    Demonstrates how workspace credits will meter across the 5 platform pillars
                    (final credit-to-action rates TBD).
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-2xl font-bold text-nexus-text tabular-nums">
                        {FIXTURE_BILLING_PREVIEW.illustrativeCreditsUsed.toLocaleString()}{' '}
                        <span className="text-sm font-normal text-nexus-muted">
                          / {FIXTURE_BILLING_PREVIEW.illustrativeCreditsQuota.toLocaleString()}{' '}
                          illustrative units
                        </span>
                      </p>
                      <span className="text-xs text-nexus-muted">Reset cadence: Monthly (TBD)</span>
                    </div>
                    <Progress
                      value={FIXTURE_BILLING_PREVIEW.illustrativeCreditsUsed}
                      max={FIXTURE_BILLING_PREVIEW.illustrativeCreditsQuota}
                      label="Illustrative workspace unit consumption"
                      showValue
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-nexus-border">
                    {FIXTURE_BILLING_PREVIEW.usageByPillar.map((row) => (
                      <div key={row.pillar} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-nexus-text">{row.pillar}</span>
                          <span className="text-nexus-muted tabular-nums">
                            {row.units} units ({row.sharePct}%)
                          </span>
                        </div>
                        <Progress value={row.sharePct} max={100} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Planned Subscription Tiers */}
            <section aria-labelledby="planned-tiers-heading" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 id="planned-tiers-heading" className="text-lg font-semibold text-nexus-text">
                    Planned Workspace Tiers
                  </h2>
                  <p className="text-xs text-nexus-muted">
                    Tier scope preview — commercial pricing is marked TBD / Custom until billing
                    launch.
                  </p>
                </div>
                <Badge variant="outline" size="sm">
                  <Layers className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                  3 Planned Tiers
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FIXTURE_BILLING_PREVIEW.plannedTiers.map((tier) => (
                  <Card
                    key={tier.id}
                    className={
                      tier.current
                        ? 'border-nexus-primary ring-1 ring-nexus-primary/20 flex flex-col justify-between'
                        : 'flex flex-col justify-between'
                    }
                  >
                    <CardContent className="p-5 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-nexus-text">{tier.name}</h3>
                          {tier.current && (
                            <Badge variant="primary" size="sm">
                              Preview Active
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-nexus-text">
                            {tier.priceLabel}
                          </span>
                          <span className="text-xs text-nexus-muted">
                            {tier.priceLabel === 'Custom'
                              ? 'Tailored enterprise terms'
                              : 'Commercial pricing pending'}
                          </span>
                        </div>

                        <p className="text-sm text-nexus-muted leading-relaxed">{tier.summary}</p>

                        <ul className="space-y-2 pt-2 border-t border-nexus-border">
                          {tier.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs text-nexus-text-secondary"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-nexus-primary shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        variant={tier.current ? 'secondary' : 'outline'}
                        size="sm"
                        className="w-full"
                        onClick={() => setUpgradeModalTier(tier.name)}
                      >
                        {tier.current ? 'Inspect Preview Tier' : 'Preview Plan Switch'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Usage History Table */}
            <section aria-labelledby="usage-history-heading" className="space-y-3">
              <div>
                <h2 id="usage-history-heading" className="text-lg font-semibold text-nexus-text">
                  Sample Credit Usage Ledger
                </h2>
                <p className="text-xs text-nexus-muted">
                  Illustrative studio activity ledger — final per-action unit schedules are TBD.
                </p>
              </div>
              <DataTable
                data={[...FIXTURE_BILLING_PREVIEW.usageHistory]}
                columns={usageColumns}
                getRowKey={(row) => row.id}
                searchable
                searchPlaceholder="Filter sample usage by studio or member..."
                pageSize={5}
              />
            </section>

            {/* Billing History & Invoices (Honest Empty State) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Invoices &amp; Payment History</CardTitle>
                <CardDescription>
                  No real invoices exist during the frontend preview stage.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EmptyState
                  icon={FileText}
                  title="No live invoices yet"
                  description="Downloadable PDF invoices, tax IDs, and payment receipts will appear here after commercial billing and Stripe integration go live."
                />
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Billing Profile / Payment UI Preview Modal (No Stripe SDK) */}
      <Modal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        title="Billing Profile & Payment Method (UI Preview)"
        description="Preview of workspace billing contact details. Card inputs and Stripe Elements are intentionally omitted until backend billing integration."
      >
        <form onSubmit={handlePaymentPreviewSave} className="space-y-4">
          <Notification variant="info" title="No payment details collected">
            Do not enter real payment card numbers here. Live payment methods will be handled via
            hosted Stripe Checkout / Customer Portal.
          </Notification>

          <Input
            label="Organization / Legal Name (Preview)"
            value={orgLegalName}
            onChange={(e) => setOrgLegalName(e.target.value)}
            required
          />
          <Input
            label="Billing Contact Email (Preview)"
            type="email"
            value={billingEmail}
            onChange={(e) => setBillingEmail(e.target.value)}
            required
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setPaymentModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Preview Contact
            </Button>
          </div>
        </form>
      </Modal>

      {/* Plan Switch Preview Modal */}
      <Modal
        isOpen={Boolean(upgradeModalTier)}
        onClose={() => setUpgradeModalTier(null)}
        title={`Plan Preview — ${upgradeModalTier ?? ''}`}
        description="Subscription upgrades and billing cycles are not active in frontend preview mode."
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-nexus-border bg-nexus-bg p-4">
            <Info className="w-5 h-5 text-nexus-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-nexus-muted leading-relaxed">
              Commercial pricing for <strong className="text-nexus-text">{upgradeModalTier}</strong>{' '}
              is currently <strong className="text-nexus-text">TBD / Custom</strong>. No charge or
              subscription modification will occur.
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setUpgradeModalTier(null)}>
              Close
            </Button>
            <Button variant="primary" onClick={handlePlanPreviewRequest}>
              Acknowledge Preview
            </Button>
          </div>
        </div>
      </Modal>
    </CustomerShell>
  );
}
