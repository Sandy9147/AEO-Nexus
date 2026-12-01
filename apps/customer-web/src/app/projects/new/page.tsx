'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ALL_STUDIOS,
  Button,
  Card,
  Checkbox,
  Input,
  Notification,
  Select,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';
import type { ProjectStatus } from '../../../fixtures/customer-fixtures';

const FEATURED_STUDIO_OPTIONS = ALL_STUDIOS.slice(0, 8);

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject } = useCustomerPreview();
  const { toast } = useToast();

  const [name, setName] = React.useState('');
  const [summary, setSummary] = React.useState('');
  const [status, setStatus] = React.useState<ProjectStatus>('PLANNING');
  const [dueDate, setDueDate] = React.useState('2026-10-30');
  const [tagsText, setTagsText] = React.useState('AEO, Launch');
  const [selectedStudios, setSelectedStudios] = React.useState<string[]>(['ai-writing', 'seo-aeo']);
  const [nameError, setNameError] = React.useState<string | undefined>();

  const toggleStudio = (slug: string) => {
    setSelectedStudios((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setNameError('Please enter a project name (at least 2 characters).');
      return;
    }
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const created = createProject({
      name: name.trim(),
      summary: summary.trim() || 'Created in local frontend preview mode.',
      status,
      dueDate,
      tags: tags.length > 0 ? tags : ['Preview'],
      studioSlugs: selectedStudios,
    });
    toast({
      title: 'Project created locally',
      description: `Opening preview workspace for "${created.name}".`,
      variant: 'success',
    });
    router.push(`/projects/${created.id}`);
  };

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Projects', href: '/projects' },
        { label: 'Create Project' },
      ]}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Create New Project
          </h1>
          <p className="text-sm text-nexus-muted">
            Configure a workspace project and associate relevant AI studios.
          </p>
        </div>

        <Notification variant="info" title="Local Preview Creation">
          Submitted projects are saved only in local frontend memory. Future API dependency:{' '}
          <code className="font-mono text-xs">POST /workspaces/:workspaceId/projects</code>.
        </Notification>

        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Input
              label="Project Name"
              required
              placeholder="e.g., Q4 Enterprise Content & AEO Audit"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError(undefined);
              }}
              error={nameError}
            />

            <Textarea
              label="Project Summary"
              rows={4}
              placeholder="Describe deliverables, milestones, and target outcomes..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                options={[
                  { value: 'PLANNING', label: 'Planning' },
                  { value: 'ACTIVE', label: 'Active' },
                  { value: 'REVIEW', label: 'In Review' },
                ]}
              />
              <Input
                label="Target Due Date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              <Input
                label="Tags (comma-separated)"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
              />
            </div>

            <fieldset className="space-y-2.5 pt-2 border-t border-nexus-border">
              <legend className="text-sm font-medium text-nexus-text">
                Associate AI Studios (Optional)
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FEATURED_STUDIO_OPTIONS.map((studio) => (
                  <Checkbox
                    key={studio.slug}
                    label={studio.name}
                    description={studio.pillar}
                    checked={selectedStudios.includes(studio.slug)}
                    onChange={() => toggleStudio(studio.slug)}
                  />
                ))}
              </div>
            </fieldset>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-nexus-border">
              <Link href="/projects" className={buttonVariants({ variant: 'outline', size: 'md' })}>
                Cancel
              </Link>
              <Button type="submit" variant="primary" size="md">
                Create Preview Project
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </CustomerShell>
  );
}
