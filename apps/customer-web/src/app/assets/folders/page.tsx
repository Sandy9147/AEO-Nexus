'use client';

import * as React from 'react';
import Link from 'next/link';
import { Folder, FolderPlus } from 'lucide-react';
import { Badge, Button, Card, Input, Modal, buttonVariants, useToast } from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';

export default function AssetFoldersPage() {
  const { folders, assets, createFolder } = useCustomerPreview();
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [desc, setDesc] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return;
    const created = createFolder(name.trim(), desc.trim() || 'Local preview folder.');
    setName('');
    setDesc('');
    setOpen(false);
    toast({ title: `Created "${created.name}" locally`, variant: 'success' });
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Assets', href: '/assets' },
        { label: 'Folders' },
      ]}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-nexus-text">Asset Folders</h1>
            <p className="text-sm text-nexus-muted">
              Organize workspace media into clear folder hierarchies (local preview state).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/assets" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Back to Library
            </Link>
            <Button type="button" variant="primary" size="sm" onClick={() => setOpen(true)}>
              <FolderPlus className="w-4 h-4" aria-hidden="true" />
              <span>New Folder</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {folders.map((folder) => {
            const count = assets.filter((a) => a.folderId === folder.id).length;
            return (
              <Card key={folder.id} className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center">
                    <Folder className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <Badge variant="outline" size="sm">
                    {count} files
                  </Badge>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-nexus-text">{folder.name}</h2>
                  <p className="text-xs text-nexus-muted mt-1">{folder.description}</p>
                </div>
                <p className="text-[11px] text-nexus-muted pt-2 border-t border-nexus-border">
                  Updated {folder.updatedAt}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="New Asset Folder (Local Preview)"
        footer={
          <>
            <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="folders-create" variant="primary" size="sm">
              Create Folder
            </Button>
          </>
        }
      >
        <form id="folders-create" onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Folder Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </form>
      </Modal>
    </CustomerShell>
  );
}
