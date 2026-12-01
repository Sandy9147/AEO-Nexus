'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  KPIStatCard,
  Notification,
  Progress,
  SkeletonCard,
  buttonVariants,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../components/common/preview-state-bar';
import { useAgencyPreview } from '../context/agency-preview-context';
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckSquareIcon,
  ClipboardCheckIcon,
  FolderIcon,
  PlusIcon,
} from '../components/common/agency-icons';
import { ClientStatus } from '../fixtures/agency-fixtures';

const CLIENT_STATUS_BADGE: Record<
  ClientStatus,
  { label: string; variant: 'success' | 'accent' | 'warning' | 'outline' }
> = {
  ACTIVE: { label: 'Active', variant: 'success' },
  ONBOARDING: { label: 'Onboarding', variant: 'accent' },
  AT_RISK: { label: 'Needs Attention', variant: 'warning' },
  PAUSED: { label: 'Paused', variant: 'outline' },
};

export default function AgencyOverviewPage() {
  const {
    viewMode,
    setViewMode,
    selectedClientId,
    setSelectedClientId,
    clients,
    projects,
    tasks,
    proposals,
    staff,
    activityFeed,
    agencyProfile,
  } = useAgencyPreview();

  const scopedClients = React.useMemo(
    () => (selectedClientId === 'ALL' ? clients : clients.filter((c) => c.id === selectedClientId)),
    [clients, selectedClientId],
  );
  const scopedProjects = React.useMemo(
    () =>
      selectedClientId === 'ALL'
        ? projects
        : projects.filter((p) => p.clientId === selectedClientId),
    [projects, selectedClientId],
  );
  const scopedTasks = React.useMemo(
    () => (selectedClientId === 'ALL' ? tasks : tasks.filter((t) => t.clientId === selectedClientId)),
    [tasks, selectedClientId],
  );
  const scopedProposals = React.useMemo(
    () =>
      selectedClientId === 'ALL'
        ? proposals
        : proposals.filter((p) => p.clientId === selectedClientId),
    [proposals, selectedClientId],
  );

  const avgHealth =
    scopedClients.length > 0
      ? Math.round(scopedClients.reduce((acc, c) => acc + c.healthScore, 0) / scopedClients.length)
      : 0;
  const openTasks = scopedTasks.filter((t) => t.status !== 'DONE').length;
  const onboardingClients = scopedClients.filter((c) => c.status === 'ONBOARDING');

  return (
    <AgencyShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Agency Management Cockpit
              </h1>
              <Badge variant="primary" size="sm">
                {agencyProfile.agencyName}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Multi-client delivery health, onboarding progress, proposals, and team capacity across
              isolated client workspaces.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/clients" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              <PlusIcon className="w-4 h-4" /> Manage Clients
            </Link>
            <Link href="/proposals" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Proposals &amp; Decks
            </Link>
            <Link href="/studios" className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
              28 AI Studios
            </Link>
          </div>
        </div>

        <AgencyPreviewStateBar label="Agency Overview" />

        <Notification variant="info" title="Frontend-Only Agency Preview">
          All client portfolios, delivery metrics, health scores, and activity events shown below
          are deterministic local fixtures. Live multi-tenant APIs (
          <code className="font-mono text-xs">GET /agency/clients</code>,{' '}
          <code className="font-mono text-xs">GET /agency/telemetry</code>) are deferred until
          backend integration begins.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated agency telemetry unavailable">
            Preview of the recoverable error banner displayed when cross-client agency metrics
            cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BuildingIcon}
            title="No managed clients in this agency yet"
            description="Add your first client portfolio, assign an account director, and launch guided workspace onboarding."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPIStatCard
                label="Managed Clients"
                value={scopedClients.length}
                delta={`${onboardingClients.length} onboarding`}
                trend="up"
                helperText="Isolated tenant partitions (preview)"
              />
              <KPIStatCard
                label="Active Delivery Projects"
                value={scopedProjects.filter((p) => p.status !== 'COMPLETED').length}
                delta={`${scopedProjects.length} total`}
                trend="neutral"
                helperText="Across managed client workspaces"
              />
              <KPIStatCard
                label="Open Tasks"
                value={openTasks}
                delta={`${staff.length} staff seats`}
                trend="neutral"
                helperText="Tracked in Tasks & Workload"
              />
              <KPIStatCard
                label="Avg. Client Health (Sample)"
                value={`${avgHealth}%`}
                delta={`${scopedProposals.length} proposals`}
                trend={avgHealth >= 80 ? 'up' : 'down'}
                helperText="Illustrative SLA & readiness index"
              />
            </div>

            {/* Client Portfolio Table & Onboarding Pipeline */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <Card className="xl:col-span-8">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">Managed Client Portfolios</CardTitle>
                    <CardDescription>
                      Click any client to inspect its isolated workspace, onboarding steps, and
                      deliverables.
                    </CardDescription>
                  </div>
                  <Link
                    href="/clients"
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    View All <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </CardHeader>
                <CardContent className="divide-y divide-nexus-border">
                  {scopedClients.map((client) => {
                    const statusMeta = CLIENT_STATUS_BADGE[client.status];
                    const doneSteps = client.onboardingSteps.filter((s) => s.completed).length;
                    const totalSteps = client.onboardingSteps.length;

                    return (
                      <div
                        key={client.id}
                        className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/clients/${client.id}`}
                              className="text-sm font-semibold text-nexus-text hover:text-nexus-primary transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                            >
                              {client.name}
                            </Link>
                            <Badge variant={statusMeta.variant} size="sm">
                              {statusMeta.label}
                            </Badge>
                          </div>
                          <p className="text-xs text-nexus-muted">
                            {client.industry} • Lead: {client.accountLead} • Onboarding {doneSteps}/
                            {totalSteps}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="w-28 hidden sm:block">
                            <Progress
                              value={client.healthScore}
                              max={100}
                              label="Health"
                              showValue
                              variant={client.healthScore >= 80 ? 'success' : 'warning'}
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedClientId(client.id)}
                          >
                            Focus
                          </Button>
                          <Link
                            href={`/clients/${client.id}`}
                            className={buttonVariants({ variant: 'outline', size: 'sm' })}
                          >
                            Open
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Right rail: Onboarding & Team Capacity */}
              <div className="xl:col-span-4 space-y-5">
                <Card>
                  <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ClipboardCheckIcon className="w-4 h-4 text-nexus-primary" />
                      <CardTitle className="text-sm">Onboarding Queue</CardTitle>
                    </div>
                    <Link
                      href="/onboarding"
                      className="text-xs font-medium text-nexus-primary hover:underline"
                    >
                      Open Pipeline
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {clients.slice(0, 3).map((client) => {
                      const done = client.onboardingSteps.filter((s) => s.completed).length;
                      const total = client.onboardingSteps.length;
                      return (
                        <div key={client.id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-nexus-text truncate">
                              {client.name}
                            </span>
                            <span className="text-nexus-muted tabular-nums">
                              {done}/{total}
                            </span>
                          </div>
                          <Progress value={done} max={total} />
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckSquareIcon className="w-4 h-4 text-nexus-primary" />
                      <CardTitle className="text-sm">Team Utilization (Sample)</CardTitle>
                    </div>
                    <Link
                      href="/tasks"
                      className="text-xs font-medium text-nexus-primary hover:underline"
                    >
                      Workload
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {staff.slice(0, 4).map((member) => (
                      <div key={member.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-nexus-text">{member.name}</span>
                          <span className="text-nexus-muted tabular-nums">
                            {member.capacityPct}%
                          </span>
                        </div>
                        <Progress
                          value={member.capacityPct}
                          max={100}
                          variant={member.capacityPct >= 85 ? 'warning' : 'primary'}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Active Projects & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-7">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FolderIcon className="w-4 h-4 text-nexus-primary" />
                    <CardTitle className="text-base">Delivery Projects</CardTitle>
                  </div>
                  <Link
                    href="/projects"
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    All Projects
                  </Link>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scopedProjects.slice(0, 4).map((proj) => {
                    const client = clients.find((c) => c.id === proj.clientId);
                    return (
                      <div
                        key={proj.id}
                        className="rounded-xl border border-nexus-border bg-nexus-bg/60 p-3.5 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Link
                            href={`/projects/${proj.id}`}
                            className="text-sm font-semibold text-nexus-text hover:text-nexus-primary transition-colors"
                          >
                            {proj.name}
                          </Link>
                          <Badge variant="outline" size="sm">
                            {proj.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <p className="text-xs text-nexus-muted">
                          {client?.name ?? 'Client'} • Owner: {proj.owner} • Due {proj.dueDate}
                        </p>
                        <Progress value={proj.progress} max={100} showValue label="Delivery" />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card className="lg:col-span-5">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <CardTitle className="text-base">Recent Agency Activity</CardTitle>
                  <Link
                    href="/notifications"
                    className="text-xs font-medium text-nexus-primary hover:underline"
                  >
                    View Feed
                  </Link>
                </CardHeader>
                <CardContent className="divide-y divide-nexus-border">
                  {activityFeed.map((entry) => (
                    <div key={entry.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <p className="text-xs text-nexus-text leading-relaxed">
                        <span className="font-semibold">{entry.actor}</span>{' '}
                        <span className="text-nexus-muted">{entry.action}</span>{' '}
                        <Link
                          href={entry.href}
                          className="font-medium text-nexus-primary hover:underline"
                        >
                          {entry.target}
                        </Link>
                      </p>
                      <p className="text-[11px] text-nexus-muted">
                        {entry.clientName} • {entry.timestamp}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </AgencyShell>
  );
}
