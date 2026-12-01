'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Archive, CheckCircle2, Circle, Edit3, FolderArchive, Plus, Settings } from 'lucide-react';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  StudioCard,
  Tabs,
  Textarea,
  buttonVariants,
  getStudioBySlug,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';
import type { ProjectStatus } from '../../../fixtures/customer-fixtures';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = typeof params?.projectId === 'string' ? params.projectId : '';
  const {
    projects,
    assets,
    updateProject,
    archiveProject,
    addProjectTask,
    cycleProjectTaskStatus,
    recordStudioVisit,
  } = useCustomerPreview();
  const { toast } = useToast();

  const project = projects.find((p) => p.id === projectId);

  const [editOpen, setEditOpen] = React.useState(false);
  const [archiveOpen, setArchiveOpen] = React.useState(false);
  const [taskTitle, setTaskTitle] = React.useState('');

  const [editName, setEditName] = React.useState(project?.name ?? '');
  const [editSummary, setEditSummary] = React.useState(project?.summary ?? '');
  const [editStatus, setEditStatus] = React.useState<ProjectStatus>(project?.status ?? 'ACTIVE');

  React.useEffect(() => {
    if (project) {
      setEditName(project.name);
      setEditSummary(project.summary);
      setEditStatus(project.status);
    }
  }, [project]);

  if (!project) {
    return (
      <CustomerShell breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: 'Not Found' }]}>
        <div className="max-w-xl mx-auto py-12">
          <EmptyState
            title="Project not found"
            description="This preview project may have been removed or belongs to another local session."
            actionLabel="Return to Projects"
            onAction={() => router.push('/projects')}
          />
        </div>
      </CustomerShell>
    );
  }

  const associatedStudios = project.studioSlugs
    .map((slug) => getStudioBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const projectAssets = assets.filter(
    (a) => project.assetIds.includes(a.id) || a.projectIds.includes(project.id),
  );

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editName.trim().length < 2) return;
    updateProject(project.id, {
      name: editName.trim(),
      summary: editSummary.trim(),
      status: editStatus,
    });
    setEditOpen(false);
    toast({
      title: 'Project updated locally',
      description: 'Changes apply to local frontend preview state only.',
      variant: 'success',
    });
  };

  const handleArchiveConfirm = () => {
    archiveProject(project.id);
    setArchiveOpen(false);
    toast({
      title: 'Project archived (Local Preview)',
      description: `"${project.name}" marked Archived locally. Backend archive API connects later.`,
      variant: 'info',
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addProjectTask(project.id, {
      title: taskTitle.trim(),
      status: 'TODO',
      priority: 'MEDIUM',
      assignee: project.owner,
      dueDate: project.dueDate,
    });
    setTaskTitle('');
    toast({ title: 'Task added locally', variant: 'success' });
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Projects', href: '/projects' },
        { label: project.name },
      ]}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Project Header */}
        <Card className="p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant={
                    project.status === 'COMPLETED'
                      ? 'success'
                      : project.status === 'REVIEW'
                        ? 'warning'
                        : project.status === 'ARCHIVED'
                          ? 'outline'
                          : 'primary'
                  }
                  size="sm"
                >
                  {project.status}
                </Badge>
                <span className="text-xs text-nexus-muted">
                  Owner: {project.owner} • Due {project.dueDate}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
                {project.name}
              </h1>
              <p className="text-sm text-nexus-muted leading-relaxed">{project.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button type="button" variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit</span>
              </Button>
              <Link
                href={`/projects/${project.id}/tasks`}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                Task Board
              </Link>
              <Link
                href={`/projects/${project.id}/settings`}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Settings</span>
              </Link>
              {project.status !== 'ARCHIVED' && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setArchiveOpen(true)}
                >
                  <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Archive</span>
                </Button>
              )}
            </div>
          </div>

          <Progress value={project.progress} label="Local Preview Completion" showValue />
        </Card>

        {/* Tabs: Overview, Activity, Associated Studios, Project Assets */}
        <Tabs
          ariaLabel="Project sections"
          items={[
            {
              value: 'overview',
              label: 'Overview & Tasks',
              badge: project.tasks.length,
              content: (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <Card className="lg:col-span-8 p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-semibold text-nexus-text">Deliverable Tasks</h2>
                      <span className="text-xs text-nexus-muted">Click a task to cycle status</span>
                    </div>

                    <form onSubmit={handleAddTask} className="flex gap-2">
                      <div className="flex-1">
                        <Input
                          aria-label="New task title"
                          placeholder="Add a local preview task..."
                          value={taskTitle}
                          onChange={(e) => setTaskTitle(e.target.value)}
                        />
                      </div>
                      <Button type="submit" variant="primary" size="md">
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Add</span>
                      </Button>
                    </form>

                    {project.tasks.length === 0 ? (
                      <EmptyState
                        title="No tasks yet"
                        description="Add a preview task above to test local progress updates."
                      />
                    ) : (
                      <ul className="space-y-2">
                        {project.tasks.map((task) => (
                          <li key={task.id}>
                            <button
                              type="button"
                              onClick={() => cycleProjectTaskStatus(project.id, task.id)}
                              className="w-full text-left rounded-xl border border-nexus-border bg-nexus-bg hover:border-nexus-primary/50 p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                {task.status === 'DONE' ? (
                                  <CheckCircle2 className="w-4 h-4 text-nexus-success shrink-0" aria-hidden="true" />
                                ) : (
                                  <Circle className="w-4 h-4 text-nexus-muted shrink-0" aria-hidden="true" />
                                )}
                                <span
                                  className={`text-sm font-medium truncate ${
                                    task.status === 'DONE'
                                      ? 'line-through text-nexus-muted'
                                      : 'text-nexus-text'
                                  }`}
                                >
                                  {task.title}
                                </span>
                              </span>
                              <Badge
                                variant={
                                  task.status === 'DONE'
                                    ? 'success'
                                    : task.status === 'IN_PROGRESS'
                                      ? 'warning'
                                      : 'outline'
                                }
                                size="sm"
                              >
                                {task.status}
                              </Badge>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>

                  <Card className="lg:col-span-4 p-5 space-y-4">
                    <h2 className="text-base font-semibold text-nexus-text">Project Metadata</h2>
                    <dl className="space-y-3 text-xs sm:text-sm">
                      <div className="flex justify-between pb-2 border-b border-nexus-border">
                        <dt className="text-nexus-muted">Owner</dt>
                        <dd className="font-medium text-nexus-text">{project.owner}</dd>
                      </div>
                      <div className="flex justify-between pb-2 border-b border-nexus-border">
                        <dt className="text-nexus-muted">Target Date</dt>
                        <dd className="font-medium text-nexus-text">{project.dueDate}</dd>
                      </div>
                      <div className="flex justify-between pb-2 border-b border-nexus-border">
                        <dt className="text-nexus-muted">Linked Studios</dt>
                        <dd className="font-medium text-nexus-text">{associatedStudios.length}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-nexus-muted">Linked Assets</dt>
                        <dd className="font-medium text-nexus-text">{projectAssets.length}</dd>
                      </div>
                    </dl>
                    <Notification variant="info" title="Local State Only">
                      Edits persist in frontend memory only until backend API integration.
                    </Notification>
                  </Card>
                </div>
              ),
            },
            {
              value: 'activity',
              label: 'Activity',
              badge: project.activity.length,
              content: (
                <Card className="p-6 space-y-4">
                  <h2 className="text-base font-semibold text-nexus-text">Project Activity Log</h2>
                  {project.activity.length === 0 ? (
                    <EmptyState
                      title="No activity recorded"
                      description="Project updates appear here as team members collaborate."
                    />
                  ) : (
                    <ul className="space-y-3">
                      {project.activity.map((entry) => (
                        <li
                          key={entry.id}
                          className="rounded-xl border border-nexus-border bg-nexus-bg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <p className="text-sm text-nexus-text">
                            <span className="font-semibold">{entry.actor}</span> — {entry.summary}
                          </p>
                          <span className="text-xs text-nexus-muted shrink-0">
                            {entry.timestamp}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              ),
            },
            {
              value: 'studios',
              label: 'Associated Studios',
              badge: associatedStudios.length,
              content:
                associatedStudios.length === 0 ? (
                  <EmptyState
                    title="No studios linked yet"
                    description="Explore the 28-studio catalog to pair workspaces with this project."
                    actionLabel="Browse AI Studios"
                    onAction={() => router.push('/studios')}
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {associatedStudios.map((studio) => (
                      <StudioCard
                        key={studio.id}
                        studio={studio}
                        onLaunch={(s) => {
                          recordStudioVisit(s.slug);
                          router.push(s.route);
                        }}
                      />
                    ))}
                  </div>
                ),
            },
            {
              value: 'assets',
              label: 'Project Assets',
              badge: projectAssets.length,
              content:
                projectAssets.length === 0 ? (
                  <EmptyState
                    icon={FolderArchive}
                    title="No assets attached"
                    description="Open the Assets Library to organize brand files and research datasets."
                    actionLabel="Open Assets Library"
                    onAction={() => router.push('/assets')}
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projectAssets.map((asset) => (
                      <Link
                        key={asset.id}
                        href={`/assets/${asset.id}`}
                        className="rounded-xl border border-nexus-border bg-nexus-surface hover:border-nexus-primary/60 p-4 flex items-center justify-between gap-3 shadow-card transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-nexus-text truncate">
                            {asset.name}
                          </p>
                          <p className="text-xs text-nexus-muted mt-0.5">
                            {asset.mimeType} • {asset.dimensionsOrDuration}
                          </p>
                        </div>
                        <Badge variant="outline" size="sm" className="uppercase shrink-0">
                          {asset.category}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                ),
            },
          ]}
        />
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Project (Local Preview)"
        description="Updates project details in local frontend preview state only."
        footer={
          <>
            <Button type="button" variant="outline" size="sm" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="edit-project-form" variant="primary" size="sm">
              Save Preview Changes
            </Button>
          </>
        }
      >
        <form id="edit-project-form" onSubmit={handleSaveEdit} className="space-y-4">
          <Input
            label="Project Name"
            required
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <Textarea
            label="Summary"
            rows={3}
            value={editSummary}
            onChange={(e) => setEditSummary(e.target.value)}
          />
          <Select
            label="Status"
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value as ProjectStatus)}
            options={[
              { value: 'PLANNING', label: 'Planning' },
              { value: 'ACTIVE', label: 'Active' },
              { value: 'REVIEW', label: 'In Review' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'ARCHIVED', label: 'Archived' },
            ]}
          />
        </form>
      </Modal>

      {/* Honest Archive Confirmation Preview */}
      <AlertDialog
        isOpen={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        onConfirm={handleArchiveConfirm}
        title="Archive project in local preview?"
        description="This marks the project as Archived in local frontend state only. No backend archive endpoint is called during Stage F3."
        confirmLabel="Archive Preview"
        variant="danger"
      />
    </CustomerShell>
  );
}
