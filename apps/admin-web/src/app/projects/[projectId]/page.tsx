'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Notification,
  Progress,
  Select,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../../components/layout/admin-shell';
import { useAdminPreview } from '../../../context/admin-preview-context';
import { AdminProjectStatus } from '../../../fixtures/admin-fixtures';
import { FolderIcon } from '../../../components/common/admin-icons';

export default function AdminProjectDetailPage({
  params,
}: {
  params: { projectId: string };
}) {
  const { toast } = useToast();
  const { projects, customers, agencies, updateProjectStatus } = useAdminPreview();

  const project = projects.find((p) => p.id === params.projectId);

  if (!project) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={FolderIcon}
          title="Project record not found"
          description="Return to the Project Directory to inspect available preview records."
        />
        <div className="flex justify-center">
          <Link href="/projects" className={buttonVariants({ variant: 'primary' })}>
            Back to Projects
          </Link>
        </div>
      </AdminShell>
    );
  }

  const customer = customers.find((c) => c.id === project.customerId);
  const agency = project.agencyId ? agencies.find((a) => a.id === project.agencyId) : null;

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Projects', href: '/projects' },
        { label: project.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">{project.name}</h1>
              <Badge variant="primary" size="sm">
                {project.status.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Owner: {project.ownerName} • Updated {project.updatedAt}
            </p>
          </div>

          <div className="w-52">
            <Select
              label="Preview Status Override"
              value={project.status}
              onChange={(e) => {
                updateProjectStatus(project.id, e.target.value as AdminProjectStatus);
                toast({ variant: 'success', title: 'Project status updated locally' });
              }}
              options={[
                { value: 'PLANNING', label: 'Planning' },
                { value: 'ACTIVE', label: 'Active' },
                { value: 'IN_REVIEW', label: 'In Review' },
                { value: 'PAUSED', label: 'Paused' },
                { value: 'COMPLETED', label: 'Completed' },
              ]}
            />
          </div>
        </div>

        <Notification variant="info" title="Metadata-Only Project Governance Preview">
          Status updates operate in local preview memory only. Private customer files remain
          isolated from platform administration.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle className="text-base">Project Summary &amp; Associations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="text-nexus-text-secondary leading-relaxed">{project.summary}</p>
              <Progress value={project.progress} max={100} label="Delivery Progress" showValue />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-nexus-border">
                <div>
                  <p className="text-xs text-nexus-muted">Customer Organization</p>
                  {customer ? (
                    <Link
                      href={`/customers/${customer.id}`}
                      className="font-semibold text-nexus-primary hover:underline"
                    >
                      {customer.organization}
                    </Link>
                  ) : (
                    <p className="font-medium text-nexus-text">Unknown</p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-nexus-muted">Agency Association</p>
                  {agency ? (
                    <Link
                      href={`/agencies/${agency.id}`}
                      className="font-semibold text-nexus-primary hover:underline"
                    >
                      {agency.name}
                    </Link>
                  ) : (
                    <p className="font-medium text-nexus-text">Direct Customer Project</p>
                  )}
                </div>
              </div>
              <div className="pt-3 border-t border-nexus-border space-y-2">
                <p className="text-xs text-nexus-muted">Associated AI Studios</p>
                <div className="flex flex-wrap gap-2">
                  {project.studioSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/studios/${slug}`}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      /studios/{slug}
                    </Link>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-base">Activity History (Preview)</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {project.activity.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm text-nexus-text">
                    <span className="font-semibold">{item.actor}</span> — {item.summary}
                  </p>
                  <p className="text-xs text-nexus-muted mt-0.5">{item.timestamp}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
