'use client';

import * as React from 'react';
import { Shield, Trash2, UserPlus, Users } from 'lucide-react';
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
  Select,
  SkeletonTable,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import { TeamMemberFixture } from '../../fixtures/customer-fixtures';

const ROLE_OPTIONS: Array<{ value: TeamMemberFixture['role']; label: string }> = [
  { value: 'WORKSPACE_ADMIN', label: 'Admin — Manage billing, settings & members' },
  { value: 'WORKSPACE_MANAGER', label: 'Manager — Approve workflows & agent tasks' },
  { value: 'EDITOR', label: 'Editor — Create & edit projects, docs & studios' },
  { value: 'VIEWER', label: 'Viewer — Read-only workspace access' },
];

const ROLE_BADGE: Record<
  TeamMemberFixture['role'],
  { label: string; variant: 'primary' | 'accent' | 'warning' | 'success' | 'outline' }
> = {
  WORKSPACE_OWNER: { label: 'Owner', variant: 'primary' },
  WORKSPACE_ADMIN: { label: 'Admin', variant: 'accent' },
  WORKSPACE_MANAGER: { label: 'Manager', variant: 'warning' },
  EDITOR: { label: 'Editor', variant: 'success' },
  VIEWER: { label: 'Viewer', variant: 'outline' },
};

