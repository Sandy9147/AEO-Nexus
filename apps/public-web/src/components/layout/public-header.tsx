'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Badge,
  BrandLogo,
  ThemeToggle,
  buttonVariants,
  cn,
  useFocusTrap,
} from '@aeo-nexus/ui';

interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

const PLATFORM_ITEMS: NavDropdownItem[] = [
  {
    label: 'Platform Overview',
    description: 'Architecture, lifecycle, and multi-portal design.',
    href: '/platform',
  },
  {
    label: 'Core Features',
    description: 'Workspaces, knowledge, projects, and AI studios.',
    href: '/features',
  },
  {
    label: 'Why AEO Nexus',
    description: 'How unified context replaces fragmented tools.',
    href: '/why-aeo-nexus',
  },
  {
    label: 'Security Overview',
    description: 'Role governance, isolation, and honest status.',
    href: '/security',
  },
];

const SOLUTION_ITEMS: NavDropdownItem[] = [
  {
    label: 'All Solutions',
    description: 'Explore capability and industry blueprints.',
    href: '/solutions',
  },
  {
    label: 'AI Agents',
    description: 'Governed agents with traces and approvals.',
    href: '/solutions/ai-agents',
  },
  {
    label: 'AI Workflows',
    description: 'Structured trigger-to-action automation.',
    href: '/solutions/ai-workflows',
  },
  {
    label: 'Business Automation',
    description: 'Projects, CRM, catalogs, and role controls.',
    href: '/solutions/business-automation',
  },
  {
    label: 'Content & Marketing',
    description: 'Editorial, campaigns, social, and websites.',
    href: '/solutions/content-and-marketing',
  },
  {
    label: 'Research & Productivity',
    description: 'Verified dossiers, analytics, and daily focus.',
    href: '/solutions/research-and-productivity',
  },
  {
    label: 'SEO & AEO Intelligence',
    description: 'Visibility for search and AI answer engines.',
    href: '/solutions/seo-and-aeo',
  },
  {
    label: 'Agency Partner OS',
    description: 'Multi-client workspace operations for agencies.',
    href: '/agency',
  },
];

const RESOURCE_ITEMS: NavDropdownItem[] = [
  {
    label: 'Resources Hub',
    description: 'Guides, sample insights, and architecture notes.',
    href: '/resources',
  },
  {
    label: 'Documentation',
    description: 'Getting started, 28-studio spec, and roles.',
    href: '/docs',
  },
  {
    label: 'Sample Insights & Blog',
    description: 'Clearly labeled sample platform articles.',
    href: '/blog',
  },
  {
    label: 'FAQ',
    description: 'Answers on studios, credits, and roadmap.',
    href: '/faq',
  },
  {
    label: 'Help & Support',
    description: 'Support guidance and team contact channels.',
    href: '/support',
  },
];

type DropdownKey = 'platform' | 'solutions' | 'resources' | null;

