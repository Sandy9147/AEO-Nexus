'use client';

import * as React from 'react';
import Link from 'next/link';
import { FolderKanban, LayoutGrid, List, Plus, Search } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  SkeletonCard,
  SkeletonTable,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  buttonVariants,
  cn,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import type { ProjectStatus } from '../../fixtures/customer-fixtures';

const STATUS_OPTIONS: Array<{ value: 'ALL' | ProjectStatus; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'PLANNING', label: 'Planning' },
  { value: 'REVIEW', label: 'In Review' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'ARCHIVED', label: 'Archived' },
];

function statusBadgeVariant(status: ProjectStatus) {
  if (status === 'COMPLETED') return 'success';
  if (status === 'REVIEW') return 'warning';
  if (status === 'ARCHIVED') return 'outline';
  return 'primary';
}

export default function ProjectsPage() {
  const { viewMode, setViewMode, activeWorkspace, projects, createProject } = useCustomerPreview();
  const { toast } = useToast();

  const [layout, setLayout] = React.useState<'grid' | 'list'>('grid');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | ProjectStatus>('ALL');
  const [query, setQuery] = React.useState('');
  const [createOpen, setCreateOpen] = React.useState(false);

  const [newName, setNewName] = React.useState('');
  const [newSummary, setNewSummary] = React.useState('');
  const [newStatus, setNewStatus] = React.useState<ProjectStatus>('PLANNING');
  const [newDue, setNewDue] = React.useState('2026-10-30');
  const [formError, setFormError] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => p.workspaceId === activeWorkspace.id)
      .filter((p) => (statusFilter === 'ALL' ? true : p.status === statusFilter))
      .filter((p) =>
        !q
          ? true
          : p.name.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q)),
      );
  }, [projects, activeWorkspace.id, statusFilter, query]);

  const handleQuickCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim().length < 2) {
      setFormError('Project name must be at least 2 characters.');
      return;
    }
    const created = createProject({
      name: newName.trim(),
      summary: newSummary.trim() || 'Local frontend preview project.',
      status: newStatus,
      dueDate: newDue,
      tags: ['Preview'],
      studioSlugs: ['business-os', 'ai-writing'],
    });
    setCreateOpen(false);
    setNewName('');
    setNewSummary('');
    setFormError(null);
    toast({
      title: 'Project added to local preview',
      description: `"${created.name}" is stored in local frontend state only.`,
      variant: 'success',
    });
  };

  return (
    <CustomerShell breadcrumbs={[{ label: 'Projects' }]}>
      <div className="max-w-7xl mx-auto space-y-6">
        <PreviewStateBar label="Projects Local Preview" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Projects
            </h1>
            <p className="text-sm text-nexus-muted">
              Organize initiatives, tasks, linked AI studios, and assets for{' '}
              <span className="font-medium text-nexus-text">{activeWorkspace.name}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="primary" size="md" onClick={() => setCreateOpen(true)}>
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Quick Create</span>
            </Button>
            <Link href="/projects/new" className={buttonVariants({ variant: 'outline', size: 'md' })}>
              Full Creation Form
            </Link>
          </div>
        </div>

        {/* Toolbar */}
        <Card className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1 max-w-md">
            <Input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects by name, summary, or tag..."
              leftIcon={<Search className="w-4 h-4" />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter projects by status" className="flex flex-wrap gap-1.5">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={statusFilter === opt.value}
                  onClick={() => setStatusFilter(opt.value)}
                  className={cn(
                    'rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    statusFilter === opt.value
                      ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                      : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Toggle project layout"
              className="inline-flex rounded-lg border border-nexus-border bg-nexus-bg p-0.5"
            >
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={layout === 'grid'}
                onClick={() => setLayout('grid')}
                className={cn(
                  'p-1.5 rounded-md transition-colors cursor-pointer',
                  layout === 'grid'
                    ? 'bg-nexus-surface text-nexus-primary shadow-sm'
                    : 'text-nexus-muted hover:text-nexus-text',
                )}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={layout === 'list'}
                onClick={() => setLayout('list')}
                className={cn(
                  'p-1.5 rounded-md transition-colors cursor-pointer',
                  layout === 'list'
                    ? 'bg-nexus-surface text-nexus-primary shadow-sm'
                    : 'text-nexus-muted hover:text-nexus-text',
                )}
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Card>

        {/* States */}
        {viewMode === 'loading' ? (
          layout === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <SkeletonTable rows={4} cols={5} />
          )
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Projects Preview Error">
            Simulated error state. Future API dependency:{' '}
            <code className="font-mono text-xs">GET /workspaces/:workspaceId/projects</code>.{' '}
            <button
              type="button"
              onClick={() => setViewMode('populated')}
              className="underline font-semibold ml-2 cursor-pointer"
            >
              Restore preview
            </button>
          </Notification>
        ) : viewMode === 'empty' || filtered.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No projects found"
            description="Create a preview project to organize tasks, assets, and connected AI studios."
            actionLabel="Create Preview Project"
            onAction={() => setCreateOpen(true)}
            secondaryActionLabel={viewMode === 'empty' ? 'Restore Sample Projects' : undefined}
            onSecondaryAction={viewMode === 'empty' ? () => setViewMode('populated') : undefined}
          />
        ) : layout === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <Card key={project.id} interactive className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={statusBadgeVariant(project.status)} size="sm">
                      {project.status}
                    </Badge>
                    <span className="text-[11px] text-nexus-muted">Due {project.dueDate}</span>
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-nexus-text">
                      <Link
                        href={`/projects/${project.id}`}
                        className="hover:text-nexus-primary transition-colors"
                      >
                        {project.name}
                      </Link>
                    </h2>
                    <p className="text-xs text-nexus-muted mt-1 line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-nexus-border">
                  <Progress
                    value={project.progress}
                    label={`${project.tasks.length} tasks • ${project.studioSlugs.length} studios`}
                    showValue
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-nexus-muted">{project.owner}</span>
                    <Link
                      href={`/projects/${project.id}`}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      Open Project
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Project</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <Link
                      href={`/projects/${project.id}`}
                      className="font-semibold text-nexus-text hover:text-nexus-primary block"
                    >
                      {project.name}
                    </Link>
                    <span className="text-xs text-nexus-muted line-clamp-1">{project.summary}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant(project.status)} size="sm">
                      {project.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-nexus-muted">{project.owner}</TableCell>
                  <TableCell className="w-40">
                    <Progress value={project.progress} showValue />
                  </TableCell>
                  <TableCell className="text-xs text-nexus-muted whitespace-nowrap">
                    {project.dueDate}
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/projects/${project.id}`}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      Open
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Local-Only Create Project Modal */}
      <Modal
        isOpen={createOpen}
        onClose={() => {
          setCreateOpen(false);
          setFormError(null);
        }}
        title="Create Project (Local Preview)"
        description="Creates an isolated project record in local frontend state. No API call is made."
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCreateOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="quick-create-project-form" variant="primary" size="sm">
              Create Project
            </Button>
          </>
        }
      >
        <form id="quick-create-project-form" onSubmit={handleQuickCreate} noValidate className="space-y-4">
          <Input
            label="Project Name"
            required
            placeholder="e.g., Q4 Product Launch"
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
              if (formError) setFormError(null);
            }}
            error={formError ?? undefined}
          />
          <Textarea
            label="Summary"
            rows={3}
            placeholder="Outline key goals and deliverables..."
            value={newSummary}
            onChange={(e) => setNewSummary(e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Initial Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as ProjectStatus)}
              options={[
                { value: 'PLANNING', label: 'Planning' },
                { value: 'ACTIVE', label: 'Active' },
                { value: 'REVIEW', label: 'In Review' },
              ]}
            />
            <Input
              label="Target Due Date"
              type="date"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
            />
          </div>
        </form>
      </Modal>
    </CustomerShell>
  );
}
