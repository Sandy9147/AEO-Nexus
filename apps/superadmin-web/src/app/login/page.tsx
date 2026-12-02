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
import { SuperAdminAuthShell } from '../../components/auth/superadmin-auth-shell';

export default function SuperAdminLoginPage() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [mfaCode, setMfaCode] = React.useState('');
  const [hardwareAttest, setHardwareAttest] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [validated, setValidated] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid superadmin operator email address.');
      return;
    }
    if (password.length < 10) {
      setError('Tier-0 root passwords must be at least 10 characters in this preview.');
      return;
    }
    if (mfaCode.trim() && !/^\d{6}$/.test(mfaCode.trim())) {
      setError('If provided, the TOTP MFA preview code must be exactly 6 digits.');
      return;
    }
    setError(null);
    setValidated(true);
  };

  return (
    <SuperAdminAuthShell
      badge="Tier-0 Root Authentication Preview"
      title="Superadmin Sign-In"
      subtitle="Restricted exclusively to Tier-0 platform superadmins with hardware MFA enforcement."
      endpointNote="POST /auth/login + FIDO2/TOTP MFA (PlatformSuperAdminGuard)"
    >
      <Card>
        <CardContent className="p-6">
          {validated ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Local validation passed — no real authentication occurred"
              >
                Credentials were validated client-side only and were <strong>never</strong> sent to
                any server. No session cookie, browser token, or root privilege was created.
              </Notification>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/"
                  className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
                >
                  Open Superadmin Preview
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setValidated(false);
                    setPassword('');
                    setMfaCode('');
                  }}
                >
                  Reset Form
                </Button>
              </div>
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
                label="Superadmin Email"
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

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-nexus-text">Root Password</span>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-nexus-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                  >
                    Recovery procedure?
                  </Link>
                </div>
                <Input
                  type="password"
                  aria-label="Root Password"
                  autoComplete="current-password"
                  placeholder="At least 10 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  required
                />
              </div>

              <Input
                label="6-Digit MFA Code (Optional in Preview)"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                hint="Local format check only — hardware FIDO2/TOTP verifies server-side."
                value={mfaCode}
                onChange={(e) => {
                  setMfaCode(e.target.value);
                  if (error) setError(null);
                }}
              />

              <Checkbox
                label="Verify FIDO2 security key attestation (UI preview only)"
                checked={hardwareAttest}
                onChange={(e) => setHardwareAttest(e.target.checked)}
              />

              <Button type="submit" variant="primary" className="w-full">
                Validate Root Sign-In Preview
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
    </SuperAdminAuthShell>
  );
}
