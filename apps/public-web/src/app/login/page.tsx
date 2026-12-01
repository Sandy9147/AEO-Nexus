import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification, StudioIcon, buttonVariants, cn } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { SITE_CONFIG } from '../../lib/site-config';

export const metadata: Metadata = {
  title: 'Sign In — Select Your Portal',
  description:
    'Choose your AEO Nexus portal: Customer Workspace, Agency Partner Portal, Admin Console, or Superadmin Control Center.',
};

const PORTALS = [
  {
    name: 'Customer Workspace',
    description:
      'Access your organization workspace, projects, knowledge hub, Discover/Plan/Build modules, and 28 AI studio previews.',
    href: `${SITE_CONFIG.portals.customer}/login`,
    badge: 'Customer',
    iconName: 'Briefcase',
    primary: true,
  },
  {
    name: 'Agency Partner Portal',
    description:
      'Dedicated multi-client portal for managing agency teams, client workspaces, and consolidated operations.',
    href: `${SITE_CONFIG.portals.agency}/login`,
    badge: 'Agency',
    iconName: 'Share2',
    primary: false,
  },
  {
    name: 'Platform Administration',
    description:
      'Operations console for tenant governance, support administration, and platform audit oversight.',
    href: `${SITE_CONFIG.portals.admin}/login`,
    badge: 'Admin',
    iconName: 'FileCheck',
    primary: false,
  },
  {
    name: 'Superadmin Control Center',
    description:
      'Root platform governance, global telemetry, provider configuration, and security policies.',
    href: `${SITE_CONFIG.portals.superadmin}/login`,
    badge: 'Superadmin',
    iconName: 'Zap',
    primary: false,
  },
];

export default function PublicLoginPage() {
  return (
    <PublicPageShell>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="primary" size="sm">
            Unified Identity Architecture
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
            Select your AEO Nexus portal
          </h1>
          <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
            Choose the portal that matches your operational role. Portal destinations use
            environment configuration (defaulting to local development ports when unset).
          </p>
        </div>

        <Notification variant="info" title="Portal Navigation Notice">
          Clicking a portal link opens that portal&apos;s login route. During local frontend-only
          testing, ensure the corresponding portal app is running on its configured URL.
        </Notification>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PORTALS.map((portal) => (
            <Card
              key={portal.name}
              interactive
              className={cn(
                'p-6 flex flex-col justify-between gap-6',
                portal.primary && 'border-nexus-primary ring-1 ring-nexus-primary',
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-nexus-mint text-nexus-primary flex items-center justify-center">
                    <StudioIcon name={portal.iconName} className="w-5 h-5" />
                  </div>
                  <Badge variant={portal.primary ? 'primary' : 'outline'} size="sm">
                    {portal.badge}
                  </Badge>
                </div>
                <h2 className="text-lg font-semibold text-nexus-text">{portal.name}</h2>
                <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">
                  {portal.description}
                </p>
              </div>

              <div className="pt-4 border-t border-nexus-border space-y-2">
                <a
                  href={portal.href}
                  className={buttonVariants({
                    variant: portal.primary ? 'primary' : 'outline',
                    size: 'md',
                    className: 'w-full',
                  })}
                >
                  Continue to {portal.badge} Portal
                </a>
                <p className="text-[11px] font-mono text-nexus-muted text-center truncate">
                  {portal.href}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-nexus-muted">
          New to AEO Nexus?{' '}
          <Link href="/register" className="text-nexus-primary font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </section>
    </PublicPageShell>
  );
}
