'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Button, buttonVariants } from '@aeo-nexus/ui';
import { CustomerShell } from '../components/layout/customer-shell';

export default function CustomerErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <CustomerShell>
      <div role="alert" className="max-w-xl mx-auto py-20 text-center space-y-4">
        <Badge variant="danger" size="sm">
          Workspace Error
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-nexus-text">
          Something went wrong rendering this screen
        </h1>
        <p className="text-sm text-nexus-muted">
          You can retry rendering this workspace view or return to the dashboard.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button type="button" variant="primary" size="md" onClick={reset}>
            Try Again
          </Button>
          <Link href="/dashboard" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </CustomerShell>
  );
}
