'use client';

import * as React from 'react';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  DataTableColumn,
  Input,
  Modal,
  Notification,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { SuperAdminOperator, SuperAdminOperatorRole } from '../../fixtures/superadmin-fixtures';

const ROLE_LABELS: Record<SuperAdminOperatorRole, string> = {
  ROOT_SUPERADMIN: 'Root Superadmin',
  PLATFORM_SECURITY_LEAD: 'Platform Security Lead',
  INFRASTRUCTURE_OPERATOR: 'Infrastructure Operator',
  COMMERCIAL_GOVERNANCE: 'Commercial Governance',
};

export default function SuperAdminTeamPage() {
  const { operators, updateOperatorRole, inviteOperatorPreview } = useSuperAdminPreview();
  const { toast } = useToast();

  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [inviteName, setInviteName] = React.useState('');
  const [inviteEmail, setInviteEmail] = React.useState('');
  const [inviteRole, setInviteRole] = React.useState<SuperAdminOperatorRole>('INFRASTRUCTURE_OPERATOR');
  const [inviteError, setInviteError] = React.useState<string | null>(null);

  const [pendingRoleChange, setPendingRoleChange] = React.useState<{
    operator: SuperAdminOperator;
    nextRole: SuperAdminOperatorRole;
  } | null>(null);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim()) {
      setInviteError('Enter the operator full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim())) {
      setInviteError('Enter a valid operator email address.');
      return;
    }
    inviteOperatorPreview(inviteName, inviteEmail, inviteRole);
    toast({
      variant: 'success',
      title: `Preview invite added for ${inviteName.trim()} (no email sent)`,
    });
    setInviteName('');
    setInviteEmail('');
    setInviteError(null);
    setInviteOpen(false);
  };

  const columns: DataTableColumn<SuperAdminOperator>[] = [
    {
      key: 'name',
      header: 'Superadmin Operator',
      sortable: true,
      sortValue: (o) => o.name,
      render: (o) => (
        <div>
          <p className="font-semibold text-nexus-text">{o.name}</p>
          <p className="text-xs text-nexus-muted">{o.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Tier-0 Role (Preview)',
      sortable: true,
      sortValue: (o) => o.role,
      render: (o) => (
        <div className="max-w-[210px]">
          <Select
            aria-label={`Change role for ${o.name}`}
            value={o.role}
            onChange={(e) => {
              const next = e.target.value as SuperAdminOperatorRole;
              if (next !== o.role) {
                setPendingRoleChange({ operator: o, nextRole: next });
              }
            }}
            options={[
              { value: 'ROOT_SUPERADMIN', label: 'Root Superadmin' },
              { value: 'PLATFORM_SECURITY_LEAD', label: 'Platform Security Lead' },
              { value: 'INFRASTRUCTURE_OPERATOR', label: 'Infrastructure Operator' },
              { value: 'COMMERCIAL_GOVERNANCE', label: 'Commercial Governance' },
            ]}
          />
        </div>
      ),
    },
    {
      key: 'mfa',
      header: 'Hardware MFA (Sample)',
      render: (o) => (
        <Badge
          variant={o.mfaHardwareKeySample.startsWith('FIDO2') ? 'success' : 'warning'}
          size="sm"
        >
          {o.mfaHardwareKeySample}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (o) => o.status,
      render: (o) => (
        <Badge variant={o.status === 'ACTIVE' ? 'primary' : 'outline'} size="sm">
          {o.status === 'ACTIVE' ? 'Active (Sample)' : 'Invited (Preview)'}
        </Badge>
      ),
    },
    {
      key: 'lastSeen',
      header: 'Last Seen',
      render: (o) => <span className="text-xs text-nexus-muted">{o.lastSeen}</span>,
    },
  ];

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Superadmin Team' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Superadmin Team &amp; Root Roles
            </h1>
            <p className="text-sm text-nexus-muted">
              Manage Tier-0 platform operators, review scoped root permissions, and preview
              operator invitations.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
            Invite Operator (Preview)
          </Button>
        </div>

        <Notification variant="info" title="Preview Directory — No Real Provisioning or Invitations">
          Role assignments and operator invitations modify local preview memory only. Zero emails
          are dispatched and zero backend identity records are created.
        </Notification>

        <DataTable
          data={operators}
          columns={columns}
          getRowKey={(r) => r.id}
          searchable
          searchPlaceholder="Search superadmin operators by name or email..."
          pageSize={8}
        />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tier-0 Role &amp; Permission Overview</CardTitle>
            <CardDescription>
              Least-privilege separation across Superadmin operational disciplines.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead>Tenants &amp; Flags</TableHead>
                  <TableHead>Security &amp; Audit</TableHead>
                  <TableHead>System Health</TableHead>
                  <TableHead>Commercial Plans</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  {
                    role: 'Root Superadmin',
                    flags: 'Full Root Preview',
                    security: 'Full Root Preview',
                    health: 'Full Operations',
                    commercial: 'Full Governance',
                  },
                  {
                    role: 'Platform Security Lead',
                    flags: 'Approval Gate',
                    security: 'Lead Oversight',
                    health: 'Read-Only',
                    commercial: 'Read-Only',
                  },
                  {
                    role: 'Infrastructure Operator',
                    flags: 'Rollout Controls',
                    security: 'Read-Only',
                    health: 'Lead Oversight',
                    commercial: 'Read-Only',
                  },
                  {
                    role: 'Commercial Governance',
                    flags: 'Read-Only',
                    security: 'Read-Only',
                    health: 'Read-Only',
                    commercial: 'Lead Oversight',
                  },
                ].map((r) => (
                  <TableRow key={r.role}>
                    <TableCell className="font-semibold text-nexus-text">{r.role}</TableCell>
                    <TableCell className="text-xs text-nexus-text-secondary">{r.flags}</TableCell>
                    <TableCell className="text-xs text-nexus-text-secondary">{r.security}</TableCell>
                    <TableCell className="text-xs text-nexus-text-secondary">{r.health}</TableCell>
                    <TableCell className="text-xs text-nexus-text-secondary">{r.commercial}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Modal
        isOpen={inviteOpen}
        onClose={() => {
          setInviteOpen(false);
          setInviteError(null);
        }}
        title="Invite Superadmin Operator (Preview Only)"
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <Notification variant="warning" title="No Real Invitation Sent">
            Adds a preview operator row to local React state only. Actual Tier-0 onboarding requires
            backend hardware-key provisioning.
          </Notification>
          {inviteError && (
            <div
              role="alert"
              className="rounded-lg bg-nexus-danger-muted text-nexus-danger-text text-xs px-3 py-2 font-medium"
            >
              {inviteError}
            </div>
          )}
          <Input
            label="Full Name"
            placeholder="Jordan Blake"
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            required
          />
          <Input
            label="Operator Email"
            type="email"
            placeholder="j.blake@aeonexus.example"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
          />
          <Select
            label="Tier-0 Role"
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as SuperAdminOperatorRole)}
            options={[
              { value: 'ROOT_SUPERADMIN', label: 'Root Superadmin' },
              { value: 'PLATFORM_SECURITY_LEAD', label: 'Platform Security Lead' },
              { value: 'INFRASTRUCTURE_OPERATOR', label: 'Infrastructure Operator' },
              { value: 'COMMERCIAL_GOVERNANCE', label: 'Commercial Governance' },
            ]}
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

      <AlertDialog
        isOpen={Boolean(pendingRoleChange)}
        onClose={() => setPendingRoleChange(null)}
        variant="danger"
        title={`Change role for ${pendingRoleChange?.operator.name ?? ''} (Preview)?`}
        description={`Reassigns this operator to ${
          pendingRoleChange ? ROLE_LABELS[pendingRoleChange.nextRole] : ''
        } in local React preview memory only. No backend RBAC permissions are changed.`}
        confirmLabel="Confirm Role Preview"
        onConfirm={() => {
          if (!pendingRoleChange) return;
          updateOperatorRole(pendingRoleChange.operator.id, pendingRoleChange.nextRole);
          toast({
            variant: 'success',
            title: `${pendingRoleChange.operator.name} role updated in preview`,
          });
          setPendingRoleChange(null);
        }}
      />
    </SuperAdminShell>
  );
}
