'use client';

import * as React from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  MarkdownRenderer,
  Modal,
  Notification,
  Select,
  SkeletonCard,
  Textarea,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyProposal, ProposalStatus } from '../../fixtures/agency-fixtures';
import { FileTextIcon, PlusIcon } from '../../components/common/agency-icons';

const STATUS_BADGE: Record<
  ProposalStatus,
  { label: string; variant: 'outline' | 'accent' | 'success' | 'warning' }
> = {
  DRAFT: { label: 'Draft', variant: 'outline' },
  SENT_PREVIEW: { label: 'Sent (Preview)', variant: 'accent' },
  APPROVED_PREVIEW: { label: 'Approved (Preview)', variant: 'success' },
  REVISION_REQUESTED: { label: 'Revision Requested', variant: 'warning' },
};

export default function AgencyProposalsPage() {
  const { toast } = useToast();
  const {
    proposals,
    clients,
    servicePackages,
    staff,
    selectedClientId,
    createProposal,
    updateProposalStatus,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [previewProposal, setPreviewProposal] = React.useState<AgencyProposal | null>(null);
  const [createOpen, setCreateOpen] = React.useState(false);

  const [title, setTitle] = React.useState('');
  const [clientId, setClientId] = React.useState(clients[0]?.id ?? '');
  const [pkgId, setPkgId] = React.useState(servicePackages[0]?.id ?? '');
  const [owner, setOwner] = React.useState(staff[0]?.name ?? 'Elena Vance');
  const [markdownBody, setMarkdownBody] = React.useState(
    '# Proposal Blueprint\n\n## Objective\nOutline target AEO visibility goals and governed studio workflows.\n\n## Deliverables\n- Baseline 25-prompt audit\n- Structured comparison hubs',
  );

  const scoped = React.useMemo(
    () =>
      selectedClientId === 'ALL'
        ? proposals
        : proposals.filter((p) => p.clientId === selectedClientId),
    [proposals, selectedClientId],
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const created = createProposal({
      clientId: clientId || clients[0]?.id || 'cli-veridian-cloud',
      title: title.trim(),
      servicePackageId: pkgId || servicePackages[0]?.id || 'pkg-aeo-foundation',
      owner,
      markdownBody,
      deliverableHighlights: [
        'Structured AEO deliverable roadmap',
        'Dedicated isolated client workspace preview',
      ],
    });
    setTitle('');
    setCreateOpen(false);
    setPreviewProposal(created);
    toast({ variant: 'success', title: 'Proposal draft created locally' });
  };

  return (
    <AgencyShell breadcrumbs={[{ label: 'Proposals & Deliverable Previews' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Proposals &amp; Client-Facing Deliverable Previews
            </h1>
            <p className="text-sm text-nexus-muted">
              Draft scoped Markdown proposals, preview client-facing presentations, and track local
              sign-off states.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="w-4 h-4" /> Draft Proposal
          </Button>
        </div>

        <AgencyPreviewStateBar label="Proposals & Decks" />

        <Notification variant="info" title="Frontend Proposal & Sign-Off Preview">
          Sending or approving a proposal updates local preview status only. No external email, PDF
          dispatch, or e-signature contract is executed.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated proposals load error">
            Preview of the error notice when agency proposals cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={FileTextIcon}
            title="No client proposals drafted yet"
            description="Create a Markdown proposal linked to a service package blueprint to inspect client-facing deliverable previews."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {scoped.map((prop) => {
              const client = clients.find((c) => c.id === prop.clientId);
              const pkg = servicePackages.find((s) => s.id === prop.servicePackageId);
              const badge = STATUS_BADGE[prop.status];

              return (
                <Card key={prop.id} className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <Badge variant={badge.variant} size="sm">
                        {badge.label}
                      </Badge>
                      <span className="text-xs text-nexus-muted">{prop.updatedAt}</span>
                    </div>
                    <CardTitle className="text-base mt-2">{prop.title}</CardTitle>
                    <CardDescription>
                      {client?.name ?? 'Client'} • {pkg?.name ?? 'Custom Scope'} • {prop.commercialLabel}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-1 text-xs text-nexus-text-secondary">
                      {prop.deliverableHighlights.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-nexus-border">
                      <span className="text-xs text-nexus-muted">Owner: {prop.owner}</span>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setPreviewProposal(prop)}
                        >
                          Client Preview
                        </Button>
                        {prop.status === 'DRAFT' && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => {
                              updateProposalStatus(prop.id, 'SENT_PREVIEW');
                              toast({
                                variant: 'success',
                                title: 'Marked Sent in local preview',
                                description: 'No external email was sent.',
                              });
                            }}
                          >
                            Mark Sent Preview
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Client-Facing Deliverable Preview Modal */}
      <Modal
        isOpen={Boolean(previewProposal)}
        onClose={() => setPreviewProposal(null)}
        title={previewProposal?.title ?? 'Client Deliverable Preview'}
        description="Client-facing presentation preview — status actions update local state only."
        size="lg"
      >
        {previewProposal && (
          <div className="space-y-4">
            <div className="rounded-xl border border-nexus-border bg-nexus-bg p-5 max-h-[55vh] overflow-y-auto">
              <MarkdownRenderer content={previewProposal.markdownBody} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-nexus-border">
              <Badge variant={STATUS_BADGE[previewProposal.status].variant} size="sm">
                Status: {STATUS_BADGE[previewProposal.status].label}
              </Badge>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    updateProposalStatus(previewProposal.id, 'REVISION_REQUESTED');
                    setPreviewProposal({ ...previewProposal, status: 'REVISION_REQUESTED' });
                    toast({ variant: 'warning', title: 'Marked Revision Requested (Preview)' });
                  }}
                >
                  Request Revision Preview
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    updateProposalStatus(previewProposal.id, 'APPROVED_PREVIEW');
                    setPreviewProposal({ ...previewProposal, status: 'APPROVED_PREVIEW' });
                    toast({ variant: 'success', title: 'Marked Approved (Preview)' });
                  }}
                >
                  Approve Preview
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Draft Proposal Modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Draft Client Proposal (Preview)">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Proposal Title"
            placeholder="e.g., Q4 Multi-Region AEO Expansion"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Client Organization"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              options={clients.map((c) => ({ value: c.id, label: c.name }))}
            />
            <Select
              label="Service Package"
              value={pkgId}
              onChange={(e) => setPkgId(e.target.value)}
              options={servicePackages.map((s) => ({ value: s.id, label: s.name }))}
            />
          </div>
          <Select
            label="Proposal Owner"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            options={staff.map((m) => ({ value: m.name, label: m.name }))}
          />
          <Textarea
            label="Proposal Markdown Content"
            rows={6}
            value={markdownBody}
            onChange={(e) => setMarkdownBody(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create &amp; Preview
            </Button>
          </div>
        </form>
      </Modal>
    </AgencyShell>
  );
}
