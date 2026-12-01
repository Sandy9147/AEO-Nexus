'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';
import { AdminAuthShell } from '../../components/auth/admin-auth-shell';
import { LockIcon } from '../../components/common/admin-icons';

export default function AdminAccessDeniedPage() {
  return (
    <AdminAuthShell
      badge="403 — Authorization Guard Preview"
      title="Platform Role Required"
      subtitle="This screen previews the access-denied response shown when a non-administrative account attempts to open the Admin Portal."
      endpointNote="PlatformRoleGuard (PLATFORM_ADMIN | SUPPORT_AGENT | BILLING_OPERATOR | CONTENT_MODERATOR)"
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
              Insufficient Platform Permissions
            </h2>
            <p className="text-sm text-nexus-muted leading-relaxed">
              Customer and agency workspace accounts are strictly separated from platform
              administration. Sign in with an authorized operator account once authentication
              connects.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Link
              href="/login"
              className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
            >
              Sign-In Preview
            </Link>
            <Link
              href="/"
              className={buttonVariants({ variant: 'outline', className: 'flex-1' })}
            >
              Return to Dashboard
            </Link>
          </div>
        </CardContent>
      </Card>
    </AdminAuthShell>
  );
}
