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
  Select,
  SkeletonTable,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import {
  ADMIN_ROLE_PERMISSIONS,
  AdminRole,
  AdminTeamMember,
} from '../../fixtures/admin-fixtures';
import { CheckIcon, PlusIcon, ShieldIcon } from '../../components/common/admin-icons';

const ROLE_OPTIONS: Array<{ value: AdminRole; label: string }> = [
  { value: 'PLATFORM_ADMIN', label: 'Platform Admin' },
  { value: 'SUPPORT_AGENT', label: 'Support Agent' },
  { value: 'BILLING_OPERATOR', label: 'Billing Operator' },
  { value: 'CONTENT_MODERATOR', label: 'Content Moderator' },
];

export default function AdminTeamPage() {
  const { toast } = useToast();
  const { adminTeam, updateAdminRole, inviteAdminPreview, viewMode, setViewMode } =
    useAdminPreview();

  const [roleDialogMember, setRoleDialogMember] = React.useState<AdminTeamMember | null>(null);
  const [pendingRole, setPendingRole] = React.useState<AdminRole>('SUPPORT_AGENT');
  const [confirmRoleChange, setConfirmRoleChange] = React.useState(false);

  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [invName, setInvName] = React.useState('');
  const [invEmail, setInvEmail] = React.useState('');
  const [invRole, setInvRole] = React.useState<AdminRole>('SUPPORT_AGENT');
  const [invError, setInvError] = React.useState<string | null>(null);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(invEmail.trim())) {
      setInvError('Enter a valid operator name and internal email address.');
      return;
    }
    setInvError(null);
    inviteAdminPreview({
      name: invName.trim(),
      email: invEmail.trim().toLowerCase(),
      role: invRole,
    });
    setInvName('');
    setInvEmail('');
    setInviteOpen(false);
    toast({
      variant: 'info',
      title: 'Admin invite preview added locally',
      description: 'No real account provisioning, invitation email, or RBAC change occurred.',
    });
  };

  const columns: DataTableColumn<AdminTeamMember>[] = [
    {
      key: 'member',
      header: 'Operator',
      sortable: true,
      sortValue: (m) => m.name,
      render: (m) => (
        <div className="flex items-center gap-3">
          <Avatar name={m.name} size="sm" />
          <div>
            <p className="text-sm font-medium text-nexus-text">{m.name}</p>
            <p className="text-xs text-nexus-muted">{m.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Platform Role',
      sortable: true,
      sortValue: (m) => m.role,
      render: (m) => (
        <Badge variant="primary" size="sm">
          {ADMIN_ROLE_PERMISSIONS[m.role].label}
        </Badge>
      ),
    },
    {
      key: 'mfa',
      header: 'MFA (Sample)',
      render: (m) => (
        <Badge variant={m.mfaPreviewStatus.startsWith('Enrolled') ? 'success' : 'warning'} size="sm">
          {m.mfaPreviewStatus}
        </Badge>
      ),
    },
    {
      key: 'lastSeen',
      header: 'Last Active',
      render: (m) => <span className="text-xs text-nexus-muted">{m.lastSeen}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (m) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setRoleDialogMember(m);
            setPendingRole(m.role);
          }}
        >
          Change Role
        </Button>
      ),
    },
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Admin Team & Permissions' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Admin Team &amp; Platform Permissions
            </h1>
            <p className="text-sm text-nexus-muted">
              Review internal operator roles, permission boundaries, and preview role assignments.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Invite Operator (Preview)
          </Button>
        </div>

        <AdminPreviewStateBar label="Admin Team" />

        <Notification variant="info" title="No Real Account Provisioning or Authorization Changes">
          Role updates and operator invites modify local React preview state only. Real staff
          authorization is enforced server-side once authentication connects.
        </Notification>

        {/* Permission Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {(Object.keys(ADMIN_ROLE_PERMISSIONS) as AdminRole[]).map((roleKey) => {
            const info = ADMIN_ROLE_PERMISSIONS[roleKey];
            return (
              <Card key={roleKey}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <ShieldIcon className="w-4 h-4 text-nexus-primary shrink-0" />
                    <CardTitle className="text-sm">{info.label}</CardTitle>
                  </div>
                  <CardDescription className="text-xs">{info.scope}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5">
                    {info.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-nexus-text-secondary">
                        <CheckIcon className="w-3.5 h-3.5 text-nexus-primary shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={4} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated team directory error">
            Preview of the error banner when admin operator records cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={ShieldIcon}
            title="No admin operators listed"
            description="Platform administrators, support agents, billing operators, and moderators appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <DataTable
            data={adminTeam}
            columns={columns}
            getRowKey={(r) => r.id}
            searchable
            searchPlaceholder="Search operators by name or email..."
            pageSize={8}
          />
        )}
      </div>

      {/* Role Selector Modal -> triggers confirmation AlertDialog */}
      <Modal
        isOpen={Boolean(roleDialogMember) && !confirmRoleChange}
        onClose={() => setRoleDialogMember(null)}
        title={`Assign Platform Role — ${roleDialogMember?.name ?? ''}`}
        description="Select a new role, then confirm the change in the next step."
      >
        <div className="space-y-4">
          <Select
            label="Target Platform Role"
            value={pendingRole}
            onChange={(e) => setPendingRole(e.target.value as AdminRole)}
            options={ROLE_OPTIONS}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRoleDialogMember(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setConfirmRoleChange(true)}>
              Continue to Confirm
            </Button>
          </div>
        </div>
      </Modal>

      <AlertDialog
        isOpen={confirmRoleChange && Boolean(roleDialogMember)}
        onClose={() => {
          setConfirmRoleChange(false);
          setRoleDialogMember(null);
        }}
        variant="danger"
        title={`Confirm Role Change for ${roleDialogMember?.name ?? ''}`}
        description={`Assign ${ADMIN_ROLE_PERMISSIONS[pendingRole].label} to ${roleDialogMember?.name ?? ''} in local preview state? No production RBAC permissions are altered.`}
        confirmLabel="Confirm Role Preview"
        onConfirm={() => {
          if (!roleDialogMember) return;
          updateAdminRole(roleDialogMember.id, pendingRole);
          toast({
            variant: 'success',
            title: `${roleDialogMember.name} assigned ${ADMIN_ROLE_PERMISSIONS[pendingRole].label} (Preview)`,
          });
          setConfirmRoleChange(false);
          setRoleDialogMember(null);
        }}
      />

      <Modal
        isOpen={inviteOpen}
        onClose={() => {
          setInviteOpen(false);
          setInvError(null);
        }}
        title="Invite Platform Operator (Preview)"
        description="Adds a local preview row only — no real account or email invite is created."
      >
        <form onSubmit={handleInvite} className="space-y-4">
          {invError && (
            <Notification variant="danger" title="Validation error">
              {invError}
            </Notification>
          )}
          <Input
            label="Operator Name"
            placeholder="Alex Rivera"
            value={invName}
            onChange={(e) => setInvName(e.target.value)}
            required
          />
          <Input
            label="Internal Email"
            type="email"
            placeholder="alex@aeonexus.example"
            value={invEmail}
            onChange={(e) => setInvEmail(e.target.value)}
            required
          />
          <Select
            label="Initial Platform Role"
            value={invRole}
            onChange={(e) => setInvRole(e.target.value as AdminRole)}
            options={ROLE_OPTIONS}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Preview Invite
            </Button>
          </div>
        </form>
      </Modal>
    </AdminShell>
  );
}
