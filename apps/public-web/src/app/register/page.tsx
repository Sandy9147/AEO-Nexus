'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Button, Card, Input, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';

interface RegisterErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

interface PreviewSubmission {
  firstName: string;
  lastName: string;
  email: string;
}

export default function PublicRegisterPage() {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [errors, setErrors] = React.useState<RegisterErrors>({});
  const [previewRecord, setPreviewRecord] = React.useState<PreviewSubmission | null>(null);

  const validate = (): RegisterErrors => {
    const next: RegisterErrors = {};
    if (firstName.trim().length < 2) {
      next.firstName = 'Please enter your first name (at least 2 characters).';
    }
    if (lastName.trim().length < 2) {
      next.lastName = 'Please enter your last name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (password.length < 8) {
      next.password = 'Password must be at least 8 characters long.';
    }
    if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    // Frontend-only preview: validate cleanly without making any backend request
    // or creating fake authenticated sessions/tokens.
    setPreviewRecord({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
    });
    setPassword('');
    setConfirmPassword('');
  };

  const handleReset = () => {
    setPreviewRecord(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setErrors({});
  };

  return (
    <PublicPageShell>
      <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="text-center space-y-2.5">
          <Badge variant="primary" size="sm">
            Frontend Registration Preview
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
            Create your AEO Nexus account
          </h1>
          <p className="text-sm text-nexus-muted leading-relaxed">
            Preview the account onboarding experience. Live account creation will become available
            after backend integration is enabled.
          </p>
        </div>

        <Notification variant="info" title="Frontend-Only Preview Notice">
          This registration form validates your details locally in the browser. No backend API
          request is sent, no account or authentication token is created, and live sign-up (
          <code className="font-mono text-xs">POST /auth/register</code>) will connect during
          backend integration.
        </Notification>

        <Card className="p-6 sm:p-8">
          {previewRecord ? (
            <div role="status" className="text-center py-4 space-y-4">
              <Badge variant="success" dot>
                Local Validation Complete
              </Badge>
              <h2 className="text-xl font-bold text-nexus-text">
                Registration preview validated locally
              </h2>
              <p className="text-sm text-nexus-muted max-w-md mx-auto leading-relaxed">
                Thank you,{' '}
                <span className="font-semibold text-nexus-text">
                  {previewRecord.firstName} {previewRecord.lastName}
                </span>
                . Your inputs for{' '}
                <span className="font-semibold text-nexus-text">{previewRecord.email}</span> passed
                frontend validation. No account, verification email, session, or token was created
                during this frontend-only stage.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Button type="button" variant="outline" size="md" onClick={handleReset}>
                  Reset Preview Form
                </Button>
                <Link
                  href="/studios"
                  className={buttonVariants({ variant: 'primary', size: 'md' })}
                >
                  Explore All 28 Studios
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  required
                  autoComplete="given-name"
                  placeholder="Elena"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
                  }}
                  error={errors.firstName}
                />
                <Input
                  label="Last Name"
                  required
                  autoComplete="family-name"
                  placeholder="Rostova"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (errors.lastName) setErrors((p) => ({ ...p, lastName: undefined }));
                  }}
                  error={errors.lastName}
                />
              </div>

              <Input
                label="Work Email"
                type="email"
                required
                autoComplete="email"
                placeholder="elena@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                error={errors.email}
              />

              <Input
                label="Password"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Minimum 8 characters"
                hint="Use at least 8 characters with a strong unique passphrase."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                }}
                error={errors.password}
              />

              <Input
                label="Confirm Password"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) {
                    setErrors((p) => ({ ...p, confirmPassword: undefined }));
                  }
                }}
                error={errors.confirmPassword}
              />

              <div className="pt-2">
                <Button type="submit" variant="primary" size="md" className="w-full">
                  Validate Registration Preview
                </Button>
              </div>

              <p className="text-center text-xs text-nexus-muted pt-2">
                By continuing you acknowledge our draft{' '}
                <Link href="/legal/terms" className="text-nexus-primary hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/legal/privacy" className="text-nexus-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>

              <p className="text-center text-xs text-nexus-muted">
                Looking for an existing portal?{' '}
                <Link href="/login" className="text-nexus-primary font-semibold hover:underline">
                  Select a portal
                </Link>
              </p>
            </form>
          )}
        </Card>
      </section>
    </PublicPageShell>
  );
}
