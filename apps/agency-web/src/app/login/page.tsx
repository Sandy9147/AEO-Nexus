'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  BrandLogo,
  Button,
  Card,
  CardContent,
  Checkbox,
  Input,
  Notification,
  ThemeToggle,
  buttonVariants,
} from '@aeo-nexus/ui';
import { ArrowRightIcon } from '../../components/common/agency-icons';

export default function AgencyLoginPage() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [rememberDevice, setRememberDevice] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [validated, setValidated] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid agency partner email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setError(null);
    setValidated(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      <header className="h-16 border-b border-nexus-border bg-nexus-surface/95">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <BrandLogo subtitle="Agency Portal" size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Open Agency Cockpit
            </Link>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14 outline-none"
      >
        <div className="w-full max-w-md space-y-5">
          <div className="text-center space-y-2">
            <Badge variant="primary" size="sm">
              Partner Auth UI Preview
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Agency Partner Sign-In
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">
              Manage isolated client workspaces, delivery teams, proposals, and pooled quotas.
            </p>
          </div>

          <Notification variant="info" title="Frontend-Only Auth Preview">
            No authentication API call is made, and no session or token is written to browser
            storage. Future backend dependency:{' '}
            <code className="font-mono text-xs">POST /auth/login</code> (Agency Partner RBAC).
          </Notification>

          <Card>
            <CardContent className="p-6">
              {validated ? (
                <div className="space-y-4">
                  <Notification
                    variant="success"
                    title="Client-side validation passed (No live session created)"
                  >
                    Credentials were validated locally only and were not transmitted to any server.
                    Explore the interactive Agency Portal preview below.
                  </Notification>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Link
                      href="/"
                      className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
                    >
                      Enter Agency Cockpit <ArrowRightIcon className="w-4 h-4" />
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
                    label="Agency Partner Email"
                    type="email"
                    autoComplete="email"
                    placeholder="partner@agency.example"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    required
                  />
                  <Input
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="At least 8 characters"
                    hint="Validated locally only — never sent over the network in Stage F4."
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    required
                  />
                  <Checkbox
                    label="Remember partner device (UI preview only)"
                    checked={rememberDevice}
                    onChange={(e) => setRememberDevice(e.target.checked)}
                  />
                  <Button type="submit" variant="primary" className="w-full">
                    Validate Partner Sign-In Preview
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
