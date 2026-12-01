import * as React from 'react';
import Link from 'next/link';
import { BrandLogo } from '@aeo-nexus/ui';

const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Platform Overview', href: '/platform' },
      { label: 'Core Features', href: '/features' },
      { label: 'Why AEO Nexus', href: '/why-aeo-nexus' },
      { label: '28 AI Studios', href: '/studios' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'AI Agents', href: '/solutions/ai-agents' },
      { label: 'AI Workflows', href: '/solutions/ai-workflows' },
      { label: 'Business Automation', href: '/solutions/business-automation' },
      { label: 'Content & Marketing', href: '/solutions/content-and-marketing' },
      { label: 'Research & Productivity', href: '/solutions/research-and-productivity' },
      { label: 'SEO & AEO Intelligence', href: '/solutions/seo-and-aeo' },
      { label: 'Agency Partner OS', href: '/agency' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Resources Hub', href: '/resources' },
      { label: 'Documentation', href: '/docs' },
      { label: 'Sample Insights', href: '/blog' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Help & Support', href: '/support' },
    ],
  },
  {
    heading: 'Company & Trust',
    links: [
      { label: 'About AEO Nexus', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Security Overview', href: '/security' },
      { label: 'Privacy Policy (Draft)', href: '/legal/privacy' },
      { label: 'Terms of Service (Draft)', href: '/legal/terms' },
      { label: 'Cookie Policy (Draft)', href: '/legal/cookies' },
    ],
  },
] as const;

export function PublicFooter() {
  return (
    <footer className="border-t border-nexus-border bg-nexus-surface text-nexus-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
            >
              <BrandLogo subtitle="AI Business OS" size="md" />
            </Link>
            <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed max-w-sm">
              A unified AI business operating system architecture connecting 28 purpose-built AI
              studios, governed workflows, autonomous agents, knowledge bases, and Answer Engine
              Optimization.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-nexus-border bg-nexus-bg px-3 py-1 text-[11px] font-medium text-nexus-muted">
              <span className="h-2 w-2 rounded-full bg-nexus-success" aria-hidden="true" />
              <span>Unified Multi-Portal Architecture</span>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-nexus-text">
                {col.heading}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-nexus-muted hover:text-nexus-primary transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-nexus-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-nexus-muted">
          <p>© {new Date().getFullYear()} AEO Nexus. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/security" className="hover:text-nexus-primary transition-colors">
              Security
            </Link>
            <Link href="/legal/privacy" className="hover:text-nexus-primary transition-colors">
              Privacy
            </Link>
            <Link href="/legal/terms" className="hover:text-nexus-primary transition-colors">
              Terms
            </Link>
            <Link href="/legal/cookies" className="hover:text-nexus-primary transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
