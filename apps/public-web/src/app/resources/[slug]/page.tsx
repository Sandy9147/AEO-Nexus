import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Badge,
  Card,
  Notification,
  buttonVariants,
  getStudioBySlug,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../../components/marketing/page-shell';
import { PublicBreadcrumbs } from '../../../components/marketing/public-breadcrumbs';
import { PublicStudioCard } from '../../../components/marketing/public-studio-card';
import { SAMPLE_RESOURCES, getSampleResourceBySlug } from '../../../fixtures/public-content';

interface ResourceDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SAMPLE_RESOURCES.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: ResourceDetailPageProps): Metadata {
  const article = getSampleResourceBySlug(params.slug);
  if (!article) return { title: 'Resource Not Found' };
  return {
    title: `${article.title} (${article.type})`,
    description: article.summary,
  };
}

export default function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const article = getSampleResourceBySlug(params.slug);
  if (!article) {
    notFound();
  }

  const relatedStudios = article.relatedStudioSlugs
    .map((slug) => getStudioBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <PublicPageShell>
      <article>
        <section className="border-b border-nexus-border bg-nexus-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-5">
            <PublicBreadcrumbs
              items={[{ label: 'Resources', href: '/resources' }, { label: article.title }]}
            />

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" size="sm">
                {article.type}
              </Badge>
              <Badge variant="primary" size="sm">
                {article.category}
              </Badge>
              <span className="text-xs text-nexus-muted">{article.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text">
              {article.title}
            </h1>
            <p className="text-base text-nexus-muted leading-relaxed">{article.summary}</p>

            <Notification variant="info" title="Sample Preview Resource">
              This page is clearly marked sample content demonstrating the AEO Nexus resource detail
              experience. Published CMS-driven documentation and articles will connect later.
            </Notification>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <Card className="p-6 sm:p-8 space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-xl font-bold text-nexus-text">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-nexus-muted leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <div className="pt-6 border-t border-nexus-border flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/resources"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                ← Back to Resources
              </Link>
              <Link href="/docs" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
                Explore Documentation
              </Link>
            </div>
          </Card>

          {relatedStudios.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-nexus-text">Related AI Studios</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedStudios.map((studio) => (
                  <PublicStudioCard key={studio.id} studio={studio} />
                ))}
              </div>
            </div>
          )}
        </section>
      </article>
    </PublicPageShell>
  );
}
