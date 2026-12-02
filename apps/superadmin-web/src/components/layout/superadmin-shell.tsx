'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Badge,
  BrandLogo,
  BreadcrumbItem,
  Breadcrumbs,
  CommandPalette,
  CommandPaletteItem,
  DropdownMenu,
  ThemeToggle,
  useFocusTrap,
} from '@aeo-nexus/ui';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import {
  ActivityIcon,
  AlertTriangleIcon,
  BellIcon,
  BriefcaseIcon,
  BuildingIcon,
  CreditCardIcon,
  FlagIcon,
  GlobeIcon,
  IconProps,
  LifeBuoyIcon,
  MenuIcon,
  SearchIcon,
  ServerIcon,
  ShieldIcon,
  SlidersIcon,
  SparklesIcon,
  UserCheckIcon,
  UsersIcon,
  XIcon,
} from '../common/superadmin-icons';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<IconProps>;
  badge?: string | number;
  badgeTone?: 'primary' | 'danger' | 'warning';
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface SuperAdminShellProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function SuperAdminShell({ children, breadcrumbs }: SuperAdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    unreadCount,
    escalatedTicketsCount,
    platformConfig,
    tenants,
    agencies,
    featureFlags,
  } = useSuperAdminPreview();

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const drawerRef = React.useRef<HTMLDivElement>(null);

  useFocusTrap({
    isOpen: mobileMenuOpen,
    containerRef: drawerRef,
    onClose: () => setMobileMenuOpen(false),
    closeOnEscape: true,
    lockBodyScroll: true,
  });

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navGroups: NavGroup[] = React.useMemo(
    () => [
      {
        title: 'Global Governance',
        items: [
          { label: 'Platform Overview', href: '/', icon: GlobeIcon },
          { label: 'Tenant Management', href: '/tenants', icon: BuildingIcon },
          { label: 'Global Users', href: '/users', icon: UsersIcon },
          { label: 'Agency Oversight', href: '/agencies', icon: BriefcaseIcon },
          { label: 'Studio Registry', href: '/studios', icon: SparklesIcon, badge: 28 },
          { label: 'Plans & Commercial', href: '/plans', icon: CreditCardIcon },
        ],
      },
      {
        title: 'Control & Infrastructure',
        items: [
          { label: 'Feature Flags', href: '/feature-flags', icon: FlagIcon },
          { label: 'Platform Config', href: '/configuration', icon: SlidersIcon },
          { label: 'Security & Access', href: '/security', icon: ShieldIcon },
          { label: 'System Health', href: '/health', icon: ServerIcon },
        ],
      },
      {
        title: 'Operations & Root Team',
        items: [
          {
            label: 'Support & Escalations',
            href: '/support',
            icon: LifeBuoyIcon,
            badge: escalatedTicketsCount > 0 ? escalatedTicketsCount : undefined,
            badgeTone: 'danger',
          },
          { label: 'Activity & Audit', href: '/activity', icon: ActivityIcon },
          { label: 'Superadmin Team', href: '/team', icon: UserCheckIcon },
          {
            label: 'Notifications',
            href: '/notifications',
            icon: BellIcon,
            badge: unreadCount > 0 ? unreadCount : undefined,
            badgeTone: 'warning',
          },
        ],
      },
    ],
    [escalatedTicketsCount, unreadCount],
  );

  const commandItems: CommandPaletteItem[] = React.useMemo(
    () => [
      { id: 'sa-overview', label: 'Platform Overview', group: 'Governance', route: '/' },
      { id: 'sa-tenants', label: 'Tenant Management', group: 'Governance', route: '/tenants' },
      { id: 'sa-users', label: 'Global User Management', group: 'Governance', route: '/users' },
      { id: 'sa-agencies', label: 'Agency Oversight', group: 'Governance', route: '/agencies' },
      { id: 'sa-studios', label: '28-Studio Platform Registry', group: 'Governance', route: '/studios' },
      { id: 'sa-plans', label: 'Plans & Commercial Config', group: 'Commercial', route: '/plans' },
      { id: 'sa-flags', label: 'Global Feature Flags & Rollouts', group: 'Control', route: '/feature-flags' },
      { id: 'sa-config', label: 'Platform Configuration', group: 'Control', route: '/configuration' },
      { id: 'sa-security', label: 'Security & Access Overview', group: 'Security', route: '/security' },
      { id: 'sa-health', label: 'System Health & Operations', group: 'Infrastructure', route: '/health' },
      { id: 'sa-support', label: 'Support & Escalations', group: 'Operations', route: '/support' },
      { id: 'sa-activity', label: 'Platform Activity & Audit', group: 'Operations', route: '/activity' },
      { id: 'sa-team', label: 'Superadmin Team', group: 'Root Team', route: '/team' },
      { id: 'sa-notif', label: 'Global Notifications', group: 'Operations', route: '/notifications' },
      { id: 'sa-login', label: 'Root Sign-In Preview', group: 'Auth Preview', route: '/login' },
      { id: 'sa-denied', label: 'Access Denied Preview', group: 'Auth Preview', route: '/access-denied' },
      { id: 'sa-expired', label: 'Session Expired Preview', group: 'Auth Preview', route: '/session-expired' },
      ...tenants.map((t) => ({
        id: `tenant-${t.id}`,
        label: t.name,
        description: `${t.segment} • ${t.planName} (${t.status})`,
        group: 'Tenants',
        route: `/tenants/${t.id}`,
      })),
      ...agencies.map((a) => ({
        id: `agency-${a.id}`,
        label: a.name,
        description: `${a.primaryContact} • ${a.region}`,
        group: 'Agencies',
        route: `/agencies/${a.id}`,
      })),
      ...featureFlags.map((f) => ({
        id: `flag-${f.id}`,
        label: f.name,
        description: `${f.key} • ${f.rolloutPct}%`,
        group: 'Feature Flags',
        route: '/feature-flags',
      })),
    ],
    [tenants, agencies, featureFlags],
  );

  const isRouteActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full justify-between gap-6">
      <nav aria-label="Superadmin Control Navigation" className="space-y-5">
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        active
                          ? 'bg-nexus-primary text-white font-semibold'
                          : 'text-nexus-text-secondary hover:bg-nexus-primary-muted hover:text-nexus-primary'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                            active
                              ? 'bg-white/20 text-white'
                              : item.badgeTone === 'danger'
                                ? 'bg-nexus-danger-muted text-nexus-danger-text'
                                : item.badgeTone === 'warning'
                                  ? 'bg-nexus-warning-muted text-nexus-warning-text'
                                  : 'bg-nexus-primary-muted text-nexus-primary'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-nexus-text">Tier-0 Root Plane</span>
          <Badge variant="primary" size="sm">
            Preview
          </Badge>
        </div>
        <p className="text-[11px] text-nexus-muted leading-snug">
          Distinct from Admin &amp; Agency portals. Local fixture state only — no backend mutations.
        </p>
      </div>
    </div>
  );

  const crumbItems: BreadcrumbItem[] = breadcrumbs
    ? [{ label: 'Superadmin', href: '/' }, ...breadcrumbs]
    : [{ label: 'Platform Overview' }];

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      {platformConfig.maintenanceModePreview && (
        <div
          role="status"
          className="bg-nexus-warning-muted border-b border-nexus-warning text-nexus-warning-text px-4 py-2 text-xs flex items-center justify-center gap-2"
        >
          <AlertTriangleIcon className="w-4 h-4 shrink-0" />
          <span className="font-medium">{platformConfig.maintenanceMessage}</span>
        </div>
      )}

      <header className="sticky top-0 z-40 h-16 border-b border-nexus-border bg-nexus-surface/95 backdrop-blur-sm px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open superadmin navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary shrink-0"
          >
            <BrandLogo subtitle="Superadmin Control" size="sm" />
          </Link>

          <Badge variant="primary" size="sm" className="hidden sm:inline-flex">
            Tier-0 Root Authority (Preview)
          </Badge>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-nexus-border bg-nexus-bg text-xs text-nexus-muted hover:border-nexus-primary hover:text-nexus-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <SearchIcon className="w-3.5 h-3.5" />
            <span>Jump to tenant, flag, studio...</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-nexus-surface border border-nexus-border text-nexus-muted">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/notifications"
            aria-label={`Global notifications (${unreadCount} unread)`}
            className="relative p-2 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <BellIcon className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-nexus-primary text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Link>

          <ThemeToggle />

          <DropdownMenu
            triggerLabel="Superadmin operator menu"
            trigger={
              <span className="flex items-center gap-2 pl-2 border-l border-nexus-border cursor-pointer">
                <span className="w-8 h-8 rounded-full bg-nexus-primary-muted border border-nexus-border text-nexus-primary font-bold text-xs flex items-center justify-center">
                  SC
                </span>
                <span className="hidden sm:block text-left">
                  <span className="block text-xs font-semibold text-nexus-text leading-tight">
                    Sora Chen
                  </span>
                  <span className="block text-[10px] text-nexus-muted">Root Superadmin Preview</span>
                </span>
              </span>
            }
            items={[
              {
                id: 'sa-menu-team',
                label: 'Superadmin Team & Roles',
                onSelect: () => router.push('/team'),
              },
              {
                id: 'sa-menu-security',
                label: 'Security & Access Overview',
                onSelect: () => router.push('/security'),
              },
              {
                id: 'sa-menu-login',
                label: 'Root Sign-In Preview',
                onSelect: () => router.push('/login'),
              },
              {
                id: 'sa-menu-denied',
                label: 'Preview Access Denied',
                onSelect: () => router.push('/access-denied'),
              },
              {
                id: 'sa-menu-expired',
                label: 'Preview Session Expired',
                onSelect: () => router.push('/session-expired'),
              },
            ]}
          />
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-nexus-border bg-nexus-surface p-4 overflow-y-auto">
          {renderSidebarContent()}
        </aside>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Superadmin Navigation">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div
              ref={drawerRef}
              className="relative w-72 max-w-[85vw] bg-nexus-surface border-r border-nexus-border h-full p-4 flex flex-col shadow-xl z-10 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-nexus-border">
                <BrandLogo subtitle="Superadmin Control" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close superadmin navigation menu"
                  className="p-1.5 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                >
                  <XIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1">{renderSidebarContent(() => setMobileMenuOpen(false))}</div>
            </div>
          </div>
        )}

        <main id="main-content" className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-5">
            <Breadcrumbs
              items={crumbItems}
              renderLink={({ href, className, 'aria-label': ariaLabel, children: linkChildren }) => (
                <Link href={href} className={className} aria-label={ariaLabel}>
                  {linkChildren}
                </Link>
              )}
            />
            {children}
          </div>
        </main>
      </div>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpen={() => setPaletteOpen(true)}
        onNavigate={(href) => {
          setPaletteOpen(false);
          router.push(href);
        }}
        extraItems={commandItems}
        placeholder="Search superadmin controls, tenants, feature flags, studios..."
      />
    </div>
  );
}
