import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { SAMPLE_RESOURCES } from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Resources & Learning Hub',
  description:
    'Browse AEO Nexus documentation, getting-started guides, clearly labeled sample architecture notes, FAQs, and help resources.',
};

const RESOURCE_SECTIONS = [
  {
    badge: 'Docs',
    title: 'Documentation & Getting Started',
    description:
      'Review workspace onboarding, the 28-studio taxonomy, and workspace role permissions.',
    href: '/docs',
    cta: 'Open Documentation',
  },
  {
    badge: 'Sample Content',
    title: 'Insights & Sample Guides',
    description:
      'Read clearly labeled sample guides covering Answer Engine Optimization and governed AI workspaces.',
    href: '/blog',
    cta: 'Browse Sample Insights',
  },
  {
    badge: 'Answers',
    title: 'Frequently Asked Questions',
    description:
      'Quick answers on platform capabilities, studio rollout stages, planned credits, and security.',
    href: '/faq',
    cta: 'View FAQ',
  },
  {
    badge: 'Help',
    title: 'Help & Support',
    description:
      'Find self-serve documentation tracks and direct channels to contact the AEO Nexus team.',
    href: '/support',
    cta: 'Visit Help Hub',
  },
];

export default function ResourcesPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Resources
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Documentation, guides, and platform knowledge.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Everything you need to understand the AEO Nexus architecture, canonical 28-studio
            catalog, role governance, and getting-started steps.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESOURCE_SECTIONS.map((sec) => (
            <Card key={sec.title} interactive className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <Badge variant="secondary" size="sm">
                  {sec.badge}
                </Badge>
                <h2 className="text-base font-semibold text-nexus-text">{sec.title}</h2>
                <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">
                  {sec.description}
                </p>
              </div>
              <Link
                href={sec.href}
                className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
              >
                {sec.cta}
              </Link>
            </Card>
          ))}
        </div>

        {/* Clearly Labeled Sample Resource Guides */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <Badge variant="warning" size="sm">
                Sample Preview Content
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-nexus-text">
                Featured Sample Guides & Architecture Notes
              </h2>
            </div>
            <Link href="/blog" className="text-xs font-semibold text-nexus-primary hover:underline">
              View all sample insights →
            </Link>
          </div>

          <Notification variant="info" title="Sample Content Disclosure">
            The resource articles below are clearly labeled sample guides illustrating the planned
            editorial structure—not published third-party case studies or CMS-backed blog posts.
          </Notification>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_RESOURCES.map((item) => (
              <Card key={item.slug} interactive className="p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="warning" size="sm">
                      {item.type}
                    </Badge>
                    <span className="text-[11px] text-nexus-muted">{item.readTime}</span>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-nexus-primary">
                    {item.category}
                  </p>
                  <h3 className="text-base font-semibold text-nexus-text leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <Link
                  href={`/resources/${item.slug}`}
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
                >
                  Read Sample Guide
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
