'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, Card, CardContent, Input, Notification, buttonVariants } from '@aeo-nexus/ui';
import { AdminAuthShell } from '../../components/auth/admin-auth-shell';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid operator email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AdminAuthShell
      badge="Operator Recovery Preview"
      title="Recover Admin Access"
      subtitle="Preview the password recovery request form for platform operations staff."
      endpointNote="POST /auth/forgot-password"
    >
      <Card>
        <CardContent className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Recovery request validated locally (No email sent)"
              >
                No recovery email was dispatched to <strong>{email}</strong>. Production recovery
                requires backend email and signed token infrastructure.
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
                <Notification variant="danger" title="Validation error">
                  {error}
                </Notification>
              )}
              <Input
                label="Operator Email"
                type="email"
                autoComplete="email"
                placeholder="operator@aeonexus.example"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                required
              />
              <Button type="submit" variant="primary" className="w-full">
                Validate Recovery Preview
              </Button>
              <div className="text-center pt-2">
                <Link href="/login" className="text-xs font-medium text-nexus-primary hover:underline">
                  Back to Admin Sign-In
                </Link>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </AdminAuthShell>
  );
}
