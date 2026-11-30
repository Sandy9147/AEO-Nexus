'use client';

import * as React from 'react';
import { StudioDefinition } from '../studios/studio-registry';
import { Badge } from './badge';
import { Button } from './button';
import { Sparkles, ArrowRight, Coins } from 'lucide-react';

export interface StudioCardProps {
  studio: StudioDefinition;
  onLaunch?: (studio: StudioDefinition) => void;
}

export function StudioCard({ studio, onLaunch }: StudioCardProps) {
  return (
    <div className="group p-5 border border-nexus-border rounded-2xl bg-nexus-surface hover:border-nexus-primary transition-all duration-200 shadow-xs flex flex-col justify-between hover:shadow-md">
      <div className="space-y-3">
        {/* Top Badges & Pillar */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold text-nexus-muted uppercase tracking-wider">
            {studio.pillar}
          </span>

          <div className="flex items-center gap-1.5">
            {studio.status === 'available' && (
              <Badge variant="success" className="text-[9px] py-0 px-2 font-bold uppercase">
                Active
              </Badge>
            )}
            {studio.status === 'preview' && (
              <Badge variant="outline" className="text-[9px] py-0 px-2 font-bold uppercase text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30">
                Preview
              </Badge>
            )}
            {studio.status === 'planned' && (
              <Badge variant="outline" className="text-[9px] py-0 px-2 font-bold uppercase text-nexus-muted">
                Roadmap
              </Badge>
            )}
          </div>
        </div>

        {/* Title & Icon */}
        <div className="flex items-start gap-3 pt-1">
          <div className="w-10 h-10 rounded-xl bg-nexus-mint/60 dark:bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5 text-nexus-primary" />
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base text-nexus-text group-hover:text-nexus-primary transition">
              {studio.name}
            </h3>
            <p className="text-xs text-nexus-muted mt-0.5 line-clamp-1">
              {studio.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-nexus-muted leading-relaxed line-clamp-2 pt-1">
          {studio.description}
        </p>
      </div>

      {/* Bottom Launch Bar */}
      <div className="pt-4 mt-4 border-t border-nexus-border/60 flex items-center justify-between text-xs">
        <span className="text-[11px] font-medium text-nexus-muted flex items-center gap-1">
          <Coins className="w-3 h-3 text-nexus-primary" />
          {studio.defaultCreditsCost}
        </span>

        {onLaunch ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onLaunch(studio)}
            className="text-xs h-8 px-3 group-hover:border-nexus-primary group-hover:text-nexus-primary group-hover:bg-nexus-primary/5 transition"
          >
            <span>Open Studio</span>
            <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition" />
          </Button>
        ) : (
          <a href={studio.route}>
            <Button size="sm" variant="outline" className="text-xs h-8 px-3 group-hover:border-nexus-primary group-hover:text-nexus-primary group-hover:bg-nexus-primary/5 transition">
              <span>Open Studio</span>
              <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition" />
            </Button>
          </a>
        )}
      </div>
    </div>
  );
}
