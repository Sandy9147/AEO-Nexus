'use client';

import * as React from 'react';
import { StudioDefinition } from '../studios/studio-registry';
import { Badge } from './badge';
import { Button } from './button';
import {
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Coins,
} from 'lucide-react';

export interface StudioWorkspaceHeaderProps {
  studio: StudioDefinition;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  tabs?: string[];
  breadcrumbs?: Array<{ label: string; href?: string }>;
  onActionClick?: (actionId: string) => void;
  selectedModel?: string;
  onModelChange?: (model: string) => void;
}

export function StudioWorkspaceHeader({
  studio,
  activeTab,
  onTabChange,
  tabs = [],
  breadcrumbs,
  onActionClick,
  selectedModel,
  onModelChange,
}: StudioWorkspaceHeaderProps) {
  const currentTab = activeTab || (tabs.length > 0 ? tabs[0] : '');

  return (
    <div className="border-b border-nexus-border bg-nexus-surface transition-colors">
      {/* Top Meta & Breadcrumbs Bar */}
      <div className="px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-nexus-border/60">
        <div className="flex items-center gap-1.5 text-nexus-muted">
          <a
            href="/studios"
            className="hover:text-nexus-primary transition flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Studios</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50" />
          <span className="text-nexus-muted">{studio.pillar}</span>
          <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50" />
          <span className="font-semibold text-nexus-text">{studio.name}</span>

          {breadcrumbs?.map((b, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50" />
              {b.href ? (
                <a href={b.href} className="hover:text-nexus-primary transition">
                  {b.label}
                </a>
              ) : (
                <span className="text-nexus-text font-medium">{b.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Right Badges: Status & Credits */}
        <div className="flex items-center gap-2">
          {studio.status === 'available' && (
            <Badge variant="success" className="text-[10px] uppercase font-bold tracking-wider">
              Functional
            </Badge>
          )}
          {studio.status === 'preview' && (
            <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30">
              Interactive Preview
            </Badge>
          )}
          {studio.status === 'planned' && (
            <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider text-nexus-muted border-nexus-border">
              Roadmap Architecture
            </Badge>
          )}

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-nexus-mint/60 dark:bg-nexus-mint text-nexus-mint-fg">
            <Coins className="w-3 h-3" />
            <span>{studio.defaultCreditsCost}</span>
          </div>
        </div>
      </div>

      {/* Main Studio Title & Contextual Action Bar */}
      <div className="px-4 lg:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-nexus-mint/80 dark:bg-nexus-mint flex items-center justify-center text-nexus-mint-fg shadow-xs">
              <Sparkles className="w-5 h-5 text-nexus-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-nexus-text">
                  {studio.name}
                </h1>
                {studio.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-nexus-primary/10 text-nexus-primary">
                    {studio.badge}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-nexus-muted mt-0.5 line-clamp-1">
                {studio.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Contextual Actions & Model Selector */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Supported Engine Picker */}
          {studio.supportedEngines.length > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-nexus-muted bg-nexus-bg border border-nexus-border rounded-lg px-2.5 py-1.5">
              <span className="text-[11px] font-medium text-nexus-muted">Engine:</span>
              <select
                value={selectedModel || studio.supportedEngines[0]}
                onChange={(e) => onModelChange?.(e.target.value)}
                className="bg-transparent text-xs font-semibold text-nexus-text focus:outline-none cursor-pointer"
                aria-label="Select AI Engine"
              >
                {studio.supportedEngines.map((engine) => (
                  <option key={engine} value={engine} className="bg-nexus-surface text-nexus-text">
                    {engine}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Contextual Action Buttons */}
          {studio.contextualActions.map((action) => (
            <Button
              key={action.actionId}
              size="sm"
              variant={action.primary ? 'primary' : 'outline'}
              className="text-xs h-9 px-3.5"
              onClick={() => onActionClick?.(action.actionId)}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tabs Row (if tabs exist) */}
      {tabs.length > 0 && (
        <div className="px-4 lg:px-6 flex items-center gap-1 overflow-x-auto border-t border-nexus-border/60">
          {tabs.map((tab) => {
            const isTabActive = currentTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onTabChange?.(tab)}
                className={`px-3.5 py-2.5 text-xs font-medium border-b-2 transition-all whitespace-nowrap ${
                  isTabActive
                    ? 'border-nexus-primary text-nexus-primary font-semibold'
                    : 'border-transparent text-nexus-muted hover:text-nexus-text hover:border-nexus-border'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
