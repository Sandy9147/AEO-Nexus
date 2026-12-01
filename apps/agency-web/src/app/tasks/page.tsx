'use client';

import * as React from 'react';
import {
  Avatar,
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
  SkeletonCard,
  Tabs,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyTaskPriority, AgencyTaskStatus } from '../../fixtures/agency-fixtures';
import { CheckSquareIcon, PlusIcon } from '../../components/common/agency-icons';

const COLUMNS: Array<{ status: AgencyTaskStatus; label: string }> = [
  { status: 'TODO', label: 'To Do' },
  { status: 'IN_PROGRESS', label: 'In Progress' },
  { status: 'IN_REVIEW', label: 'Client Review' },
  { status: 'DONE', label: 'Done' },
];

export default function AgencyTasksPage() {
  const { toast } = useToast();
  const {
    tasks,
    clients,
    projects,
    staff,
    selectedClientId,
    createTask,
    cycleTaskStatus,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [tab, setTab] = React.useState('board');
  const [assigneeFilter, setAssigneeFilter] = React.useState('ALL');
  const [createOpen, setCreateOpen] = React.useState(false);

  const [title, setTitle] = React.useState('');
  const [clientId, setClientId] = React.useState(clients[0]?.id ?? '');
  const [projectId, setProjectId] = React.useState(projects[0]?.id ?? '');
  const [assigneeId, setAssigneeId] = React.useState(staff[0]?.id ?? '');
  const [priority, setPriority] = React.useState<AgencyTaskPriority>('MEDIUM');
  const [dueDate, setDueDate] = React.useState('2026-09-25');
  const [effortHours, setEffortHours] = React.useState('4');

  const filteredTasks = React.useMemo(
    () =>
      tasks.filter((t) => {
        if (selectedClientId !== 'ALL' && t.clientId !== selectedClientId) return false;
        if (assigneeFilter !== 'ALL' && t.assigneeId !== assigneeFilter) return false;
        return true;
      }),
    [tasks, selectedClientId, assigneeFilter],
  );

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTask({
      clientId: clientId || clients[0]?.id || 'cli-veridian-cloud',
      projectId: projectId || projects[0]?.id || 'aproj-veridian-q3',
      title: title.trim(),
      priority,
      assigneeId: assigneeId || staff[0]?.id || 'staff-elena',
      dueDate,
      effortHours: Math.max(1, Number(effortHours) || 2),
    });
    setTitle('');
    setCreateOpen(false);
    toast({ variant: 'success', title: 'Task added to local board' });
  };

  const boardContent = (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-64">
          <Select
            label="Filter by Team Member"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            options={[
              { value: 'ALL', label: 'All Team Members' },
              ...staff.map((m) => ({ value: m.id, label: m.name })),
            ]}
          />
        </div>
        <p className="text-xs text-nexus-muted">
          Showing {filteredTasks.length} task(s). Click any task status button to advance stage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLUMNS.map((col) => {
          const items = filteredTasks.filter((t) => t.status === col.status);
          return (
            <Card key={col.status} className="bg-nexus-surface">
              <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2">
                <CardTitle className="text-sm">{col.label}</CardTitle>
                <Badge variant="outline" size="sm">
                  {items.length}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {items.length === 0 ? (
                  <p className="text-xs text-nexus-muted text-center py-6 border border-dashed border-nexus-border rounded-xl">
                    No tasks
                  </p>
                ) : (
                  items.map((task) => {
                    const client = clients.find((c) => c.id === task.clientId);
                    const member = staff.find((m) => m.id === task.assigneeId);
                    return (
                      <div
                        key={task.id}
                        className="rounded-xl border border-nexus-border bg-nexus-bg p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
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
                          <span className="text-[11px] text-nexus-muted">{task.effortHours}h</span>
                        </div>
                        <p className="text-sm font-medium text-nexus-text leading-snug">
                          {task.title}
                        </p>
                        <p className="text-[11px] text-nexus-muted">
                          {client?.name ?? 'Client'} • Due {task.dueDate}
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-nexus-border">
                          <span className="text-[11px] font-medium text-nexus-text-secondary truncate">
                            {member?.name ?? 'Unassigned'}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              cycleTaskStatus(task.id);
                              toast({ variant: 'info', title: 'Task status updated locally' });
                            }}
                          >
                            Advance
                          </Button>
                        </div>
                      </div>
                    );
                  })
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const workloadContent = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {staff.map((member) => {
        const assignedTasks = tasks.filter((t) => t.assigneeId === member.id && t.status !== 'DONE');
        const openHours = assignedTasks.reduce((acc, t) => acc + t.effortHours, 0);
        return (
          <Card key={member.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <Avatar name={member.name} size="sm" />
                <div>
                  <CardTitle className="text-sm">{member.name}</CardTitle>
                  <CardDescription className="text-xs">
                    {member.role.replace(/_/g, ' ')}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress
                value={member.capacityPct}
                max={100}
                label="Weekly Allocation (Sample)"
                showValue
                variant={member.capacityPct >= 85 ? 'warning' : 'primary'}
              />
              <div className="text-xs text-nexus-muted flex items-center justify-between pt-1 border-t border-nexus-border">
                <span>{assignedTasks.length} open task(s)</span>
                <span>{openHours}h estimated</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  return (
    <AgencyShell breadcrumbs={[{ label: 'Tasks & Workload' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Tasks, Milestones &amp; Team Workload
            </h1>
            <p className="text-sm text-nexus-muted">
              Coordinate client deliverables, advance review checkpoints, and balance agency
              capacity.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Add Task
          </Button>
        </div>

        <AgencyPreviewStateBar label="Tasks & Workload" />

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated task board sync error">
            Preview of the recoverable error banner displayed when agency tasks cannot be fetched.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={CheckSquareIcon}
            title="No agency tasks queued"
            description="Create a task tied to a client project to track effort and review progress."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <Tabs
            ariaLabel="Task and workload views"
            value={tab}
            onValueChange={setTab}
            items={[
              { value: 'board', label: 'Delivery Board', badge: filteredTasks.length, content: boardContent },
              { value: 'workload', label: 'Team Capacity', badge: staff.length, content: workloadContent },
            ]}
          />
        )}
      </div>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create Agency Task (Preview)">
        <form onSubmit={handleCreateTask} className="space-y-4">
          <Input
            label="Task Title"
            placeholder="e.g., Audit FAQ headings for Q4 landing page"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Client"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              options={clients.map((c) => ({ value: c.id, label: c.name }))}
            />
            <Select
              label="Project"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              options={projects.map((p) => ({ value: p.id, label: p.name }))}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Select
              label="Assignee"
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              options={staff.map((m) => ({ value: m.id, label: m.name }))}
            />
            <Select
              label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as AgencyTaskPriority)}
              options={[
                { value: 'HIGH', label: 'High' },
                { value: 'MEDIUM', label: 'Medium' },
                { value: 'LOW', label: 'Low' },
              ]}
            />
            <Input
              label="Effort (Hours)"
              type="number"
              min={1}
              max={80}
              value={effortHours}
              onChange={(e) => setEffortHours(e.target.value)}
            />
          </div>
          <Input
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Task Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AgencyShell>
  );
}
