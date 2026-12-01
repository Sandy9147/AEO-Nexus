'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Modal,
  Notification,
  Select,
  SkeletonCard,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import { ContentKind, ContentStatus } from '../../fixtures/admin-fixtures';
import { FileTextIcon, PlusIcon, SearchIcon } from '../../components/common/admin-icons';

export default function AdminContentPage() {
  const { toast } = useToast();
  const { contentItems, createContentDraft, viewMode, setViewMode } = useAdminPreview();

  const [query, setQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | ContentStatus>('ALL');
  const [createOpen, setCreateOpen] = React.useState(false);

  const [title, setTitle] = React.useState('');
  const [kind, setKind] = React.useState<ContentKind>('Blog Article');
  const [summary, setSummary] = React.useState('');
  const [markdownBody, setMarkdownBody] = React.useState('# New Resource Draft\n\nAdd structured guidance here.');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return contentItems.filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q)
      );
    });
  }, [contentItems, query, statusFilter]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createContentDraft({
      title: title.trim(),
      kind,
      summary: summary.trim() || 'Draft resource prepared in local Admin Portal preview.',
      markdownBody,
    });
    setTitle('');
    setSummary('');
    setCreateOpen(false);
    toast({
      variant: 'success',
      title: 'Content draft created locally',
      description: 'No external CMS or storage upload occurred.',
    });
  };

  return (
    <AdminShell breadcrumbs={[{ label: 'Content & Resources' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Content &amp; Resource Management
            </h1>
            <p className="text-sm text-nexus-muted">
              Manage platform blog articles, guides, playbooks, and editorial publication previews.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> New Content Draft
          </Button>
        </div>

        <AdminPreviewStateBar label="Content & Resources" />

        <Notification variant="info" title="Local Editorial Preview Only">
          Draft, Published Preview, and Archived transitions update local in-memory state only. No
          live public publishing or external object storage is connected.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated CMS index error">
            Preview of the error notice when platform content records cannot be fetched.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={FileTextIcon}
            title="No content items yet"
            description="Draft platform guides, blog articles, and release notes for review."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="w-full md:max-w-sm">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, guides, or playbooks..."
                  aria-label="Search platform content"
                  leftIcon={<SearchIcon className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter content by status">
                {(
                  [
                    { value: 'ALL', label: 'All' },
                    { value: 'DRAFT', label: 'Draft' },
                    { value: 'PUBLISHED_PREVIEW', label: 'Published Preview' },
                    { value: 'ARCHIVED', label: 'Archived' },
                  ] as const
                ).map((pill) => {
                  const active = statusFilter === pill.value;
                  return (
                    <button
                      key={pill.value}
                      type="button"
                      onClick={() => setStatusFilter(pill.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        active
                          ? 'bg-nexus-primary text-white border-nexus-primary'
                          : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((item) => (
                <Card key={item.id} className="flex flex-col justify-between">
                  <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant={
                            item.status === 'PUBLISHED_PREVIEW'
                              ? 'success'
                              : item.status === 'DRAFT'
                                ? 'accent'
                                : 'outline'
                          }
                          size="sm"
                        >
                          {item.status.replace('_', ' ')}
                        </Badge>
                        <Badge variant="outline" size="sm">
                          {item.kind}
                        </Badge>
                      </div>
                      <h2 className="text-base font-semibold text-nexus-text">{item.title}</h2>
                      <p className="text-xs text-nexus-muted leading-relaxed">{item.summary}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-nexus-border text-xs text-nexus-muted">
                      <span>
                        {item.author} • {item.updatedAt}
                      </span>
                      <Link
                        href={`/content/${item.id}`}
                        className={buttonVariants({ variant: 'outline', size: 'sm' })}
                      >
                        Edit &amp; Preview
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create Content Draft (Preview)">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Title"
            placeholder="e.g., Enterprise AEO Governance Checklist"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Select
            label="Content Type"
            value={kind}
            onChange={(e) => setKind(e.target.value as ContentKind)}
            options={[
              { value: 'Blog Article', label: 'Blog Article' },
              { value: 'Platform Guide', label: 'Platform Guide' },
              { value: 'Playbook', label: 'Playbook' },
              { value: 'Release Note', label: 'Release Note' },
            ]}
          />
          <Input
            label="Short Summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <Textarea
            label="Markdown Body"
            rows={5}
            value={markdownBody}
            onChange={(e) => setMarkdownBody(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Draft Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AdminShell>
  );
}
