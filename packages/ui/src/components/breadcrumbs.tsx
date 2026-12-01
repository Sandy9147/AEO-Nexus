'use client';

import * as React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '../lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  homeHref?: string;
  homeLabel?: string;
  renderLink?: (props: {
    href: string;
    className: string;
    'aria-label'?: string;
    children: React.ReactNode;
  }) => React.ReactNode;
  className?: string;
}

export function Breadcrumbs({
  items,
  homeHref = '/dashboard',
  homeLabel = 'Home',
  renderLink,
  className,
}: BreadcrumbsProps) {
  const linkRenderer =
    renderLink ??
    (({ href, className: cls, 'aria-label': ariaLabel, children }) => (
      <a href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    ));

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-xs text-nexus-muted', className)}>
      <ol className="flex items-center flex-wrap gap-1.5">
        <li className="flex items-center">
          {linkRenderer({
            href: homeHref,
            'aria-label': homeLabel,
            className:
              'hover:text-nexus-primary transition-colors flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
            children: <Home className="w-3.5 h-3.5" aria-hidden="true" />,
          })}
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5 min-w-0">
              <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50 shrink-0" aria-hidden="true" />
              {item.href && !isLast ? (
                linkRenderer({
                  href: item.href,
                  className:
                    'hover:text-nexus-primary transition-colors font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                  children: item.label,
                })
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn('truncate', isLast && 'text-nexus-text font-semibold')}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
