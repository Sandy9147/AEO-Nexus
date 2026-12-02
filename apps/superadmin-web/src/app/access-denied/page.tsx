'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';
import { SuperAdminAuthShell } from '../../components/auth/superadmin-auth-shell';
import { LockIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminAccessDeniedPage() {
  return (
    <SuperAdminAuthShell
      badge="403 — Tier-0 Guard Preview"
      title="Superadmin Authority Required"
      subtitle="This screen previews the access-denied barrier shown when an ordinary Admin, Agency, or Customer account attempts to enter the Superadmin Control Center."
      endpointNote="PlatformSuperAdminGuard (ROOT_SUPERADMIN | PLATFORM_SECURITY_LEAD | INFRASTRUCTURE_OPERATOR)"
    >
      <Card>
        <CardContent className="p-6 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-nexus-danger-muted text-nexus-danger-text flex items-center justify-center">
            <LockIcon className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <Badge variant="danger" size="sm">
              HTTP 403 Preview
            </Badge>
            <h2 className="text-base font-semibold text-nexus-text">
              Insufficient Root Clearance
            </h2>
            <p className="text-sm text-nexus-muted leading-relaxed">
              Ordinary Admin and Agency accounts are isolated from global feature flags, system
              health, and Tier-0 security configuration. Sign in with a verified Superadmin account
              once authentication connects.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Link
              href="/login"
              className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
            >
              Root Sign-In Preview
            </Link>
            <Link
              href="/"
              className={buttonVariants({ variant: 'outline', className: 'flex-1' })}
            >
              Platform Overview
            </Link>
          </div>
        </CardContent>
      </Card>
    </SuperAdminAuthShell>
  );
}
