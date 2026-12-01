'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Lock, Mail, User } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  Checkbox,
  Input,
  Notification,
  buttonVariants,
} from '@aeo-nexus/ui';
import { AuthPreviewShell } from '../../components/auth/auth-preview-shell';

export default function RegisterPage() {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!acceptedTerms) {
      setError('Please acknowledge the preview terms checkbox to continue.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AuthPreviewShell
      title="Create your AEO Nexus account"
      subtitle="Preview the customer signup flow and continue directly into guided workspace onboarding."
      endpointNote="POST /auth/register"
    >
      <Card>
        <CardContent className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Registration preview validated — no account created yet"
              >
                Actual account provisioning and verification emails will activate after{' '}
                <code className="font-mono text-xs">POST /auth/register</code> backend integration.
                You can continue exploring the onboarding preview or workspace dashboard below.
              </Notification>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/verify-email"
                  className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
                >
                  Preview Verify Email <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/onboarding"
                  className={buttonVariants({ variant: 'outline', className: 'flex-1' })}
                >
                  Preview Onboarding
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <Notification variant="danger" title="Check your inputs">
                  {error}
                </Notification>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  autoComplete="given-name"
                  placeholder="Maya"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  leftIcon={<User className="w-4 h-4" />}
                  required
                />
                <Input
                  label="Last Name"
                  autoComplete="family-name"
                  placeholder="Lin"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>

              <Input
                label="Work Email"
                type="email"
                autoComplete="email"
                placeholder="you@company.example"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />

              <Input
                label="Password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                hint="Validated client-side only; never transmitted in preview mode."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
                required
              />

              <Checkbox
                label="I understand this is a frontend UI preview and no live account is created yet."
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />

              <Button type="submit" variant="primary" className="w-full">
                Validate Registration Preview
              </Button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-nexus-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-nexus-muted">
            <span>Already have an account?</span>
            <Link
              href="/login"
              className="font-medium text-nexus-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
            >
              Return to Sign-In Preview
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthPreviewShell>
  );
}
