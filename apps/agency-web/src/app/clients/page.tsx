'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  DataTable,
  DataTableColumn,
  EmptyState,
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  SkeletonTable,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyClient, ClientStatus } from '../../fixtures/agency-fixtures';
import { BuildingIcon, PlusIcon } from '../../components/common/agency-icons';

const STATUS_META: Record<
  ClientStatus,
  { label: string; variant: 'success' | 'accent' | 'warning' | 'outline' }
> = {
  ACTIVE: { label: 'Active', variant: 'success' },
  ONBOARDING: { label: 'Onboarding', variant: 'accent' },
  AT_RISK: { label: 'Needs Attention', variant: 'warning' },
  PAUSED: { label: 'Paused', variant: 'outline' },
};

export default function AgencyClientsPage() {
  const { toast } = useToast();
  const {
    clients,
    servicePackages,
    staff,
    createClient,
    setSelectedClientId,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [statusFilter, setStatusFilter] = React.useState<'ALL' | ClientStatus>('ALL');
  const [layoutMode, setLayoutMode] = React.useState<'table' | 'grid'>('table');
  const [createOpen, setCreateOpen] = React.useState(false);

  const [name, setName] = React.useState('');
  const [industry, setIndustry] = React.useState('B2B SaaS');
  const [website, setWebsite] = React.useState('');
  const [accountLead, setAccountLead] = React.useState(staff[0]?.name ?? 'Elena Vance');
  const [servicePackageId, setServicePackageId] = React.useState(
    servicePackages[0]?.id ?? 'pkg-aeo-foundation',
  );
  const [contactName, setContactName] = React.useState('');
  const [contactEmail, setContactEmail] = React.useState('');
  const [formError, setFormError] = React.useState<string | null>(null);

  const filtered = React.useMemo(
    () =>
      statusFilter === 'ALL' ? clients : clients.filter((c) => c.status === statusFilter),
    [clients, statusFilter],
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Client organization name is required.');
      return;
    }
    if (contactEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setFormError('Please enter a valid primary contact email.');
      return;
    }
    setFormError(null);
    const created = createClient({
      name: name.trim(),
      industry: industry.trim() || 'B2B SaaS',
      website: website.trim() || 'https://client.example',
      accountLead,
      servicePackageId,
      primaryContactName: contactName.trim() || 'Client Sponsor',
      primaryContactEmail: contactEmail.trim() || 'sponsor@client.example',
    });
    setName('');
    setWebsite('');
    setContactName('');
    setContactEmail('');
    setCreateOpen(false);
    toast({
      variant: 'success',
      title: `${created.name} added to local preview`,
      description: 'Client workspace provisioning awaits backend POST /agency/clients integration.',
    });
  };

  const columns: DataTableColumn<AgencyClient>[] = [
    {
      key: 'name',
      header: 'Client Organization',
      sortable: true,
      sortValue: (c) => c.name,
      render: (c) => (
        <div>
          <Link
            href={`/clients/${c.id}`}
            className="text-sm font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
          >
            {c.name}
          </Link>
          <p className="text-xs text-nexus-muted">{c.industry}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (c) => c.status,
      render: (c) => (
        <Badge variant={STATUS_META[c.status].variant} size="sm">
          {STATUS_META[c.status].label}
        </Badge>
      ),
    },
    {
      key: 'lead',
      header: 'Account Lead',
      sortable: true,
      sortValue: (c) => c.accountLead,
      render: (c) => <span className="text-sm text-nexus-text-secondary">{c.accountLead}</span>,
    },
    {
      key: 'health',
      header: 'Health (Sample)',
      sortable: true,
      sortValue: (c) => c.healthScore,
      render: (c) => (
        <div className="w-28">
          <Progress
            value={c.healthScore}
            max={100}
            showValue
            variant={c.healthScore >= 80 ? 'success' : 'warning'}
          />
        </div>
      ),
    },
    {
      key: 'isolation',
      header: 'Tenant Isolation',
      render: (c) => (
        <Badge variant="outline" size="sm">
          {c.workspaceCount} {c.workspaceCount === 1 ? 'workspace' : 'workspaces'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" onClick={() => setSelectedClientId(c.id)}>
            Focus
          </Button>
          <Link
            href={`/clients/${c.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Inspect
          </Link>
        </div>
      ),
    },
  ];

  return (
    <AgencyShell breadcrumbs={[{ label: 'Clients' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Client &amp; Workspace Directory
            </h1>
            <p className="text-sm text-nexus-muted">
              Search, filter, and govern isolated client organizations across your agency roster.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Add Client Preview
          </Button>
        </div>

        <AgencyPreviewStateBar label="Clients Directory" />

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated client roster load error">
            Preview of the recoverable error notice displayed if managed client partitions cannot be
            retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BuildingIcon}
            title="No clients registered yet"
            description="Onboard your first client organization to manage projects, deliverables, and isolated studios."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter clients by status">
                {(
                  [
                    { value: 'ALL', label: `All (${clients.length})` },
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'ONBOARDING', label: 'Onboarding' },
                    { value: 'AT_RISK', label: 'Needs Attention' },
                    { value: 'PAUSED', label: 'Paused' },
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

              <div className="flex items-center gap-1 rounded-xl border border-nexus-border bg-nexus-surface p-1">
                {(['table', 'grid'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={layoutMode === mode}
                    onClick={() => setLayoutMode(mode)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                      layoutMode === mode
                        ? 'bg-nexus-primary text-white'
                        : 'text-nexus-muted hover:text-nexus-text'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {layoutMode === 'table' ? (
              <DataTable
                data={filtered}
                columns={columns}
                getRowKey={(row) => row.id}
                searchable
                searchPlaceholder="Search clients by organization, industry, or account lead..."
                pageSize={8}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((c) => {
                  const done = c.onboardingSteps.filter((s) => s.completed).length;
                  return (
                    <Card key={c.id} className="flex flex-col justify-between">
                      <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h2 className="text-base font-semibold text-nexus-text">{c.name}</h2>
                              <p className="text-xs text-nexus-muted">{c.industry}</p>
                            </div>
                            <Badge variant={STATUS_META[c.status].variant} size="sm">
                              {STATUS_META[c.status].label}
                            </Badge>
                          </div>
                          <Progress
                            value={c.healthScore}
                            max={100}
                            label="Sample Health Index"
                            showValue
                            variant={c.healthScore >= 80 ? 'success' : 'warning'}
                          />
                          <div className="text-xs text-nexus-muted space-y-1 pt-1">
                            <p>Lead: {c.accountLead}</p>
                            <p>
                              Onboarding: {done}/{c.onboardingSteps.length} steps •{' '}
                              {c.workspaceCount} workspace(s)
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-nexus-border">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedClientId(c.id)}>
                            Focus Client
                          </Button>
                          <Link
                            href={`/clients/${c.id}`}
                            className={buttonVariants({ variant: 'outline', size: 'sm' })}
                          >
                            Open Profile
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      <Modal
        isOpen={createOpen}
        onClose={() => {
          setCreateOpen(false);
          setFormError(null);
        }}
        title="Add Managed Client (Local Preview)"
        description="Creates an in-memory preview client portfolio and initializes a 4-step onboarding checklist."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <Notification variant="danger" title="Check required fields">
              {formError}
            </Notification>
          )}
          <Input
            label="Client Organization Name"
            placeholder="e.g., Horizon Cyber Defense"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            />
            <Input
              label="Website"
              placeholder="https://client.example"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Assigned Account Lead"
              value={accountLead}
              onChange={(e) => setAccountLead(e.target.value)}
              options={staff.map((m) => ({ value: m.name, label: m.name }))}
            />
            <Select
              label="Service Package Blueprint"
              value={servicePackageId}
              onChange={(e) => setServicePackageId(e.target.value)}
              options={servicePackages.map((p) => ({ value: p.id, label: p.name }))}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Primary Sponsor Name"
              placeholder="Alex Morgan"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
            />
            <Input
              label="Primary Sponsor Email"
              type="email"
              placeholder="sponsor@client.example"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Client Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AgencyShell>
  );
}
