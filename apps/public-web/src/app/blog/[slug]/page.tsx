import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge, Card, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';
import { PublicBreadcrumbs } from '../../../components/marketing/public-breadcrumbs';
import { SAMPLE_RESOURCES, getSampleResourceBySlug } from '../../../fixtures/public-content';

interface BlogArticlePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SAMPLE_RESOURCES.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: BlogArticlePageProps): Metadata {
  const post = getSampleResourceBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: `${post.title} (${post.type})`,
    description: post.summary,
  };
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  const post = getSampleResourceBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <PublicPageShell>
      <article>
        <section className="border-b border-nexus-border bg-nexus-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-5">
            <PublicBreadcrumbs
              items={[
                { label: 'Resources', href: '/resources' },
                { label: 'Sample Insights', href: '/blog' },
                { label: post.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" size="sm">
                {post.type}
              </Badge>
              <Badge variant="primary" size="sm">
                {post.category}
              </Badge>
              <span className="text-xs text-nexus-muted">{post.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
              {post.title}
            </h1>
            <p className="text-base text-nexus-muted leading-relaxed">{post.summary}</p>

            <Notification variant="info" title="Sample Editorial Preview">
              This article is clearly labeled sample content for frontend evaluation and is not an
              externally published customer story.
            </Notification>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-6 sm:p-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-bold text-nexus-text">{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-nexus-muted leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className="pt-6 border-t border-nexus-border flex flex-wrap items-center justify-between gap-3">
              <Link href="/blog" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                ← Back to Sample Insights
              </Link>
              <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
                Explore 28 Studios
              </Link>
            </div>
          </Card>
        </section>
      </article>
    </PublicPageShell>
  );
}
