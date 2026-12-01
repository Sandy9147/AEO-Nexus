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
  Progress,
  SkeletonCard,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { CheckIcon, ClipboardCheckIcon } from '../../components/common/agency-icons';

export default function AgencyOnboardingPage() {
  const { toast } = useToast();
  const { clients, toggleOnboardingStep, viewMode, setViewMode } = useAgencyPreview();

  const totalSteps = clients.reduce((sum, c) => sum + c.onboardingSteps.length, 0);
  const completedSteps = clients.reduce(
    (sum, c) => sum + c.onboardingSteps.filter((s) => s.completed).length,
    0,
  );

  return (
    <AgencyShell breadcrumbs={[{ label: 'Client Onboarding' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Client Onboarding &amp; Setup Progress
            </h1>
            <p className="text-sm text-nexus-muted">
              Track workspace provisioning, brand-voice sign-off, baseline AEO audits, and kickoff
              readiness across every client.
            </p>
          </div>
          <Link href="/clients" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
            Add Client in Directory
          </Link>
        </div>

        <AgencyPreviewStateBar label="Onboarding Pipeline" />

        <Notification variant="info" title="Interactive Local Onboarding Tracker">
          Checking off onboarding milestones updates client readiness and automatically promotes
          fully completed preview clients from Onboarding to Active locally.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated onboarding pipeline sync error">
            Preview of the error state shown when client onboarding checklists cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={ClipboardCheckIcon}
            title="No active client onboardings"
            description="When new client portfolios are created, their standardized 4-step setup checklists appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-nexus-text">
                    Agency-Wide Onboarding Completion
                  </span>
                  <span className="text-xs text-nexus-muted tabular-nums">
                    {completedSteps} of {totalSteps} milestones completed
                  </span>
                </div>
                <Progress value={completedSteps} max={Math.max(1, totalSteps)} showValue />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {clients.map((client) => {
                const done = client.onboardingSteps.filter((s) => s.completed).length;
                const total = client.onboardingSteps.length;
                return (
                  <Card key={client.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <CardTitle className="text-base">{client.name}</CardTitle>
                          <CardDescription>
                            Lead: {client.accountLead} • {client.industry}
                          </CardDescription>
                        </div>
                        <Badge
                          variant={done === total ? 'success' : 'accent'}
                          size="sm"
                        >
                          {done}/{total} Complete
                        </Badge>
                      </div>
                      <div className="pt-2">
                        <Progress
                          value={done}
                          max={total}
                          variant={done === total ? 'success' : 'primary'}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {client.onboardingSteps.map((step) => (
                        <button
                          key={step.id}
                          type="button"
                          role="checkbox"
                          aria-checked={step.completed}
                          onClick={() => {
                            toggleOnboardingStep(client.id, step.id);
                            toast({
                              variant: 'info',
                              title: `Updated "${step.title}"`,
                              description: `${client.name} onboarding checklist updated locally.`,
                            });
                          }}
                          className="w-full text-left rounded-lg border border-nexus-border bg-nexus-bg/50 hover:bg-nexus-surface-hover px-3 py-2.5 flex items-start gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              step.completed
                                ? 'bg-nexus-primary border-nexus-primary text-white'
                                : 'border-nexus-border-strong bg-nexus-surface'
                            }`}
                          >
                            {step.completed && <CheckIcon className="w-3 h-3" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-xs font-medium ${
                                step.completed ? 'line-through text-nexus-muted' : 'text-nexus-text'
                              }`}
                            >
                              {step.title}
                            </p>
                            <p className="text-[11px] text-nexus-muted">
                              {step.ownerRole} • {step.notes}
                            </p>
                          </div>
                        </button>
                      ))}
                      <div className="pt-2 flex justify-end">
                        <Link
                          href={`/clients/${client.id}`}
                          className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                        >
                          Open Client Profile
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </>
        )}
      </div>
    </AgencyShell>
  );
}
