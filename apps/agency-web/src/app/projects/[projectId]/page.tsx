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
  Progress,
  Select,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../../components/layout/agency-shell';
import { useAgencyPreview } from '../../../context/agency-preview-context';
import { AgencyProjectStatus } from '../../../fixtures/agency-fixtures';
import { CheckIcon, FolderIcon } from '../../../components/common/agency-icons';

export default function AgencyProjectDetailPage({
  params,
}: {
  params: { projectId: string };
}) {
  const { toast } = useToast();
  const {
    projects,
    clients,
    tasks,
    updateProject,
    toggleProjectMilestone,
    cycleTaskStatus,
  } = useAgencyPreview();

  const project = projects.find((p) => p.id === params.projectId);

  if (!project) {
    return (
      <AgencyShell breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={FolderIcon}
          title="Delivery project not found"
          description="Return to Projects to browse all client delivery sprints."
        />
        <div className="flex justify-center">
          <Link href="/projects" className={buttonVariants({ variant: 'primary' })}>
            Back to Projects
          </Link>
        </div>
      </AgencyShell>
    );
  }

  const client = clients.find((c) => c.id === project.clientId);
  const linkedTasks = tasks.filter((t) => t.projectId === project.id);

  return (
    <AgencyShell
      breadcrumbs={[
        { label: 'Projects', href: '/projects' },
        { label: project.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{project.name}</h1>
              <Badge variant="primary" size="sm">
                {project.status.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Client: {client?.name ?? 'Managed Client'} • Owner: {project.owner} • Due{' '}
              {project.dueDate}
            </p>
          </div>
          <div className="w-48">
            <Select
              label="Delivery Status"
              value={project.status}
              onChange={(e) => {
                updateProject(project.id, { status: e.target.value as AgencyProjectStatus });
                toast({ variant: 'success', title: 'Project status updated locally' });
              }}
              options={[
                { value: 'PLANNING', label: 'Planning' },
                { value: 'ACTIVE', label: 'Active' },
                { value: 'IN_REVIEW', label: 'Client Review' },
                { value: 'ON_HOLD', label: 'On Hold' },
                { value: 'COMPLETED', label: 'Completed' },
              ]}
            />
          </div>
        </div>

        <Card>
          <CardContent className="p-5 space-y-3">
            <p className="text-sm text-nexus-text-secondary leading-relaxed">{project.summary}</p>
            <Progress value={project.progress} max={100} label="Overall Delivery Completion" showValue />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Milestones ({project.milestones.filter((m) => m.completed).length}/
                {project.milestones.length})
              </CardTitle>
              <CardDescription>Toggle milestone checkboxes to recalculate delivery progress.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {project.milestones.map((ms) => (
                <button
                  key={ms.id}
                  type="button"
                  role="checkbox"
                  aria-checked={ms.completed}
                  onClick={() => toggleProjectMilestone(project.id, ms.id)}
                  className="w-full text-left rounded-xl border border-nexus-border bg-nexus-bg/50 hover:bg-nexus-surface-hover p-3 flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        ms.completed
                          ? 'bg-nexus-primary border-nexus-primary text-white'
                          : 'border-nexus-border-strong bg-nexus-surface'
                      }`}
                    >
                      {ms.completed && <CheckIcon className="w-3 h-3" />}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-medium ${
                          ms.completed ? 'line-through text-nexus-muted' : 'text-nexus-text'
                        }`}
                      >
                        {ms.title}
                      </p>
                      <p className="text-xs text-nexus-muted">Target: {ms.dueDate}</p>
                    </div>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">Linked Tasks ({linkedTasks.length})</CardTitle>
                <CardDescription>Click a status button to advance task progress.</CardDescription>
              </div>
              <Link href="/tasks" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                Full Board
              </Link>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {linkedTasks.length === 0 ? (
                <p className="text-xs text-nexus-muted">No tasks linked to this project yet.</p>
              ) : (
                linkedTasks.map((t) => (
                  <div
                    key={t.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-nexus-text truncate">{t.title}</p>
                      <p className="text-xs text-nexus-muted">
                        Due {t.dueDate} • {t.effortHours}h
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => cycleTaskStatus(t.id)}>
                      {t.status.replace('_', ' ')}
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AgencyShell>
  );
}
