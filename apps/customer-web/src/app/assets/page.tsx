'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  FileSpreadsheet,
  FileText,
  Film,
  Folder,
  FolderPlus,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Music,
  Search,
  UploadCloud,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  FileDropzone,
  Input,
  Modal,
  Notification,
  Progress,
  Select,
  SkeletonCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  buttonVariants,
  cn,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import type { AssetFileCategory } from '../../fixtures/customer-fixtures';

const CATEGORY_FILTERS: Array<{ value: 'all' | AssetFileCategory; label: string }> = [
  { value: 'all', label: 'All Types' },
  { value: 'image', label: 'Images' },
  { value: 'document', label: 'Documents' },
  { value: 'video', label: 'Video' },
  { value: 'audio', label: 'Audio' },
  { value: 'dataset', label: 'Datasets' },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function guessCategory(file: File): AssetFileCategory {
  if (file.type.startsWith('image/')) return 'image';
  if (file.type.startsWith('video/')) return 'video';
  if (file.type.startsWith('audio/')) return 'audio';
  if (file.type.includes('csv') || file.type.includes('json') || file.name.endsWith('.csv')) {
    return 'dataset';
  }
  return 'document';
}

function AssetIcon({ category }: { category: AssetFileCategory }) {
  if (category === 'image') return <ImageIcon className="w-5 h-5" aria-hidden="true" />;
  if (category === 'video') return <Film className="w-5 h-5" aria-hidden="true" />;
  if (category === 'audio') return <Music className="w-5 h-5" aria-hidden="true" />;
  if (category === 'dataset') return <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />;
  return <FileText className="w-5 h-5" aria-hidden="true" />;
}

export default function AssetsLibraryPage() {
  const {
    viewMode,
    setViewMode,
    folders,
    assets,
    profile,
    createFolder,
    addPreviewAsset,
  } = useCustomerPreview();
  const { toast } = useToast();

  const [selectedFolderId, setSelectedFolderId] = React.useState<string>('all');
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | AssetFileCategory>('all');
  const [query, setQuery] = React.useState('');
  const [layout, setLayout] = React.useState<'grid' | 'list'>('grid');

  const [uploadModalOpen, setUploadModalOpen] = React.useState(false);
  const [pendingFiles, setPendingFiles] = React.useState<File[]>([]);
  const [uploadFolderId, setUploadFolderId] = React.useState(folders[0]?.id ?? 'folder-brand');
  const [uploadProgress, setUploadProgress] = React.useState<number | null>(null);

  const [folderModalOpen, setFolderModalOpen] = React.useState(false);
  const [folderName, setFolderName] = React.useState('');
  const [folderDesc, setFolderDesc] = React.useState('');

  const filteredAssets = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return assets
      .filter((a) => (selectedFolderId === 'all' ? true : a.folderId === selectedFolderId))
      .filter((a) => (categoryFilter === 'all' ? true : a.category === categoryFilter))
      .filter((a) =>
        !q
          ? true
          : a.name.toLowerCase().includes(q) ||
            a.tags.some((t) => t.toLowerCase().includes(q)) ||
            a.notes.toLowerCase().includes(q),
      );
  }, [assets, selectedFolderId, categoryFilter, query]);

  const handleSimulateLocalUpload = () => {
    if (pendingFiles.length === 0) return;
    setUploadProgress(25);
    setTimeout(() => setUploadProgress(70), 180);
    setTimeout(() => {
      setUploadProgress(100);
      for (const file of pendingFiles) {
        addPreviewAsset({
          folderId: uploadFolderId,
          name: file.name,
          category: guessCategory(file),
          mimeType: file.type || 'application/octet-stream',
          sizeBytes: file.size || 1024,
          dimensionsOrDuration: 'Local file metadata',
          uploadedBy: `${profile.firstName} ${profile.lastName}`,
          uploadedAt: 'Just now (Local Preview)',
          tags: ['local-preview'],
          projectIds: [],
          notes: 'Registered in local UI preview only. No bytes uploaded to R2 or external storage.',
        });
      }
      setTimeout(() => {
        setUploadProgress(null);
        setPendingFiles([]);
        setUploadModalOpen(false);
        toast({
          title: 'Local preview upload complete',
          description: 'Added file metadata to local state only (zero external upload).',
          variant: 'success',
        });
      }, 220);
    }, 360);
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (folderName.trim().length < 2) return;
    const created = createFolder(
      folderName.trim(),
      folderDesc.trim() || 'Local preview asset folder.',
    );
    setSelectedFolderId(created.id);
    setFolderName('');
    setFolderDesc('');
    setFolderModalOpen(false);
    toast({ title: `Folder "${created.name}" created locally`, variant: 'success' });
  };

  return (
    <CustomerShell breadcrumbs={[{ label: 'Assets & Media Library' }]}>
      <div className="max-w-7xl mx-auto space-y-6">
        <PreviewStateBar label="Assets Local Preview" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">
              Assets & Media Library
            </h1>
            <p className="text-sm text-nexus-muted">
              Organize workspace brand kits, documents, datasets, and creative media.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setFolderModalOpen(true)}
            >
              <FolderPlus className="w-4 h-4" aria-hidden="true" />
              <span>New Folder</span>
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setUploadModalOpen(true)}
            >
              <UploadCloud className="w-4 h-4" aria-hidden="true" />
              <span>Upload Preview</span>
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Local-Only Storage Preview">
          Files selected in the dropzone are never uploaded to Cloudflare R2, S3, or external
          services. Future API dependencies:{' '}
          <code className="font-mono text-xs">POST /workspaces/:id/assets/upload-url</code> and{' '}
          <code className="font-mono text-xs">POST /workspaces/:id/assets</code>.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Folder Navigation Sidebar */}
          <Card className="lg:col-span-3 p-4 space-y-2 h-fit">
            <div className="flex items-center justify-between px-2 pb-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                Folders
              </h2>
              <Link
                href="/assets/folders"
                className="text-[11px] font-semibold text-nexus-primary hover:underline"
              >
                Manage
              </Link>
            </div>

            <button
              type="button"
              aria-pressed={selectedFolderId === 'all'}
              onClick={() => setSelectedFolderId('all')}
              className={cn(
                'w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer',
                selectedFolderId === 'all'
                  ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                  : 'text-nexus-muted hover:bg-nexus-surface-hover hover:text-nexus-text',
              )}
            >
              <span className="flex items-center gap-2">
                <Folder className="w-4 h-4" aria-hidden="true" />
                <span>All Assets</span>
              </span>
              <span>{assets.length}</span>
            </button>

            {folders.map((folder) => {
              const count = assets.filter((a) => a.folderId === folder.id).length;
              const active = selectedFolderId === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFolderId(folder.id)}
                  className={cn(
                    'w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'bg-nexus-light-teal text-nexus-primary font-semibold'
                      : 'text-nexus-muted hover:bg-nexus-surface-hover hover:text-nexus-text',
                  )}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Folder className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{folder.name}</span>
                  </span>
                  <span className="shrink-0">{count}</span>
                </button>
              );
            })}
          </Card>

          {/* Main Asset Browser */}
          <div className="lg:col-span-9 space-y-4">
            <Card className="p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1">
                  <Input
                    type="search"
                    aria-label="Search assets"
                    placeholder="Search files by filename, tag, or description..."
                    leftIcon={<Search className="w-4 h-4" />}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <div
                  role="group"
                  aria-label="Toggle asset layout"
                  className="inline-flex rounded-lg border border-nexus-border bg-nexus-bg p-0.5 self-start sm:self-auto"
                >
                  <button
                    type="button"
                    aria-label="Grid view"
                    aria-pressed={layout === 'grid'}
                    onClick={() => setLayout('grid')}
                    className={cn(
                      'p-1.5 rounded-md cursor-pointer',
                      layout === 'grid'
                        ? 'bg-nexus-surface text-nexus-primary shadow-sm'
                        : 'text-nexus-muted',
                    )}
                  >
                    <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    aria-pressed={layout === 'list'}
                    onClick={() => setLayout('list')}
                    className={cn(
                      'p-1.5 rounded-md cursor-pointer',
                      layout === 'list'
                        ? 'bg-nexus-surface text-nexus-primary shadow-sm'
                        : 'text-nexus-muted',
                    )}
                  >
                    <List className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div role="group" aria-label="Filter by file type" className="flex flex-wrap gap-1.5">
                {CATEGORY_FILTERS.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    aria-pressed={categoryFilter === cat.value}
                    onClick={() => setCategoryFilter(cat.value)}
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer',
                      categoryFilter === cat.value
                        ? 'bg-nexus-primary text-nexus-primary-fg border-nexus-primary font-semibold'
                        : 'bg-nexus-bg text-nexus-muted border-nexus-border hover:text-nexus-text',
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </Card>

            {viewMode === 'loading' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : viewMode === 'error' ? (
              <Notification variant="danger" title="Asset Library Preview Error">
                Simulated storage error state.{' '}
                <button
                  type="button"
                  onClick={() => setViewMode('populated')}
                  className="underline font-semibold ml-1 cursor-pointer"
                >
                  Restore preview
                </button>
              </Notification>
            ) : viewMode === 'empty' || filteredAssets.length === 0 ? (
              <EmptyState
                title="No assets in this view"
                description="Use the local upload preview dropzone to inspect metadata and folder organization."
                actionLabel="Open Upload Preview"
                onAction={() => setUploadModalOpen(true)}
                secondaryActionLabel={viewMode === 'empty' ? 'Restore Sample Assets' : undefined}
                onSecondaryAction={viewMode === 'empty' ? () => setViewMode('populated') : undefined}
              />
            ) : layout === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredAssets.map((asset) => (
                  <Card key={asset.id} interactive className="p-4 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-10 h-10 rounded-xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center">
                          <AssetIcon category={asset.category} />
                        </span>
                        <Badge variant="outline" size="sm" className="uppercase">
                          {asset.category}
                        </Badge>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-nexus-text truncate">
                          <Link
                            href={`/assets/${asset.id}`}
                            className="hover:text-nexus-primary transition-colors"
                          >
                            {asset.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-nexus-muted mt-0.5">
                          {formatBytes(asset.sizeBytes)} • {asset.dimensionsOrDuration}
                        </p>
                      </div>
                      <p className="text-xs text-nexus-muted line-clamp-2">{asset.notes}</p>
                    </div>

                    <div className="pt-3 border-t border-nexus-border flex items-center justify-between gap-2">
                      <span className="text-[11px] text-nexus-muted">{asset.uploadedAt}</span>
                      <Link
                        href={`/assets/${asset.id}`}
                        className={buttonVariants({ variant: 'outline', size: 'sm' })}
                      >
                        Inspect
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Asset</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAssets.map((asset) => (
                    <TableRow key={asset.id}>
                      <TableCell>
                        <Link
                          href={`/assets/${asset.id}`}
                          className="font-semibold text-nexus-text hover:text-nexus-primary"
                        >
                          {asset.name}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" size="sm" className="uppercase">
                          {asset.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-nexus-muted">
                        {formatBytes(asset.sizeBytes)}
                      </TableCell>
                      <TableCell className="text-xs text-nexus-muted">{asset.uploadedAt}</TableCell>
                      <TableCell>
                        <Link
                          href={`/assets/${asset.id}`}
                          className={buttonVariants({ variant: 'outline', size: 'sm' })}
                        >
                          Inspect
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      </div>

      {/* Upload Preview Modal */}
      <Modal
        isOpen={uploadModalOpen}
        onClose={() => {
          setUploadModalOpen(false);
          setUploadProgress(null);
        }}
        title="Upload Assets (Local Preview)"
        description="Simulates file selection and progress UI locally. No files leave your browser."
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setUploadModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={pendingFiles.length === 0 || uploadProgress !== null}
              onClick={handleSimulateLocalUpload}
            >
              Simulate Local Register
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="Target Folder"
            value={uploadFolderId}
            onChange={(e) => setUploadFolderId(e.target.value)}
            options={folders.map((f) => ({ value: f.id, label: f.name }))}
          />
          <FileDropzone
            multiple
            label="Select files for local metadata preview"
            description="Drop files or browse. Nothing is uploaded to R2 or external storage."
            onFilesSelected={setPendingFiles}
          />
          {uploadProgress !== null && (
            <Progress value={uploadProgress} label="Simulated local registration..." showValue />
          )}
        </div>
      </Modal>

      {/* New Folder Modal */}
      <Modal
        isOpen={folderModalOpen}
        onClose={() => setFolderModalOpen(false)}
        title="Create Folder (Local Preview)"
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setFolderModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="create-folder-form" variant="primary" size="sm">
              Create Folder
            </Button>
          </>
        }
      >
        <form id="create-folder-form" onSubmit={handleCreateFolder} className="space-y-4">
          <Input
            label="Folder Name"
            required
            placeholder="e.g., Q4 Press Kit"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
          />
          <Input
            label="Description"
            placeholder="Optional folder description"
            value={folderDesc}
            onChange={(e) => setFolderDesc(e.target.value)}
          />
        </form>
      </Modal>
    </CustomerShell>
  );
}
