'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, Card, CardContent, Input, Notification, buttonVariants } from '@aeo-nexus/ui';
import { SuperAdminAuthShell } from '../../components/auth/superadmin-auth-shell';

export default function SuperAdminForgotPasswordPage() {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid superadmin operator email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <SuperAdminAuthShell
      badge="Tier-0 Recovery Preview"
      title="Recover Superadmin Access"
      subtitle="Preview the break-glass credential recovery request for Tier-0 platform operators."
      endpointNote="POST /auth/superadmin/recovery (Dual-Operator Approval Planned)"
    >
      <Card>
        <CardContent className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Recovery request validated locally (No email sent)"
              >
                No recovery message was dispatched to <strong>{email}</strong>. Production Tier-0
                recovery requires backend signed tokens and dual-operator hardware verification.
              </Notification>
              <Link
                href="/login"
                className={buttonVariants({ variant: 'primary', className: 'w-full' })}
              >
                Return to Sign-In Preview
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-nexus-danger-muted text-nexus-danger-text text-xs px-3.5 py-2.5 font-medium"
                >
                  {error}
                </div>
              )}
              <Input
                label="Registered Superadmin Email"
                type="email"
                autoComplete="email"
                placeholder="root@aeonexus.example"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                required
              />
              <Button type="submit" variant="primary" className="w-full">
                Validate Recovery Request Preview
              </Button>
              <div className="text-center">
                <Link href="/login" className="text-xs font-medium text-nexus-primary hover:underline">
                  Back to Superadmin Sign-In
                </Link>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </SuperAdminAuthShell>
  );
}
