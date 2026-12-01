'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  AlertDialog,
  Button,
  Card,
  EmptyState,
  Input,
  Notification,
  Select,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../../context/customer-preview-context';
import type { ProjectStatus } from '../../../../fixtures/customer-fixtures';

export default function ProjectSettingsPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = typeof params?.projectId === 'string' ? params.projectId : '';
  const { projects, updateProject, archiveProject } = useCustomerPreview();
  const { toast } = useToast();

  const project = projects.find((p) => p.id === projectId);
  const [name, setName] = React.useState(project?.name ?? '');
  const [summary, setSummary] = React.useState(project?.summary ?? '');
  const [status, setStatus] = React.useState<ProjectStatus>(project?.status ?? 'ACTIVE');
  const [dueDate, setDueDate] = React.useState(project?.dueDate ?? '2026-10-30');
  const [archiveOpen, setArchiveOpen] = React.useState(false);

  if (!project) {
    return (
      <CustomerShell breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: 'Settings' }]}>
        <EmptyState
          title="Project not found"
          description="Return to Projects to select an active preview project."
          actionLabel="Back to Projects"
          onAction={() => router.push('/projects')}
        />
      </CustomerShell>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return;
    updateProject(project.id, {
      name: name.trim(),
      summary: summary.trim(),
      status,
      dueDate,
    });
    toast({
      title: 'Project settings updated locally',
      description: 'Future API dependency: PATCH /workspaces/:workspaceId/projects/:id',
      variant: 'success',
    });
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Projects', href: '/projects' },
        { label: project.name, href: `/projects/${project.id}` },
        { label: 'Settings' },
      ]}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-nexus-text">Project Settings</h1>
            <p className="text-sm text-nexus-muted">
              Update metadata or preview archive controls for {project.name}.
            </p>
          </div>
          <Link
            href={`/projects/${project.id}`}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            Back to Project
          </Link>
        </div>

        <Notification variant="info" title="Local Preview Persistence">
          Saving or archiving affects local frontend state only. Backend endpoints (
          <code className="font-mono text-xs">PATCH /projects/:id</code>,{' '}
          <code className="font-mono text-xs">POST /projects/:id/archive</code>) connect later.
        </Notification>

        <Card className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              label="Project Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Textarea
              label="Description"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                options={[
                  { value: 'PLANNING', label: 'Planning' },
                  { value: 'ACTIVE', label: 'Active' },
                  { value: 'REVIEW', label: 'In Review' },
                  { value: 'COMPLETED', label: 'Completed' },
                  { value: 'ARCHIVED', label: 'Archived' },
                ]}
              />
              <Input
                label="Due Date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div className="flex justify-end pt-2">
              <Button type="submit" variant="primary" size="md">
                Save Local Preview
              </Button>
            </div>
          </form>
        </Card>

        <Card className="p-6 border-nexus-danger/40 space-y-3">
          <h2 className="text-base font-semibold text-nexus-danger-text">
            Archive Project (Preview)
          </h2>
          <p className="text-sm text-nexus-muted">
            Archiving moves this project out of active workspace lists in local preview state.
          </p>
          <div>
            <Button type="button" variant="danger" size="sm" onClick={() => setArchiveOpen(true)}>
              Archive Project Preview
            </Button>
          </div>
        </Card>
      </div>

      <AlertDialog
        isOpen={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        onConfirm={() => {
          archiveProject(project.id);
          setArchiveOpen(false);
          toast({ title: 'Project archived in local preview', variant: 'info' });
          router.push('/projects');
        }}
        title="Confirm archive preview?"
        description="This action updates local frontend preview state only and does not invoke a backend archive API."
        confirmLabel="Archive Preview"
        variant="danger"
      />
    </CustomerShell>
  );
}
