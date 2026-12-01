'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  GitBranch,
  Plus,
  Search,
  Workflow as WorkflowIcon,
  Zap,
} from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  EmptyState,
  Input,
  Notification,
  SkeletonCard,
  buttonVariants,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import { CustomerWorkflow } from '../../fixtures/customer-fixtures';

const STATUS_BADGE: Record<
  CustomerWorkflow['status'],
  { label: string; variant: 'success' | 'warning' | 'outline' }
> = {
  PREVIEW_PUBLISHED: { label: 'Preview Published', variant: 'success' },
  DRAFT: { label: 'Draft', variant: 'outline' },
  PAUSED: { label: 'Paused (Preview)', variant: 'warning' },
};

export default function WorkflowsPage() {
  const { workflows, workflowRuns, viewMode, setViewMode } = useCustomerPreview();
  const [query, setQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | CustomerWorkflow['status']>('ALL');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return workflows.filter((wf) => {
      if (statusFilter !== 'ALL' && wf.status !== statusFilter) return false;
      if (!q) return true;
      return (
        wf.name.toLowerCase().includes(q) ||
        wf.description.toLowerCase().includes(q) ||
        wf.category.toLowerCase().includes(q)
      );
    });
  }, [workflows, query, statusFilter]);

  return (
    <CustomerShell breadcrumbs={[{ label: 'Workflows' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">Workflows</h1>
            <p className="text-sm text-nexus-muted">
              Design multi-step automation blueprints with triggers, AI synthesis, approval gates,
              and notifications.
            </p>
          </div>
          <Link href="/workflows/new" className={buttonVariants({ variant: 'primary' })}>
            <Plus className="w-4 h-4" /> New Workflow
          </Link>
        </div>

        <PreviewStateBar label="Workflows view" />

        <Notification variant="info" title="Frontend Workflow Blueprint Preview">
          All listed workflows and dry-run histories are local frontend fixtures. Live execution,
          scheduled cron runs, and webhook triggers will activate once backend workflow orchestration
          (<code className="font-mono text-xs">GET /workflows</code>, BullMQ worker) is integrated.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated workflow sync error">
            This is a preview of the recoverable error banner shown when workflow definitions cannot
            be loaded from the backend API.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={WorkflowIcon}
            title="No workflows created yet"
            description="Create your first approval-gated workflow blueprint using the visual node editor."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            {/* Search & Status Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="w-full md:max-w-sm">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search workflows by name or category..."
                  aria-label="Search workflows"
                  leftIcon={<Search className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter workflows by status">
                {(
                  [
                    { value: 'ALL', label: 'All' },
                    { value: 'PREVIEW_PUBLISHED', label: 'Preview Published' },
                    { value: 'DRAFT', label: 'Draft' },
                    { value: 'PAUSED', label: 'Paused' },
                  ] as const
                ).map((tab) => {
                  const active = statusFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => setStatusFilter(tab.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        active
                          ? 'bg-nexus-primary text-white border-nexus-primary'
                          : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={WorkflowIcon}
                title="No matching workflows"
                description="Try clearing your search filter or create a new workflow blueprint."
                actionLabel="Reset Filters"
                onAction={() => {
                  setQuery('');
                  setStatusFilter('ALL');
                }}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((wf) => {
                  const badge = STATUS_BADGE[wf.status];
                  const runCount = workflowRuns.filter((r) => r.workflowId === wf.id).length;

                  return (
                    <Card key={wf.id} className="flex flex-col justify-between hover:border-nexus-primary/40 transition-colors">
                      <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <Badge variant={badge.variant} size="sm">
                              {badge.label}
                            </Badge>
                            <span className="text-xs text-nexus-muted">{wf.category}</span>
                          </div>

                          <div>
                            <h2 className="text-base font-semibold text-nexus-text">{wf.name}</h2>
                            <p className="text-sm text-nexus-muted mt-1 leading-relaxed line-clamp-2">
                              {wf.description}
                            </p>
                          </div>

                          <div className="space-y-1.5 pt-2 border-t border-nexus-border text-xs text-nexus-muted">
                            <div className="flex items-center gap-2">
                              <Zap className="w-3.5 h-3.5 text-nexus-primary shrink-0" aria-hidden="true" />
                              <span className="truncate">{wf.triggerLabel}</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5">
                                <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                {wf.nodes.length} nodes
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                {wf.updatedAt}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-nexus-border">
                          <span className="text-xs text-nexus-muted">
                            {runCount} sample {runCount === 1 ? 'run' : 'runs'}
                          </span>
                          <Link
                            href={`/workflows/${wf.id}`}
                            className={buttonVariants({ variant: 'outline', size: 'sm' })}
                          >
                            Open Editor <ArrowRight className="w-3.5 h-3.5" />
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
    </CustomerShell>
  );
}
