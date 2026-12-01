'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Coins,
  FileText,
  FolderArchive,
  FolderKanban,
  Plus,
  Sparkles,
  Workflow,
} from 'lucide-react';
import {
  ALL_STUDIOS,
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
  StudioIcon,
  buttonVariants,
  getStudioBySlug,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import { FIXTURE_BILLING_PREVIEW } from '../../fixtures/customer-fixtures';

const SHORTCUT_PILLARS = [
  { label: 'Creation (12)', pillar: 'Creation', slug: 'ai-writing' },
  { label: 'Research & AEO (4)', pillar: 'Intelligence & Research', slug: 'seo-aeo' },
  { label: 'Business OS (7)', pillar: 'Operations & Business OS', slug: 'business-os' },
  { label: 'Agents & Auto (3)', pillar: 'Agents & Automation', slug: 'ai-agents' },
  { label: 'Developer (2)', pillar: 'Developer & Integration', slug: 'developer-studio' },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CustomerDashboardPage() {
  const {
    viewMode,
    setViewMode,
    activeWorkspace,
    profile,
    projects,
    assets,
    workflows,
    activityFeed,
    recentStudioSlugs,
    onboarding,
  } = useCustomerPreview();

  const workspaceProjects = React.useMemo(
    () => projects.filter((p) => p.workspaceId === activeWorkspace.id && p.status !== 'ARCHIVED'),
    [projects, activeWorkspace.id],
  );

  const recentStudios = React.useMemo(
    () =>
      recentStudioSlugs
        .map((slug) => getStudioBySlug(slug))
        .filter((s): s is NonNullable<typeof s> => Boolean(s))
        .slice(0, 4),
    [recentStudioSlugs],
  );

  const onboardingChecklist = [
    {
      label: 'Configure business & brand profile',
      done: onboarding.completedSteps.includes('business'),
      href: '/onboarding/business',
    },
    {
      label: 'Explore the 28-studio catalog',
      done: recentStudioSlugs.length > 0,
      href: '/studios',
    },
    {
      label: 'Create your first workspace project',
      done: workspaceProjects.length > 0,
      href: '/projects/new',
    },
    {
      label: 'Add brand or AEO documentation to Knowledge Base',
      done: viewMode === 'populated',
      href: '/knowledge/new',
    },
  ];

  return (
    <CustomerShell>
      <div className="max-w-7xl mx-auto space-y-6">
        <PreviewStateBar label="Customer Portal Preview" />

        {/* Welcome Section */}
        <section className="rounded-2xl border border-nexus-border bg-nexus-surface p-6 sm:p-8 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="sm" dot>
                  {activeWorkspace.name}
                </Badge>
                <Badge variant="outline" size="sm">
                  {activeWorkspace.planLabel}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
                Welcome back, {profile.firstName}
              </h1>
              <p className="text-sm text-nexus-muted leading-relaxed">
                Coordinate workspace projects, launch any of the {ALL_STUDIOS.length} canonical AI
                studios, organize brand assets and knowledge, and design governed workflows from one
                unified cockpit.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'md' })}>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Open AI Studios</span>
              </Link>
              <Link href="/projects/new" className={buttonVariants({ variant: 'outline', size: 'md' })}>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>New Project</span>
              </Link>
              <Link href="/workflows/new" className={buttonVariants({ variant: 'secondary', size: 'md' })}>
                <Workflow className="w-4 h-4" aria-hidden="true" />
                <span>New Workflow</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Loading State */}
        {viewMode === 'loading' && (
          <div className="space-y-6" role="status" aria-busy="true">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <SkeletonCard className="lg:col-span-2 h-64" />
              <SkeletonCard className="h-64" />
            </div>
          </div>
        )}

        {/* Error State */}
        {viewMode === 'error' && (
          <Notification variant="danger" title="Preview Error State">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span>
                Unable to load workspace summary in this simulated error preview. In production this
                view will connect to <code className="font-mono text-xs">GET /workspaces/:id/dashboard-summary</code>.
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setViewMode('populated')}
              >
                Restore Preview Data
              </Button>
            </div>
          </Notification>
        )}

        {/* Empty State for New Customers */}
        {viewMode === 'empty' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <EmptyState
                icon={Sparkles}
                title="Your new workspace is ready"
                description="Start by launching an AI studio preview, creating your first project, or completing workspace onboarding."
                actionLabel="Start Guided Onboarding"
                onAction={() => {
                  window.location.href = '/onboarding';
                }}
                secondaryActionLabel="Load Sample Workspace Data"
                onSecondaryAction={() => setViewMode('populated')}
              />
            </div>
            <Card className="lg:col-span-4 p-5 space-y-4">
              <div className="space-y-1">
                <Badge variant="secondary" size="sm">
                  Onboarding Checklist
                </Badge>
                <h2 className="text-base font-semibold text-nexus-text">Get started in 4 steps</h2>
              </div>
              <ul className="space-y-2.5">
                {onboardingChecklist.map((step) => (
                  <li key={step.label}>
                    <Link
                      href={step.href}
                      className="flex items-center justify-between gap-2 rounded-xl border border-nexus-border bg-nexus-bg px-3 py-2.5 text-xs font-medium text-nexus-text hover:border-nexus-primary/50 transition-colors"
                    >
                      <span>{step.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-nexus-primary shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}

        {/* Populated Workspace View */}
        {viewMode === 'populated' && (
          <>
            {/* Workspace Overview KPIs */}
            <section aria-label="Workspace overview metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPIStatCard
                label="Active Projects (Preview)"
                value={workspaceProjects.length}
                helperText="Isolated local workspace fixtures"
                icon={<FolderKanban className="w-4 h-4" />}
              />
              <KPIStatCard
                label="Canonical AI Studios"
                value={ALL_STUDIOS.length}
                delta="7 MVP Preview"
                trend="neutral"
                helperText="21 Roadmap architecture waves"
                icon={<Sparkles className="w-4 h-4" />}
              />
              <KPIStatCard
                label="Workflow Blueprints (Preview)"
                value={workflows.length}
                helperText="Local visual editor & sample runs"
                icon={<Workflow className="w-4 h-4" />}
              />
              <KPIStatCard
                label="Illustrative Credits Used"
                value={`${FIXTURE_BILLING_PREVIEW.illustrativeCreditsUsed} / ${FIXTURE_BILLING_PREVIEW.illustrativeCreditsQuota}`}
                helperText="Illustrative only — rates TBD"
                icon={<Coins className="w-4 h-4" />}
              />
            </section>

            {/* Primary 2-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 8 Columns: Studios, Projects, Workflows */}
              <div className="lg:col-span-8 space-y-6">
                {/* Recently Used Studios + Pillar Discovery Shortcuts */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-3">
                    <div>
                      <CardTitle>Recently Used Studios</CardTitle>
                      <CardDescription>
                        Jump back into workspace previews or filter by pillar.
                      </CardDescription>
                    </div>
                    <Link
                      href="/studios"
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      All 28 Studios
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {recentStudios.map((studio) => (
                        <Link
                          key={studio.id}
                          href={studio.route}
                          className="group rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/60 hover:bg-nexus-surface p-3.5 flex items-start gap-3 transition-all"
                        >
                          <div className="w-9 h-9 rounded-lg bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0">
                            <StudioIcon name={studio.iconName} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-nexus-text group-hover:text-nexus-primary truncate">
                                {studio.name}
                              </span>
                              <Badge
                                variant={studio.status === 'preview' ? 'warning' : 'outline'}
                                size="sm"
                              >
                                {studio.status === 'preview' ? 'Preview' : 'Roadmap'}
                              </Badge>
                            </div>
                            <p className="text-xs text-nexus-muted line-clamp-1 mt-0.5">
                              {studio.tagline}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-nexus-border flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-nexus-muted mr-1">
                        Quick pillar shortcuts:
                      </span>
                      {SHORTCUT_PILLARS.map((item) => (
                        <Link
                          key={item.pillar}
                          href={`/studios?pillar=${encodeURIComponent(item.pillar)}`}
                          className="rounded-full border border-nexus-border bg-nexus-surface hover:border-nexus-primary hover:text-nexus-primary px-3 py-1 text-xs font-medium text-nexus-muted transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Project Summary */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-3">
                    <div>
                      <CardTitle>Active Workspace Projects</CardTitle>
                      <CardDescription>
                        Local preview projects scoped to {activeWorkspace.name}.
                      </CardDescription>
                    </div>
                    <Link
                      href="/projects"
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      View All Projects
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {workspaceProjects.length === 0 ? (
                      <EmptyState
                        icon={FolderKanban}
                        title="No active projects in this workspace"
                        description="Create a local preview project to track deliverables, tasks, and associated AI studios."
                        actionLabel="Create Project"
                        onAction={() => {
                          window.location.href = '/projects/new';
                        }}
                      />
                    ) : (
                      workspaceProjects.slice(0, 3).map((project) => (
                        <Link
                          key={project.id}
                          href={`/projects/${project.id}`}
                          className="block rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/60 p-4 transition-colors space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-nexus-text">
                              {project.name}
                            </span>
                            <Badge
                              variant={
                                project.status === 'COMPLETED'
                                  ? 'success'
                                  : project.status === 'REVIEW'
                                    ? 'warning'
                                    : 'primary'
                              }
                              size="sm"
                            >
                              {project.status}
                            </Badge>
                          </div>
                          <p className="text-xs text-nexus-muted line-clamp-1">{project.summary}</p>
                          <Progress value={project.progress} label={`Owner: ${project.owner} • Due ${project.dueDate}`} showValue />
                        </Link>
                      ))
                    )}
                  </CardContent>
                </Card>

                {/* Workflow Overview & Recent Assets */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between gap-2">
                      <div>
                        <CardTitle>Workflows</CardTitle>
                        <CardDescription>Visual sequences & sample runs</CardDescription>
                      </div>
                      <Link
                        href="/workflows"
                        className="text-xs font-semibold text-nexus-primary hover:underline"
                      >
                        Manage →
                      </Link>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {workflows.slice(0, 3).map((wf) => (
                        <Link
                          key={wf.id}
                          href={`/workflows/${wf.id}`}
                          className="block rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/50 p-3 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-nexus-text truncate">
                              {wf.name}
                            </span>
                            <Badge
                              variant={wf.status === 'PREVIEW_PUBLISHED' ? 'success' : 'outline'}
                              size="sm"
                            >
                              {wf.status === 'PREVIEW_PUBLISHED' ? 'Preview Live' : wf.status}
                            </Badge>
                          </div>
                          <p className="text-[11px] text-nexus-muted mt-1">
                            {wf.nodes.length} nodes • {wf.triggerLabel}
                          </p>
                        </Link>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between gap-2">
                      <div>
                        <CardTitle>Recent Assets</CardTitle>
                        <CardDescription>Local preview media library</CardDescription>
                      </div>
                      <Link
                        href="/assets"
                        className="text-xs font-semibold text-nexus-primary hover:underline"
                      >
                        Library →
                      </Link>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {assets.slice(0, 3).map((asset) => (
                        <Link
                          key={asset.id}
                          href={`/assets/${asset.id}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/50 p-3 transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-8 h-8 rounded-lg bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0"
                              aria-hidden="true"
                            >
                              {asset.category === 'document' ? (
                                <FileText className="w-4 h-4" />
                              ) : (
                                <FolderArchive className="w-4 h-4" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-nexus-text truncate">
                                {asset.name}
                              </p>
                              <p className="text-[11px] text-nexus-muted">
                                {formatBytes(asset.sizeBytes)} • {asset.uploadedAt}
                              </p>
                            </div>
                          </div>
                          <Badge variant="outline" size="sm" className="uppercase">
                            {asset.category}
                          </Badge>
                        </Link>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Right 4 Columns: Illustrative Credits, Onboarding Guidance, Recent Activity */}
              <div className="lg:col-span-4 space-y-6">
                {/* Illustrative Credits Overview */}
                <Card className="border-nexus-secondary bg-nexus-light-teal/40">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle>Usage & Credits</CardTitle>
                      <Badge variant="warning" size="sm">
                        Illustrative
                      </Badge>
                    </div>
                    <CardDescription>
                      Sample credit balance preview. Final credit rates and billing are TBD.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Progress
                      value={FIXTURE_BILLING_PREVIEW.illustrativeCreditsUsed}
                      max={FIXTURE_BILLING_PREVIEW.illustrativeCreditsQuota}
                      label={`${FIXTURE_BILLING_PREVIEW.illustrativeCreditsUsed} of ${FIXTURE_BILLING_PREVIEW.illustrativeCreditsQuota} sample units`}
                      showValue
                    />
                    <Link
                      href="/billing"
                      className={buttonVariants({
                        variant: 'outline',
                        size: 'sm',
                        className: 'w-full bg-nexus-surface',
                      })}
                    >
                      Open Credits & Billing Preview
                    </Link>
                  </CardContent>
                </Card>

                {/* Onboarding Guidance */}
                <Card>
                  <CardHeader>
                    <CardTitle>Workspace Onboarding</CardTitle>
                    <CardDescription>Recommended setup milestones</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {onboardingChecklist.map((step) => (
                      <Link
                        key={step.label}
                        href={step.href}
                        className="flex items-start gap-2.5 rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/50 p-2.5 text-xs transition-colors"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            step.done ? 'text-nexus-success' : 'text-nexus-muted'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-nexus-text font-medium">{step.label}</span>
                      </Link>
                    ))}
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2">
                    <div>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription>Sample workspace stream</CardDescription>
                    </div>
                    <Link
                      href="/notifications"
                      className="text-xs font-semibold text-nexus-primary hover:underline"
                    >
                      All →
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {activityFeed.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="block rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/40 p-3 transition-colors"
                      >
                        <p className="text-xs text-nexus-text leading-relaxed">
                          <span className="font-semibold">{item.actor}</span> {item.action}{' '}
                          <span className="font-semibold text-nexus-primary">{item.target}</span>
                        </p>
                        <p className="text-[11px] text-nexus-muted mt-1">{item.timestamp}</p>
                      </Link>
                    ))}
                    <Link
                      href="/knowledge"
                      className={buttonVariants({
                        variant: 'ghost',
                        size: 'sm',
                        className: 'w-full justify-start text-xs',
                      })}
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Workspace Knowledge Base</span>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomerShell>
  );
}
