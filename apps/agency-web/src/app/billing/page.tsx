'use client';

import * as React from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Modal,
  Notification,
  Progress,
  SkeletonCard,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { FIXTURE_AGENCY_BILLING } from '../../fixtures/agency-fixtures';
import { CheckIcon, CreditCardIcon, FileTextIcon } from '../../components/common/agency-icons';

export default function AgencyBillingPage() {
  const { toast } = useToast();
  const { clients, viewMode, setViewMode } = useAgencyPreview();
  const [selectedTier, setSelectedTier] = React.useState<string | null>(null);

  return (
    <AgencyShell breadcrumbs={[{ label: 'Billing & Quotas' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Agency Billing &amp; Pooled Quotas
              </h1>
              <Badge variant="warning" size="sm">
                Illustrative Preview
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Review pooled agency credit distribution across client workspaces and planned partner
              tiers.
            </p>
          </div>
        </div>

        <AgencyPreviewStateBar label="Billing & Quotas" />

        <Notification
          variant="warning"
          title="Illustrative Preview — No Live Stripe or Payment Processing"
        >
          Agency commercial pricing, pooled credit conversion rates, and live invoicing are not
          finalized yet. All tier prices are marked <strong>TBD / Custom</strong> and no payment
          methods or invoices are processed during Stage F4.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated billing service unavailable">
            Preview of the error notice when agency quota or subscription metadata cannot be
            retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={CreditCardIcon}
            title="No pooled quota allocations recorded"
            description="Once agency billing is enabled, pooled credits and per-client allocation caps will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-5">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">Partner Subscription Blueprint</CardTitle>
                    <Badge variant="accent" size="sm">
                      Rates TBD
                    </Badge>
                  </div>
                  <CardDescription>{FIXTURE_AGENCY_BILLING.planStatus}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="rounded-xl border border-nexus-border bg-nexus-bg p-4 space-y-1.5">
                    <p className="text-xs uppercase tracking-wider text-nexus-muted font-medium">
                      Active Preview Tier
                    </p>
                    <p className="text-base font-semibold text-nexus-text">
                      {FIXTURE_AGENCY_BILLING.planName}
                    </p>
                    <p className="text-xs text-nexus-muted">
                      Payment Processor: Planned (Stripe — Not Connected)
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-7">
                <CardHeader>
                  <CardTitle className="text-base">
                    Illustrative Pooled Credit Allocation Across Clients
                  </CardTitle>
                  <CardDescription>
                    {FIXTURE_AGENCY_BILLING.pooledCreditsUsed.toLocaleString()} /{' '}
                    {FIXTURE_AGENCY_BILLING.pooledCreditsQuota.toLocaleString()} illustrative units
                    (unit schedules TBD).
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress
                    value={FIXTURE_AGENCY_BILLING.pooledCreditsUsed}
                    max={FIXTURE_AGENCY_BILLING.pooledCreditsQuota}
                    label="Agency Pooled Usage (Sample)"
                    showValue
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-nexus-border">
                    {clients.map((c) => (
                      <div key={c.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-nexus-text truncate">{c.name}</span>
                          <span className="text-nexus-muted tabular-nums">
                            {c.illustrativeCreditsUsed}/{c.illustrativeCreditsCap}
                          </span>
                        </div>
                        <Progress
                          value={c.illustrativeCreditsUsed}
                          max={c.illustrativeCreditsCap}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Planned Agency Tiers */}
            <section aria-labelledby="agency-tiers-heading" className="space-y-3">
              <div>
                <h2 id="agency-tiers-heading" className="text-lg font-semibold text-nexus-text">
                  Planned Agency Partner Tiers
                </h2>
                <p className="text-xs text-nexus-muted">
                  All commercial pricing is intentionally marked TBD / Custom until billing launch.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FIXTURE_AGENCY_BILLING.plannedTiers.map((tier) => (
                  <Card
                    key={tier.id}
                    className={
                      tier.current
                        ? 'border-nexus-primary ring-1 ring-nexus-primary/20 flex flex-col justify-between'
                        : 'flex flex-col justify-between'
                    }
                  >
                    <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-nexus-text">{tier.name}</h3>
                          {tier.current && (
                            <Badge variant="primary" size="sm">
                              Preview Active
                            </Badge>
                          )}
                        </div>
                        <p className="text-2xl font-bold text-nexus-text">{tier.priceLabel}</p>
                        <p className="text-xs text-nexus-muted leading-relaxed">{tier.summary}</p>
                        <ul className="space-y-1.5 pt-2 border-t border-nexus-border">
                          {tier.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs text-nexus-text-secondary"
                            >
                              <CheckIcon className="w-3.5 h-3.5 text-nexus-primary shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button
                        variant={tier.current ? 'secondary' : 'outline'}
                        size="sm"
                        className="w-full"
                        onClick={() => setSelectedTier(tier.name)}
                      >
                        Inspect Tier Preview
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Honest Invoices Empty State */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Partner Invoices &amp; Receipts</CardTitle>
                <CardDescription>No real invoices exist during frontend preview.</CardDescription>
              </CardHeader>
              <CardContent>
                <EmptyState
                  icon={FileTextIcon}
                  title="No live agency invoices yet"
                  description="Consolidated partner invoices and per-client usage statements will activate after commercial billing integration."
                />
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedTier)}
        onClose={() => setSelectedTier(null)}
        title={`Agency Tier Preview — ${selectedTier ?? ''}`}
        description="Commercial pricing and Stripe billing endpoints are not connected in Stage F4."
      >
        <div className="space-y-4">
          <p className="text-sm text-nexus-muted leading-relaxed">
            No subscription change or payment charge will be triggered for{' '}
            <strong className="text-nexus-text">{selectedTier}</strong>. Final partner rates are{' '}
            <strong className="text-nexus-text">TBD / Custom</strong>.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSelectedTier(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setSelectedTier(null);
                toast({
                  variant: 'info',
                  title: 'Tier preview acknowledged',
                  description: 'No payment or subscription mutation occurred.',
                });
              }}
            >
              Acknowledge Preview
            </Button>
          </div>
        </div>
      </Modal>
    </AgencyShell>
  );
}