export default function TeamPage() {
  const { toast } = useToast();
  const {
    activeWorkspace,
    teamMembers,
    inviteMemberPreview,
    updateMemberRolePreview,
    removeMemberPreview,
    viewMode,
    setViewMode,
  } = useCustomerPreview();

  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [inviteEmail, setInviteEmail] = React.useState('');
  const [inviteRole, setInviteRole] = React.useState<TeamMemberFixture['role']>('EDITOR');
  const [inviteError, setInviteError] = React.useState<string | null>(null);

  const [roleEditMember, setRoleEditMember] = React.useState<TeamMemberFixture | null>(null);
  const [nextRole, setNextRole] = React.useState<TeamMemberFixture['role']>('EDITOR');
  const [removeTarget, setRemoveTarget] = React.useState<TeamMemberFixture | null>(null);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteEmail.trim().toLowerCase();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setInviteError('Please enter a valid work email address.');
      return;
    }
    if (teamMembers.some((m) => m.email.toLowerCase() === cleaned)) {
      setInviteError('That email is already listed in this preview workspace.');
      return;
    }
    setInviteError(null);
    inviteMemberPreview(cleaned, inviteRole);
    setInviteEmail('');
    setInviteRole('EDITOR');
    setInviteOpen(false);
    toast({
      variant: 'success',
      title: 'Invitation added to local preview',
      description:
        'No email was sent. Production invitations will use POST /workspaces/:id/invitations.',
    });
  };

  const columns: DataTableColumn<TeamMemberFixture>[] = [
    {
      key: 'member',
      header: 'Member',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-3 min-w-0">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-nexus-text truncate">{row.name}</p>
            <p className="text-xs text-nexus-muted truncate">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Workspace Role',
      sortable: true,
      sortValue: (row) => row.role,
      render: (row) => {
        const meta = ROLE_BADGE[row.role];
        return (
          <Badge variant={meta.variant} size="sm">
            {meta.label}
          </Badge>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'ACTIVE' ? 'success' : 'warning'} size="sm">
          {row.status === 'ACTIVE' ? 'Active' : 'Invited (Preview)'}
        </Badge>
      ),
    },
    {
      key: 'lastActive',
      header: 'Last Active',
      render: (row) => <span className="text-xs text-nexus-muted">{row.lastActive}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) =>
        row.role === 'WORKSPACE_OWNER' ? (
          <span className="text-xs text-nexus-muted">Primary Owner</span>
        ) : (
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setRoleEditMember(row);
                setNextRole(row.role);
              }}
            >
              Change Role
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Remove ${row.name}`}
              onClick={() => setRemoveTarget(row)}
              className="text-nexus-muted hover:text-nexus-danger"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ),
    },
  ];

  return (
    <CustomerShell breadcrumbs={[{ label: 'Team & Roles' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Team &amp; Workspace Roles
            </h1>
            <p className="text-sm text-nexus-muted">
              Manage workspace membership and role-based governance for {activeWorkspace.name}.
            </p>
          </div>

          <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
            <UserPlus className="w-4 h-4" /> Invite Member (Preview)
          </Button>
        </div>

        <PreviewStateBar label="Team view" />

        <Notification variant="info" title="Frontend Team & RBAC Preview">
          Member invitations, role changes, and removals update local preview memory only. No emails
          are dispatched and no server RBAC records are modified. Future backend dependencies:{' '}
          <code className="font-mono text-xs">GET /workspaces/:id/members</code>,{' '}
          <code className="font-mono text-xs">POST /workspaces/:id/invitations</code>,{' '}
          <code className="font-mono text-xs">PATCH /workspaces/:id/members/:memberId</code>.
        </Notification>

        {/* Role permissions overview strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { role: 'Owner', desc: 'Full workspace control, billing & deletion' },
            { role: 'Admin', desc: 'Manage members, integrations & policies' },
            { role: 'Manager', desc: 'Approve AI agent & workflow checkpoints' },
            { role: 'Editor', desc: 'Create projects, assets, docs & studio runs' },
            { role: 'Viewer', desc: 'Read-only visibility across workspace' },
          ].map((item) => (
            <Card key={item.role}>
              <CardContent className="p-3.5 space-y-1">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-nexus-primary" aria-hidden="true" />
                  <span className="text-xs font-semibold text-nexus-text">{item.role}</span>
                </div>
                <p className="text-xs text-nexus-muted leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated team directory load error">
            Preview of the recoverable error banner when workspace members cannot be fetched.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={Users}
            title="No teammates invited yet"
            description="Invite workspace admins, managers, editors, or viewers to collaborate across projects and studios."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Workspace Members ({teamMembers.length})
              </CardTitle>
              <CardDescription>
                Search members, adjust roles, or preview invitations locally.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                data={teamMembers}
                columns={columns}
                getRowKey={(row) => row.id}
                searchable
                searchPlaceholder="Search by member name or email..."
                pageSize={10}
              />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Invite Member Modal */}
      <Modal
        isOpen={inviteOpen}
        onClose={() => {
          setInviteOpen(false);
          setInviteError(null);
        }}
        title="Invite Workspace Member (Preview)"
        description="Adds an invited member row to local preview state. No invitation email is actually sent."
      >
        <form onSubmit={handleInvite} className="space-y-4">
          {inviteError && (
            <Notification variant="danger" title="Validation error">
              {inviteError}
            </Notification>
          )}
          <Input
            label="Work Email"
            type="email"
            placeholder="teammate@company.example"
            value={inviteEmail}
            onChange={(e) => {
              setInviteEmail(e.target.value);
              if (inviteError) setInviteError(null);
            }}
            required
          />
          <Select
            label="Workspace Role"
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as TeamMemberFixture['role'])}
            options={ROLE_OPTIONS}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Preview Invite
            </Button>
          </div>
        </form>
      </Modal>

      {/* Role Change Modal */}
      <Modal
        isOpen={Boolean(roleEditMember)}
        onClose={() => setRoleEditMember(null)}
        title={`Update Role — ${roleEditMember?.name ?? ''}`}
        description="Updates role in local preview memory only. Server-side RBAC enforcement runs in NestJS once integrated."
      >
        <div className="space-y-4">
          <Select
            label="Assign Role"
            value={nextRole}
            onChange={(e) => setNextRole(e.target.value as TeamMemberFixture['role'])}
            options={ROLE_OPTIONS}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRoleEditMember(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (!roleEditMember) return;
                updateMemberRolePreview(roleEditMember.id, nextRole);
                setRoleEditMember(null);
                toast({
                  variant: 'success',
                  title: 'Role updated in local preview',
                });
              }}
            >
              Save Role Preview
            </Button>
          </div>
        </div>
      </Modal>

      {/* Remove Member AlertDialog */}
      <AlertDialog
        isOpen={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        variant="danger"
        title={`Remove ${removeTarget?.name ?? 'Member'} (Preview)?`}
        description="This removes the member from the local preview directory only. No real workspace membership or session is revoked."
        confirmLabel="Remove from Preview"
        onConfirm={() => {
          if (!removeTarget) return;
          removeMemberPreview(removeTarget.id);
          setRemoveTarget(null);
          toast({
            variant: 'info',
            title: 'Member removed from local preview',
          });
        }}
      />
    </CustomerShell>
  );
}
