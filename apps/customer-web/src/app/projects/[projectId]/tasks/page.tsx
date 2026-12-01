'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Plus } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  Select,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../../context/customer-preview-context';
import type { ProjectTaskItem } from '../../../../fixtures/customer-fixtures';

const COLUMNS: Array<{ status: ProjectTaskItem['status']; label: string }> = [
  { status: 'TODO', label: 'To Do' },
  { status: 'IN_PROGRESS', label: 'In Progress' },
  { status: 'DONE', label: 'Done' },
];

export default function ProjectTasksPage() {
  const params = useParams();
  const projectId = typeof params?.projectId === 'string' ? params.projectId : '';
  const { projects, addProjectTask, cycleProjectTaskStatus } = useCustomerPreview();
  const { toast } = useToast();

  const project = projects.find((p) => p.id === projectId);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [title, setTitle] = React.useState('');
  const [priority, setPriority] = React.useState<ProjectTaskItem['priority']>('MEDIUM');

  if (!project) {
    return (
      <CustomerShell breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: 'Tasks' }]}>
        <EmptyState
          title="Project not found"
          description="Select a valid preview project to manage its task board."
        />
      </CustomerShell>
    );
  }

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addProjectTask(project.id, {
      title: title.trim(),
      status: 'TODO',
      priority,
      assignee: project.owner,
      dueDate: project.dueDate,
    });
    setTitle('');
    setModalOpen(false);
    toast({ title: 'Task added to local board', variant: 'success' });
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Projects', href: '/projects' },
        { label: project.name, href: `/projects/${project.id}` },
        { label: 'Task Board' },
      ]}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-nexus-text">{project.name} — Tasks</h1>
            <p className="text-sm text-nexus-muted">
              Click any card&apos;s advance button to cycle status across columns in local preview state.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/projects/${project.id}`}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Project Overview
            </Link>
            <Button type="button" variant="primary" size="sm" onClick={() => setModalOpen(true)}>
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Task</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COLUMNS.map((col) => {
            const colTasks = project.tasks.filter((t) => t.status === col.status);
            return (
              <Card key={col.status} className="p-4 bg-nexus-bg space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-nexus-text">{col.label}</h2>
                  <Badge variant="outline" size="sm">
                    {colTasks.length}
                  </Badge>
                </div>

                {colTasks.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-nexus-border p-4 text-center text-xs text-nexus-muted">
                    No tasks in {col.label}
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {colTasks.map((task) => (
                      <Card key={task.id} className="p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <Badge
                            variant={
                              task.priority === 'HIGH'
                                ? 'danger'
                                : task.priority === 'MEDIUM'
                                  ? 'warning'
                                  : 'outline'
                            }
                            size="sm"
                          >
                            {task.priority}
                          </Badge>
                          <span className="text-[11px] text-nexus-muted">{task.dueDate}</span>
                        </div>
                        <p className="text-sm font-medium text-nexus-text">{task.title}</p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs text-nexus-muted">{task.assignee}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => cycleProjectTaskStatus(project.id, task.id)}
                          >
                            Advance →
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Task (Local Preview)"
        footer={
          <>
            <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-task-form" variant="primary" size="sm">
              Add Task
            </Button>
          </>
        }
      >
        <form id="add-task-form" onSubmit={handleCreateTask} className="space-y-4">
          <Input
            label="Task Title"
            required
            placeholder="e.g., Review AEO FAQ headings"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Select
            label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as ProjectTaskItem['priority'])}
            options={[
              { value: 'LOW', label: 'Low' },
              { value: 'MEDIUM', label: 'Medium' },
              { value: 'HIGH', label: 'High' },
            ]}
          />
        </form>
      </Modal>
    </CustomerShell>
  );
}
