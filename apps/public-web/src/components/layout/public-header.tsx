'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@aeo-nexus/ui';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Product', href: '/features' },
  { name: 'AI Studios', href: '/apps', badge: '28' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Resources', href: '/resources' },
];

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6EBE9] bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 select-none">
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
            <span className="text-base font-bold tracking-tight text-[#17212B] leading-tight">
              AEO Nexus
            </span>
            <span className="text-[10px] font-semibold text-[#087F75] uppercase tracking-wider">
              28 AI Studios & OS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#087F75] font-semibold'
                    : 'text-[#667085] hover:text-[#17212B]'
                }`}
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#EFF7F5] text-[#087F75] font-bold border border-[#DCEFE9]">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Link href="/login">
            <Button variant="outline" size="sm" className="text-xs border-[#E6EBE9] text-[#17212B] hover:bg-[#EFF7F5]">
              Sign In
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm" className="text-xs bg-[#087F75] hover:bg-[#06635B] text-white">
              Get Started Free →
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-[#667085] hover:bg-[#EFF7F5] hover:text-[#17212B]"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#E6EBE9] bg-white px-4 py-6 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#17212B] hover:bg-[#EFF7F5] flex items-center justify-between"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EFF7F5] text-[#087F75] font-bold border border-[#DCEFE9]">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-[#E6EBE9] flex flex-col gap-2">
            <Link href="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" className="w-full text-xs border-[#E6EBE9]">
                Sign In
              </Button>
            </Link>
            <Link href="/register" onClick={() => setMobileOpen(false)}>
              <Button className="w-full text-xs bg-[#087F75] hover:bg-[#06635B] text-white">
                Get Started Free →
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

