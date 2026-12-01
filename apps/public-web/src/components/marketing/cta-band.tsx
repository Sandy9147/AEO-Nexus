import * as React from 'react';
import Link from 'next/link';
import { Badge, buttonVariants } from '@aeo-nexus/ui';

export interface CtaBandProps {
  badge?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  badge = 'Start Exploring',
  title,
  description,
  primaryLabel = 'Explore All 28 Studios',
  primaryHref = '/studios',
  secondaryLabel = 'Contact Our Team',
  secondaryHref = '/contact',
}: CtaBandProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="rounded-3xl border border-nexus-secondary bg-nexus-light-teal p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-card">
        <div className="space-y-3 max-w-2xl">
          <Badge variant="primary" size="sm">
            {badge}
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Link href={primaryHref} className={buttonVariants({ variant: 'primary', size: 'lg' })}>
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className={buttonVariants({ variant: 'outline', size: 'lg', className: 'bg-nexus-surface' })}
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
