'use client';

import * as React from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useFocusTrap } from '../lib/focus';
import { BrandLogo } from './brand-logo';
import { SkipToContentLink } from './skip-link';
import { Badge } from './badge';

export interface PortalNavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string | number;
  exact?: boolean;
}

export interface PortalNavSection {
  title?: string;
  items: PortalNavItem[];
}

export interface PortalShellProps {
  portalName: string;
  portalBadge?: string;
  activePath: string;
  navSections: PortalNavSection[];
  renderLink?: (props: {
    href: string;
    className: string;
    'aria-current'?: 'page';
    onClick?: () => void;
    children: React.ReactNode;
  }) => React.ReactNode;
  sidebarHeader?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  topbarCenter?: React.ReactNode;
  topbarRight?: React.ReactNode;
  homeHref?: string;
  children: React.ReactNode;
  mainClassName?: string;
}

function isNavActive(activePath: string, item: PortalNavItem): boolean {
  if (item.exact || item.href === '/') {
    return activePath === item.href;
  }
  return activePath === item.href || activePath.startsWith(`${item.href}/`);
}

export function PortalShell({
  portalName,
  portalBadge,
  activePath,
  navSections,
  renderLink,
  sidebarHeader,
  sidebarFooter,
  topbarCenter,
  topbarRight,
  homeHref = '/',
  children,
  mainClassName,
}: PortalShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const drawerId = React.useId();

  useFocusTrap({
    isOpen: mobileMenuOpen,
    containerRef: drawerRef,
    onClose: () => setMobileMenuOpen(false),
    closeOnEscape: true,
    lockBodyScroll: true,
  });

  const linkRenderer =
    renderLink ??
    (({ href, className, 'aria-current': ariaCurrent, onClick, children: linkChildren }) => (
      <a href={href} className={className} aria-current={ariaCurrent} onClick={onClick}>
        {linkChildren}
      </a>
    ));

  const renderNavSections = (onItemClick?: () => void) => (
    <nav aria-label={`${portalName} navigation`} className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
      {navSections.map((section, sectionIdx) => (
        <div key={section.title ?? `section-${sectionIdx}`} className="space-y-1">
          {section.title && (
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
              {section.title}
            </p>
          )}
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = isNavActive(activePath, item);
              return (
                <li key={`${item.href}-${item.label}`}>
                  {linkRenderer({
                    href: item.href,
                    'aria-current': active ? 'page' : undefined,
                    onClick: onItemClick,
                    className: cn(
                      'flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                      active
                        ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                        : 'text-nexus-muted hover:bg-nexus-surface-hover hover:text-nexus-text',
                    ),
                    children: (
                      <>
                        <span className="flex items-center gap-2.5 min-w-0">
                          {item.icon && (
                            <span className="shrink-0 flex items-center" aria-hidden="true">
                              {item.icon}
                            </span>
                          )}
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.badge !== undefined && (
                          <Badge
                            variant={active ? 'primary' : 'outline'}
                            size="sm"
                            className="shrink-0"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    ),
                  })}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      <SkipToContentLink targetId="main-content" />

      {/* Topbar */}
      <header className="sticky top-0 z-30 h-16 border-b border-nexus-border bg-nexus-surface/95 backdrop-blur-sm">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls={drawerId}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-nexus-border bg-nexus-surface text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            {linkRenderer({
              href: homeHref,
              className:
                'rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary shrink-0',
              children: <BrandLogo subtitle={portalName} size="md" />,
            })}

            {portalBadge && (
              <Badge variant="primary" size="sm" className="hidden sm:inline-flex">
                {portalBadge}
              </Badge>
            )}
          </div>

          {topbarCenter && (
            <div className="hidden md:flex flex-1 max-w-md justify-center">{topbarCenter}</div>
          )}

          {topbarRight && <div className="flex items-center gap-2 shrink-0">{topbarRight}</div>}
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-nexus-border bg-nexus-surface">
          {sidebarHeader && (
            <div className="p-3 border-b border-nexus-border">{sidebarHeader}</div>
          )}
          {renderNavSections()}
          {sidebarFooter && (
            <div className="p-3 border-t border-nexus-border">{sidebarFooter}</div>
          )}
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              id={drawerId}
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${portalName} mobile navigation`}
              tabIndex={-1}
              className="relative z-50 w-72 max-w-[85vw] h-full bg-nexus-surface border-r border-nexus-border shadow-modal flex flex-col outline-none"
            >
              <div className="h-16 px-4 flex items-center justify-between border-b border-nexus-border shrink-0">
                <BrandLogo subtitle={portalName} size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              {sidebarHeader && (
                <div className="p-3 border-b border-nexus-border">{sidebarHeader}</div>
              )}
              {renderNavSections(() => setMobileMenuOpen(false))}
              {sidebarFooter && (
                <div className="p-3 border-t border-nexus-border">{sidebarFooter}</div>
              )}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main
          id="main-content"
          tabIndex={-1}
          className={cn('flex-1 min-w-0 outline-none', mainClassName ?? 'p-4 sm:p-6 lg:p-8')}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
