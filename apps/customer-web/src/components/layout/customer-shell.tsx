'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Compass,
  FileSpreadsheet,
  BookOpen,
  Building2,
  Globe,
  Users,
  FolderArchive,
  BarChart3,
  Settings,
  HelpCircle,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  LogOut,
  Building,
  Sparkles,
  Palette,
  Brain,
  Briefcase,
  Bot,
  Code2,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { CommandPalette, STUDIO_PILLARS, getStudiosByPillar, StudioPillar } from '@aeo-nexus/ui';
import { UserAvatar } from '../illustrations/dashboard-illustrations';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const MAIN_NAV: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'AI Studios', href: '/studios', icon: Sparkles, badge: '28' },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Tasks', href: '/projects', icon: CheckSquare },
  { name: 'Discover & Research', href: '/discover', icon: Compass },
  { name: 'Strategic Plans', href: '/plan', icon: FileSpreadsheet },
  { name: 'Knowledge Hub', href: '/assets', icon: BookOpen },
  { name: 'Brand & Business', href: '/onboarding/business', icon: Building2 },
  { name: 'Websites', href: '/build', icon: Globe },
];

const SECONDARY_NAV: NavItem[] = [
  { name: 'Team & Members', href: '/team', icon: Users },
  { name: 'Assets', href: '/assets', icon: FolderArchive },
  { name: 'Reports', href: '/plan', icon: BarChart3 },
];

const PILLAR_ICONS: Record<StudioPillar, React.ComponentType<{ className?: string }>> = {
  'Creation': Palette,
  'Intelligence & Research': Brain,
  'Operations & Business OS': Briefcase,
  'Agents & Automation': Bot,
  'Developer & Integration': Code2,
};

