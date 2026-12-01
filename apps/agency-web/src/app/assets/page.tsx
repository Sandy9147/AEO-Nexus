'use client';

import * as React from 'react';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  FileDropzone,
  Input,
  Modal,
  Notification,
  Select,
  SkeletonCard,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyAsset, AgencyAssetCategory } from '../../fixtures/agency-fixtures';
import { ArchiveIcon, PlusIcon, SearchIcon, TrashIcon } from '../../components/common/agency-icons';

const CATEGORY_LABELS: Record<AgencyAssetCategory, string> = {
  playbook: 'Playbook / SOP',
  template: 'Template',
  brand_kit: 'Client Brand Kit',
  report_deck: 'Report Deck',
  dataset: 'Dataset',
};

export default function AgencyAssetsPage() {
  const { toast } = useToast();
  const {
    assets,
    clients,
    selectedClientId,
    addPreviewAsset,
    deletePreviewAsset,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [query, setQuery] = React.useState('');
  const [categoryFilter, setCategoryFilter] = React.useState<'ALL' | AgencyAssetCategory>('ALL');
  const [uploadOpen, setUploadOpen] = React.useState(false);
  const [uploadCategory, setUploadCategory] = React.useState<AgencyAssetCategory>('playbook');
  const [uploadClientId, setUploadClientId] = React.useState<string>('SHARED');
  const [uploadNotes, setUploadNotes] = React.useState('');
  const [deleteTarget, setDeleteTarget] = React.useState<AgencyAsset | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return assets.filter((a) => {
      if (selectedClientId !== 'ALL' && a.clientId !== 'SHARED' && a.clientId !== selectedClientId) {
        return false;
      }
      if (categoryFilter !== 'ALL' && a.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.notes.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [assets, selectedClientId, categoryFilter, query]);

  const handleFilesSelected = (files: File[]) => {
    const first = files[0];
    if (!first) return;
    const kb = Math.max(1, Math.round(first.size / 1024));
    addPreviewAsset({
      name: first.name,
      category: uploadCategory,
      clientId: uploadClientId === 'SHARED' ? 'SHARED' : uploadClientId,
      mimeType: first.type || 'application/octet-stream',
      sizeLabel: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`,
      uploadedBy: 'Elena Vance',
      updatedAt: 'Just now',
      tags: [uploadCategory, 'local-preview'],
      notes: uploadNotes.trim() || 'Added in local frontend preview (no file uploaded to R2).',
    });
    setUploadNotes('');
    setUploadOpen(false);
    toast({
      variant: 'success',
      title: `${first.name} added to local preview library`,
      description: 'No file bytes were transmitted to Cloudflare R2 or external storage.',
    });
  };

  return (
    <AgencyShell breadcrumbs={[{ label: 'Agency Assets' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Agency Assets &amp; Shared Resources
            </h1>
            <p className="text-sm text-nexus-muted">
              Centralize reusable AEO playbooks, proposal templates, and client-scoped brand kits.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setUploadOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Register Asset Preview
          </Button>
        </div>

        <AgencyPreviewStateBar label="Agency Assets" />

        <Notification variant="info" title="Frontend Asset Library Preview (No Cloud Upload)">
          Files registered here stay strictly in browser memory during Stage F4. Presigned
          Cloudflare R2 storage uploads connect in backend integration stages.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated asset index error">
            Preview of the error notice displayed when agency assets cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={ArchiveIcon}
            title="No shared agency assets yet"
            description="Register reusable playbooks, SOPs, and client brand kits for your delivery team."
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
                  placeholder="Search assets, playbooks, or tags..."
                  aria-label="Search agency assets"
                  leftIcon={<SearchIcon className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter assets by category">
                {(['ALL', 'playbook', 'template', 'brand_kit', 'report_deck', 'dataset'] as const).map(
                  (cat) => {
                    const active = categoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                          active
                            ? 'bg-nexus-primary text-white border-nexus-primary'
                            : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                        }`}
                      >
                        {cat === 'ALL' ? 'All' : CATEGORY_LABELS[cat]}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={ArchiveIcon}
                title="No matching assets"
                description="Clear your search filter or category to inspect all shared agency resources."
                actionLabel="Reset Filters"
                onAction={() => {
                  setQuery('');
                  setCategoryFilter('ALL');
                }}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((asset) => {
                  const clientLabel =
                    asset.clientId === 'SHARED'
                      ? 'Agency Shared'
                      : clients.find((c) => c.id === asset.clientId)?.name ?? 'Client Asset';
                  return (
                    <Card key={asset.id} className="flex flex-col justify-between">
                      <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <Badge variant="primary" size="sm">
                              {CATEGORY_LABELS[asset.category]}
                            </Badge>
                            <Badge variant="outline" size="sm">
                              {clientLabel}
                            </Badge>
                          </div>
                          <div>
                            <h2 className="text-sm font-semibold text-nexus-text break-all">
                              {asset.name}
                            </h2>
                            <p className="text-xs text-nexus-muted mt-1 leading-relaxed">
                              {asset.notes}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {asset.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-nexus-bg border border-nexus-border text-nexus-muted"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-nexus-border text-xs text-nexus-muted">
                          <span>
                            {asset.sizeLabel} • {asset.uploadedBy}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Remove ${asset.name}`}
                            onClick={() => setDeleteTarget(asset)}
                            className="text-nexus-muted hover:text-nexus-danger"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      <Modal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Register Asset Preview (Local Only)"
        description="Select a file to add its metadata to local preview state. No network upload occurs."
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Asset Category"
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value as AgencyAssetCategory)}
              options={[
                { value: 'playbook', label: 'Playbook / SOP' },
                { value: 'template', label: 'Template' },
                { value: 'brand_kit', label: 'Client Brand Kit' },
                { value: 'report_deck', label: 'Report Deck' },
                { value: 'dataset', label: 'Dataset' },
              ]}
            />
            <Select
              label="Scope"
              value={uploadClientId}
              onChange={(e) => setUploadClientId(e.target.value)}
              options={[
                { value: 'SHARED', label: 'Agency Shared Resource' },
                ...clients.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />
          </div>
          <Input
            label="Asset Notes"
            placeholder="Describe intended use for delivery team..."
            value={uploadNotes}
            onChange={(e) => setUploadNotes(e.target.value)}
          />
          <FileDropzone
            label="Drop a sample file or browse (local metadata preview only)"
            onFilesSelected={handleFilesSelected}
          />
        </div>
      </Modal>

      <AlertDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        variant="danger"
        title={`Remove ${deleteTarget?.name ?? 'Asset'} (Preview)?`}
        description="Removes this record from local preview memory only. No cloud object or backend record is deleted."
        confirmLabel="Remove Preview"
        onConfirm={() => {
          if (!deleteTarget) return;
          deletePreviewAsset(deleteTarget.id);
          setDeleteTarget(null);
          toast({ variant: 'info', title: 'Asset removed from local preview' });
        }}
      />
    </AgencyShell>
  );
}
