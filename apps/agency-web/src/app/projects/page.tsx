'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  SkeletonCard,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyProjectStatus } from '../../fixtures/agency-fixtures';
import { FolderIcon, PlusIcon, SearchIcon } from '../../components/common/agency-icons';

const STATUS_BADGE: Record<
  AgencyProjectStatus,
  { label: string; variant: 'primary' | 'accent' | 'warning' | 'success' | 'outline' }
> = {
  ACTIVE: { label: 'Active', variant: 'primary' },
  PLANNING: { label: 'Planning', variant: 'accent' },
  IN_REVIEW: { label: 'Client Review', variant: 'warning' },
  COMPLETED: { label: 'Completed', variant: 'success' },
  ON_HOLD: { label: 'On Hold', variant: 'outline' },
};

export default function AgencyProjectsPage() {
  const { toast } = useToast();
  const {
    projects,
    clients,
    staff,
    selectedClientId,
    createProject,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [query, setQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | AgencyProjectStatus>('ALL');
  const [createOpen, setCreateOpen] = React.useState(false);

  const [clientId, setClientId] = React.useState(
    selectedClientId === 'ALL' ? clients[0]?.id ?? '' : selectedClientId,
  );
  const [name, setName] = React.useState('');
  const [summary, setSummary] = React.useState('');
  const [owner, setOwner] = React.useState(staff[0]?.name ?? 'Elena Vance');
  const [dueDate, setDueDate] = React.useState('2026-10-15');
  const [error, setError] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (selectedClientId !== 'ALL' && p.clientId !== selectedClientId) return false;
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
      if (!q) return true;
      const clientName = clients.find((c) => c.id === p.clientId)?.name ?? '';
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        clientName.toLowerCase().includes(q)
      );
    });
  }, [projects, clients, selectedClientId, statusFilter, query]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Project title is required.');
      return;
    }
    setError(null);
    createProject({
      clientId: clientId || clients[0]?.id || 'cli-veridian-cloud',
      name: name.trim(),
      summary: summary.trim() || 'Client delivery sprint initialized in local preview.',
      status: 'PLANNING',
      owner,
      dueDate,
    });
    setName('');
    setSummary('');
    setCreateOpen(false);
    toast({
      variant: 'success',
      title: 'Delivery project added locally',
      description: 'Stored in in-memory preview state only.',
    });
  };

  return (
    <AgencyShell breadcrumbs={[{ label: 'Projects' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Projects &amp; Delivery Tracking
            </h1>
            <p className="text-sm text-nexus-muted">
              Track client retainers, sprint milestones, and studio deliverables across all managed
              accounts.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> New Delivery Project
          </Button>
        </div>

        <AgencyPreviewStateBar label="Delivery Projects" />

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated project sync error">
            Preview of the error state shown when agency delivery projects cannot be loaded.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={FolderIcon}
            title="No agency delivery projects yet"
            description="Create a project linked to a client workspace to track milestones and deliverables."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="w-full md:max-w-sm">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects or clients..."
                  aria-label="Search agency projects"
                  leftIcon={<SearchIcon className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by status">
                {(
                  [
                    { value: 'ALL', label: 'All' },
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'PLANNING', label: 'Planning' },
                    { value: 'IN_REVIEW', label: 'Client Review' },
                    { value: 'ON_HOLD', label: 'On Hold' },
                    { value: 'COMPLETED', label: 'Completed' },
                  ] as const
                ).map((pill) => {
                  const active = statusFilter === pill.value;
                  return (
                    <button
                      key={pill.value}
                      type="button"
                      onClick={() => setStatusFilter(pill.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        active
                          ? 'bg-nexus-primary text-white border-nexus-primary'
                          : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={FolderIcon}
                title="No matching projects"
                description="Clear your search query or status filter to view all client delivery projects."
                actionLabel="Reset Filters"
                onAction={() => {
                  setQuery('');
                  setStatusFilter('ALL');
                }}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((proj) => {
                  const client = clients.find((c) => c.id === proj.clientId);
                  const badge = STATUS_BADGE[proj.status];
                  const doneMs = proj.milestones.filter((m) => m.completed).length;

                  return (
                    <Card key={proj.id} className="flex flex-col justify-between">
                      <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <Badge variant={badge.variant} size="sm">
                              {badge.label}
                            </Badge>
                            <span className="text-xs text-nexus-muted">Due {proj.dueDate}</span>
                          </div>
                          <div>
                            <h2 className="text-base font-semibold text-nexus-text">{proj.name}</h2>
                            <p className="text-xs font-medium text-nexus-primary mt-0.5">
                              {client?.name ?? 'Client Workspace'}
                            </p>
                            <p className="text-xs text-nexus-muted mt-1.5 leading-relaxed line-clamp-2">
                              {proj.summary}
                            </p>
                          </div>
                          <Progress
                            value={proj.progress}
                            max={100}
                            label={`Milestones ${doneMs}/${proj.milestones.length}`}
                            showValue
                          />
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-nexus-border">
                          <span className="text-xs text-nexus-muted">Owner: {proj.owner}</span>
                          <Link
                            href={`/projects/${proj.id}`}
                            className={buttonVariants({ variant: 'outline', size: 'sm' })}
                          >
                            Open Project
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

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New Client Delivery Project (Preview)"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {error && (
            <Notification variant="danger" title="Validation error">
              {error}
            </Notification>
          )}
          <Select
            label="Client Organization"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            options={clients.map((c) => ({ value: c.id, label: c.name }))}
          />
          <Input
            label="Project Name"
            placeholder="e.g., Q4 Buyer Guide & Schema Sprint"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Textarea
            label="Deliverable Summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Delivery Owner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              options={staff.map((m) => ({ value: m.name, label: m.name }))}
            />
            <Input
              label="Target Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Project Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AgencyShell>
  );
}
