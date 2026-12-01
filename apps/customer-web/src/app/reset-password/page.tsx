'use client';

import * as React from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { Button, Card, CardContent, Input, Notification, buttonVariants } from '@aeo-nexus/ui';
import { AuthPreviewShell } from '../../components/auth/auth-preview-shell';

export default function ResetPasswordPage() {
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Password confirmation does not match.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AuthPreviewShell
      title="Set a new password"
      subtitle="Preview the password update form triggered from a recovery email link."
      endpointNote="POST /auth/reset-password"
    >
      <Card>
        <CardContent className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="New password preview validated — not saved"
              >
                Client-side validation passed. No live password was changed. Production password
                resets require a signed token verified by{' '}
                <code className="font-mono text-xs">POST /auth/reset-password</code>.
              </Notification>
              <Link href="/login" className={buttonVariants({ variant: 'primary', className: 'w-full' })}>
                Continue to Sign-In Preview
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <Notification variant="danger" title="Validation error">
                  {error}
                </Notification>
              )}
              <Input
                label="New Password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
                required
              />
              <Button type="submit" variant="primary" className="w-full">
                Validate New Password Preview
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </AuthPreviewShell>
  );
}
