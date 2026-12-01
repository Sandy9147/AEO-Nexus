import * as React from 'react';
import Link from 'next/link';
import { Badge, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../components/marketing/page-shell';

export default function NotFoundPage() {
  return (
    <PublicPageShell>
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <Badge variant="outline" size="sm">
          404 — Page Not Found
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
          We couldn&apos;t find that page
        </h1>
        <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
          The route you requested does not exist or may have moved to the canonical 28-studio
          directory.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            Return Home
          </Link>
          <Link href="/studios" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Explore 28 Studios
          </Link>
          <Link href="/docs" className={buttonVariants({ variant: 'ghost', size: 'md' })}>
            Documentation
          </Link>
        </div>
      </section>
    </PublicPageShell>
  );
}
