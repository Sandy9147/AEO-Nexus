'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';
import { AdminAuthShell } from '../../components/auth/admin-auth-shell';
import { ClockIcon } from '../../components/common/admin-icons';

export default function AdminSessionExpiredPage() {
  return (
    <AdminAuthShell
      badge="Session Timeout Preview"
      title="Operator Session Expired"
      subtitle="This screen previews the automatic re-authentication prompt displayed after an administrative session expires."
      endpointNote="POST /auth/refresh (Deferred Backend Session Lifecycle)"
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
              Your operator session timed out
            </h2>
            <p className="text-sm text-nexus-muted leading-relaxed">
              For platform security, inactive admin sessions expire automatically. No real session
              was active or cleared in this frontend-only preview.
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
              Open Dashboard Preview
            </Link>
          </div>
        </CardContent>
      </Card>
    </AdminAuthShell>
  );
}
