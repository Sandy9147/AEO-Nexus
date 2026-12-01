'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Edit3, Eye, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  MarkdownRenderer,
  Notification,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';

export default function KnowledgeDocumentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const documentId = typeof params?.documentId === 'string' ? params.documentId : '';
  const { knowledgeDocs, updateKnowledgeDoc, deleteKnowledgeDoc } = useCustomerPreview();
  const { toast } = useToast();

  const doc = knowledgeDocs.find((d) => d.id === documentId);
  const [editing, setEditing] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [editTitle, setEditTitle] = React.useState(doc?.title ?? '');
  const [editSummary, setEditSummary] = React.useState(doc?.summary ?? '');
  const [editContent, setEditContent] = React.useState(doc?.content ?? '');

  React.useEffect(() => {
    if (doc) {
      setEditTitle(doc.title);
      setEditSummary(doc.summary);
      setEditContent(doc.content);
    }
  }, [doc]);

  if (!doc) {
    return (
      <CustomerShell breadcrumbs={[{ label: 'Knowledge Base', href: '/knowledge' }, { label: 'Not Found' }]}>
        <EmptyState
          title="Document not found"
          description="Return to the Knowledge Base to select an available preview document."
          actionLabel="Back to Knowledge Base"
          onAction={() => router.push('/knowledge')}
        />
      </CustomerShell>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editTitle.trim().length < 2) return;
    updateKnowledgeDoc(doc.id, {
      title: editTitle.trim(),
      summary: editSummary.trim(),
      content: editContent,
    });
    setEditing(false);
    toast({
      title: `Saved revision v${doc.version + 1} locally`,
      description: 'Local preview update only — no backend indexing performed.',
      variant: 'success',
    });
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Knowledge Base', href: '/knowledge' },
        { label: doc.title },
      ]}
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm">
                {doc.category}
              </Badge>
              <Badge variant="outline" size="sm">
                Revision v{doc.version}
              </Badge>
              <span className="text-xs text-nexus-muted">
                {doc.author} • Updated {doc.updatedAt}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-nexus-text">{doc.title}</h1>
            <p className="text-sm text-nexus-muted">{doc.summary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEditing((prev) => !prev)}
            >
              {editing ? (
                <>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Mode</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit Preview</span>
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Delete</span>
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Local Document State">
          Revisions stay in frontend memory only. No embeddings or search indexing are executed.
        </Notification>

        {editing ? (
          <Card className="p-6">
            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Title"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <Input
                label="Summary"
                value={editSummary}
                onChange={(e) => setEditSummary(e.target.value)}
              />
              <Textarea
                label="Markdown Content"
                rows={14}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="font-mono text-xs"
              />
              <div className="flex items-center justify-end gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save Revision Preview
                </Button>
              </div>
            </form>
          </Card>
        ) : (
          <Card className="p-6 sm:p-8 space-y-6">
            <MarkdownRenderer content={doc.content} />
            <div className="pt-4 border-t border-nexus-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {doc.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" size="sm">
                    #{tag}
                  </Badge>
                ))}
              </div>
              <Link href="/knowledge" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                ← All Documents
              </Link>
            </div>
          </Card>
        )}
      </div>

      <AlertDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          deleteKnowledgeDoc(doc.id);
          setDeleteOpen(false);
          toast({ title: 'Document removed from local preview', variant: 'info' });
          router.push('/knowledge');
        }}
        title="Delete document in local preview?"
        description="This removes the document from local frontend state only. No backend deletion occurs."
        confirmLabel="Delete Preview"
        variant="danger"
      />
    </CustomerShell>
  );
}
