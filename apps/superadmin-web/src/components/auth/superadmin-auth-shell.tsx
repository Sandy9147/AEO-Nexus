'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, BrandLogo, Notification, ThemeToggle } from '@aeo-nexus/ui';

export interface SuperAdminAuthShellProps {
  badge: string;
  title: string;
  subtitle: string;
  endpointNote: string;
  children: React.ReactNode;
}

export function SuperAdminAuthShell({
  badge,
  title,
  subtitle,
  endpointNote,
  children,
}: SuperAdminAuthShellProps) {
  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-text flex flex-col">
      <header className="w-full border-b border-nexus-border bg-nexus-surface/90 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <BrandLogo subtitle="Superadmin Control Center" size="sm" />
          </Link>
          <div className="flex items-center gap-3">
            <Badge variant="outline" size="sm">
              Tier-0 Root UI Preview
            </Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14"
      >
        <div className="w-full max-w-md space-y-5">
          <div className="text-center space-y-2">
            <Badge variant="primary" size="sm">
              {badge}
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{title}</h1>
            <p className="text-sm text-nexus-muted leading-relaxed">{subtitle}</p>
          </div>

          <Notification variant="info" title="Frontend Auth UI Preview — No Live Session">
            This screen demonstrates Tier-0 Superadmin authentication flows using client-side
            validation only. No network request, token storage, or backend session is created.
            Deferred dependency: <code className="font-mono text-xs">{endpointNote}</code>.
          </Notification>

          {children}
        </div>
      </main>
    </div>
  );
}
