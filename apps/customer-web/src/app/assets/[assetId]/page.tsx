'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { FileText, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  EmptyState,
  Notification,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AssetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const assetId = typeof params?.assetId === 'string' ? params.assetId : '';
  const { assets, folders, projects, deletePreviewAsset } = useCustomerPreview();
  const { toast } = useToast();
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  const asset = assets.find((a) => a.id === assetId);
  if (!asset) {
    return (
      <CustomerShell breadcrumbs={[{ label: 'Assets', href: '/assets' }, { label: 'Not Found' }]}>
        <EmptyState
          title="Asset not found"
          description="Return to the Assets Library to browse local preview files."
          actionLabel="Back to Assets"
          onAction={() => router.push('/assets')}
        />
      </CustomerShell>
    );
  }

  const folder = folders.find((f) => f.id === asset.folderId);
  const linkedProjects = projects.filter((p) => asset.projectIds.includes(p.id));

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Assets', href: '/assets' },
        { label: asset.name },
      ]}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="primary" size="sm" className="uppercase">
                {asset.category}
              </Badge>
              <Badge variant="outline" size="sm">
                Local Preview Asset
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-nexus-text break-all">{asset.name}</h1>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/assets" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Back to Library
            </Link>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Delete Preview</span>
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Preview Asset Representation">
          Binary storage downloads from R2/S3 are disabled during frontend-only development. Future
          dependency: <code className="font-mono text-xs">GET /workspaces/:id/assets/:assetId/download-url</code>.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Visual Preview Surface */}
          <Card className="lg:col-span-7 p-8 bg-nexus-bg flex flex-col items-center justify-center text-center min-h-[300px] space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-nexus-mint text-nexus-primary flex items-center justify-center">
              <FileText className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="space-y-1 max-w-md">
              <p className="text-sm font-semibold text-nexus-text">{asset.name}</p>
              <p className="text-xs text-nexus-muted">
                {asset.mimeType} • {formatBytes(asset.sizeBytes)} • {asset.dimensionsOrDuration}
              </p>
              <p className="text-xs text-nexus-muted pt-2 leading-relaxed">{asset.notes}</p>
            </div>
          </Card>

          {/* Metadata Panel */}
          <Card className="lg:col-span-5 p-6 space-y-5">
            <h2 className="text-base font-semibold text-nexus-text">Asset Metadata</h2>
            <dl className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between pb-2 border-b border-nexus-border">
                <dt className="text-nexus-muted">Folder</dt>
                <dd className="font-medium text-nexus-text">{folder?.name ?? 'Unfiled'}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-nexus-border">
                <dt className="text-nexus-muted">MIME Type</dt>
                <dd className="font-mono text-xs text-nexus-text">{asset.mimeType}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-nexus-border">
                <dt className="text-nexus-muted">Size</dt>
                <dd className="font-medium text-nexus-text">{formatBytes(asset.sizeBytes)}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-nexus-border">
                <dt className="text-nexus-muted">Specs</dt>
                <dd className="font-medium text-nexus-text">{asset.dimensionsOrDuration}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-nexus-border">
                <dt className="text-nexus-muted">Uploaded By</dt>
                <dd className="font-medium text-nexus-text">{asset.uploadedBy}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-nexus-border">
                <dt className="text-nexus-muted">Registered</dt>
                <dd className="font-medium text-nexus-text">{asset.uploadedAt}</dd>
              </div>
            </dl>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-nexus-muted uppercase tracking-wider">
                Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {asset.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" size="sm">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>

            {linkedProjects.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-nexus-border">
                <p className="text-xs font-semibold text-nexus-muted uppercase tracking-wider">
                  Linked Projects
                </p>
                <ul className="space-y-1.5">
                  {linkedProjects.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/projects/${p.id}`}
                        className="text-xs font-semibold text-nexus-primary hover:underline"
                      >
                        {p.name} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </div>
      </div>

      <AlertDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          deletePreviewAsset(asset.id);
          setDeleteOpen(false);
          toast({ title: 'Removed from local preview library', variant: 'info' });
          router.push('/assets');
        }}
        title="Remove asset from local preview?"
        description="This removes the sample record from local frontend state only. No cloud object is deleted."
        confirmLabel="Remove Preview"
        variant="danger"
      />
    </CustomerShell>
  );
}
