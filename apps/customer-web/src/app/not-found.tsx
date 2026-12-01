import * as React from 'react';
import Link from 'next/link';
import { Badge, buttonVariants } from '@aeo-nexus/ui';
import { CustomerShell } from '../components/layout/customer-shell';

export default function CustomerNotFoundPage() {
  return (
    <CustomerShell>
      <div className="max-w-xl mx-auto py-20 text-center space-y-4">
        <Badge variant="outline" size="sm">
          404 — Route Not Found
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-nexus-text">
          We couldn&apos;t find that workspace view
        </h1>
        <p className="text-sm text-nexus-muted leading-relaxed">
          The page you requested is not available in this workspace. Return to your dashboard or
          browse the 28-studio directory.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/dashboard" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            Back to Dashboard
          </Link>
          <Link href="/studios" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Open 28 Studios
          </Link>
        </div>
      </div>
    </CustomerShell>
  );
}
