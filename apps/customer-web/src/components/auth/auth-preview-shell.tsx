'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, BrandLogo, Notification, ThemeToggle, buttonVariants } from '@aeo-nexus/ui';

export interface AuthPreviewShellProps {
  badge?: string;
  title: string;
  subtitle: string;
  endpointNote: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function AuthPreviewShell({
  badge = 'Frontend UI Preview',
  title,
  subtitle,
  endpointNote,
  children,
  maxWidthClass = 'max-w-md',
}: AuthPreviewShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      <header className="h-16 border-b border-nexus-border bg-nexus-surface/95">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <BrandLogo subtitle="Customer Portal" size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/dashboard" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Open Dashboard Preview
            </Link>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14 outline-none"
      >
        <div className={`w-full ${maxWidthClass} space-y-5`}>
          <div className="text-center space-y-2">
            <Badge variant="primary" size="sm">
              {badge}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              {title}
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">{subtitle}</p>
          </div>

          <Notification variant="info" title="Frontend-Only Auth Preview">
            No authentication API request is sent, and no session or token is created in browser
            storage. Future backend dependency:{' '}
            <code className="font-mono text-xs">{endpointNote}</code>.
          </Notification>

          {children}
        </div>
      </main>
    </div>
  );
}