interface WorkspaceItem {
  id: string;
  name: string;
  slug: string;
  role: string;
}

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceItem | null>(null);
  const [workspaces, setWorkspaces] = useState<WorkspaceItem[]>([]);
  const [userName, setUserName] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);

  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Keyboard shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Safe authentication and workspace hydration from existing session
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;

      const token = localStorage.getItem('aeo_access_token');
      if (token) {
        setIsAuthenticated(true);

        const storedUser = localStorage.getItem('aeo_user');
        if (storedUser) {
          try {
            const u = JSON.parse(storedUser);
            const resolvedName = u.firstName
              ? `${u.firstName} ${u.lastName || ''}`.trim()
              : u.email || 'Authenticated User';
            setUserName(resolvedName);
          } catch {
            setUserName('Authenticated User');
          }
        }

        const storedWorkspaces = localStorage.getItem('aeo_workspaces');
        if (storedWorkspaces) {
          try {
            const list: WorkspaceItem[] = JSON.parse(storedWorkspaces);
            if (Array.isArray(list) && list.length > 0) {
              setWorkspaces(list);
              const currentId = localStorage.getItem('aeo_active_workspace_id');
              const current = list.find((w) => w.id === currentId) || list[0];
              setActiveWorkspace(current);
              localStorage.setItem('aeo_active_workspace_id', current.id);
            }
          } catch {
            // Ignore corrupted workspace JSON
          }
        }
      } else {
        setIsAuthenticated(false);
        setUserName(null);
        setActiveWorkspace(null);
      }
    } catch {
      // Safe localStorage error handling (private browsing / disabled storage)
      setIsAuthenticated(false);
      setUserName(null);
      setActiveWorkspace(null);
    } finally {
      setIsLoadingAuth(false);
    }
  }, []);

  const switchWorkspace = (ws: WorkspaceItem) => {
    try {
      setActiveWorkspace(ws);
      localStorage.setItem('aeo_active_workspace_id', ws.id);
      setWorkspaceMenuOpen(false);
      router.refresh();
    } catch {
      // Safe fallback
    }
  };

  const handleLogout = async () => {
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('aeo_access_token') : null;
      const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('aeo_refresh_token') : null;

      if (token) {
        await fetch(`${API_BASE}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ refreshToken: refreshToken || '' }),
        }).catch(() => {});
      }
    } catch {
      // Ignore network errors on logout
    } finally {
      try {
        localStorage.removeItem('aeo_access_token');
        localStorage.removeItem('aeo_refresh_token');
        localStorage.removeItem('aeo_user');
        localStorage.removeItem('aeo_workspaces');
        localStorage.removeItem('aeo_active_workspace_id');
      } catch {
        // Safe localStorage error handling
      }
      router.push('/login');
    }
  };

  const renderNavLinks = (items: NavItem[]) => (
    <div className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname.startsWith(item.href) && item.href !== '/dashboard';

        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-medium rounded-xl transition-all duration-150 ${
              isActive
                ? 'bg-[#087F75] text-white shadow-xs font-semibold'
                : 'text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#667085]'}`} />
              <span>{item.name}</span>
            </div>
            {item.badge && (
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#EFF7F5] text-[#087F75]'
                }`}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFA] font-sans antialiased text-[#17212B]">
      {/* Top Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6EBE9] px-4 lg:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#667085] hover:text-[#17212B] hover:bg-[#EFF7F5] rounded-lg transition"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <Link href="/dashboard" className="flex items-center gap-2.5 select-none" aria-label="AEO Nexus Home">
            <div className="w-8 h-8 rounded-lg bg-[#EFF7F5] flex items-center justify-center text-[#087F75] shadow-xs">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                <path
                  d="M19.5 3.5C13.5 3.5 8 8 7 14C6.5 17 4 19.5 2 20.5C5 21.5 8.5 20.5 10.5 18.5C15.5 13.5 20.5 9.5 19.5 3.5Z"
                  fill="#087F75"
                />
                <path
                  d="M7 14L14 7"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tight text-[#17212B]">AEO Nexus</span>
          </Link>

          {/* Top Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1.5 ml-4" aria-label="Primary navigation">
            <Link
              href="/dashboard"
              className={`text-xs px-3.5 py-1.5 rounded-full transition ${
                pathname === '/dashboard'
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              Home
            </Link>
            <Link
              href="/studios"
              className={`text-xs px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 ${
                pathname.startsWith('/studios')
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#087F75]" />
              <span>AI Studios</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#DCEFE9] text-[#087F75] font-bold">
                28
              </span>
            </Link>
            <Link
              href="/plan"
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                pathname.startsWith('/plan')
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              Strategic Plans
            </Link>
            <Link
              href="/assets"
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                pathname.startsWith('/assets')
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              Knowledge Assets
            </Link>
            <Link
              href="/pricing"
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                pathname === '/pricing'
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              Pricing
            </Link>
          </nav>
        </div>

        {/* Right Section: Command Palette Trigger, Notifications & User Profile */}
        <div className="flex items-center gap-3">
          {/* Quick Search Palette Trigger */}
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open Command Search Dialog (Cmd+K)"
            className="relative hidden sm:flex items-center w-56 md:w-72 pl-9 pr-3 py-2 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-full text-[#667085] hover:border-[#087F75]/40 hover:bg-[#EFF7F5]/40 transition text-left group"
          >
            <Search className="w-4 h-4 text-[#667085] group-hover:text-[#087F75] absolute left-3.5 top-1/2 -translate-y-1/2 transition" />
            <span className="flex-1 truncate">Search studios, tasks, projects...</span>
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-[#667085] bg-white border border-[#E6EBE9] rounded shadow-xs">
              ⌘K
            </kbd>
          </button>

          {/* Notifications Destination Link */}
          <Link
            href="/notifications"
            className="relative p-2 text-[#667085] hover:text-[#17212B] hover:bg-[#EFF7F5] rounded-full transition"
            aria-label="View notifications and activity"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#087F75] rounded-full ring-2 ring-white" />
          </Link>

          {/* User Profile Avatar with Popover */}
          <div className="relative">
            {isLoadingAuth ? (
              <div className="w-9 h-9 rounded-full bg-[#E6EBE9] animate-pulse" />
            ) : isAuthenticated ? (
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#087F75] rounded-full"
                aria-label="User account menu"
                aria-expanded={userMenuOpen}
              >
                <UserAvatar name={userName || 'User'} size={36} />
              </button>
            ) : (
              <Link
                href="/login"
                className="text-xs font-semibold px-3 py-1.5 bg-[#087F75] text-white rounded-lg hover:bg-[#06635B] transition"
              >
                Sign In
              </Link>
            )}

            {userMenuOpen && isAuthenticated && (
              <div
                className="absolute right-0 mt-2 w-56 bg-white border border-[#E6EBE9] rounded-2xl shadow-dropdown py-2 z-50 animate-in fade-in-50"
                role="menu"
              >
                <div className="px-4 py-2 border-b border-[#E6EBE9]">
                  <p className="text-xs font-semibold text-[#17212B] truncate">{userName || 'Account'}</p>
                  <p className="text-[11px] text-[#667085] truncate">
                    {activeWorkspace?.name || 'No active workspace'}
                  </p>
                </div>
                <Link
                  href="/settings"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75]"
                  role="menuitem"
                >
                  <Settings className="w-4 h-4" />
                  <span>Workspace Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-[#D9534F] hover:bg-rose-50 transition text-left"
                  role="menuitem"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout Container (Sidebar + Content) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar (Desktop) */}
        <aside
          className="hidden lg:flex flex-col w-64 bg-white border-r border-[#E6EBE9] p-4 shrink-0 overflow-y-auto"
          aria-label="Sidebar navigation"
        >
          {/* Workspace Selector Card */}
          <div className="relative mb-6">
            {activeWorkspace ? (
              <button
                type="button"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl border border-[#E6EBE9] bg-[#FAFBFA] hover:bg-[#EFF7F5] hover:border-[#087F75]/40 transition text-left"
                aria-expanded={workspaceMenuOpen}
                aria-label="Select active workspace"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0 font-bold text-xs">
                    {activeWorkspace.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-semibold text-[#17212B] truncate">
                      {activeWorkspace.name}
                    </p>
                    <p className="text-[11px] text-[#667085] truncate">
                      {activeWorkspace.role || 'Member'}
                    </p>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-[#667085] shrink-0" />
              </button>
            ) : (
              <div className="p-2.5 rounded-xl border border-dashed border-[#E6EBE9] bg-[#FAFBFA] text-center">
                <p className="text-xs text-[#667085]">No active workspace</p>
                <Link
                  href="/onboarding"
                  className="inline-block mt-1 text-[11px] font-semibold text-[#087F75] hover:underline"
                >
                  + Create Workspace
                </Link>
              </div>
            )}

            {workspaceMenuOpen && (
              <div
                className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#E6EBE9] rounded-xl shadow-dropdown p-1.5 z-50 animate-in fade-in-50"
                role="menu"
              >
                {workspaces.length > 0 ? (
                  workspaces.map((ws) => (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => switchWorkspace(ws)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg transition text-left ${
                        activeWorkspace?.id === ws.id
                          ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                          : 'hover:bg-[#FAFBFA] text-[#17212B]'
                      }`}
                      role="menuitem"
                    >
                      <span className="font-medium truncate">{ws.name}</span>
                      <span className="text-[10px] text-[#667085] uppercase">{ws.role}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-2 text-[11px] text-[#667085] text-center">
                    Single workspace provisioned
                  </div>
                )}
                <Link
                  href="/onboarding"
                  onClick={() => setWorkspaceMenuOpen(false)}
                  className="block px-3 py-2 text-xs text-[#087F75] font-medium hover:bg-[#EFF7F5] rounded-lg mt-1 text-center"
                >
                  + Add Workspace
                </Link>
              </div>
            )}
          </div>

          {/* Primary Navigation Items */}
          <div className="space-y-6 flex-1">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085] px-3 mb-2">
                Workspace
              </p>
              {renderNavLinks(MAIN_NAV)}
            </div>

            {/* Canonical Studio Pillars Navigation (Derived dynamically from registry) */}
            <div className="pt-2 border-t border-[#E6EBE9]">
              <div className="flex items-center justify-between px-3 mb-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                  Studio Pillars
                </p>
                <Link
                  href="/studios"
                  className="text-[10px] font-semibold text-[#087F75] hover:underline"
                >
                  View All (28)
                </Link>
              </div>
              <div className="space-y-1">
                {STUDIO_PILLARS.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar] || Sparkles;
                  const count = getStudiosByPillar(pillar).length;
                  const encodedPillar = encodeURIComponent(pillar);
                  const isPillarActive =
                    pathname.startsWith('/studios') &&
                    typeof window !== 'undefined' &&
                    window.location.search.includes(encodedPillar);

                  return (
                    <Link
                      key={pillar}
                      href={`/studios?pillar=${encodedPillar}`}
                      className={`flex items-center justify-between px-3.5 py-2 text-xs font-medium rounded-xl transition-all duration-150 ${
                        isPillarActive
                          ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                          : 'text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-3.5 h-3.5 text-[#087F75]" />
                        <span className="truncate">{pillar}</span>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#FAFBFA] border border-[#E6EBE9] text-[#667085] font-semibold">
                        {count}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E6EBE9]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085] px-3 mb-2">
                Management
              </p>
              {renderNavLinks(SECONDARY_NAV)}
            </div>
          </div>

          {/* Bottom Sidebar Controls */}
          <div className="pt-4 border-t border-[#E6EBE9] space-y-1">
            <Link
              href="/settings"
              className="flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75] rounded-xl transition"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </Link>
            <button
              type="button"
              onClick={() => setSupportModalOpen(true)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75] rounded-xl transition text-left"
              aria-label="Open Help and Support Modal"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Help & Support</span>
            </button>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/30 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full p-4 flex flex-col shadow-xl z-10 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#E6EBE9] mb-4">
                <span className="font-bold text-base text-[#17212B]">AEO Nexus</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#667085] hover:text-[#17212B] rounded-lg"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 flex-1">
                {renderNavLinks(MAIN_NAV)}

                {/* Studio Pillars in Mobile Drawer */}
                <div className="pt-2 border-t border-[#E6EBE9]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085] px-3 mb-2">
                    Studio Pillars
                  </p>
                  <div className="space-y-1">
                    {STUDIO_PILLARS.map((pillar) => {
                      const Icon = PILLAR_ICONS[pillar] || Sparkles;
                      const count = getStudiosByPillar(pillar).length;
                      return (
                        <Link
                          key={pillar}
                          href={`/studios?pillar=${encodeURIComponent(pillar)}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3.5 py-2 text-xs font-medium text-[#667085] hover:bg-[#EFF7F5] rounded-xl"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 text-[#087F75]" />
                            <span>{pillar}</span>
                          </div>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#FAFBFA] border border-[#E6EBE9]">
                            {count}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E6EBE9]">{renderNavLinks(SECONDARY_NAV)}</div>
              </div>

              <div className="pt-4 border-t border-[#E6EBE9] space-y-1">
                <Link
                  href="/settings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium text-[#667085] hover:bg-[#EFF7F5] rounded-xl"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </Link>
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium text-[#D9534F] hover:bg-rose-50 rounded-xl text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log out</span>
                  </button>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium text-[#087F75] hover:bg-[#EFF7F5] rounded-xl"
                  >
                    <span>Sign In</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Page Workspace Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#FAFBFA]">
          {children}
        </main>
      </div>

      {/* Accessible Help & Support Modal */}
      {supportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-dialog-title"
        >
          <div className="bg-white rounded-2xl border border-[#E6EBE9] shadow-xl max-w-md w-full p-6 space-y-4 animate-in fade-in-50 zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
              <div className="flex items-center gap-2 text-[#087F75]">
                <HelpCircle className="w-5 h-5" />
                <h3 id="support-dialog-title" className="text-base font-bold text-[#17212B]">
                  AEO Nexus Support
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSupportModalOpen(false)}
                className="p-1 rounded-lg text-[#667085] hover:text-[#17212B]"
                aria-label="Close support dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#667085] leading-relaxed">
              Need assistance with your workspace, AI studios, or subscription? Our technical support team is available to assist enterprise and creator accounts.
            </p>

            <div className="space-y-2 pt-2">
              <a
                href="mailto:support@aeonexus.com"
                className="flex items-center justify-between p-3 rounded-xl border border-[#E6EBE9] bg-[#FAFBFA] hover:bg-[#EFF7F5] hover:border-[#087F75]/40 transition text-xs font-medium text-[#17212B]"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#087F75]" />
                  <span>Email Support Desk</span>
                </div>
                <span className="text-[11px] text-[#667085]">support@aeonexus.com</span>
              </a>

              <Link
                href="/plan"
                onClick={() => setSupportModalOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl border border-[#E6EBE9] bg-[#FAFBFA] hover:bg-[#EFF7F5] hover:border-[#087F75]/40 transition text-xs font-medium text-[#17212B]"
              >
                <div className="flex items-center gap-2.5">
                  <ExternalLink className="w-4 h-4 text-[#087F75]" />
                  <span>Platform Documentation & Roadmap</span>
                </div>
                <span className="text-[11px] text-[#087F75]">Browse →</span>
              </Link>
            </div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setSupportModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#087F75] text-white hover:bg-[#06635B] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={(path) => router.push(path)}
      />
    </div>
  );
}
