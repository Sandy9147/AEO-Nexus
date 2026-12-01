'use client';

import * as React from 'react';
import Link from 'next/link';
import { BookOpen, Plus, Search } from 'lucide-react';
import {
  Badge,
  Card,
  EmptyState,
  Input,
  Notification,
  SkeletonCard,
  buttonVariants,
  cn,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import type { KnowledgeCategory } from '../../fixtures/customer-fixtures';

const CATEGORIES: Array<'All' | KnowledgeCategory> = [
  'All',
  'Brand Guidelines',
  'AEO Research',
  'Product Specs',
  'SOPs & Playbooks',
  'Audience & ICP',
];

export default function KnowledgeBasePage() {
  const { viewMode, setViewMode, knowledgeDocs } = useCustomerPreview();
  const [category, setCategory] = React.useState<'All' | KnowledgeCategory>('All');
  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return knowledgeDocs
      .filter((d) => (category === 'All' ? true : d.category === category))
      .filter((d) =>
        !q
          ? true
          : d.title.toLowerCase().includes(q) ||
            d.summary.toLowerCase().includes(q) ||
            d.tags.some((t) => t.toLowerCase().includes(q)),
      );
  }, [knowledgeDocs, category, query]);

  return (
    <CustomerShell breadcrumbs={[{ label: 'Knowledge Base' }]}>
      <div className="max-w-7xl mx-auto space-y-6">
        <PreviewStateBar label="Knowledge Base Local Preview" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Knowledge Base
            </h1>
            <p className="text-sm text-nexus-muted">
              Centralize brand guidelines, AEO playbooks, SOPs, and structured Markdown documents.
            </p>
          </div>
          <Link href="/knowledge/new" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New Document</span>
          </Link>
        </div>

        <Notification variant="info" title="Local-Only Knowledge Preview">
          Documents are stored in isolated local frontend state. Semantic vector indexing,
          embeddings, and RAG retrieval are not enabled in Stage F3. Future API dependency:{' '}
          <code className="font-mono text-xs">/workspaces/:workspaceId/knowledge</code>.
        </Notification>

        <Card className="p-4 space-y-3">
          <Input
            type="search"
            aria-label="Search knowledge documents"
            placeholder="Search documents by title, summary, or tag..."
            leftIcon={<Search className="w-4 h-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div role="group" aria-label="Filter by knowledge category" className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer',
                  category === cat
                    ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                    : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Card>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Knowledge Base Preview Error">
            Simulated error state.{' '}
            <button
              type="button"
              onClick={() => setViewMode('populated')}
              className="underline font-semibold ml-1 cursor-pointer"
            >
              Restore preview
            </button>
          </Notification>
        ) : viewMode === 'empty' || filtered.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No knowledge documents found"
            description="Create a local Markdown document to organize brand rules, product specs, or SOPs."
            actionLabel="Create Document Preview"
            onAction={() => {
              window.location.href = '/knowledge/new';
            }}
            secondaryActionLabel={viewMode === 'empty' ? 'Restore Sample Docs' : undefined}
            onSecondaryAction={viewMode === 'empty' ? () => setViewMode('populated') : undefined}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((doc) => (
              <Card key={doc.id} interactive className="p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="primary" size="sm">
                      {doc.category}
                    </Badge>
                    <span className="text-[11px] font-mono text-nexus-muted">v{doc.version}</span>
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-nexus-text">
                      <Link
                        href={`/knowledge/${doc.id}`}
                        className="hover:text-nexus-primary transition-colors"
                      >
                        {doc.title}
                      </Link>
                    </h2>
                    <p className="text-xs sm:text-sm text-nexus-muted mt-1 leading-relaxed">
                      {doc.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {doc.tags.map((tag) => (
                      <Badge key={tag} variant="outline" size="sm">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-nexus-border flex items-center justify-between text-xs text-nexus-muted">
                  <span>
                    {doc.author} • {doc.updatedAt}
                  </span>
                  <Link
                    href={`/knowledge/${doc.id}`}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Open Document
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </CustomerShell>
  );
}
