'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { Button, Card, CardContent, Input, Notification, buttonVariants } from '@aeo-nexus/ui';
import { AuthPreviewShell } from '../../components/auth/auth-preview-shell';

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AuthPreviewShell
      title="Reset your password"
      subtitle="Enter the email associated with your workspace to preview the password recovery experience."
      endpointNote="POST /auth/forgot-password"
    >
      <Card>
        <CardContent className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Recovery request preview validated (No email sent)"
              >
                No recovery email was actually dispatched for <strong>{email}</strong>. Password
                reset tokens will be issued by{' '}
                <code className="font-mono text-xs">POST /auth/forgot-password</code> after backend
                integration.
              </Notification>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/reset-password"
                  className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
                >
                  Preview Reset Form <ArrowRight className="w-4 h-4" />
                </Link>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Try Another Email
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <Notification variant="danger" title="Validation error">
                  {error}
                </Notification>
              )}
              <Input
                label="Work Email"
                type="email"
                autoComplete="email"
                placeholder="you@company.example"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />
              <Button type="submit" variant="primary" className="w-full">
                Validate Recovery Preview
              </Button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-nexus-border text-center text-xs text-nexus-muted">
            <Link
              href="/login"
              className="font-medium text-nexus-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
            >
              Back to Sign-In Preview
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthPreviewShell>
  );
}
