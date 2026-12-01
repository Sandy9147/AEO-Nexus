'use client';

import * as React from 'react';
import {
  Bell,
  KeyRound,
  Laptop,
  Palette,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Modal,
  Notification,
  Switch,
  Tabs,
  ThemeToggle,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { useCustomerPreview } from '../../context/customer-preview-context';

export default function SettingsPage() {
  const { toast } = useToast();
  const {
    activeWorkspace,
    updateActiveWorkspace,
    notificationPrefs,
    updateNotificationPrefs,
    sessions,
    revokeSessionPreview,
  } = useCustomerPreview();

  const [activeTab, setActiveTab] = React.useState('workspace');

  // Workspace profile form state
  const [wsName, setWsName] = React.useState(activeWorkspace.name);
  const [wsIndustry, setWsIndustry] = React.useState(activeWorkspace.industry);
  const [wsWebsite, setWsWebsite] = React.useState(activeWorkspace.website);
  const [wsBrandVoice, setWsBrandVoice] = React.useState(activeWorkspace.brandVoice);

  React.useEffect(() => {
    setWsName(activeWorkspace.name);
    setWsIndustry(activeWorkspace.industry);
    setWsWebsite(activeWorkspace.website);
    setWsBrandVoice(activeWorkspace.brandVoice);
  }, [activeWorkspace]);

  // Security UI previews (never sent to backend)
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [mfaModalOpen, setMfaModalOpen] = React.useState(false);
  const [mfaCode, setMfaCode] = React.useState('');
  const [mfaPreviewEnabled, setMfaPreviewEnabled] = React.useState(false);
  const [deleteWorkspaceOpen, setDeleteWorkspaceOpen] = React.useState(false);

  const handleSaveWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wsName.trim()) {
      toast({ variant: 'warning', title: 'Workspace name is required' });
      return;
    }
    updateActiveWorkspace({
      name: wsName.trim(),
      industry: wsIndustry.trim(),
      website: wsWebsite.trim(),
      brandVoice: wsBrandVoice.trim(),
    });
    toast({
      variant: 'success',
      title: 'Workspace settings updated locally',
      description: 'Future backend persistence will use PATCH /workspaces/:id.',
    });
  };

  const handlePasswordPreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }
    setPasswordError(null);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    toast({
      variant: 'info',
      title: 'Password change NOT processed (UI preview)',
      description:
        'Client validation passed. Real password rotation requires POST /auth/change-password.',
    });
  };

  const handleMfaPreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(mfaCode.trim())) {
      toast({
        variant: 'warning',
        title: 'Enter a 6-digit sample verification code',
      });
      return;
    }
    setMfaPreviewEnabled(true);
    setMfaCode('');
    setMfaModalOpen(false);
    toast({
      variant: 'info',
      title: 'MFA preview state toggled locally',
      description:
        'Real TOTP enrollment and recovery codes will activate when backend MFA endpoints ship.',
    });
  };

  const workspaceTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Workspace Profile &amp; Brand Grounding</CardTitle>
        <CardDescription>
          Configure workspace metadata shared across AI studios, projects, and knowledge documents.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSaveWorkspace} className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Workspace Name"
              value={wsName}
              onChange={(e) => setWsName(e.target.value)}
              required
            />
            <Input
              label="Workspace Slug"
              value={activeWorkspace.slug}
              disabled
              hint="URL slug changes require admin migration."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Industry"
              value={wsIndustry}
              onChange={(e) => setWsIndustry(e.target.value)}
            />
            <Input
              label="Primary Website"
              value={wsWebsite}
              onChange={(e) => setWsWebsite(e.target.value)}
            />
          </div>
          <Input
            label="Brand Voice Summary"
            value={wsBrandVoice}
            onChange={(e) => setWsBrandVoice(e.target.value)}
          />
          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary">
              Save Workspace Preview
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );

  const appearanceTab = (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
          <CardTitle className="text-base">Appearance &amp; Theme</CardTitle>
        </div>
        <CardDescription>
          Switch between Light, Dark, and System themes using semantic AEO Nexus design tokens.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 max-w-2xl">
        <ThemeToggle variant="segmented" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {[
            { label: 'Primary Teal', hex: '#087F75', className: 'bg-nexus-primary' },
            { label: 'Canvas', hex: 'Adaptive', className: 'bg-nexus-bg border border-nexus-border' },
            { label: 'Surface', hex: 'Adaptive', className: 'bg-nexus-surface border border-nexus-border' },
            { label: 'Soft Mint', hex: '#DCEFE9', className: 'bg-nexus-light-teal border border-nexus-border' },
          ].map((swatch) => (
            <div key={swatch.label} className="rounded-xl border border-nexus-border p-3 space-y-2">
              <div className={`h-8 rounded-lg ${swatch.className}`} aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-nexus-text">{swatch.label}</p>
                <p className="text-[11px] font-mono text-nexus-muted">{swatch.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const notificationsTab = (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
          <CardTitle className="text-base">Notification Preferences</CardTitle>
        </div>
        <CardDescription>
          Control which workspace alerts appear in your Notification Center and future email digests.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 max-w-2xl">
        <Switch
          label="Workflow approval checkpoints"
          description="Notify immediately when a workflow or AI agent pauses for manager approval."
          checked={notificationPrefs.workflowApprovals}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ workflowApprovals: checked });
            toast({ variant: 'info', title: 'Notification preference updated locally' });
          }}
        />
        <Switch
          label="Project assignments & mentions"
          description="Alert when tasks are assigned to you or teammates mention you in project notes."
          checked={notificationPrefs.projectMentions}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ projectMentions: checked });
            toast({ variant: 'info', title: 'Notification preference updated locally' });
          }}
        />
        <Switch
          label="Studio rollout & feature releases"
          description="Receive announcements as additional studios graduate from Roadmap to Live."
          checked={notificationPrefs.studioReleaseNotes}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ studioReleaseNotes: checked });
            toast({ variant: 'info', title: 'Notification preference updated locally' });
          }}
        />
        <Switch
          label="Weekly workspace digest email (Planned)"
          description="Summary of AEO visibility, active projects, and credit usage every Monday."
          checked={notificationPrefs.weeklyDigestEmail}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ weeklyDigestEmail: checked });
            toast({ variant: 'info', title: 'Notification preference updated locally' });
          }}
        />
        <Switch
          label="Security & role change alerts"
          description="Recommended alert whenever workspace roles or device sessions change."
          checked={notificationPrefs.securityAlerts}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ securityAlerts: checked });
            toast({ variant: 'info', title: 'Notification preference updated locally' });
          }}
        />
      </CardContent>
    </Card>
  );

  const securityTab = (
    <div className="space-y-5">
      <Notification variant="warning" title="Security Controls Are Frontend UI Previews">
        Password updates, MFA enrollment, and session revocations validate locally and do NOT modify
        real authentication credentials or server sessions yet.
      </Notification>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Password Change Preview */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
              <CardTitle className="text-base">Password Change (Preview)</CardTitle>
            </div>
            <CardDescription>
              Future backend dependency:{' '}
              <code className="font-mono text-xs">POST /auth/change-password</code>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordPreview} className="space-y-3.5">
              {passwordError && (
                <Notification variant="danger" title="Validation error">
                  {passwordError}
                </Notification>
              )}
              <Input
                label="Current Password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
              <Input
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                hint="Minimum 8 characters."
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <Button type="submit" variant="primary" size="sm">
                Validate Password Preview
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* MFA Setup Preview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
                <CardTitle className="text-base">Two-Factor Authentication (MFA)</CardTitle>
              </div>
              <Badge variant={mfaPreviewEnabled ? 'success' : 'outline'} size="sm">
                {mfaPreviewEnabled ? 'Preview Enabled' : 'Not Configured'}
              </Badge>
            </div>
            <CardDescription>
              Protect workspace owner and admin actions with an authenticator app (TOTP).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-nexus-muted leading-relaxed">
              Authenticator setup is shown as an interactive UI preview. Real QR secret generation
              and recovery codes require backend MFA endpoints.
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setMfaModalOpen(true)}>
                <Smartphone className="w-4 h-4" />
                {mfaPreviewEnabled ? 'Inspect MFA Preview' : 'Launch MFA Setup Preview'}
              </Button>
              {mfaPreviewEnabled && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setMfaPreviewEnabled(false);
                    toast({ variant: 'info', title: 'MFA preview reset to off' });
                  }}
                >
                  Reset Preview
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Sessions Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Active Sessions (Sample Fixture)</CardTitle>
          <CardDescription>
            Illustrative device list showing how session visibility and revocation will work once
            refresh-token tracking is connected.
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-nexus-border">
          {sessions.map((sess) => (
            <div
              key={sess.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-nexus-bg border border-nexus-border flex items-center justify-center text-nexus-primary shrink-0">
                  <Laptop className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-nexus-text">{sess.device}</p>
                    {sess.current && (
                      <Badge variant="primary" size="sm">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-nexus-muted mt-0.5">
                    {sess.browser} • {sess.locationLabel} • {sess.lastSeen}
                  </p>
                </div>
              </div>
              {!sess.current && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    revokeSessionPreview(sess.id);
                    toast({
                      variant: 'info',
                      title: 'Sample session removed from preview list',
                      description: 'No live auth token was revoked.',
                    });
                  }}
                >
                  Revoke Preview
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const accountTab = (
    <Card className="border-nexus-danger/30">
      <CardHeader>
        <div className="flex items-center gap-2 text-nexus-danger">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          <CardTitle className="text-base text-nexus-danger">
            Workspace Deletion &amp; Data Export (Preview)
          </CardTitle>
        </div>
        <CardDescription>
          Destructive workspace lifecycle actions require Owner authorization and backend
          confirmation once connected.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-nexus-muted leading-relaxed">
          During Stage F3 frontend preview, requesting workspace deletion displays the confirmation
          dialog without deleting any data or calling any API.
        </p>
        <Button variant="danger" size="sm" onClick={() => setDeleteWorkspaceOpen(true)}>
          Preview Workspace Deletion
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <CustomerShell breadcrumbs={[{ label: 'Settings' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">Settings</h1>
          <p className="text-sm text-nexus-muted">
            Manage workspace identity, appearance, notification routing, and security previews for{' '}
            {activeWorkspace.name}.
          </p>
        </div>

        <Tabs
          ariaLabel="Workspace settings sections"
          value={activeTab}
          onValueChange={setActiveTab}
          items={[
            { value: 'workspace', label: 'Workspace Profile', content: workspaceTab },
            { value: 'appearance', label: 'Appearance & Theme', content: appearanceTab },
            { value: 'notifications', label: 'Notifications', content: notificationsTab },
            { value: 'security', label: 'Security & Sessions', content: securityTab },
            { value: 'account', label: 'Account Management', content: accountTab },
          ]}
        />
      </div>

      <Modal
        isOpen={mfaModalOpen}
        onClose={() => setMfaModalOpen(false)}
        title="MFA Enrollment UI Preview"
        description="Illustrative authenticator enrollment flow — no real TOTP secret is provisioned."
      >
        <form onSubmit={handleMfaPreview} className="space-y-4">
          <div className="rounded-xl border border-dashed border-nexus-border-strong bg-nexus-bg p-5 text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
              Sample QR Placeholder
            </p>
            <p className="text-xs font-mono text-nexus-text">
              PREVIEW-ONLY-NOT-A-LIVE-SECRET
            </p>
          </div>
          <Input
            label="Enter Any 6-Digit Preview Code"
            placeholder="123456"
            maxLength={6}
            value={mfaCode}
            onChange={(e) => setMfaCode(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setMfaModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Complete Preview
            </Button>
          </div>
        </form>
      </Modal>

      <AlertDialog
        isOpen={deleteWorkspaceOpen}
        onClose={() => setDeleteWorkspaceOpen(false)}
        variant="danger"
        title="Workspace Deletion Preview Only"
        description={`Deleting "${activeWorkspace.name}" is disabled in frontend preview mode. No workspace records or backend resources were modified.`}
        confirmLabel="Acknowledge Preview"
        onConfirm={() => {
          setDeleteWorkspaceOpen(false);
          toast({
            variant: 'info',
            title: 'Workspace deletion NOT processed',
            description: 'Frontend preview only — DELETE /workspaces/:id is not connected yet.',
          });
        }}
      />
    </CustomerShell>
  );
}
