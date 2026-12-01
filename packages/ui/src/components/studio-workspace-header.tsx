'use client';

import * as React from 'react';
import { StudioDefinition } from '../studios/studio-registry';
import { Badge } from './badge';
import { Button } from './button';
import { StudioIcon } from './studio-icon';
import { ChevronRight, ArrowLeft, Coins } from 'lucide-react';
import { cn } from '../lib/utils';

export interface StudioWorkspaceHeaderProps {
  studio: StudioDefinition;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  tabs?: string[];
  breadcrumbs?: Array<{ label: string; href?: string }>;
  onActionClick?: (actionId: string) => void;
  selectedModel?: string;
  onModelChange?: (model: string) => void;
  allStudiosHref?: string;
  renderLink?: (props: { href: string; className: string; children: React.ReactNode }) => React.ReactNode;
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
  allStudiosHref = '/studios',
  renderLink,
}: StudioWorkspaceHeaderProps) {
  const [internalModel, setInternalModel] = React.useState(studio.supportedEngines[0] ?? '');
  const [internalTab, setInternalTab] = React.useState(tabs[0] ?? '');

  React.useEffect(() => {
    setInternalModel(studio.supportedEngines[0] ?? '');
  }, [studio.id, studio.supportedEngines]);

  React.useEffect(() => {
    if (tabs.length > 0 && !tabs.includes(internalTab)) {
      setInternalTab(tabs[0]);
    }
  }, [tabs, internalTab]);

  const currentTab = activeTab ?? (internalTab || tabs[0] || '');
  const currentModel = selectedModel ?? internalModel;

  const handleModelChange = (value: string) => {
    setInternalModel(value);
    onModelChange?.(value);
  };

  const handleTabSelect = (tab: string) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (tabs.length === 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleTabSelect(tabs[(idx + 1) % tabs.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleTabSelect(tabs[(idx - 1 + tabs.length) % tabs.length]);
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleTabSelect(tabs[0]);
    } else if (e.key === 'End') {
      e.preventDefault();
      handleTabSelect(tabs[tabs.length - 1]);
    }
  };

  const linkRenderer =
    renderLink ??
    (({ href, className, children }) => (
      <a href={href} className={className}>
        {children}
      </a>
    ));

  return (
    <header className="border-b border-nexus-border bg-nexus-surface transition-colors">
      {/* Top Meta & Breadcrumbs Bar */}
      <div className="px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-nexus-border/70">
        <nav aria-label="Studio breadcrumb" className="flex items-center flex-wrap gap-1.5 text-nexus-muted">
          {linkRenderer({
            href: allStudiosHref,
            className:
              'hover:text-nexus-primary transition-colors flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
            children: (
              <>
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Studios</span>
              </>
            ),
          })}
          <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50" aria-hidden="true" />
          <span className="text-nexus-muted">{studio.pillar}</span>
          <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50" aria-hidden="true" />
          <span className="font-semibold text-nexus-text" aria-current={!breadcrumbs?.length ? 'page' : undefined}>
            {studio.name}
          </span>

          {breadcrumbs?.map((b, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={`${b.label}-${idx}`}>
                <ChevronRight className="w-3.5 h-3.5 text-nexus-muted/50" aria-hidden="true" />
                {b.href && !isLast ? (
                  linkRenderer({
                    href: b.href,
                    className: 'hover:text-nexus-primary transition-colors',
                    children: b.label,
                  })
                ) : (
                  <span className="text-nexus-text font-medium" aria-current={isLast ? 'page' : undefined}>
                    {b.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right Badges: Status & Credits */}
        <div className="flex items-center gap-2">
          {studio.status === 'available' && (
            <Badge variant="success" size="sm" className="uppercase tracking-wider">
              Functional
            </Badge>
          )}
          {studio.status === 'preview' && (
            <Badge variant="warning" size="sm" className="uppercase tracking-wider">
              Interactive Preview
            </Badge>
          )}
          {studio.status === 'planned' && (
            <Badge variant="outline" size="sm" className="uppercase tracking-wider">
              Roadmap Architecture
            </Badge>
          )}

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-nexus-mint/70 dark:bg-nexus-mint text-nexus-mint-fg">
            <Coins className="w-3 h-3" aria-hidden="true" />
            <span>{studio.defaultCreditsCost}</span>
          </div>
        </div>
      </div>

      {/* Main Studio Title & Contextual Action Bar */}
      <div className="px-4 lg:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-nexus-mint/80 dark:bg-nexus-mint flex items-center justify-center text-nexus-mint-fg shadow-sm shrink-0">
            <StudioIcon name={studio.iconName} className="w-5 h-5 text-nexus-primary" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center flex-wrap gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-nexus-text">
                {studio.name}
              </h1>
              {studio.badge && (
                <Badge variant="primary" size="sm">
                  {studio.badge}
                </Badge>
              )}
            </div>
            <p className="text-xs sm:text-sm text-nexus-muted mt-0.5 line-clamp-1">
              {studio.tagline}
            </p>
          </div>
        </div>

        {/* Contextual Actions & Model Selector */}
        <div className="flex items-center flex-wrap gap-2">
          {studio.supportedEngines.length > 0 && (
            <label className="flex items-center gap-1.5 text-xs text-nexus-muted bg-nexus-bg border border-nexus-border rounded-lg px-2.5 py-1.5 focus-within:border-nexus-border-focus focus-within:ring-2 focus-within:ring-nexus-primary/20">
              <span className="text-[11px] font-medium text-nexus-muted">Engine:</span>
              <select
                value={currentModel}
                onChange={(e) => handleModelChange(e.target.value)}
                className="bg-transparent text-xs font-semibold text-nexus-text focus:outline-none cursor-pointer"
                aria-label="Select AI Engine"
              >
                {studio.supportedEngines.map((engine) => (
                  <option key={engine} value={engine} className="bg-nexus-surface text-nexus-text">
                    {engine}
                  </option>
                ))}
              </select>
            </label>
          )}

          {studio.contextualActions.map((action) => (
            <Button
              key={action.actionId}
              type="button"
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

      {/* Tabs Row */}
      {tabs.length > 0 && (
        <div
          role="tablist"
          aria-label={`${studio.name} views`}
          className="px-4 lg:px-6 flex items-center gap-1 overflow-x-auto border-t border-nexus-border/70"
        >
          {tabs.map((tab, idx) => {
            const isTabActive = currentTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                tabIndex={isTabActive ? 0 : -1}
                onClick={() => handleTabSelect(tab)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={cn(
                  'px-3.5 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-nexus-primary',
                  isTabActive
                    ? 'border-nexus-primary text-nexus-primary font-semibold'
                    : 'border-transparent text-nexus-muted hover:text-nexus-text hover:border-nexus-border',
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