function ChevronDownIcon({ rotated }: { rotated?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={cn('w-3.5 h-3.5 transition-transform duration-150', rotated && 'rotate-180')}
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PublicHeader() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = React.useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<DropdownKey>(null);
  const navRef = React.useRef<HTMLDivElement>(null);
  const mobileDrawerRef = React.useRef<HTMLDivElement>(null);
  const mobileDrawerId = React.useId();

  // Close desktop dropdowns on outside click or Escape
  React.useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  // Close menus on navigation
  React.useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useFocusTrap({
    isOpen: mobileOpen,
    containerRef: mobileDrawerRef,
    onClose: () => setMobileOpen(false),
    closeOnEscape: true,
    lockBodyScroll: true,
  });

  const isPlatformActive =
    pathname === '/platform' ||
    pathname === '/features' ||
    pathname === '/why-aeo-nexus' ||
    pathname === '/security';
  const isSolutionsActive = pathname.startsWith('/solutions') || pathname === '/agency';
  const isStudiosActive = pathname.startsWith('/studios') || pathname.startsWith('/apps');
  const isPricingActive = pathname === '/pricing';
  const isResourcesActive =
    pathname.startsWith('/resources') ||
    pathname.startsWith('/blog') ||
    pathname === '/docs' ||
    pathname === '/faq' ||
    pathname === '/support';

  const renderDesktopDropdown = (
    key: Exclude<DropdownKey, null>,
    label: string,
    isActive: boolean,
    items: NavDropdownItem[],
    wide = false,
  ) => {
    const isOpen = openDropdown === key;
    const menuId = `public-nav-menu-${key}`;

    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-haspopup="true"
          onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && !isOpen) {
              e.preventDefault();
              setOpenDropdown(key);
            }
          }}
          className={cn(
            'inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer',
            isActive || isOpen
              ? 'text-nexus-primary bg-nexus-light-teal font-semibold'
              : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover',
          )}
        >
          <span>{label}</span>
          <ChevronDownIcon rotated={isOpen} />
        </button>

        {isOpen && (
          <div
            id={menuId}
            className={cn(
              'absolute left-0 top-full mt-2 rounded-2xl border border-nexus-border bg-nexus-surface p-2 shadow-dropdown z-50',
              wide ? 'w-[34rem] grid grid-cols-2 gap-1' : 'w-72 space-y-0.5',
            )}
          >
            {items.map((item) => {
              const itemActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={itemActive ? 'page' : undefined}
                  onClick={() => setOpenDropdown(null)}
                  className={cn(
                    'block rounded-xl p-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    itemActive
                      ? 'bg-nexus-light-teal text-nexus-primary'
                      : 'hover:bg-nexus-surface-hover',
                  )}
                >
                  <span
                    className={cn(
                      'block text-xs font-semibold',
                      itemActive ? 'text-nexus-primary' : 'text-nexus-text',
                    )}
                  >
                    {item.label}
                  </span>
                  <span className="block text-[11px] text-nexus-muted mt-0.5 leading-snug">
                    {item.description}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-nexus-border bg-nexus-surface/95 backdrop-blur-sm">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          href="/"
          aria-current={pathname === '/' ? 'page' : undefined}
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary shrink-0"
        >
          <BrandLogo subtitle="AI Business OS" size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {renderDesktopDropdown('platform', 'Platform', isPlatformActive, PLATFORM_ITEMS)}

          <Link
            href="/studios"
            aria-current={isStudiosActive ? 'page' : undefined}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
              isStudiosActive
                ? 'text-nexus-primary bg-nexus-light-teal font-semibold'
                : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover',
            )}
          >
            <span>AI Studios</span>
            <Badge variant="primary" size="sm">
              28
            </Badge>
          </Link>

          {renderDesktopDropdown('solutions', 'Solutions', isSolutionsActive, SOLUTION_ITEMS, true)}

          <Link
            href="/pricing"
            aria-current={isPricingActive ? 'page' : undefined}
            className={cn(
              'rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
              isPricingActive
                ? 'text-nexus-primary bg-nexus-light-teal font-semibold'
                : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover',
            )}
          >
            Pricing
          </Link>

          {renderDesktopDropdown('resources', 'Resources', isResourcesActive, RESOURCE_ITEMS)}
        </nav>

        {/* Desktop CTAs & Theme Toggle */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <Link href="/login" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Sign In
          </Link>
          <Link href="/register" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
            Get Started
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="sm:hidden">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls={mobileDrawerId}
            className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-nexus-border bg-nexus-surface text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            id={mobileDrawerId}
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            className="relative z-50 w-80 max-w-[90vw] h-full bg-nexus-surface border-l border-nexus-border shadow-modal flex flex-col outline-none"
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-nexus-border shrink-0">
              <BrandLogo subtitle="AI Business OS" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex-1 overflow-y-auto p-4 space-y-2">
              <Link
                href="/"
                aria-current={pathname === '/' ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  pathname === '/'
                    ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                    : 'text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                Home
              </Link>

              <Link
                href="/studios"
                aria-current={isStudiosActive ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isStudiosActive
                    ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                    : 'text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                <span>AI Studios Directory</span>
                <Badge variant="primary" size="sm">
                  28
                </Badge>
              </Link>

              {(
                [
                  ['platform', 'Platform', PLATFORM_ITEMS],
                  ['solutions', 'Solutions', SOLUTION_ITEMS],
                  ['resources', 'Resources', RESOURCE_ITEMS],
                ] as const
              ).map(([key, label, items]) => {
                const expanded = mobileSection === key;
                return (
                  <div key={key} className="rounded-xl border border-nexus-border bg-nexus-bg/60">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileSection((prev) => (prev === key ? null : key))}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-nexus-text cursor-pointer"
                    >
                      <span>{label}</span>
                      <ChevronDownIcon rotated={expanded} />
                    </button>
                    {expanded && (
                      <div className="px-2 pb-2 space-y-0.5">
                        {items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-current={pathname === item.href ? 'page' : undefined}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              'block rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                              pathname === item.href
                                ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                                : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface',
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <Link
                href="/pricing"
                aria-current={isPricingActive ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isPricingActive
                    ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                    : 'text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                Pricing
              </Link>

              <Link
                href="/about"
                aria-current={pathname === '/about' ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  pathname === '/about'
                    ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                    : 'text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                About AEO Nexus
              </Link>

              <Link
                href="/contact"
                aria-current={pathname === '/contact' ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  pathname === '/contact'
                    ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                    : 'text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                Contact
              </Link>
            </nav>

            <div className="p-4 border-t border-nexus-border space-y-2.5 shrink-0 bg-nexus-bg">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className={buttonVariants({ variant: 'outline', size: 'md', className: 'w-full' })}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className={buttonVariants({ variant: 'primary', size: 'md', className: 'w-full' })}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
