'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Button,
  Card,
  CardContent,
  Checkbox,
  Input,
  Notification,
  buttonVariants,
} from '@aeo-nexus/ui';
import { AdminAuthShell } from '../../components/auth/admin-auth-shell';
import { ArrowRightIcon } from '../../components/common/admin-icons';

export default function AdminLoginPage() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [trustDevice, setTrustDevice] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [validated, setValidated] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter a valid operator email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    setError(null);
    setValidated(true);
  };

  return (
    <AdminAuthShell
      badge="Platform Operations Auth Preview"
      title="Admin Console Sign-In"
      subtitle="Restricted to authorized platform administrators, support agents, billing operators, and moderators."
      endpointNote="POST /auth/login (Platform RBAC)"
    >
      <Card>
        <CardContent className="p-6">
          {validated ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Client-side validation passed — no real login occurred"
              >
                Your credentials were validated locally only and were <strong>not</strong> sent to
                any server. No session or auth token was created.
              </Notification>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/"
                  className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
                >
                  Open Dashboard Preview <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Button variant="outline" onClick={() => setValidated(false)}>
                  Edit Form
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
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-nexus-text">Password</span>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-nexus-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  type="password"
                  aria-label="Password"
                  autoComplete="current-password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  required
                />
              </div>
              <Checkbox
                label="Remember this operator device (UI preview only)"
                checked={trustDevice}
                onChange={(e) => setTrustDevice(e.target.checked)}
              />
              <Button type="submit" variant="primary" className="w-full">
                Validate Sign-In Preview
              </Button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-nexus-border flex flex-wrap items-center justify-between gap-2 text-xs text-nexus-muted">
            <Link href="/access-denied" className="text-nexus-primary hover:underline">
              Preview Access Denied
            </Link>
            <Link href="/session-expired" className="text-nexus-primary hover:underline">
              Preview Session Expired
            </Link>
          </div>
        </CardContent>
      </Card>
    </AdminAuthShell>
  );
}
