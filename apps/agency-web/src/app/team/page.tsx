'use client';

import * as React from 'react';
import {
  AlertDialog,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  DataTableColumn,
  EmptyState,
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  SkeletonTable,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyStaffMember, AgencyStaffRole } from '../../fixtures/agency-fixtures';
import { CheckIcon, PlusIcon, TrashIcon, UsersIcon } from '../../components/common/agency-icons';

const ROLE_OPTIONS: Array<{ value: AgencyStaffRole; label: string }> = [
  { value: 'AGENCY_PARTNER', label: 'Agency Partner' },
  { value: 'ACCOUNT_DIRECTOR', label: 'Account Director' },
  { value: 'AEO_STRATEGIST', label: 'AEO Strategist' },
  { value: 'CONTENT_LEAD', label: 'Content Lead' },
  { value: 'AUTOMATION_ENGINEER', label: 'Automation Engineer' },
  { value: 'ANALYST', label: 'Analyst' },
];

export default function AgencyTeamPage() {
  const { toast } = useToast();
  const {
    staff,
    clients,
    inviteStaffPreview,
    updateStaffAssignments,
    removeStaffPreview,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [invName, setInvName] = React.useState('');
  const [invEmail, setInvEmail] = React.useState('');
  const [invRole, setInvRole] = React.useState<AgencyStaffRole>('AEO_STRATEGIST');
  const [invSpecialty, setInvSpecialty] = React.useState('');
  const [invError, setInvError] = React.useState<string | null>(null);

  const [assignMember, setAssignMember] = React.useState<AgencyStaffMember | null>(null);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [editRole, setEditRole] = React.useState<AgencyStaffRole>('AEO_STRATEGIST');
  const [removeTarget, setRemoveTarget] = React.useState<AgencyStaffMember | null>(null);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(invEmail.trim())) {
      setInvError('Enter a valid name and agency email address.');
      return;
    }
    setInvError(null);
    inviteStaffPreview({
      name: invName.trim(),
      email: invEmail.trim().toLowerCase(),
      role: invRole,
      specialty: invSpecialty.trim(),
    });
    setInvName('');
    setInvEmail('');
    setInvSpecialty('');
    setInviteOpen(false);
    toast({
      variant: 'success',
      title: 'Staff invite added to local preview',
      description: 'No real email was dispatched. Future endpoint: POST /agency/staff/invitations.',
    });
  };

  const toggleClientSelection = (clientId: string) => {
    setSelectedIds((prev) =>
      prev.includes(clientId) ? prev.filter((id) => id !== clientId) : [...prev, clientId],
    );
  };

  const columns: DataTableColumn<AgencyStaffMember>[] = [
    {
      key: 'member',
      header: 'Team Member',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="text-sm font-medium text-nexus-text">{row.name}</p>
            <p className="text-xs text-nexus-muted">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Agency Role',
      sortable: true,
      sortValue: (row) => row.role,
      render: (row) => (
        <Badge variant="primary" size="sm">
          {row.role.replace(/_/g, ' ')}
        </Badge>
      ),
    },
    {
      key: 'clients',
      header: 'Assigned Clients',
      render: (row) => (
        <span className="text-xs text-nexus-text-secondary">
          {row.assignedClientIds.length} client(s)
        </span>
      ),
    },
    {
      key: 'capacity',
      header: 'Capacity (Sample)',
      sortable: true,
      sortValue: (row) => row.capacityPct,
      render: (row) => (
        <div className="w-28">
          <Progress
            value={row.capacityPct}
            max={100}
            showValue
            variant={row.capacityPct >= 85 ? 'warning' : 'primary'}
          />
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setAssignMember(row);
              setSelectedIds(row.assignedClientIds);
              setEditRole(row.role);
            }}
          >
            Assignments
          </Button>
          {row.role !== 'AGENCY_PARTNER' && (
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Remove ${row.name}`}
              onClick={() => setRemoveTarget(row)}
              className="text-nexus-muted hover:text-nexus-danger"
            >
              <TrashIcon className="w-4 h-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AgencyShell breadcrumbs={[{ label: 'Team & Roles' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Agency Team, Roles &amp; Client Assignments
            </h1>
            <p className="text-sm text-nexus-muted">
              Assign account directors, strategists, content leads, and engineers to specific
              isolated client portfolios.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Invite Staff Preview
          </Button>
        </div>

        <AgencyPreviewStateBar label="Team Directory" />

        <Notification variant="info" title="Frontend Staff & Assignment Preview">
          Staff invitations, role updates, and client portfolio assignments update in local preview
          memory only. No invitation emails or server RBAC mutations are executed.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated staff directory error">
            Preview of the error state shown when agency staff rosters cannot be fetched.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={UsersIcon}
            title="No agency staff members listed"
            description="Invite partners, account directors, and strategists to collaborate across client workspaces."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Agency Staff Roster ({staff.length})</CardTitle>
              <CardDescription>
                Search team members, adjust roles, and manage client account assignments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                data={staff}
                columns={columns}
                getRowKey={(r) => r.id}
                searchable
                searchPlaceholder="Search staff by name, email, or specialty..."
                pageSize={8}
              />
            </CardContent>
          </Card>
        )}
      </div>

      <Modal
        isOpen={inviteOpen}
        onClose={() => {
          setInviteOpen(false);
          setInvError(null);
        }}
        title="Invite Agency Staff Member (Preview)"
      >
        <form onSubmit={handleInvite} className="space-y-4">
          {invError && (
            <Notification variant="danger" title="Validation error">
              {invError}
            </Notification>
          )}
          <Input
            label="Full Name"
            placeholder="Jordan Lee"
            value={invName}
            onChange={(e) => setInvName(e.target.value)}
            required
          />
          <Input
            label="Agency Email"
            type="email"
            placeholder="jordan@agency.example"
            value={invEmail}
            onChange={(e) => setInvEmail(e.target.value)}
            required
          />
          <Select
            label="Agency Role"
            value={invRole}
            onChange={(e) => setInvRole(e.target.value as AgencyStaffRole)}
            options={ROLE_OPTIONS}
          />
          <Input
            label="Specialty"
            placeholder="e.g., Technical AEO & Schema Strategy"
            value={invSpecialty}
            onChange={(e) => setInvSpecialty(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Staff Preview
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(assignMember)}
        onClose={() => setAssignMember(null)}
        title={`Client Assignments — ${assignMember?.name ?? ''}`}
        description="Toggle which isolated client portfolios this team member can access in preview mode."
      >
        <div className="space-y-4">
          <Select
            label="Agency Role"
            value={editRole}
            onChange={(e) => setEditRole(e.target.value as AgencyStaffRole)}
            options={ROLE_OPTIONS}
          />
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-nexus-text mb-1">
              Assigned Client Portfolios
            </legend>
            {clients.map((c) => {
              const checked = selectedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleClientSelection(c.id)}
                  className="w-full text-left rounded-lg border border-nexus-border bg-nexus-bg px-3 py-2 flex items-center justify-between gap-2 hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                >
                  <span className="text-xs font-medium text-nexus-text">{c.name}</span>
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center ${
                      checked
                        ? 'bg-nexus-primary border-nexus-primary text-white'
                        : 'border-nexus-border-strong bg-nexus-surface'
                    }`}
                  >
                    {checked && <CheckIcon className="w-3 h-3" />}
                  </span>
                </button>
              );
            })}
          </fieldset>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setAssignMember(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (!assignMember) return;
                updateStaffAssignments(assignMember.id, selectedIds, editRole);
                setAssignMember(null);
                toast({ variant: 'success', title: 'Assignments updated locally' });
              }}
            >
              Save Assignments
            </Button>
          </div>
        </div>
      </Modal>

      <AlertDialog
        isOpen={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        variant="danger"
        title={`Remove ${removeTarget?.name ?? 'Staff'} (Preview)?`}
        description="Removes this staff record from local preview memory only. No live agency access or auth session is modified."
        confirmLabel="Remove Preview"
        onConfirm={() => {
          if (!removeTarget) return;
          removeStaffPreview(removeTarget.id);
          setRemoveTarget(null);
          toast({ variant: 'info', title: 'Staff member removed from local preview' });
        }}
      />
    </AgencyShell>
  );
}
