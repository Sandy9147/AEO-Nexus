import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Badge,
  Card,
  Notification,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  buttonVariants,
  cn,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { FaqAccordion } from '../../components/marketing/faq-accordion';
import {
  FAQ_ITEMS,
  PRICING_COMPARISON_ROWS,
  PRICING_TIERS,
} from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Pricing & Credit Model',
  description:
    'Review the planned AEO Nexus workspace tier structure, feature comparison, and unified credit-system design. Final commercial pricing is coming soon.',
};

export default function PricingPage() {
  const pricingFaqs = FAQ_ITEMS.filter(
    (item) => item.category === 'Pricing & Credits' || item.id === 'faq-studios-status',
  );

  return (
    <PublicPageShell>
      {/* Header */}
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
          <div className="max-w-3xl space-y-4">
            <Badge variant="warning" size="sm">
              Pricing Coming Soon — Illustrative Packaging Structure
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
              Simple workspace tiers powered by a unified credit model.
            </h1>
            <p className="text-base sm:text-lg text-nexus-muted leading-relaxed">
              Final subscription prices, billing intervals, credit conversion rates, and live
              payment checkout are not yet active. Below is our planned packaging architecture to
              help teams evaluate how AEO Nexus will scale.
            </p>
          </div>

          <Notification variant="info" title="Transparent Commercial Status">
            No live payment processing or finalized commercial entitlements are enabled during the
            frontend preview phase. All tier descriptions below are clearly marked as planned
            packaging structures.
          </Notification>
        </div>
      </section>

      {/* Planned Tier Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier) => (
            <Card
              key={tier.id}
              className={cn(
                'p-6 sm:p-7 flex flex-col justify-between gap-6',
                tier.highlighted && 'border-nexus-primary ring-1 ring-nexus-primary',
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={tier.highlighted ? 'primary' : 'outline'} size="sm">
                    {tier.statusLabel}
                  </Badge>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-nexus-text">{tier.name}</h2>
                  <p className="text-xs text-nexus-muted mt-1">{tier.audience}</p>
                </div>

                <div className="py-3 border-y border-nexus-border">
                  <span className="text-3xl font-bold text-nexus-text">{tier.priceLabel}</span>
                  <span className="block text-xs text-nexus-muted mt-1">
                    Final rates & billing cadence to be announced
                  </span>
                </div>

                <p className="text-sm text-nexus-muted leading-relaxed">{tier.description}</p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-nexus-text">
                  {tier.plannedHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-nexus-success font-bold" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tier.ctaHref}
                className={buttonVariants({
                  variant: tier.highlighted ? 'primary' : 'outline',
                  size: 'md',
                  className: 'w-full',
                })}
              >
                {tier.ctaLabel}
              </Link>
            </Card>
          ))}
        </div>

        {/* Credit System Explainer */}
        <Card className="p-6 sm:p-8 bg-nexus-light-teal/70 border-nexus-secondary space-y-5">
          <div className="space-y-2 max-w-3xl">
            <Badge variant="primary" size="sm">
              Credit Architecture
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
              How the unified AEO Nexus credit model is designed to work
            </h2>
            <p className="text-sm text-nexus-muted leading-relaxed">
              Rather than forcing teams to manage separate API keys and per-tool subscriptions for
              text, image, audio, research, and automation workloads, AEO Nexus is architected around
              a single workspace credit ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'Base Operations Included',
                body: 'Core workspace management, projects, tasks, knowledge editing, and role governance are intended to be included without per-click credit charges.',
              },
              {
                title: 'Compute-Proportional Metering',
                body: 'Studio registry entries show estimated relative weights (e.g., lightweight text turns vs. heavier video or multi-page generation runs). Final rates are TBD.',
              },
              {
                title: 'Workspace Budget Guardrails',
                body: 'Workspace Owners and Admins will configure monthly token and spend limits alongside approval checkpoints to prevent unexpected usage spikes.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-nexus-border bg-nexus-surface p-4 space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-nexus-text">{item.title}</h3>
                <p className="text-xs text-nexus-muted leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Feature Comparison Matrix */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
              Planned Capability Comparison
            </h2>
            <p className="text-sm text-nexus-muted">
              Illustrative breakdown of how workspace features are planned across tiers.
            </p>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Capability</TableHead>
                <TableHead>Starter Workspace</TableHead>
                <TableHead>Growth & Teams</TableHead>
                <TableHead>Agency & Enterprise</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PRICING_COMPARISON_ROWS.map((row) => (
                <TableRow key={row.capability}>
                  <TableCell>
                    <span className="font-medium text-nexus-text block">{row.capability}</span>
                    <span className="text-[11px] text-nexus-muted">{row.category}</span>
                  </TableCell>
                  <TableCell className="text-nexus-muted">{row.starter}</TableCell>
                  <TableCell className="text-nexus-text font-medium">{row.growth}</TableCell>
                  <TableCell className="text-nexus-text font-medium">{row.enterprise}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pricing FAQ */}
        <div className="space-y-5 max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
              Pricing & Credits FAQ
            </h2>
            <Link href="/faq" className="text-xs font-semibold text-nexus-primary hover:underline">
              View all FAQs →
            </Link>
          </div>
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>
    </PublicPageShell>
  );
}
