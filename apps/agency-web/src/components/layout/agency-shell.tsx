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
import { useAgencyPreview } from '../../context/agency-preview-context';
import {
  ArchiveIcon,
  BarChartIcon,
  BellIcon,
  BriefcaseIcon,
  BuildingIcon,
  CheckSquareIcon,
  ClipboardCheckIcon,
  CloseIcon,
  CreditCardIcon,
  DashboardIcon,
  FileTextIcon,
  FolderIcon,
  LayersIcon,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  UsersIcon,
} from '../common/agency-icons';

interface AgencyNavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_OPERATIONS: AgencyNavItem[] = [
  { name: 'Agency Overview', href: '/', icon: DashboardIcon },
  { name: 'Clients', href: '/clients', icon: BuildingIcon },
  { name: 'Onboarding', href: '/onboarding', icon: ClipboardCheckIcon },
  { name: 'Workspaces', href: '/workspaces', icon: LayersIcon },
  { name: 'Projects', href: '/projects', icon: FolderIcon },
  { name: 'Tasks & Workload', href: '/tasks', icon: CheckSquareIcon },
];

const NAV_GROWTH: AgencyNavItem[] = [
  { name: 'AI Studios', href: '/studios', icon: SparklesIcon, badge: '28' },
  { name: 'Service Packages', href: '/services', icon: BriefcaseIcon },
  { name: 'Proposals & Decks', href: '/proposals', icon: FileTextIcon },
  { name: 'Reports & SLA', href: '/reports', icon: BarChartIcon },
  { name: 'Agency Assets', href: '/assets', icon: ArchiveIcon },
];

const NAV_ADMIN: AgencyNavItem[] = [
  { name: 'Notifications', href: '/notifications', icon: BellIcon },
  { name: 'Team & Roles', href: '/team', icon: UsersIcon },
  { name: 'Billing & Quotas', href: '/billing', icon: CreditCardIcon },
  { name: 'Agency Settings', href: '/settings', icon: SettingsIcon },
];

