'use client';

import * as React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-xs text-nexus-muted ${className}`}>
      <a href="/dashboard" className="hover:text-nexus-primary transition flex items-center gap-1">
        <Home className="w-3.5 h-3.5" />
      </a>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/40 shrink-0" />
            {item.href && !isLast ? (
              <a href={item.href} className="hover:text-nexus-primary transition font-medium">
                {item.label}
              </a>
            ) : (
              <span className={`truncate ${isLast ? 'text-nexus-text font-semibold' : ''}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
