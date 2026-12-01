'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  CreditCard,
  FolderArchive,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  LogIn,
  Menu,
  Search,
  Settings,
  Sparkles,
  User,
  Users,
  Workflow,
  X,
} from 'lucide-react';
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
  Modal,
  ThemeToggle,
  cn,
  useFocusTrap,
} from '@aeo-nexus/ui';
import { useCustomerPreview } from '../../context/customer-preview-context';

interface CustomerNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

const WORKSPACE_NAV: CustomerNavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'AI Studios', href: '/studios', icon: Sparkles, badge: '28' },
  { label: 'Projects', href: '/projects', icon: FolderKanban },
  { label: 'Workflows', href: '/workflows', icon: Workflow },
  { label: 'Assets Library', href: '/assets', icon: FolderArchive },
  { label: 'Knowledge Base', href: '/knowledge', icon: BookOpen },
];

const ACCOUNT_NAV: CustomerNavItem[] = [
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Credits & Billing', href: '/billing', icon: CreditCard },
  { label: 'Team & Members', href: '/team', icon: Users },
  { label: 'Profile', href: '/profile', icon: User },
  { label: 'Settings', href: '/settings', icon: Settings },
];

const COMMAND_PALETTE_PAGES: CommandPaletteItem[] = [
  { id: 'cmd-dashboard', label: 'Dashboard', description: 'Workspace overview & quick actions', group: 'Workspace', route: '/dashboard', iconName: 'Briefcase' },
  { id: 'cmd-studios', label: 'AI Studios Directory', description: 'Explore all 28 canonical AI studios', group: 'Workspace', route: '/studios', iconName: 'Sparkles' },
  { id: 'cmd-projects', label: 'Projects', description: 'Manage workspace projects & tasks', group: 'Workspace', route: '/projects', iconName: 'Kanban' },
  { id: 'cmd-workflows', label: 'Workflows', description: 'Visual workflow editor & sample runs', group: 'Workspace', route: '/workflows', iconName: 'Zap' },
  { id: 'cmd-assets', label: 'Assets & Media Library', description: 'Browse folders, files & upload preview', group: 'Workspace', route: '/assets', iconName: 'Image' },
  { id: 'cmd-knowledge', label: 'Knowledge Base', description: 'Markdown docs & workspace playbooks', group: 'Workspace', route: '/knowledge', iconName: 'BookOpen' },
  { id: 'cmd-notifications', label: 'Notifications & Activity', description: 'Workspace alerts & activity stream', group: 'Account', route: '/notifications', iconName: 'Mail' },
  { id: 'cmd-billing', label: 'Credits & Billing', description: 'Illustrative usage, plans & credit model', group: 'Account', route: '/billing', iconName: 'BarChart2' },
  { id: 'cmd-team', label: 'Team & Members', description: 'Workspace role matrix & invite preview', group: 'Account', route: '/team', iconName: 'Briefcase' },
  { id: 'cmd-profile', label: 'Personal Profile', description: 'Profile details, appearance & account preview', group: 'Account', route: '/profile', iconName: 'MessageSquare' },
  { id: 'cmd-settings', label: 'Workspace Settings', description: 'Workspace profile, notifications & security UI', group: 'Account', route: '/settings', iconName: 'Puzzle' },
  { id: 'cmd-workspaces', label: 'Switch Workspace', description: 'View all preview workspaces', group: 'Account', route: '/workspaces', iconName: 'Globe' },
  { id: 'cmd-onboarding', label: 'Onboarding Preview', description: 'Guided workspace setup preview', group: 'Preview', route: '/onboarding', iconName: 'Compass' },
];

