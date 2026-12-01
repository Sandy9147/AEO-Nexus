'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Button,
  Card,
  Input,
  MarkdownRenderer,
  Notification,
  Select,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';
import type { KnowledgeCategory } from '../../../fixtures/customer-fixtures';

export default function NewKnowledgeDocumentPage() {
  const router = useRouter();
  const { profile, createKnowledgeDoc } = useCustomerPreview();
  const { toast } = useToast();

  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState<KnowledgeCategory>('Brand Guidelines');
  const [summary, setSummary] = React.useState('');
  const [tagsText, setTagsText] = React.useState('workspace, guide');
  const [content, setContent] = React.useState(
    '# Document Title\n\n## Overview\nWrite concise, structured workspace guidance here.\n\n- Key takeaway one\n- Key takeaway two',
  );
  const [titleError, setTitleError] = React.useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setTitleError('Document title must be at least 3 characters.');
      return;
    }
    const created = createKnowledgeDoc({
      title: title.trim(),
      category,
      summary: summary.trim() || 'Created in local frontend preview mode.',
      content,
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      author: `${profile.firstName} ${profile.lastName}`,
    });
    toast({
      title: 'Knowledge document created locally',
      description: 'Saved in local preview state only (no indexing performed).',
      variant: 'success',
    });
    router.push(`/knowledge/${created.id}`);
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Knowledge Base', href: '/knowledge' },
        { label: 'New Document' },
      ]}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-nexus-text">Create Knowledge Document</h1>
            <p className="text-sm text-nexus-muted">
              Draft Markdown documentation with live sanitized preview.
            </p>
          </div>
          <Link href="/knowledge" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Cancel
          </Link>
        </div>

        <Notification variant="info" title="Local Editor Preview">
          Saving creates an in-memory document preview. Backend persistence and retrieval indexing
          are postponed until backend integration.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Input
                label="Document Title"
                required
                placeholder="e.g., Enterprise Security FAQ"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (titleError) setTitleError(undefined);
                }}
                error={titleError}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as KnowledgeCategory)}
                  options={[
                    { value: 'Brand Guidelines', label: 'Brand Guidelines' },
                    { value: 'AEO Research', label: 'AEO Research' },
                    { value: 'Product Specs', label: 'Product Specs' },
                    { value: 'SOPs & Playbooks', label: 'SOPs & Playbooks' },
                    { value: 'Audience & ICP', label: 'Audience & ICP' },
                  ]}
                />
                <Input
                  label="Tags (comma-separated)"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                />
              </div>
              <Input
                label="Short Summary"
                placeholder="One-sentence summary of this document"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
              <Textarea
                label="Markdown Content"
                rows={12}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="font-mono text-xs"
              />
              <div className="flex justify-end pt-2">
                <Button type="submit" variant="primary" size="md">
                  Save Document Preview
                </Button>
              </div>
            </form>
          </Card>

          <Card className="p-6 space-y-3 bg-nexus-surface">
            <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted border-b border-nexus-border pb-2">
              Live Rendered Preview
            </p>
            <MarkdownRenderer content={content} />
          </Card>
        </div>
      </div>
    </CustomerShell>
  );
}
