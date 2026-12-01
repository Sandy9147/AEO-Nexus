'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Bell,
  Bot,
  CheckCircle2,
  GitBranch,
  History,
  Play,
  Plus,
  Save,
  Settings2,
  Trash2,
  Workflow as WorkflowIcon,
  Zap,
} from 'lucide-react';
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
  Notification,
  Select,
  Tabs,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../layout/customer-shell';
import { useCustomerPreview } from '../../context/customer-preview-context';
import {
  CustomerWorkflow,
  WORKFLOW_NODE_PALETTE,
  WorkflowNodeItem,
  WorkflowNodeKind,
} from '../../fixtures/customer-fixtures';

const NODE_KIND_META: Record<
  WorkflowNodeKind,
  {
    label: string;
    badgeVariant: 'primary' | 'accent' | 'warning' | 'success' | 'outline';
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  trigger: { label: 'Trigger', badgeVariant: 'primary', icon: Zap },
  ai_step: { label: 'AI Step', badgeVariant: 'accent', icon: Bot },
  condition: { label: 'Condition / Gate', badgeVariant: 'warning', icon: GitBranch },
  action: { label: 'Action', badgeVariant: 'success', icon: WorkflowIcon },
  notification: { label: 'Notification', badgeVariant: 'outline', icon: Bell },
};

const WORKFLOW_CATEGORIES = [
  { value: 'Research & AEO', label: 'Research & AEO' },
  { value: 'Content & Marketing', label: 'Content & Marketing' },
  { value: 'Operations', label: 'Operations' },
  { value: 'Sales & CRM', label: 'Sales & CRM' },
  { value: 'Governance', label: 'Governance' },
];

export interface WorkflowEditorClientProps {
  mode: 'create' | 'edit';
  workflow?: CustomerWorkflow;
}

