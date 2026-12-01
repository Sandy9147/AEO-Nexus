'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  Input,
  Modal,
  Notification,
  Select,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { CheckIcon, PlusIcon } from '../../components/common/agency-icons';

export default function AgencyServicesPage() {
  const { toast } = useToast();
  const { servicePackages, createServicePackage } = useAgencyPreview();

  const [createOpen, setCreateOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [tierLabel, setTierLabel] = React.useState('Custom Retainer Blueprint');
  const [pricingLabel, setPricingLabel] = React.useState<'TBD' | 'Custom Scope'>('TBD');
  const [cadence, setCadence] = React.useState('Monthly Cadence (Commercial Terms TBD)');
  const [summary, setSummary] = React.useState('');
  const [deliverablesText, setDeliverablesText] = React.useState(
    'Monthly AEO visibility scorecard\n4 structured authority guides\nBi-weekly executive check-in',
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const deliverables = deliverablesText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    createServicePackage({
      name: name.trim(),
      tierLabel: tierLabel.trim() || 'Service Blueprint',
      pricingLabel,
      cadence: cadence.trim() || 'Monthly Cadence (TBD)',
      summary: summary.trim() || 'Standardized agency service blueprint in local preview.',
      deliverables: deliverables.length > 0 ? deliverables : ['Custom deliverables list'],
    });
    setName('');
    setSummary('');
    setCreateOpen(false);
    toast({ variant: 'success', title: 'Service package blueprint added locally' });
  };

  return (
    <AgencyShell breadcrumbs={[{ label: 'Service Packages' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Service Packages &amp; Agency Offerings
            </h1>
            <p className="text-sm text-nexus-muted">
              Standardize repeatable AEO, content, web, and workflow retainer scopes across client
              proposals.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> New Package Blueprint
          </Button>
        </div>

        <Notification variant="info" title="Illustrative Service Scope Catalog (Commercial Rates TBD)">
          Service packages define deliverables and studio mappings for proposal previews. Commercial
          retainer rates are marked <strong>TBD / Custom Scope</strong> — no billing or invoicing is
          connected in Stage F4.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {servicePackages.map((pkg) => (
            <Card key={pkg.id} className="flex flex-col justify-between">
              <CardContent className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="primary" size="sm">
                      {pkg.tierLabel}
                    </Badge>
                    <Badge variant="outline" size="sm">
                      {pkg.activeClientCount} client(s)
                    </Badge>
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-nexus-text">{pkg.name}</h2>
                    <div className="flex items-baseline gap-2 mt-1.5">
                      <span className="text-xl font-bold text-nexus-text">{pkg.pricingLabel}</span>
                      <span className="text-xs text-nexus-muted">{pkg.cadence}</span>
                    </div>
                  </div>

                  <p className="text-sm text-nexus-muted leading-relaxed">{pkg.summary}</p>

                  <div className="pt-3 border-t border-nexus-border space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                      Included Deliverables
                    </p>
                    <ul className="space-y-1.5">
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-nexus-text-secondary"
                        >
                          <CheckIcon className="w-3.5 h-3.5 text-nexus-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-nexus-border flex items-center justify-between gap-2">
                  <span className="text-[11px] text-nexus-muted">
                    {pkg.includedStudios.length} studios mapped
                  </span>
                  <Link
                    href="/proposals"
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Use in Proposal
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New Service Package Blueprint (Preview)"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Package Name"
            placeholder="e.g., Enterprise AEO Authority Retainer"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Tier Label"
              value={tierLabel}
              onChange={(e) => setTierLabel(e.target.value)}
            />
            <Select
              label="Commercial Pricing Label"
              value={pricingLabel}
              onChange={(e) => setPricingLabel(e.target.value as 'TBD' | 'Custom Scope')}
              options={[
                { value: 'TBD', label: 'TBD' },
                { value: 'Custom Scope', label: 'Custom Scope' },
              ]}
            />
          </div>
          <Input
            label="Delivery Cadence"
            value={cadence}
            onChange={(e) => setCadence(e.target.value)}
          />
          <Textarea
            label="Scope Summary"
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <Textarea
            label="Deliverables (one per line)"
            rows={4}
            value={deliverablesText}
            onChange={(e) => setDeliverablesText(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Package Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AgencyShell>
  );
}
