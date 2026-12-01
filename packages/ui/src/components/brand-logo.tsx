import * as React from 'react';
import { cn } from '../lib/utils';

export interface BrandLogoProps {
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const MARK_SIZES = {
  sm: 'w-7 h-7 rounded-lg',
  md: 'w-8 h-8 rounded-xl',
  lg: 'w-10 h-10 rounded-xl',
} as const;

const ICON_SIZES = {
  sm: 'w-4 h-4',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
} as const;

export function BrandLogo({
  subtitle,
  size = 'md',
  showWordmark = true,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'bg-nexus-primary text-nexus-primary-fg flex items-center justify-center shadow-sm shrink-0',
          MARK_SIZES[size],
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className={ICON_SIZES[size]}>
          <path
            d="M12 3C7.5 3 4 6.5 4 11C4 16 9 20.5 12 21C15 20.5 20 16 20 11C20 6.5 16.5 3 12 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V16M8.5 12H15.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex flex-col text-left leading-tight">
          <span className="font-bold tracking-tight text-nexus-text text-sm sm:text-base">
            AEO Nexus
          </span>
          {subtitle && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-nexus-primary">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