export function WorkflowEditorClient({ mode, workflow }: WorkflowEditorClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { createWorkflow, updateWorkflow, workflowRuns } = useCustomerPreview();

  const [name, setName] = React.useState(
    workflow?.name ?? 'New Workspace Automation Preview',
  );
  const [description, setDescription] = React.useState(
    workflow?.description ??
      'Structured multi-step workflow blueprint with trigger, AI synthesis, approval checkpoint, and team notification.',
  );
  const [category, setCategory] = React.useState(workflow?.category ?? 'Operations');
  const [status, setStatus] = React.useState<CustomerWorkflow['status']>(
    workflow?.status ?? 'DRAFT',
  );
  const [nodes, setNodes] = React.useState<WorkflowNodeItem[]>(
    workflow?.nodes ?? [
      {
        id: 'draft-node-1',
        kind: 'trigger',
        title: 'Scheduled Weekly Trigger',
        subtitle: 'Mondays at 09:00 UTC (Preview)',
        config: { triggerType: 'schedule', schedule: '0 9 * * 1', source: 'Workspace Event' },
      },
      {
        id: 'draft-node-2',
        kind: 'ai_step',
        title: 'Synthesize Workspace Brief',
        subtitle: 'Grounded in Workspace Knowledge Base (Planned)',
        config: { studio: 'ai-research', outputFormat: 'Markdown Dossier', grounding: 'Knowledge Base' },
      },
    ],
  );
  const [selectedNodeId, setSelectedNodeId] = React.useState<string>(
    (workflow?.nodes[0]?.id ?? 'draft-node-1'),
  );
  const [activeTab, setActiveTab] = React.useState('canvas');
  const [newConfigKey, setNewConfigKey] = React.useState('');
  const [newConfigValue, setNewConfigValue] = React.useState('');
  const [nameError, setNameError] = React.useState<string | null>(null);

  const selectedNode = React.useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) ?? nodes[0] ?? null,
    [nodes, selectedNodeId],
  );

  const validationIssues = React.useMemo(() => {
    const issues: string[] = [];
    if (!name.trim()) issues.push('Workflow name is required.');
    if (nodes.length < 2) issues.push('Add at least 2 connected nodes (a trigger plus a follow-up step).');
    if (!nodes.some((n) => n.kind === 'trigger')) {
      issues.push('Include at least one Trigger node to start the workflow.');
    }
    if (nodes.some((n) => !n.title.trim())) {
      issues.push('Every node must have a non-empty step title.');
    }
    return issues;
  }, [name, nodes]);

  const sampleRuns = React.useMemo(
    () => (workflow ? workflowRuns.filter((r) => r.workflowId === workflow.id) : []),
    [workflow, workflowRuns],
  );

  const addNodeFromPalette = (kind: WorkflowNodeKind) => {
    const preset = WORKFLOW_NODE_PALETTE.find((item) => item.kind === kind);
    if (!preset) return;
    const nextId = `node-${Date.now()}-${nodes.length + 1}`;
    const created: WorkflowNodeItem = {
      id: nextId,
      kind,
      title: preset.defaultTitle,
      subtitle: preset.defaultSubtitle,
      config: { ...preset.defaultConfig },
    };
    setNodes((prev) => [...prev, created]);
    setSelectedNodeId(nextId);
    toast({
      variant: 'info',
      title: `${preset.label} added to canvas`,
      description: 'Configure node details in the right-hand inspector.',
    });
  };

  const moveNode = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= nodes.length) return;
    setNodes((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const removeNode = (id: string) => {
    setNodes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (selectedNodeId === id) {
        setSelectedNodeId(next[0]?.id ?? '');
      }
      return next;
    });
  };

  const updateSelectedNode = (patch: Partial<WorkflowNodeItem>) => {
    if (!selectedNode) return;
    setNodes((prev) =>
      prev.map((n) => (n.id === selectedNode.id ? { ...n, ...patch } : n)),
    );
  };

  const updateConfigEntry = (key: string, value: string) => {
    if (!selectedNode) return;
    updateSelectedNode({
      config: { ...selectedNode.config, [key]: value },
    });
  };

  const removeConfigEntry = (key: string) => {
    if (!selectedNode) return;
    const nextConfig = { ...selectedNode.config };
    delete nextConfig[key];
    updateSelectedNode({ config: nextConfig });
  };

  const addConfigEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const k = newConfigKey.trim();
    const v = newConfigValue.trim();
    if (!k || !selectedNode) return;
    updateConfigEntry(k, v || 'placeholder');
    setNewConfigKey('');
    setNewConfigValue('');
  };

  const handleSave = (publishPreview: boolean) => {
    if (!name.trim()) {
      setNameError('Please enter a workflow name.');
      return;
    }
    setNameError(null);

    if (publishPreview && validationIssues.length > 0) {
      toast({
        variant: 'warning',
        title: 'Resolve structural validation checks first',
        description: validationIssues[0],
      });
      return;
    }

    const nextStatus: CustomerWorkflow['status'] = publishPreview ? 'PREVIEW_PUBLISHED' : 'DRAFT';
    const triggerLabel =
      nodes.find((n) => n.kind === 'trigger')?.title ?? 'Manual Trigger (Preview)';

    if (mode === 'create') {
      const created = createWorkflow({
        name: name.trim(),
        description: description.trim(),
        category,
        nodes,
      });
      if (publishPreview) {
        updateWorkflow(created.id, { status: 'PREVIEW_PUBLISHED', triggerLabel });
      }
      toast({
        variant: 'success',
        title: publishPreview ? 'Workflow published to local preview' : 'Draft saved locally',
        description:
          'Stored in frontend preview state only. Live workflow scheduling awaits backend worker integration.',
      });
      router.push(`/workflows/${created.id}`);
    } else if (workflow) {
      setStatus(nextStatus);
      updateWorkflow(workflow.id, {
        name: name.trim(),
        description: description.trim(),
        category,
        status: nextStatus,
        triggerLabel,
        nodes,
      });
      toast({
        variant: 'success',
        title: publishPreview ? 'Workflow preview published' : 'Workflow draft updated',
        description:
          'Updated in local preview memory only. No live background queue or webhook was triggered.',
      });
    }
  };

  const canvasPanel = (
    <div className="space-y-5">
      {/* Workflow metadata bar */}
      <Card>
        <CardContent className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5">
            <Input
              label="Workflow Name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError(null);
              }}
              error={nameError ?? undefined}
              placeholder="e.g., Weekly AEO Question Digest"
            />
          </div>
          <div className="lg:col-span-4">
            <Input
              label="Short Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summarize what this workflow automates..."
            />
          </div>
          <div className="lg:col-span-3">
            <Select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={WORKFLOW_CATEGORIES}
            />
          </div>
        </CardContent>
      </Card>

      {/* Validation summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-nexus-border bg-nexus-surface px-4 py-3">
        <div className="flex items-center gap-2.5 text-sm">
          {validationIssues.length === 0 ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-nexus-success shrink-0" aria-hidden="true" />
              <span className="font-medium text-nexus-text">
                Structure valid ({nodes.length} nodes connected)
              </span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-nexus-warning shrink-0" aria-hidden="true" />
              <span className="font-medium text-nexus-text">
                {validationIssues.length} validation{' '}
                {validationIssues.length === 1 ? 'check' : 'checks'}: {validationIssues[0]}
              </span>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={status === 'PREVIEW_PUBLISHED' ? 'success' : status === 'PAUSED' ? 'warning' : 'outline'}>
            {status === 'PREVIEW_PUBLISHED'
              ? 'Preview Published'
              : status === 'PAUSED'
                ? 'Paused (Preview)'
                : 'Draft'}
          </Badge>
          <span className="text-xs text-nexus-muted">Frontend blueprint only</span>
        </div>
      </div>

      {/* 3-pane visual editor: Palette | Visual Node Canvas | Config Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Node Palette */}
        <Card className="xl:col-span-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Node Palette</CardTitle>
            <CardDescription className="text-xs">
              Click any step type to append it to the workflow sequence.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {WORKFLOW_NODE_PALETTE.map((item) => {
              const meta = NODE_KIND_META[item.kind];
              const Icon = meta.icon;
              return (
                <button
                  key={item.kind}
                  type="button"
                  onClick={() => addNodeFromPalette(item.kind)}
                  className="w-full text-left rounded-xl border border-nexus-border bg-nexus-bg/70 hover:bg-nexus-surface-hover hover:border-nexus-primary/40 p-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-nexus-text truncate">
                        {item.label}
                      </span>
                    </div>
                    <Plus className="w-4 h-4 text-nexus-muted shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-nexus-muted mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Center: Visual Node Canvas */}
        <Card className="xl:col-span-5">
          <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="text-sm">Visual Workflow Canvas</CardTitle>
              <CardDescription className="text-xs">
                Select a node to inspect or reorder its position in the execution sequence.
              </CardDescription>
            </div>
            <Badge variant="outline" size="sm">
              {nodes.length} steps
            </Badge>
          </CardHeader>
          <CardContent className="bg-nexus-bg/60 rounded-b-2xl p-4 sm:p-5 min-h-[420px]">
            {nodes.length === 0 ? (
              <EmptyState
                icon={WorkflowIcon}
                title="Canvas is empty"
                description="Add a Trigger node from the Node Palette on the left to start designing your workflow."
                actionLabel="Add Trigger Node"
                onAction={() => addNodeFromPalette('trigger')}
              />
            ) : (
              <ol className="space-y-0" aria-label="Workflow steps">
                {nodes.map((node, idx) => {
                  const meta = NODE_KIND_META[node.kind];
                  const Icon = meta.icon;
                  const isSelected = selectedNode?.id === node.id;
                  const configEntries = Object.entries(node.config);

                  return (
                    <li key={node.id} className="flex flex-col items-center">
                      <div
                        className={`w-full rounded-xl border p-4 transition-all ${
                          isSelected
                            ? 'border-nexus-primary bg-nexus-surface ring-2 ring-nexus-primary/20 shadow-card'
                            : 'border-nexus-border bg-nexus-surface hover:border-nexus-border-strong'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            className="flex items-start gap-3 text-left min-w-0 flex-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
                          >
                            <span className="w-9 h-9 rounded-xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0 mt-0.5">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-mono text-nexus-muted">
                                  STEP {idx + 1}
                                </span>
                                <Badge variant={meta.badgeVariant} size="sm">
                                  {meta.label}
                                </Badge>
                              </div>
                              <p className="text-sm font-semibold text-nexus-text mt-1 truncate">
                                {node.title || 'Untitled Step'}
                              </p>
                              <p className="text-xs text-nexus-muted mt-0.5 line-clamp-2">
                                {node.subtitle}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Move ${node.title} up`}
                              disabled={idx === 0}
                              onClick={() => moveNode(idx, -1)}
                              className="h-7 w-7"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Move ${node.title} down`}
                              disabled={idx === nodes.length - 1}
                              onClick={() => moveNode(idx, 1)}
                              className="h-7 w-7"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Remove ${node.title}`}
                              onClick={() => removeNode(node.id)}
                              className="h-7 w-7 text-nexus-muted hover:text-nexus-danger"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>

                        {configEntries.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-nexus-border flex flex-wrap gap-1.5">
                            {configEntries.slice(0, 3).map(([k, v]) => (
                              <span
                                key={k}
                                className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-md bg-nexus-bg border border-nexus-border text-nexus-muted"
                              >
                                <span className="text-nexus-text font-medium">{k}:</span>
                                <span className="truncate max-w-[140px]">{v}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {idx < nodes.length - 1 && (
                        <div className="flex flex-col items-center py-1" aria-hidden="true">
                          <div className="w-0.5 h-4 bg-nexus-border-strong" />
                          <ArrowDown className="w-3.5 h-3.5 text-nexus-muted -mt-1" />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </CardContent>
        </Card>

        {/* Right: Trigger & Action Configuration Panel */}
        <Card className="xl:col-span-4">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
              <CardTitle className="text-sm">Node Configuration Panel</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Edit trigger rules, AI studio targets, and action parameters locally.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!selectedNode ? (
              <p className="text-sm text-nexus-muted py-6 text-center">
                Select a node on the canvas to configure its properties.
              </p>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-nexus-border">
                  <Badge variant={NODE_KIND_META[selectedNode.kind].badgeVariant} size="sm">
                    {NODE_KIND_META[selectedNode.kind].label}
                  </Badge>
                  <span className="text-[11px] font-mono text-nexus-muted">{selectedNode.id}</span>
                </div>

                <Input
                  label="Step Title"
                  value={selectedNode.title}
                  onChange={(e) => updateSelectedNode({ title: e.target.value })}
                  placeholder="Enter step title"
                />

                <Textarea
                  label="Step Summary / Notes"
                  rows={2}
                  value={selectedNode.subtitle}
                  onChange={(e) => updateSelectedNode({ subtitle: e.target.value })}
                  placeholder="Describe what this node does..."
                />

                <div className="space-y-2.5 pt-2 border-t border-nexus-border">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                    Parameters ({Object.keys(selectedNode.config).length})
                  </h3>

                  {Object.entries(selectedNode.config).map(([k, v]) => (
                    <div key={k} className="flex items-end gap-2">
                      <div className="flex-1 min-w-0">
                        <Input
                          label={k}
                          value={v}
                          onChange={(e) => updateConfigEntry(k, e.target.value)}
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete parameter ${k}`}
                        onClick={() => removeConfigEntry(k)}
                        className="mb-0.5 text-nexus-muted hover:text-nexus-danger"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}

                  <form
                    onSubmit={addConfigEntry}
                    className="pt-2 border-t border-nexus-border space-y-2"
                  >
                    <p className="text-xs font-medium text-nexus-text">Add Parameter</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder="key (e.g. channel)"
                        aria-label="New parameter key"
                        value={newConfigKey}
                        onChange={(e) => setNewConfigKey(e.target.value)}
                      />
                      <Input
                        placeholder="value"
                        aria-label="New parameter value"
                        value={newConfigValue}
                        onChange={(e) => setNewConfigValue(e.target.value)}
                      />
                    </div>
                    <Button type="submit" variant="outline" size="sm" className="w-full">
                      <Plus className="w-3.5 h-3.5" /> Add Parameter
                    </Button>
                  </form>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const historyPanel = (
    <div className="space-y-4">
      <Notification variant="info" title="Sample Execution Data — Not Live Backend Runs">
        These records illustrate how execution history, timings, and approval pauses will render once
        the BullMQ workflow runtime and backend API (`GET /workflows/:id/runs`) are connected.
      </Notification>

      {sampleRuns.length === 0 ? (
        <EmptyState
          icon={History}
          title="No sample run history for this blueprint"
          description="Save or explore the Weekly AEO Question Digest blueprint to see illustrative dry-run traces."
        />
      ) : (
        <div className="space-y-3">
          {sampleRuns.map((run) => (
            <Card key={run.id}>
              <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        run.status === 'SAMPLE_SUCCESS'
                          ? 'success'
                          : run.status === 'SAMPLE_WARNING'
                            ? 'warning'
                            : 'danger'
                      }
                      size="sm"
                    >
                      {run.status === 'SAMPLE_SUCCESS'
                        ? 'Sample Pass'
                        : run.status === 'SAMPLE_WARNING'
                          ? 'Sample Approval Pause'
                          : 'Sample Error'}
                    </Badge>
                    <span className="text-xs font-mono text-nexus-muted">{run.id}</span>
                    <span className="text-xs text-nexus-muted">• {run.startedAt}</span>
                  </div>
                  <p className="text-sm text-nexus-text">{run.summary}</p>
                </div>
                <div className="text-xs font-mono text-nexus-muted shrink-0">
                  {run.durationLabel}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Workflows', href: '/workflows' },
        { label: mode === 'create' ? 'New Workflow' : name || 'Workflow Editor' },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                {mode === 'create' ? 'Create Workflow Blueprint' : name}
              </h1>
              <Badge variant="accent" size="sm">
                Visual Editor Preview
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Assemble triggers, AI steps, approval checkpoints, and workspace actions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href="/workflows" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Back to Workflows
            </Link>
            <Button variant="secondary" size="sm" onClick={() => handleSave(false)}>
              <Save className="w-4 h-4" /> Save Draft
            </Button>
            <Button variant="primary" size="sm" onClick={() => handleSave(true)}>
              <Play className="w-4 h-4" /> Publish Preview
            </Button>
          </div>
        </div>

        <Notification variant="info" title="Interactive Frontend Workflow Builder Preview">
          Node changes, ordering, and draft/publish status are saved in local preview state. Live
          scheduled triggers, webhooks, and worker execution require backend endpoints (
          <code className="font-mono text-xs">POST /workflows</code>,{' '}
          <code className="font-mono text-xs">POST /workflows/:id/publish</code>).
        </Notification>

        <Tabs
          ariaLabel="Workflow editor sections"
          value={activeTab}
          onValueChange={setActiveTab}
          items={[
            {
              value: 'canvas',
              label: 'Visual Editor & Configuration',
              badge: nodes.length,
              content: canvasPanel,
            },
            {
              value: 'history',
              label: 'Sample Execution History',
              badge: sampleRuns.length,
              content: historyPanel,
            },
          ]}
        />
      </div>
    </CustomerShell>
  );
}
