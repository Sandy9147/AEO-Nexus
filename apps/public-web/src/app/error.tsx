'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Button, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../components/marketing/page-shell';

export default function PublicErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PublicPageShell>
      <section
        role="alert"
        className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5"
      >
        <Badge variant="danger" size="sm">
          Unexpected Error
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-nexus-text">
          Something went wrong loading this view
        </h1>
        <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
          You can retry rendering this page or navigate back to the AEO Nexus homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button type="button" variant="primary" size="md" onClick={reset}>
            Try Again
          </Button>
          <Link href="/" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Return Home
          </Link>
        </div>
      </section>
    </PublicPageShell>
  );
}
