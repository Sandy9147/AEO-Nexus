'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Avatar,
  Badge,
  BrandLogo,
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  CommandPalette,
  CommandPaletteItem,
  DropdownMenu,
  ThemeToggle,
  cn,
  useFocusTrap,
} from '@aeo-nexus/ui';
import { useAdminPreview } from '../../context/admin-preview-context';
import {
  ActivityIcon,
  BellIcon,
  BuildingIcon,
  CloseIcon,
  CreditCardIcon,
  DashboardIcon,
  FileTextIcon,
  FolderIcon,
  LifeBuoyIcon,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
  ShieldIcon,
  SparklesIcon,
  UsersIcon,
} from '../common/admin-icons';

interface AdminNavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_OPERATIONS: AdminNavItem[] = [
  { name: 'Admin Dashboard', href: '/', icon: DashboardIcon },
  { name: 'Customers', href: '/customers', icon: UsersIcon },
  { name: 'Agencies', href: '/agencies', icon: BuildingIcon },
  { name: 'Projects', href: '/projects', icon: FolderIcon },
  { name: 'Studios Catalog', href: '/studios', icon: SparklesIcon, badge: '28' },
];

const NAV_PLATFORM: AdminNavItem[] = [
  { name: 'Subscriptions', href: '/subscriptions', icon: CreditCardIcon },
  { name: 'Content & Resources', href: '/content', icon: FileTextIcon },
  { name: 'Support Tickets', href: '/support', icon: LifeBuoyIcon },
  { name: 'Activity & Audit', href: '/activity', icon: ActivityIcon },
];

const NAV_GOVERNANCE: AdminNavItem[] = [
  { name: 'Admin Team', href: '/team', icon: ShieldIcon },
  { name: 'Notifications', href: '/notifications', icon: BellIcon },
  { name: 'System Settings', href: '/settings', icon: SettingsIcon },
];

