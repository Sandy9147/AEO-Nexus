import * as React from 'react';
import { cn } from '../lib/utils';

export interface SkipToContentLinkProps {
  targetId?: string;
  label?: string;
  className?: string;
}

export function SkipToContentLink({
  targetId = 'main-content',
  label = 'Skip to main content',
  className,
}: SkipToContentLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className={cn(
        'sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-nexus-primary focus:text-nexus-primary-fg focus:text-sm focus:font-semibold focus:shadow-modal focus:outline-none focus:ring-2 focus:ring-nexus-primary focus:ring-offset-2',
        className,
      )}
    >
      {label}
    </a>
  );
}
