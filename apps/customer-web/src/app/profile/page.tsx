'use client';

import * as React from 'react';
import Link from 'next/link';
import { Shield, Trash2, UserCheck } from 'lucide-react';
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
  Input,
  Notification,
  Select,
  Textarea,
  ThemeToggle,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { useCustomerPreview } from '../../context/customer-preview-context';

const TIMEZONES = [
  { value: 'UTC-08:00 (Pacific Time)', label: 'UTC-08:00 (Pacific Time)' },
  { value: 'UTC-05:00 (Eastern Time)', label: 'UTC-05:00 (Eastern Time)' },
  { value: 'UTC+00:00 (London / UTC)', label: 'UTC+00:00 (London / UTC)' },
  { value: 'UTC+01:00 (Central European)', label: 'UTC+01:00 (Central European)' },
  { value: 'UTC+05:30 (India Standard)', label: 'UTC+05:30 (India Standard)' },
];

export default function ProfilePage() {
  const { toast } = useToast();
  const { profile, updateProfile, activeWorkspace } = useCustomerPreview();

  const [firstName, setFirstName] = React.useState(profile.firstName);
  const [lastName, setLastName] = React.useState(profile.lastName);
  const [jobTitle, setJobTitle] = React.useState(profile.jobTitle);
  const [timezone, setTimezone] = React.useState(profile.timezone);
  const [bio, setBio] = React.useState(profile.bio);
  const [error, setError] = React.useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('First name and last name are required.');
      return;
    }
    setError(null);
    updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      jobTitle: jobTitle.trim(),
      timezone,
      bio: bio.trim(),
    });
    toast({
      variant: 'success',
      title: 'Profile updated in local preview',
      description: 'Future backend sync will persist via PATCH /users/me.',
    });
  };

  return (
    <CustomerShell breadcrumbs={[{ label: 'Profile' }]}>
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">Personal Profile</h1>
            <p className="text-sm text-nexus-muted">
              Manage your display identity, timezone preference, and interface theme.
            </p>
          </div>
          <Link href="/settings" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Workspace Settings
          </Link>
        </div>

        <Notification variant="info" title="Frontend Profile Preview">
          Changes update the local preview header and profile state immediately. Persistent account
          updates will connect to <code className="font-mono text-xs">PATCH /users/me</code>.
        </Notification>

        {/* Identity summary header */}
        <Card>
          <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar name={`${profile.firstName} ${profile.lastName}`} size="lg" />
              <div>
                <h2 className="text-lg font-semibold text-nexus-text">
                  {profile.firstName} {profile.lastName}
                </h2>
                <p className="text-sm text-nexus-muted">{profile.email}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <Badge variant="primary" size="sm">
                    {activeWorkspace.role.replace('WORKSPACE_', '')}
                  </Badge>
                  <Badge variant="outline" size="sm">
                    {activeWorkspace.name}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-nexus-muted">
              <UserCheck className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
              <span>Preview Identity</span>
            </div>
          </CardContent>
        </Card>

        {/* Editable profile form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Profile Details</CardTitle>
            <CardDescription>
              Keep your name, role title, and timezone accurate for team collaboration.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              {error && (
                <Notification variant="danger" title="Validation error">
                  {error}
                </Notification>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
                <Input
                  label="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  value={profile.email}
                  disabled
                  hint="Email changes require verified backend identity flow."
                />
                <Input
                  label="Role / Job Title"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>

              <Select
                label="Preferred Timezone"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                options={TIMEZONES}
              />

              <Textarea
                label="Short Bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />

              <div className="flex justify-end">
                <Button type="submit" variant="primary">
                  Save Profile Preview
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Appearance & Security cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Appearance &amp; Theme</CardTitle>
              <CardDescription>
                Choose Light, Dark, or System adaptive theme across the Customer Portal.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ThemeToggle variant="segmented" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Account Security</CardTitle>
              <CardDescription>
                Password updates, MFA enrollment, and session revocation previews live in Settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-nexus-muted">
                <Shield className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
                <span>Security flows await auth API</span>
              </div>
              <Link href="/settings" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                Open Security Settings
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Account deletion honest preview */}
        <Card className="border-nexus-danger/30">
          <CardHeader>
            <CardTitle className="text-base text-nexus-danger">Account Deletion Preview</CardTitle>
            <CardDescription>
              Demonstrates the confirmation workflow for permanent account deletion. No account is
              deleted in frontend preview mode.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-nexus-muted">
              Future backend dependency: <code className="font-mono">DELETE /users/me</code> with
              re-authentication and grace-period export.
            </p>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setDeleteDialogOpen(true)}
            >
              <Trash2 className="w-4 h-4" /> Preview Account Deletion
            </Button>
          </CardContent>
        </Card>
      </div>

      <AlertDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        variant="danger"
        title="Account Deletion Preview Only"
        description="In production, this confirmation will permanently schedule your account for deletion after password re-verification. During Stage F3 frontend preview, no account or data is actually deleted."
        confirmLabel="Acknowledge Preview"
        onConfirm={() => {
          setDeleteDialogOpen(false);
          toast({
            variant: 'info',
            title: 'Account deletion NOT processed',
            description: 'Frontend preview only — DELETE /users/me is not connected yet.',
          });
        }}
      />
    </CustomerShell>
  );
}
