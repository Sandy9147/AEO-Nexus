import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { SAMPLE_RESOURCES } from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Sample Insights & Product Notes',
  description:
    'Browse clearly labeled sample insights and architecture notes illustrating the AEO Nexus editorial layout.',
};

export default function BlogPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="warning" size="sm">
            Sample Insights Preview
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            AEO Nexus Insights & Product Notes
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-2xl">
            Architectural perspectives on Answer Engine Optimization, governed AI agents, and the
            28-studio workspace model.
          </p>
          <Notification variant="info" title="Sample Editorial Content">
            All entries listed here are clearly labeled sample preview notes rather than live
            CMS-published blog articles.
          </Notification>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-5">
        {SAMPLE_RESOURCES.map((post) => (
          <Card key={post.slug} interactive className="p-6 sm:p-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="warning" size="sm">
                  {post.type}
                </Badge>
                <Badge variant="primary" size="sm">
                  {post.category}
                </Badge>
              </div>
              <span className="text-xs text-nexus-muted">
                {post.updatedLabel} • {post.readTime}
              </span>
            </div>
            <h2 className="text-xl font-bold text-nexus-text">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-nexus-primary transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-sm text-nexus-muted leading-relaxed">{post.summary}</p>
            <div className="pt-2">
              <Link
                href={`/blog/${post.slug}`}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                Read Sample Article
              </Link>
            </div>
          </Card>
        ))}
      </section>
    </PublicPageShell>
  );
}
