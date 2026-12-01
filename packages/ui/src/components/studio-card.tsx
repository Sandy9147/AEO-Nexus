'use client';

import * as React from 'react';
import { StudioDefinition } from '../studios/studio-registry';
import { Badge } from './badge';
import { Button, buttonVariants } from './button';
import { StudioIcon } from './studio-icon';
import { ArrowRight, Coins } from 'lucide-react';
import { cn } from '../lib/utils';

export interface StudioCardProps {
  studio: StudioDefinition;
  onLaunch?: (studio: StudioDefinition) => void;
  renderLink?: (props: { href: string; className: string; children: React.ReactNode }) => React.ReactNode;
  className?: string;
}

export function StudioCard({ studio, onLaunch, renderLink, className }: StudioCardProps) {
  const linkClassName = buttonVariants({
    variant: 'outline',
    size: 'sm',
    className:
      'text-xs h-8 px-3 group-hover:border-nexus-primary group-hover:text-nexus-primary group-hover:bg-nexus-primary/5',
  });

  return (
    <article
      className={cn(
        'group p-5 border border-nexus-border rounded-2xl bg-nexus-surface hover:border-nexus-primary/60 transition-all duration-200 shadow-card flex flex-col justify-between hover:shadow-card-hover',
        className,
      )}
    >
      <div className="space-y-3">
        {/* Top Badges & Pillar */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-nexus-muted uppercase tracking-wider truncate">
            {studio.pillar}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {studio.status === 'available' && (
              <Badge variant="success" size="sm" className="uppercase tracking-wider">
                Active
              </Badge>
            )}
            {studio.status === 'preview' && (
              <Badge variant="warning" size="sm" className="uppercase tracking-wider">
                Preview
              </Badge>
            )}
            {studio.status === 'planned' && (
              <Badge variant="outline" size="sm" className="uppercase tracking-wider">
                Roadmap
              </Badge>
            )}
          </div>
        </div>

        {/* Title & Icon */}
        <div className="flex items-start gap-3 pt-1">
          <div className="w-10 h-10 rounded-xl bg-nexus-mint/70 dark:bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <StudioIcon name={studio.iconName} className="w-5 h-5 text-nexus-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm sm:text-base text-nexus-text group-hover:text-nexus-primary transition-colors">
              {studio.name}
            </h3>
            <p className="text-xs text-nexus-muted mt-0.5 line-clamp-1">{studio.tagline}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-nexus-muted leading-relaxed line-clamp-2 pt-1">
          {studio.description}
        </p>
      </div>

      {/* Bottom Launch Bar */}
      <div className="pt-4 mt-4 border-t border-nexus-border/70 flex items-center justify-between gap-2 text-xs">
        <span className="text-[11px] font-medium text-nexus-muted flex items-center gap-1 truncate">
          <Coins className="w-3.5 h-3.5 text-nexus-primary shrink-0" aria-hidden="true" />
          <span className="truncate">{studio.defaultCreditsCost}</span>
        </span>

        {onLaunch ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onLaunch(studio)}
            className="text-xs h-8 px-3 shrink-0 group-hover:border-nexus-primary group-hover:text-nexus-primary group-hover:bg-nexus-primary/5"
          >
            <span>Open Studio</span>
            <ArrowRight
              className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </Button>
        ) : renderLink ? (
          renderLink({
            href: studio.route,
            className: cn(linkClassName, 'shrink-0'),
            children: (
              <>
                <span>Open Studio</span>
                <ArrowRight
                  className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </>
            ),
          })
        ) : (
          <a href={studio.route} className={cn(linkClassName, 'shrink-0')}>
            <span>Open Studio</span>
            <ArrowRight
              className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </article>
  );
}