export interface CustomerShellProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  fullBleed?: boolean;
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === '/dashboard') return pathname === '/dashboard';
  if (href === '/assets') return pathname === '/assets' || (pathname.startsWith('/assets/') && !pathname.startsWith('/assets/knowledge'));
  if (href === '/knowledge') return pathname.startsWith('/knowledge') || pathname.startsWith('/assets/knowledge');
  if (href === '/workflows') return pathname.startsWith('/workflows') || pathname === '/automate';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CustomerShell({ children, breadcrumbs, fullBleed = false }: CustomerShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    workspaces,
    activeWorkspace,
    switchWorkspace,
    unreadCount,
    profile,
  } = useCustomerPreview();

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [workspacePickerOpen, setWorkspacePickerOpen] = React.useState(false);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [helpOpen, setHelpOpen] = React.useState(false);

  const drawerRef = React.useRef<HTMLDivElement>(null);
  const wsMenuRef = React.useRef<HTMLDivElement>(null);
  const drawerId = React.useId();

  useFocusTrap({
    isOpen: mobileOpen,
    containerRef: drawerRef,
    onClose: () => setMobileOpen(false),
    closeOnEscape: true,
    lockBodyScroll: true,
  });

  React.useEffect(() => {
    setMobileOpen(false);
    setWorkspacePickerOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!workspacePickerOpen) return;
    const onDown = (e: MouseEvent) => {
      if (wsMenuRef.current && !wsMenuRef.current.contains(e.target as Node)) {
        setWorkspacePickerOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWorkspacePickerOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [workspacePickerOpen]);

  const fullName = `${profile.firstName} ${profile.lastName}`.trim();

  const renderWorkspaceSwitcher = (closeDrawer?: () => void) => (
    <div ref={wsMenuRef} className="relative">
      <button
        type="button"
        aria-expanded={workspacePickerOpen}
        aria-haspopup="listbox"
        aria-label="Select active workspace"
        onClick={() => setWorkspacePickerOpen((prev) => !prev)}
        className="w-full rounded-xl border border-nexus-border bg-nexus-bg hover:bg-nexus-surface-hover px-3 py-2.5 flex items-center justify-between gap-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-7 h-7 rounded-lg bg-nexus-mint text-nexus-primary flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Building2 className="w-4 h-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-nexus-text truncate">
              {activeWorkspace.name}
            </span>
            <span className="block text-[10px] text-nexus-muted truncate">
              {activeWorkspace.planLabel}
            </span>
          </span>
        </span>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-nexus-muted shrink-0 transition-transform',
            workspacePickerOpen && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      {workspacePickerOpen && (
        <div
          role="listbox"
          aria-label="Preview workspaces"
          className="absolute left-0 right-0 mt-1.5 z-40 rounded-xl border border-nexus-border bg-nexus-surface p-1.5 shadow-dropdown space-y-0.5"
        >
          {workspaces.map((ws) => {
            const selected = ws.id === activeWorkspace.id;
            return (
              <button
                key={ws.id}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  switchWorkspace(ws.id);
                  setWorkspacePickerOpen(false);
                  closeDrawer?.();
                }}
                className={cn(
                  'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer',
                  selected
                    ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                    : 'text-nexus-text hover:bg-nexus-surface-hover',
                )}
              >
                <span className="truncate">{ws.name}</span>
                {selected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
          <div className="pt-1 mt-1 border-t border-nexus-border">
            <Link
              href="/workspaces"
              onClick={() => {
                setWorkspacePickerOpen(false);
                closeDrawer?.();
              }}
              className="block rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-nexus-primary hover:bg-nexus-light-teal transition-colors"
            >
              Manage all workspaces →
            </Link>
          </div>
        </div>
      )}
    </div>
  );

  const renderSidebarNav = (closeDrawer?: () => void) => (
    <nav aria-label="Customer workspace navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
      <div className="space-y-1">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
          Workspace
        </p>
        <ul className="space-y-0.5">
          {WORKSPACE_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={closeDrawer}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    active
                      ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                      : 'text-nexus-muted hover:bg-nexus-surface-hover hover:text-nexus-text',
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <Badge variant={active ? 'primary' : 'outline'} size="sm">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="space-y-1">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-nexus-muted">
          Account & Governance
        </p>
        <ul className="space-y-0.5">
          {ACCOUNT_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            const badgeVal =
              item.href === '/notifications' && unreadCount > 0 ? unreadCount : item.badge;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={closeDrawer}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    active
                      ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                      : 'text-nexus-muted hover:bg-nexus-surface-hover hover:text-nexus-text',
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {badgeVal !== undefined && (
                    <Badge variant={item.href === '/notifications' ? 'primary' : 'outline'} size="sm">
                      {badgeVal}
                    </Badge>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );

  const renderSidebarFooter = (closeDrawer?: () => void) => (
    <div className="p-3 border-t border-nexus-border space-y-2">
      <div className="rounded-xl border border-nexus-secondary bg-nexus-light-teal/60 px-3 py-2.5 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-nexus-primary">Frontend Preview</span>
          <Badge variant="primary" size="sm">
            Local
          </Badge>
        </div>
        <p className="text-[11px] text-nexus-muted leading-snug">
          Isolated local preview data. Backend APIs connect in a later stage.
        </p>
      </div>
      <div className="flex items-center justify-between gap-1">
        <Link
          href="/onboarding"
          onClick={closeDrawer}
          className="text-xs font-medium text-nexus-muted hover:text-nexus-primary px-2 py-1 rounded-lg transition-colors"
        >
          Onboarding
        </Link>
        <button
          type="button"
          onClick={() => {
            closeDrawer?.();
            setHelpOpen(true);
          }}
          className="inline-flex items-center gap-1 text-xs font-medium text-nexus-muted hover:text-nexus-primary px-2 py-1 rounded-lg transition-colors cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Help</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-16 border-b border-nexus-border bg-nexus-surface/95 backdrop-blur-sm">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-3">
          {/* Left: Hamburger + Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle workspace navigation"
              aria-expanded={mobileOpen}
              aria-controls={drawerId}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-nexus-border bg-nexus-surface text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <Link
              href="/dashboard"
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary shrink-0"
            >
              <BrandLogo subtitle="Customer Workspace" size="md" />
            </Link>
          </div>

          {/* Center: Global Search / Command Palette Trigger */}
          <div className="hidden md:flex flex-1 max-w-md justify-center">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open global workspace search (Cmd+K)"
              className="w-full h-9 rounded-xl border border-nexus-border bg-nexus-bg hover:bg-nexus-surface-hover px-3 flex items-center justify-between gap-2 text-xs text-nexus-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="w-3.5 h-3.5 text-nexus-primary shrink-0" aria-hidden="true" />
                <span className="truncate">Search 28 studios, projects, or pages...</span>
              </span>
              <kbd className="rounded border border-nexus-border bg-nexus-surface px-1.5 py-0.5 text-[10px] font-mono text-nexus-muted shrink-0">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right: Mobile Search + Theme + Notifications + Profile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Search workspace"
              className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-nexus-border bg-nexus-surface text-nexus-muted hover:text-nexus-primary hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <ThemeToggle />

            <Link
              href="/notifications"
              aria-label={
                unreadCount > 0
                  ? `Notifications (${unreadCount} unread)`
                  : 'Notifications'
              }
              className="relative inline-flex items-center justify-center h-9 w-9 rounded-lg border border-nexus-border bg-nexus-surface text-nexus-muted hover:text-nexus-primary hover:bg-nexus-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-nexus-primary text-nexus-primary-fg text-[10px] font-bold flex items-center justify-center"
                >
                  {unreadCount}
                </span>
              )}
            </Link>

            <DropdownMenu
              triggerLabel="Open account menu"
              trigger={
                <span className="inline-flex items-center gap-2 rounded-xl border border-nexus-border bg-nexus-surface hover:bg-nexus-surface-hover pl-1.5 pr-2.5 py-1 transition-colors">
                  <Avatar name={fullName} size="sm" />
                  <span className="hidden sm:flex flex-col text-left leading-tight">
                    <span className="text-xs font-semibold text-nexus-text">{fullName}</span>
                    <span className="text-[10px] text-nexus-muted">Preview Profile</span>
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-nexus-muted hidden sm:block" aria-hidden="true" />
                </span>
              }
              items={[
                {
                  id: 'menu-profile',
                  label: 'Personal Profile',
                  icon: <User className="w-4 h-4" />,
                  onSelect: () => router.push('/profile'),
                },
                {
                  id: 'menu-settings',
                  label: 'Workspace Settings',
                  icon: <Settings className="w-4 h-4" />,
                  onSelect: () => router.push('/settings'),
                },
                {
                  id: 'menu-workspaces',
                  label: 'Switch Workspace',
                  icon: <Building2 className="w-4 h-4" />,
                  onSelect: () => router.push('/workspaces'),
                },
                {
                  id: 'menu-auth-preview',
                  label: 'Sign In Preview Screen',
                  icon: <LogIn className="w-4 h-4" />,
                  onSelect: () => router.push('/login'),
                },
              ]}
            />
          </div>
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-nexus-border bg-nexus-surface">
          <div className="p-3 border-b border-nexus-border">{renderWorkspaceSwitcher()}</div>
          {renderSidebarNav()}
          {renderSidebarFooter()}
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div
              id={drawerId}
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Customer workspace mobile navigation"
              tabIndex={-1}
              className="relative z-50 w-72 max-w-[88vw] h-full bg-nexus-surface border-r border-nexus-border shadow-modal flex flex-col outline-none"
            >
              <div className="h-16 px-4 flex items-center justify-between border-b border-nexus-border shrink-0">
                <BrandLogo subtitle="Customer Workspace" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close workspace navigation"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-3 border-b border-nexus-border">
                {renderWorkspaceSwitcher(() => setMobileOpen(false))}
              </div>
              {renderSidebarNav(() => setMobileOpen(false))}
              {renderSidebarFooter(() => setMobileOpen(false))}
            </div>
          </div>
        )}

        {/* Main Workspace Content */}
        <main
          id="main-content"
          tabIndex={-1}
          className={cn(
            'flex-1 min-w-0 outline-none',
            fullBleed ? 'p-0' : 'p-4 sm:p-6 lg:p-8',
          )}
        >
          {breadcrumbs && breadcrumbs.length > 0 && !fullBleed && (
            <div className="max-w-7xl mx-auto mb-4">
              <Breadcrumbs
                homeHref="/dashboard"
                homeLabel="Dashboard"
                items={breadcrumbs}
                renderLink={({ href, className, 'aria-label': ariaLabel, children: linkKids }) => (
                  <Link href={href} className={className} aria-label={ariaLabel}>
                    {linkKids}
                  </Link>
                )}
              />
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={commandOpen}
        onOpen={() => setCommandOpen(true)}
        onClose={() => setCommandOpen(false)}
        onNavigate={(route) => router.push(route)}
        extraItems={COMMAND_PALETTE_PAGES}
      />

      {/* Accessible Help Modal */}
      <Modal
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="Customer Portal Preview Help"
        description="Reference notes for exploring the Stage F3 Customer Portal frontend."
        footer={
          <Button type="button" variant="primary" size="sm" onClick={() => setHelpOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="space-y-3 text-sm text-nexus-muted leading-relaxed">
          <p>
            Press <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-nexus-bg border border-nexus-border text-nexus-text">⌘K</kbd> or{' '}
            <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-nexus-bg border border-nexus-border text-nexus-text">Ctrl+K</kbd> anywhere to jump across all 28 AI Studios and customer portal modules.
          </p>
          <p>
            All data edits (projects, tasks, assets, knowledge docs, workflows, notifications, and
            profile preferences) are stored in isolated local frontend preview state. Backend API
            integration is scheduled after frontend program approval.
          </p>
        </div>
      </Modal>
    </div>
  );
}
