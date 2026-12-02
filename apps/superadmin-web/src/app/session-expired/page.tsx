'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';
import { SuperAdminAuthShell } from '../../components/auth/superadmin-auth-shell';
import { ClockIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminSessionExpiredPage() {
  return (
    <SuperAdminAuthShell
      badge="Tier-0 Session Timeout Preview"
      title="Superadmin Session Expired"
      subtitle="This screen previews the strict 15-minute inactivity re-authentication gate for Tier-0 operators."
      endpointNote="POST /auth/refresh (Short-Lived Tier-0 Session Lifecycle Planned)"
    >
      <Card>
        <CardContent className="p-6 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-nexus-warning-muted text-nexus-warning-text flex items-center justify-center">
            <ClockIcon className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <Badge variant="warning" size="sm">
              Re-Authentication Required (Preview)
            </Badge>
            <h2 className="text-base font-semibold text-nexus-text">
              Your root operator session timed out
            </h2>
            <p className="text-sm text-nexus-muted leading-relaxed">
              For platform security, Tier-0 Superadmin sessions expire automatically after
              inactivity. No real session was active or cleared in this frontend-only preview.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Link
              href="/login"
              className={buttonVariants({ variant: 'primary', className: 'flex-1' })}
            >
              Sign In Again (Preview)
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
