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
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  Tabs,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../../components/layout/agency-shell';
import { useAgencyPreview } from '../../../context/agency-preview-context';
import { BuildingIcon, CheckIcon } from '../../../components/common/agency-icons';
import { ClientStatus } from '../../../fixtures/agency-fixtures';

export default function AgencyClientDetailPage({
  params,
}: {
  params: { clientId: string };
}) {
  const { toast } = useToast();
  const {
    clients,
    projects,
    tasks,
    proposals,
    reports,
    servicePackages,
    updateClient,
    toggleOnboardingStep,
    cycleTaskStatus,
  } = useAgencyPreview();

  const client = clients.find((c) => c.id === params.clientId);
  const [activeTab, setActiveTab] = React.useState('overview');
  const [editOpen, setEditOpen] = React.useState(false);
  const [pauseOpen, setPauseOpen] = React.useState(false);

  const [editName, setEditName] = React.useState(client?.name ?? '');
  const [editVoice, setEditVoice] = React.useState(client?.brandVoice ?? '');
  const [editStatus, setEditStatus] = React.useState<ClientStatus>(client?.status ?? 'ACTIVE');

  React.useEffect(() => {
    if (!client) return;
    setEditName(client.name);
    setEditVoice(client.brandVoice);
    setEditStatus(client.status);
  }, [client]);

  if (!client) {
    return (
      <AgencyShell breadcrumbs={[{ label: 'Clients', href: '/clients' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={BuildingIcon}
          title="Client portfolio not found"
          description="This client ID does not exist in the local Agency Portal preview dataset."
        />
        <div className="flex justify-center">
          <Link href="/clients" className={buttonVariants({ variant: 'primary' })}>
            Back to Client Directory
          </Link>
        </div>
      </AgencyShell>
    );
  }

  const clientProjects = projects.filter((p) => p.clientId === client.id);
  const clientTasks = tasks.filter((t) => t.clientId === client.id);
  const clientProposals = proposals.filter((p) => p.clientId === client.id);
  const clientReports = reports.filter((r) => r.clientId === client.id);
  const pkg = servicePackages.find((s) => s.id === client.servicePackageId);
  const completedSteps = client.onboardingSteps.filter((s) => s.completed).length;

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    updateClient(client.id, {
      name: editName.trim(),
      brandVoice: editVoice.trim(),
      status: editStatus,
    });
    setEditOpen(false);
    toast({
      variant: 'success',
      title: 'Client profile updated locally',
      description: 'Persists in local preview state only.',
    });
  };

  const overviewTab = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle className="text-base">Tenant Governance &amp; Brand Grounding</CardTitle>
          <CardDescription>{client.isolationMode}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-nexus-muted">Primary Sponsor</p>
              <p className="font-medium text-nexus-text">{client.primaryContactName}</p>
              <p className="text-xs text-nexus-muted">{client.primaryContactEmail}</p>
            </div>
            <div>
              <p className="text-xs text-nexus-muted">Account Lead &amp; Blueprint</p>
              <p className="font-medium text-nexus-text">{client.accountLead}</p>
              <p className="text-xs text-nexus-muted">{pkg?.name ?? 'Custom Blueprint'}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-nexus-border space-y-1">
            <p className="text-xs text-nexus-muted">Editorial Brand Voice</p>
            <p className="text-sm text-nexus-text">{client.brandVoice}</p>
          </div>

          <div className="pt-3 border-t border-nexus-border space-y-2">
            <p className="text-xs text-nexus-muted">Enabled Preview Studios</p>
            <div className="flex flex-wrap gap-2">
              {client.studioSlugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/studios/${slug}`}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  /studios/{slug}
                </Link>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle className="text-base">Illustrative Credit Allocation</CardTitle>
          <CardDescription>Per-client pooled quota cap (final credit rates TBD).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress
            value={client.illustrativeCreditsUsed}
            max={client.illustrativeCreditsCap}
            label={`${client.illustrativeCreditsUsed.toLocaleString()} / ${client.illustrativeCreditsCap.toLocaleString()} illustrative units`}
            showValue
          />
          <Progress
            value={client.healthScore}
            max={100}
            label="Sample Client Health Index"
            showValue
            variant={client.healthScore >= 80 ? 'success' : 'warning'}
          />
          <Progress
            value={completedSteps}
            max={client.onboardingSteps.length}
            label={`Onboarding Progress (${completedSteps}/${client.onboardingSteps.length})`}
            showValue
          />
        </CardContent>
      </Card>
    </div>
  );

  const onboardingTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Client Onboarding Checklist</CardTitle>
        <CardDescription>
          Toggle setup milestones in local preview state to track readiness.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {client.onboardingSteps.map((step) => (
          <button
            key={step.id}
            type="button"
            role="checkbox"
            aria-checked={step.completed}
            onClick={() => {
              toggleOnboardingStep(client.id, step.id);
              toast({ variant: 'info', title: 'Onboarding step updated locally' });
            }}
            className="w-full text-left rounded-xl border border-nexus-border bg-nexus-bg/60 hover:bg-nexus-surface-hover p-3.5 flex items-start justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                  step.completed
                    ? 'bg-nexus-primary border-nexus-primary text-white'
                    : 'border-nexus-border-strong bg-nexus-surface'
                }`}
              >
                {step.completed && <CheckIcon className="w-3.5 h-3.5" />}
              </span>
              <div>
                <p
                  className={`text-sm font-medium ${
                    step.completed ? 'line-through text-nexus-muted' : 'text-nexus-text'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-nexus-muted mt-0.5">
                  Owner: {step.ownerRole} • {step.notes}
                </p>
              </div>
            </div>
            <Badge variant={step.completed ? 'success' : 'outline'} size="sm">
              {step.completed ? 'Complete' : 'Pending'}
            </Badge>
          </button>
        ))}
      </CardContent>
    </Card>
  );

  const deliveryTab = (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clientProjects.map((proj) => (
          <Card key={proj.id}>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/projects/${proj.id}`}
                  className="text-base font-semibold text-nexus-text hover:text-nexus-primary"
                >
                  {proj.name}
                </Link>
                <Badge variant="outline" size="sm">
                  {proj.status.replace('_', ' ')}
                </Badge>
              </div>
              <p className="text-xs text-nexus-muted">{proj.summary}</p>
              <Progress value={proj.progress} max={100} showValue label="Delivery" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Client Tasks ({clientTasks.length})</CardTitle>
          <CardDescription>Click status to cycle through workflow stages locally.</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-nexus-border">
          {clientTasks.map((task) => (
            <div
              key={task.id}
              className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="text-sm font-medium text-nexus-text">{task.title}</p>
                <p className="text-xs text-nexus-muted">
                  Due {task.dueDate} • {task.effortHours}h • Priority: {task.priority}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => cycleTaskStatus(task.id)}>
                {task.status.replace('_', ' ')}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const proposalsReportsTab = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Proposals ({clientProposals.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {clientProposals.length === 0 ? (
            <p className="text-xs text-nexus-muted">No proposals drafted for this client yet.</p>
          ) : (
            clientProposals.map((p) => (
              <div key={p.id} className="rounded-xl border border-nexus-border p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-nexus-text">{p.title}</p>
                  <Badge variant="primary" size="sm">
                    {p.status.replace('_', ' ')}
                  </Badge>
                </div>
                <p className="text-xs text-nexus-muted">{p.commercialLabel}</p>
              </div>
            ))
          )}
          <Link href="/proposals" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Open Proposals Studio
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Performance Reports ({clientReports.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {clientReports.length === 0 ? (
            <p className="text-xs text-nexus-muted">No monthly reports generated yet.</p>
          ) : (
            clientReports.map((r) => (
              <div key={r.id} className="rounded-xl border border-nexus-border p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-nexus-text">{r.title}</p>
                  <Badge variant="success" size="sm">
                    AEO {r.aeoReadinessIndex}%
                  </Badge>
                </div>
                <p className="text-xs text-nexus-muted">{r.summary}</p>
              </div>
            ))
          )}
          <Link href="/reports" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Open Reports &amp; SLA
          </Link>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <AgencyShell
      breadcrumbs={[
        { label: 'Clients', href: '/clients' },
        { label: client.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{client.name}</h1>
              <Badge variant="primary" size="sm">
                {client.status.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              {client.industry} • {client.website} • Updated {client.updatedAt}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
              Edit Profile
            </Button>
            <Button variant="danger" size="sm" onClick={() => setPauseOpen(true)}>
              Pause Retainer Preview
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Isolated Client Detail Preview">
          Changes update local frontend preview memory only. Live tenant governance mutations will
          connect to <code className="font-mono text-xs">PATCH /agency/clients/:clientId</code>.
        </Notification>

        <Tabs
          ariaLabel="Client detail sections"
          value={activeTab}
          onValueChange={setActiveTab}
          items={[
            { value: 'overview', label: 'Overview & Isolation', content: overviewTab },
            {
              value: 'onboarding',
              label: 'Onboarding',
              badge: `${completedSteps}/${client.onboardingSteps.length}`,
              content: onboardingTab,
            },
            {
              value: 'delivery',
              label: 'Projects & Tasks',
              badge: clientProjects.length,
              content: deliveryTab,
            },
            {
              value: 'commercial',
              label: 'Proposals & Reports',
              badge: clientProposals.length + clientReports.length,
              content: proposalsReportsTab,
            },
          ]}
        />
      </div>

      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title={`Edit ${client.name} (Preview)`}
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <Input
            label="Organization Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            required
          />
          <Select
            label="Client Status"
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value as ClientStatus)}
            options={[
              { value: 'ACTIVE', label: 'Active' },
              { value: 'ONBOARDING', label: 'Onboarding' },
              { value: 'AT_RISK', label: 'Needs Attention' },
              { value: 'PAUSED', label: 'Paused' },
            ]}
          />
          <Input
            label="Editorial Brand Voice"
            value={editVoice}
            onChange={(e) => setEditVoice(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Preview
            </Button>
          </div>
        </form>
      </Modal>

      <AlertDialog
        isOpen={pauseOpen}
        onClose={() => setPauseOpen(false)}
        variant="danger"
        title={`Pause ${client.name} in Local Preview?`}
        description="Marks this client record as Paused in local preview memory only. No live client workspace, billing subscription, or database tenant is affected."
        confirmLabel="Pause Preview Record"
        onConfirm={() => {
          updateClient(client.id, { status: 'PAUSED' });
          setPauseOpen(false);
          toast({ variant: 'info', title: `${client.name} marked Paused in local preview` });
        }}
      />
    </AgencyShell>
  );
}
