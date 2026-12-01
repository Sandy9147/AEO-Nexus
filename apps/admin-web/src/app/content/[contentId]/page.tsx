'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  MarkdownRenderer,
  Notification,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../../components/layout/admin-shell';
import { useAdminPreview } from '../../../context/admin-preview-context';
import { FileTextIcon } from '../../../components/common/admin-icons';

export default function AdminContentDetailPage({
  params,
}: {
  params: { contentId: string };
}) {
  const { toast } = useToast();
  const { contentItems, updateContentItem, updateContentStatus } = useAdminPreview();

  const item = contentItems.find((c) => c.id === params.contentId);
  const [title, setTitle] = React.useState(item?.title ?? '');
  const [summary, setSummary] = React.useState(item?.summary ?? '');
  const [body, setBody] = React.useState(item?.markdownBody ?? '');
  const [archiveOpen, setArchiveOpen] = React.useState(false);

  React.useEffect(() => {
    if (!item) return;
    setTitle(item.title);
    setSummary(item.summary);
    setBody(item.markdownBody);
  }, [item]);

  if (!item) {
    return (
      <AdminShell
        breadcrumbs={[
          { label: 'Content & Resources', href: '/content' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={FileTextIcon}
          title="Content record not found"
          description="Return to Content & Resources to browse available drafts and guides."
        />
        <div className="flex justify-center">
          <Link href="/content" className={buttonVariants({ variant: 'primary' })}>
            Back to Content
          </Link>
        </div>
      </AdminShell>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    updateContentItem(item.id, {
      title: title.trim(),
      summary: summary.trim(),
      markdownBody: body,
    });
    toast({ variant: 'success', title: 'Content edits saved in local preview' });
  };

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Content & Resources', href: '/content' },
        { label: item.title },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{item.title}</h1>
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
            </div>
            <p className="text-xs font-mono text-nexus-muted">
              /{item.slug} • {item.kind} • Updated {item.updatedAt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {item.status !== 'PUBLISHED_PREVIEW' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  updateContentStatus(item.id, 'PUBLISHED_PREVIEW');
                  toast({
                    variant: 'success',
                    title: 'Marked Published Preview locally',
                    description: 'No public site deployment or external write occurred.',
                  });
                }}
              >
                Publish Preview
              </Button>
            )}
            {item.status !== 'DRAFT' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  updateContentStatus(item.id, 'DRAFT');
                  toast({ variant: 'info', title: 'Moved to Draft locally' });
                }}
              >
                Revert to Draft
              </Button>
            )}
            {item.status !== 'ARCHIVED' && (
              <Button variant="danger" size="sm" onClick={() => setArchiveOpen(true)}>
                Archive Preview
              </Button>
            )}
          </div>
        </div>

        <Notification variant="info" title="Frontend Content Editor Preview">
          Edits and publication states are stored in local preview state only. Live CMS persistence
          awaits backend integration.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Markdown Editor (Local Preview)</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <Input
                  label="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Input
                  label="Summary"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
                <Textarea
                  label="Markdown Body"
                  rows={10}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                />
                <Button type="submit" variant="primary" size="sm">
                  Save Local Preview
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Live Rendered Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-nexus-border bg-nexus-bg p-5 min-h-[300px]">
                <MarkdownRenderer content={body} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog
        isOpen={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        variant="danger"
        title={`Archive "${item.title}" (Preview)?`}
        description="Marks this content item as Archived in local preview memory only. No live public article is unpublished or deleted."
        confirmLabel="Archive Preview"
        onConfirm={() => {
          updateContentStatus(item.id, 'ARCHIVED');
          setArchiveOpen(false);
          toast({ variant: 'info', title: 'Content archived in local preview' });
        }}
      />
    </AdminShell>
  );
}