export interface AdminShellProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function AdminShell({ children, breadcrumbs }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    customers,
    agencies,
    tickets,
    unreadCount,
    systemSettings,
    featureFlags,
  } = useAdminPreview();

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const mobileDrawerRef = React.useRef<HTMLDivElement>(null);
  const mobileCloseRef = React.useRef<HTMLButtonElement>(null);

  useFocusTrap({
    isOpen: mobileOpen,
    containerRef: mobileDrawerRef,
    onClose: () => setMobileOpen(false),
    closeOnEscape: true,
    initialFocusRef: mobileCloseRef,
    lockBodyScroll: true,
  });

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openTicketCount = tickets.filter((t) => t.status !== 'RESOLVED').length;

  const extraCommandItems = React.useMemo<CommandPaletteItem[]>(() => {
    const navCmds: CommandPaletteItem[] = [
      ...NAV_OPERATIONS,
      ...NAV_PLATFORM,
      ...NAV_GOVERNANCE,
    ].map((item) => ({
      id: `admin-nav-${item.href}`,
      label: item.name,
      group: 'Admin Pages',
      route: item.href,
    }));

    const custCmds: CommandPaletteItem[] = customers.map((c) => ({
      id: `cust-${c.id}`,
      label: c.organization,
      description: `${c.name} • ${c.accountType} (${c.status})`,
      group: 'Customers',
      route: `/customers/${c.id}`,
    }));

    const agCmds: CommandPaletteItem[] = agencies.map((a) => ({
      id: `ag-${a.id}`,
      label: a.name,
      description: `${a.primaryContact} • ${a.verificationLabel}`,
      group: 'Agencies',
      route: `/agencies/${a.id}`,
    }));

    return [...navCmds, ...custCmds, ...agCmds];
  }, [customers, agencies]);

  const renderSection = (title: string, items: AdminNavItem[]) => (
    <div className="space-y-1">
      <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-nexus-muted mb-1.5">
        {title}
      </p>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const dynamicBadge =
          item.href === '/notifications' && unreadCount > 0
            ? String(unreadCount)
            : item.href === '/support' && openTicketCount > 0
              ? String(openTicketCount)
              : item.badge;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={cn(
              'flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
              isActive
                ? 'bg-nexus-primary text-nexus-primary-fg font-semibold shadow-sm'
                : 'text-nexus-text-secondary hover:bg-nexus-surface-hover hover:text-nexus-text',
            )}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.name}</span>
            </span>
            {dynamicBadge && (
              <span
                className={cn(
                  'text-[10px] px-1.5 py-0.5 rounded-full font-semibold tabular-nums',
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-nexus-light-teal text-nexus-primary',
                )}
              >
                {dynamicBadge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      {featureFlags.strictMaintenanceBanner && (
        <div
          role="status"
          className="bg-nexus-warning-muted border-b border-nexus-warning/30 px-4 py-2 text-center text-xs font-medium text-nexus-warning-text"
        >
          {systemSettings.maintenanceNoticeBanner ||
            'Scheduled maintenance banner preview is enabled (local UI preview only).'}
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 h-16 border-b border-nexus-border bg-nexus-surface/95 backdrop-blur-sm px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary shrink-0"
          >
            <BrandLogo subtitle="Admin Portal" size="sm" />
          </Link>

          <Badge variant="primary" size="sm" className="hidden xl:inline-flex">
            Frontend Preview
          </Badge>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open admin command search"
            className="hidden sm:flex items-center gap-2.5 h-9 px-3 rounded-xl border border-nexus-border bg-nexus-bg hover:bg-nexus-surface-hover text-xs text-nexus-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <SearchIcon className="w-3.5 h-3.5" />
            <span>Search customers, agencies, studios...</span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-nexus-surface border border-nexus-border text-nexus-muted">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/notifications"
            aria-label={`Admin notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
            className="relative p-2 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <BellIcon className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-nexus-primary text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </Link>

          <ThemeToggle />

          <DropdownMenu
            align="right"
            triggerLabel="Admin operator menu"
            trigger={
              <span className="flex items-center gap-2 pl-2 border-l border-nexus-border cursor-pointer">
                <Avatar name="Daniel Park" size="sm" />
                <span className="hidden md:block text-left">
                  <span className="block text-xs font-semibold text-nexus-text leading-tight">
                    Daniel Park
                  </span>
                  <span className="block text-[10px] text-nexus-muted leading-tight">
                    Platform Admin (Preview)
                  </span>
                </span>
              </span>
            }
            items={[
              { id: 'dash', label: 'Admin Dashboard', onSelect: () => router.push('/') },
              { id: 'team', label: 'Admin Team & Roles', onSelect: () => router.push('/team') },
              { id: 'settings', label: 'System Settings', onSelect: () => router.push('/settings') },
              { id: 'login', label: 'Staff Sign-In Preview', onSelect: () => router.push('/login') },
              { id: 'denied', label: 'Access Denied Preview', onSelect: () => router.push('/access-denied') },
              { id: 'expired', label: 'Session Expired Preview', onSelect: () => router.push('/session-expired') },
            ]}
          />
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Admin portal navigation"
          className="hidden lg:flex flex-col w-64 shrink-0 border-r border-nexus-border bg-nexus-surface p-4 justify-between gap-5 overflow-y-auto"
        >
          <div className="space-y-5">
            {renderSection('Tenant Operations', NAV_OPERATIONS)}
            <div className="pt-3 border-t border-nexus-border">
              {renderSection('Platform & Support', NAV_PLATFORM)}
            </div>
            <div className="pt-3 border-t border-nexus-border">
              {renderSection('Governance', NAV_GOVERNANCE)}
            </div>
          </div>

          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 space-y-1">
            <p className="text-xs font-semibold text-nexus-text">Governance Plane</p>
            <p className="text-[11px] text-nexus-muted leading-snug">
              Isolated from customer private data. Local fixture preview only.
            </p>
          </div>
        </aside>

        {/* Mobile Focus-Trapped Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div
              ref={mobileDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Admin navigation menu"
              tabIndex={-1}
              className="relative z-10 w-72 max-w-[85vw] h-full bg-nexus-surface border-r border-nexus-border p-4 flex flex-col gap-5 overflow-y-auto shadow-modal outline-none"
            >
              <div className="flex items-center justify-between pb-3 border-b border-nexus-border">
                <BrandLogo subtitle="Admin Portal" size="sm" />
                <Button
                  ref={mobileCloseRef}
                  variant="ghost"
                  size="icon"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <CloseIcon className="w-4 h-4" />
                </Button>
              </div>

              {renderSection('Tenant Operations', NAV_OPERATIONS)}
              <div className="pt-3 border-t border-nexus-border">
                {renderSection('Platform & Support', NAV_PLATFORM)}
              </div>
              <div className="pt-3 border-t border-nexus-border">
                {renderSection('Governance', NAV_GOVERNANCE)}
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 lg:p-8 outline-none"
        >
          <div className="max-w-7xl mx-auto space-y-5">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <Breadcrumbs
                items={[{ label: 'Admin', href: '/' }, ...breadcrumbs]}
                renderLink={({ href, className, 'aria-label': ariaLabel, children: linkChildren }) => (
                  <Link href={href} className={className} aria-label={ariaLabel}>
                    {linkChildren}
                  </Link>
                )}
              />
            )}
            {children}
          </div>
        </main>
      </div>

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpen={() => setCommandOpen(true)}
        onNavigate={(route) => router.push(route)}
        extraItems={extraCommandItems}
        placeholder="Jump to a customer, agency, admin page, or AI studio..."
      />
    </div>
  );
}
