'use client';

import * as React from 'react';
import Link from 'next/link';
import { BreadcrumbItem, Breadcrumbs } from '@aeo-nexus/ui';

export interface PublicBreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function PublicBreadcrumbs({ items, className }: PublicBreadcrumbsProps) {
  return (
    <Breadcrumbs
      homeHref="/"
      homeLabel="Home"
      items={items}
      className={className}
      renderLink={({ href, className: cls, 'aria-label': ariaLabel, children }) => (
        <Link href={href} className={cls} aria-label={ariaLabel}>
          {children}
        </Link>
      )}
    />
  );
}
