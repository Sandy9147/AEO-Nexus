'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge } from '@aeo-nexus/ui';

interface NavItem {
  name: string;
  href: string;
  icon: string;
  badge?: string;
}

const AGENCY_NAV_PRIMARY: NavItem[] = [
  { name: 'Agency Overview', href: '/', icon: '📊' },
  { name: 'Clients', href: '/clients', icon: '🏢' },
  { name: 'Workspaces', href: '/workspaces', icon: '📦' },
  { name: 'Projects', href: '/projects', icon: '📁' },
  { name: 'AI Studios', href: '/studios', icon: '✨', badge: '28' },
  { name: 'Campaigns', href: '/campaigns', icon: '📢' },
  { name: 'Automations', href: '/automations', icon: '⚡' },
  { name: 'Assets', href: '/assets', icon: '🗄️' },
  { name: 'Reports', href: '/reports', icon: '📈' },
];

const AGENCY_NAV_SECONDARY: NavItem[] = [
  { name: 'Team Staff', href: '/team', icon: '👥' },
  { name: 'Integrations', href: '/integrations', icon: '🧩' },
  { name: 'Billing & Quotas', href: '/billing', icon: '💳' },
  { name: 'Agency Settings', href: '/settings', icon: '⚙️' },
];

export interface AgencyShellProps {
  children: React.ReactNode;
}

export function AgencyShell({ children }: AgencyShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderNavLinks = (items: NavItem[]) => (
    <div className="space-y-1">
      {items.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);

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
              <span className="text-sm shrink-0">{item.icon}</span>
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
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6EBE9] px-4 lg:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#667085] hover:text-[#17212B] hover:bg-[#EFF7F5] rounded-lg transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>

          <Link href="/" className="flex items-center gap-2.5 select-none" aria-label="Agency Portal Home">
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
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-[#17212B] leading-none">
                AEO Nexus
              </span>
              <span className="text-[10px] font-semibold text-[#087F75] uppercase tracking-wider mt-0.5">
                Agency Portal
              </span>
            </div>
          </Link>

          <Badge variant="secondary" className="hidden sm:inline-flex bg-[#FAFBFA] text-[#667085] border-[#E6EBE9] text-[10px]">
            Portal Shell (Preview)
          </Badge>
        </div>

        {/* Right Search, Actions & Profile */}
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search clients, workspaces, reports..."
              className="w-64 pl-4 pr-3.5 py-1.5 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-full text-[#17212B] placeholder-[#667085] focus:outline-none focus:ring-1 focus:ring-[#087F75] focus:border-[#087F75] transition"
            />
          </div>

          <div className="flex items-center gap-2 pl-2 border-l border-[#E6EBE9]">
            <div className="w-8 h-8 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] text-[#087F75] font-bold text-xs flex items-center justify-center">
              AG
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-[#17212B]">Agency Account</p>
              <p className="text-[10px] text-[#667085]">Unconnected Session</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-[#E6EBE9] p-4 shrink-0 overflow-y-auto justify-between">
          <div className="space-y-6">
            <div className="p-3 rounded-xl border border-[#E6EBE9] bg-[#FAFBFA]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75] shrink-0 font-bold text-xs">
                  AG
                </div>
                <div className="truncate flex-1">
                  <p className="text-xs font-semibold text-[#17212B] truncate">Agency Workspace</p>
                  <p className="text-[10px] text-[#667085]">Multi-Client Layout</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085] px-3 mb-2">
                Agency Operations
              </p>
              {renderNavLinks(AGENCY_NAV_PRIMARY)}
            </div>

            <div className="pt-2 border-t border-[#E6EBE9]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085] px-3 mb-2">
                Administration
              </p>
              {renderNavLinks(AGENCY_NAV_SECONDARY)}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6EBE9]">
            <div className="bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl p-3 text-center">
              <p className="text-[11px] font-semibold text-[#17212B]">Tenant Orchestration</p>
              <p className="text-[10px] text-[#667085] mt-0.5">Backend API Connection in Progress</p>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/30 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full p-4 flex flex-col shadow-xl z-10 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#E6EBE9] mb-4">
                <span className="font-bold text-base text-[#17212B]">Nexus Agency</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#667085] hover:text-[#17212B] rounded-lg"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 flex-1">
                {renderNavLinks(AGENCY_NAV_PRIMARY)}
                <div className="pt-2 border-t border-[#E6EBE9]">
                  {renderNavLinks(AGENCY_NAV_SECONDARY)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#FAFBFA]">
          {children}
        </main>
      </div>
    </div>
  );
}