export interface AgencyShellProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function AgencyShell({ children, breadcrumbs }: AgencyShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    clients,
    selectedClientId,
    setSelectedClientId,
    unreadCount,
    agencyProfile,
  } = useAgencyPreview();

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

  const commandItems = React.useMemo<CommandPaletteItem[]>(() => {
    const pageCommands: CommandPaletteItem[] = [
      ...NAV_OPERATIONS,
      ...NAV_GROWTH,
      ...NAV_ADMIN,
    ].map((item) => ({
      id: `nav-${item.href}`,
      label: item.name,
      group: 'Agency Pages',
      route: item.href,
    }));

    const clientCommands: CommandPaletteItem[] = clients.map((c) => ({
      id: `client-${c.id}`,
      label: c.name,
      description: `${c.industry} • Lead: ${c.accountLead}`,
      group: 'Managed Clients',
      route: `/clients/${c.id}`,
    }));

    return [...pageCommands, ...clientCommands];
  }, [clients]);

  const renderClientSwitcher = (selectId: string) => (
    <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 space-y-1.5">
      <label
        htmlFor={selectId}
        className="block text-[10px] font-semibold uppercase tracking-wider text-nexus-muted"
      >
        Active Client Filter
      </label>
      <select
        id={selectId}
        value={selectedClientId}
        onChange={(e) => setSelectedClientId(e.target.value)}
        className="w-full rounded-lg border border-nexus-border bg-nexus-surface px-2.5 py-1.5 text-xs font-medium text-nexus-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
      >
        <option value="ALL">All Managed Clients ({clients.length})</option>
        {clients.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );

  const renderNavSection = (title: string, items: AgencyNavItem[]) => (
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
            : item.href === '/clients'
              ? String(clients.length)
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

  const selectedClient =
    selectedClientId === 'ALL' ? null : clients.find((c) => c.id === selectedClientId) ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-nexus-border bg-nexus-surface/95 backdrop-blur-sm px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open agency navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary shrink-0"
          >
            <BrandLogo subtitle="Agency Portal" size="sm" />
          </Link>

          <Badge variant="primary" size="sm" className="hidden xl:inline-flex">
            Frontend Preview
          </Badge>

          {selectedClient && (
            <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-nexus-border min-w-0">
              <Badge variant="outline" size="sm" className="truncate max-w-[180px]">
                Client: {selectedClient.name}
              </Badge>
              <button
                type="button"
                onClick={() => setSelectedClientId('ALL')}
                className="text-[11px] text-nexus-primary hover:underline rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open quick command palette"
            className="hidden sm:flex items-center gap-2.5 h-9 px-3 rounded-xl border border-nexus-border bg-nexus-bg hover:bg-nexus-surface-hover text-xs text-nexus-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <SearchIcon className="w-3.5 h-3.5" />
            <span>Search clients, studios, pages...</span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-nexus-surface border border-nexus-border text-nexus-muted">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/notifications"
            aria-label={`Agency notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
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
            triggerLabel="Agency account menu"
            trigger={
              <span className="flex items-center gap-2 pl-2 border-l border-nexus-border cursor-pointer">
                <Avatar name="Elena Vance" size="sm" />
                <span className="hidden md:block text-left">
                  <span className="block text-xs font-semibold text-nexus-text leading-tight">
                    Elena Vance
                  </span>
                  <span className="block text-[10px] text-nexus-muted leading-tight truncate max-w-[130px]">
                    {agencyProfile.agencyName}
                  </span>
                </span>
              </span>
            }
            items={[
              { id: 'overview', label: 'Agency Overview', onSelect: () => router.push('/') },
              { id: 'clients', label: 'Client Directory', onSelect: () => router.push('/clients') },
              { id: 'team', label: 'Team & Assignments', onSelect: () => router.push('/team') },
              { id: 'billing', label: 'Billing & Quotas', onSelect: () => router.push('/billing') },
              { id: 'settings', label: 'Agency Settings', onSelect: () => router.push('/settings') },
              { id: 'login', label: 'Partner Sign-In Preview', onSelect: () => router.push('/login') },
            ]}
          />
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Agency portal navigation"
          className="hidden lg:flex flex-col w-64 shrink-0 border-r border-nexus-border bg-nexus-surface p-4 justify-between gap-5 overflow-y-auto"
        >
          <div className="space-y-5">
            {renderClientSwitcher('desktop-client-switcher')}
            {renderNavSection('Client Operations', NAV_OPERATIONS)}
            <div className="pt-3 border-t border-nexus-border">
              {renderNavSection('Delivery & Growth', NAV_GROWTH)}
            </div>
            <div className="pt-3 border-t border-nexus-border">
              {renderNavSection('Agency Admin', NAV_ADMIN)}
            </div>
          </div>

          <div className="rounded-xl border border-nexus-border bg-nexus-bg p-3 space-y-1">
            <p className="text-xs font-semibold text-nexus-text truncate">
              {agencyProfile.agencyName}
            </p>
            <p className="text-[11px] text-nexus-muted leading-snug">
              Local preview data only. Live tenant APIs connect in backend stages.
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
              aria-label="Agency navigation menu"
              tabIndex={-1}
              className="relative z-10 w-72 max-w-[85vw] h-full bg-nexus-surface border-r border-nexus-border p-4 flex flex-col gap-5 overflow-y-auto shadow-modal outline-none"
            >
              <div className="flex items-center justify-between pb-3 border-b border-nexus-border">
                <BrandLogo subtitle="Agency Portal" size="sm" />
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

              {renderClientSwitcher('mobile-client-switcher')}
              {renderNavSection('Client Operations', NAV_OPERATIONS)}
              <div className="pt-3 border-t border-nexus-border">
                {renderNavSection('Delivery & Growth', NAV_GROWTH)}
              </div>
              <div className="pt-3 border-t border-nexus-border">
                {renderNavSection('Agency Admin', NAV_ADMIN)}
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
                items={[{ label: 'Agency', href: '/' }, ...breadcrumbs]}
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
        extraItems={commandItems}
        placeholder="Jump to a client, agency page, or AI studio..."
      />
    </div>
  );
}
