'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Lock, Mail } from 'lucide-react';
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

export default function LoginPage() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [rememberMe, setRememberMe] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [validated, setValidated] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (password.length < 8) {
      setError('Please enter a password with at least 8 characters.');
      return;
    }
    setError(null);
    setValidated(true);
  };

  return (
    <AuthPreviewShell
      title="Sign in to AEO Nexus"
      subtitle="Access your workspaces, 28 AI studios, projects, and governance controls."
      endpointNote="POST /auth/login"
    >
      <Card>
        <CardContent className="p-6">
          {validated ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Client-side validation passed (No live sign-in)"
              >
                Your credentials were validated locally and were <strong>not</strong> sent to any
                server. No authentication cookie or token was created. Real sign-in activates once{' '}
                <code className="font-mono text-xs">POST /auth/login</code> is integrated.
              </Notification>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/workspaces"
                  className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
                >
                  Preview Workspace Picker <ArrowRight className="w-4 h-4" />
                </Link>
                <Button variant="outline" onClick={() => setValidated(false)}>
                  Edit Form
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <Notification variant="danger" title="Check your inputs">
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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  leftIcon={<Lock className="w-4 h-4" />}
                  required
                />
              </div>

              <Checkbox
                label="Keep this browser recognized (UI preview only)"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />

              <Button type="submit" variant="primary" className="w-full">
                Validate Sign-In Preview <CheckCircle2 className="w-4 h-4" />
              </Button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-nexus-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-nexus-muted">
            <span>New to AEO Nexus?</span>
            <Link
              href="/register"
              className="font-medium text-nexus-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
            >
              Preview Account Registration
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthPreviewShell>
  );
}
