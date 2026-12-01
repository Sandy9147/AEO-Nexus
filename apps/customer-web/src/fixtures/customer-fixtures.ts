/**
 * AEO Nexus Customer Portal — Isolated Deterministic Frontend Fixture Layer
 *
 * BOUNDARY RULE:
 * All datasets in this module are strictly local frontend fixtures used to render
 * complete populated, empty, loading, and error UI states during Stage F3.
 * Zero backend requests, zero R2 uploads, zero Stripe billing calls, and zero
 * fake authentication tokens are executed from this module.
 */

export type PreviewViewMode = 'populated' | 'empty' | 'loading' | 'error';

export interface CustomerWorkspace {
  id: string;
  name: string;
  slug: string;
  industry: string;
  role: 'WORKSPACE_OWNER' | 'WORKSPACE_ADMIN' | 'WORKSPACE_MANAGER' | 'EDITOR' | 'VIEWER';
  memberCount: number;
  planLabel: string;
  website: string;
  brandPrimaryHex: string;
  brandVoice: string;
  isLocalPreview: true;
}

export type ProjectStatus = 'ACTIVE' | 'PLANNING' | 'REVIEW' | 'COMPLETED' | 'ARCHIVED';

export interface ProjectTaskItem {
  id: string;
  title: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assignee: string;
  dueDate: string;
}

export interface ProjectActivityItem {
  id: string;
  actor: string;
  summary: string;
  timestamp: string;
}

export interface CustomerProject {
  id: string;
  workspaceId: string;
  name: string;
  summary: string;
  status: ProjectStatus;
  owner: string;
  dueDate: string;
  progress: number;
  tags: string[];
  studioSlugs: string[];
  assetIds: string[];
  tasks: ProjectTaskItem[];
  activity: ProjectActivityItem[];
  updatedAt: string;
  isLocalPreview: true;
}

export type AssetFileCategory = 'image' | 'document' | 'video' | 'audio' | 'dataset';

export interface CustomerAssetFolder {
  id: string;
  name: string;
  description: string;
  updatedAt: string;
}

export interface CustomerAsset {
  id: string;
  folderId: string;
  name: string;
  category: AssetFileCategory;
  mimeType: string;
  sizeBytes: number;
  dimensionsOrDuration: string;
  uploadedBy: string;
  uploadedAt: string;
  tags: string[];
  projectIds: string[];
  notes: string;
  isLocalPreview: true;
}

export type KnowledgeCategory =
  | 'Brand Guidelines'
  | 'AEO Research'
  | 'Product Specs'
  | 'SOPs & Playbooks'
  | 'Audience & ICP';

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: KnowledgeCategory;
  summary: string;
  content: string;
  tags: string[];
  author: string;
  version: number;
  updatedAt: string;
  isLocalPreview: true;
}

export type WorkflowNodeKind = 'trigger' | 'ai_step' | 'condition' | 'action' | 'notification';

export interface WorkflowNodeItem {
  id: string;
  kind: WorkflowNodeKind;
  title: string;
  subtitle: string;
  config: Record<string, string>;
}

export interface WorkflowSampleRun {
  id: string;
  workflowId: string;
  status: 'SAMPLE_SUCCESS' | 'SAMPLE_WARNING' | 'SAMPLE_FAILED';
  startedAt: string;
  durationLabel: string;
  summary: string;
  isSampleRun: true;
}

export interface CustomerWorkflow {
  id: string;
  name: string;
  description: string;
  status: 'DRAFT' | 'PREVIEW_PUBLISHED' | 'PAUSED';
  category: string;
  triggerLabel: string;
  updatedAt: string;
  nodes: WorkflowNodeItem[];
  isLocalPreview: true;
}

export type NotificationCategory = 'studio' | 'project' | 'workflow' | 'governance' | 'billing';

export interface CustomerNotification {
  id: string;
  title: string;
  description: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  href: string;
  isLocalPreview: true;
}

export interface CustomerActivityEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  category: NotificationCategory;
  timestamp: string;
  href: string;
  isLocalPreview: true;
}

export interface TeamMemberFixture {
  id: string;
  name: string;
  email: string;
  role: 'WORKSPACE_OWNER' | 'WORKSPACE_ADMIN' | 'WORKSPACE_MANAGER' | 'EDITOR' | 'VIEWER';
  status: 'ACTIVE' | 'INVITED_PREVIEW';
  lastActive: string;
}

export interface DeviceSessionFixture {
  id: string;
  device: string;
  browser: string;
  locationLabel: string;
  lastSeen: string;
  current: boolean;
}

export const FIXTURE_WORKSPACES: CustomerWorkspace[] = [
  {
    id: 'ws-acme-growth',
    name: 'Acme Growth Studio',
    slug: 'acme-growth-studio',
    industry: 'B2B SaaS & Marketing Operations',
    role: 'WORKSPACE_OWNER',
    memberCount: 5,
    planLabel: 'Growth Tier (Illustrative)',
    website: 'https://acme-growth.example',
    brandPrimaryHex: '#087F75',
    brandVoice: 'Executive, concise, evidence-backed',
    isLocalPreview: true,
  },
  {
    id: 'ws-northstar-commerce',
    name: 'Northstar Commerce',
    slug: 'northstar-commerce',
    industry: 'Direct-to-Consumer E-Commerce',
    role: 'WORKSPACE_ADMIN',
    memberCount: 3,
    planLabel: 'Starter Tier (Illustrative)',
    website: 'https://northstar.example',
    brandPrimaryHex: '#087F75',
    brandVoice: 'Approachable, structured, product-focused',
    isLocalPreview: true,
  },
];

export const FIXTURE_PROJECTS: CustomerProject[] = [
  {
    id: 'proj-q3-aeo-launch',
    workspaceId: 'ws-acme-growth',
    name: 'Q3 AEO Visibility & Content Sprint',
    summary:
      'Audit answer-engine question gaps, publish structured comparison guides, and refresh product documentation.',
    status: 'ACTIVE',
    owner: 'Maya Lin',
    dueDate: '2026-09-30',
    progress: 68,
    tags: ['AEO', 'Content', 'Launch'],
    studioSlugs: ['seo-aeo', 'ai-research', 'ai-writing', 'ai-website'],
    assetIds: ['asset-brand-guide', 'asset-aeo-matrix', 'asset-hero-mockup'],
    tasks: [
      {
        id: 't-101',
        title: 'Compile top 25 buyer comparison prompts in SEO & AEO Studio',
        status: 'DONE',
        priority: 'HIGH',
        assignee: 'Maya Lin',
        dueDate: '2026-08-18',
      },
      {
        id: 't-102',
        title: 'Draft structured architecture comparison guide',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        assignee: 'David Ortiz',
        dueDate: '2026-08-29',
      },
      {
        id: 't-103',
        title: 'Review FAQ schema and landing page copy with product lead',
        status: 'TODO',
        priority: 'MEDIUM',
        assignee: 'Priya Nair',
        dueDate: '2026-09-10',
      },
    ],
    activity: [
      {
        id: 'pa-1',
        actor: 'Maya Lin',
        summary: 'Completed AEO question-gap checklist and linked SEO & AEO Studio.',
        timestamp: '2 hours ago',
      },
      {
        id: 'pa-2',
        actor: 'David Ortiz',
        summary: 'Attached Q3 AEO Comparison Matrix CSV to project assets.',
        timestamp: 'Yesterday',
      },
    ],
    updatedAt: '2 hours ago',
    isLocalPreview: true,
  },
  {
    id: 'proj-website-refresh',
    workspaceId: 'ws-acme-growth',
    name: 'Enterprise Product Site Refresh',
    summary:
      'Align marketing pages, visual design tokens, and modular landing sections with updated brand identity.',
    status: 'REVIEW',
    owner: 'David Ortiz',
    dueDate: '2026-09-15',
    progress: 84,
    tags: ['Website', 'Design System'],
    studioSlugs: ['ai-website', 'ai-design', 'ai-writing'],
    assetIds: ['asset-hero-mockup', 'asset-brand-guide'],
    tasks: [
      {
        id: 't-201',
        title: 'Audit light and dark contrast tokens across landing blocks',
        status: 'DONE',
        priority: 'HIGH',
        assignee: 'David Ortiz',
        dueDate: '2026-08-14',
      },
      {
        id: 't-202',
        title: 'Finalize mobile drawer accessibility checks',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        assignee: 'Hannah Park',
        dueDate: '2026-09-04',
      },
    ],
    activity: [
      {
        id: 'pa-3',
        actor: 'Hannah Park',
        summary: 'Moved project to Review after verifying responsive tablet breakpoints.',
        timestamp: '5 hours ago',
      },
    ],
    updatedAt: '5 hours ago',
    isLocalPreview: true,
  },
  {
    id: 'proj-ops-automation',
    workspaceId: 'ws-acme-growth',
    name: 'Lead Triage & Briefing Automation',
    summary:
      'Design an approval-gated workflow that summarizes inbound discovery notes and routes weekly digests.',
    status: 'PLANNING',
    owner: 'Priya Nair',
    dueDate: '2026-10-12',
    progress: 30,
    tags: ['Workflows', 'Agents', 'Ops'],
    studioSlugs: ['automation', 'ai-agents', 'sales-crm'],
    assetIds: ['asset-workflow-spec'],
    tasks: [
      {
        id: 't-301',
        title: 'Define human-approval criteria for outbound CRM notes',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        assignee: 'Priya Nair',
        dueDate: '2026-09-08',
      },
      {
        id: 't-302',
        title: 'Draft webhook payload schema for future API integration',
        status: 'TODO',
        priority: 'MEDIUM',
        assignee: 'Liam Brooks',
        dueDate: '2026-09-20',
      },
    ],
    activity: [
      {
        id: 'pa-4',
        actor: 'Priya Nair',
        summary: 'Created initial 4-node workflow blueprint in Workflows preview.',
        timestamp: '1 day ago',
      },
    ],
    updatedAt: '1 day ago',
    isLocalPreview: true,
  },
  {
    id: 'proj-knowledge-hub',
    workspaceId: 'ws-acme-growth',
    name: 'Workspace Knowledge Base Standardization',
    summary:
      'Consolidate SOPs, editorial voice guides, and product specifications into versioned Markdown articles.',
    status: 'COMPLETED',
    owner: 'Hannah Park',
    dueDate: '2026-08-01',
    progress: 100,
    tags: ['Knowledge', 'Governance'],
    studioSlugs: ['ai-document', 'business-os', 'ai-chat'],
    assetIds: ['asset-brand-guide'],
    tasks: [
      {
        id: 't-401',
        title: 'Publish canonical Brand Voice & Messaging Playbook v2',
        status: 'DONE',
        priority: 'MEDIUM',
        assignee: 'Hannah Park',
        dueDate: '2026-07-28',
      },
    ],
    activity: [
      {
        id: 'pa-5',
        actor: 'Hannah Park',
        summary: 'Marked Knowledge Base Standardization complete.',
        timestamp: '4 days ago',
      },
    ],
    updatedAt: '4 days ago',
    isLocalPreview: true,
  },
  {
    id: 'proj-northstar-catalog',
    workspaceId: 'ws-northstar-commerce',
    name: 'Autumn Collection SKU Enrichment',
    summary:
      'Standardize product descriptions, sizing FAQs, and launch campaign drafts across 40 seasonal SKUs.',
    status: 'ACTIVE',
    owner: 'Maya Lin',
    dueDate: '2026-09-22',
    progress: 52,
    tags: ['E-Commerce', 'Campaigns'],
    studioSlugs: ['ecommerce', 'marketing-advertising', 'social-media'],
    assetIds: ['asset-campaign-audio'],
    tasks: [
      {
        id: 't-501',
        title: 'Review seasonal SKU taxonomy and metadata fields',
        status: 'DONE',
        priority: 'MEDIUM',
        assignee: 'Maya Lin',
        dueDate: '2026-08-20',
      },
    ],
    activity: [
      {
        id: 'pa-6',
        actor: 'Maya Lin',
        summary: 'Initialized Autumn SKU campaign draft checklist.',
        timestamp: 'Yesterday',
      },
    ],
    updatedAt: 'Yesterday',
    isLocalPreview: true,
  },
];

export const FIXTURE_FOLDERS: CustomerAssetFolder[] = [
  {
    id: 'folder-brand',
    name: 'Brand & Design Kits',
    description: 'Approved typography specs, color guides, and UI layout previews.',
    updatedAt: '2 hours ago',
  },
  {
    id: 'folder-research',
    name: 'Research & AEO Data',
    description: 'CSV query matrices, competitor briefs, and structured dossiers.',
    updatedAt: 'Yesterday',
  },
  {
    id: 'folder-campaigns',
    name: 'Campaign Media',
    description: 'Product walkthrough clips, voiceover scripts, and social creatives.',
    updatedAt: '3 days ago',
  },
  {
    id: 'folder-specs',
    name: 'Operations & Specs',
    description: 'Workflow architecture diagrams and onboarding checklists.',
    updatedAt: '5 days ago',
  },
];

export const FIXTURE_ASSETS: CustomerAsset[] = [
  {
    id: 'asset-brand-guide',
    folderId: 'folder-brand',
    name: 'AEO-Nexus-Brand-System-v2.pdf',
    category: 'document',
    mimeType: 'application/pdf',
    sizeBytes: 2480120,
    dimensionsOrDuration: '18 pages',
    uploadedBy: 'Maya Lin',
    uploadedAt: '2026-08-24',
    tags: ['brand', 'tokens', 'approved'],
    projectIds: ['proj-q3-aeo-launch', 'proj-website-refresh'],
    notes: 'Canonical palette (#087F75 teal, #FAFBFA canvas, #17212B text) and voice guide.',
    isLocalPreview: true,
  },
  {
    id: 'asset-hero-mockup',
    folderId: 'folder-brand',
    name: 'workspace-hero-layout-preview.png',
    category: 'image',
    mimeType: 'image/png',
    sizeBytes: 1140800,
    dimensionsOrDuration: '1920 × 1080 px',
    uploadedBy: 'David Ortiz',
    uploadedAt: '2026-08-25',
    tags: ['ui', 'landing', 'desktop'],
    projectIds: ['proj-q3-aeo-launch', 'proj-website-refresh'],
    notes: 'Clean light-surface marketing hero reference without gradients.',
    isLocalPreview: true,
  },
  {
    id: 'asset-aeo-matrix',
    folderId: 'folder-research',
    name: 'q3-aeo-buyer-questions-sample.csv',
    category: 'dataset',
    mimeType: 'text/csv',
    sizeBytes: 84200,
    dimensionsOrDuration: '142 rows × 8 cols',
    uploadedBy: 'Maya Lin',
    uploadedAt: '2026-08-26',
    tags: ['aeo', 'research', 'csv'],
    projectIds: ['proj-q3-aeo-launch'],
    notes: 'Sample structured buyer question matrix for SEO & AEO Intelligence evaluation.',
    isLocalPreview: true,
  },
  {
    id: 'asset-workflow-spec',
    folderId: 'folder-specs',
    name: 'approval-gated-workflow-blueprint.json',
    category: 'dataset',
    mimeType: 'application/json',
    sizeBytes: 19400,
    dimensionsOrDuration: '4 nodes',
    uploadedBy: 'Priya Nair',
    uploadedAt: '2026-08-22',
    tags: ['workflow', 'json', 'schema'],
    projectIds: ['proj-ops-automation'],
    notes: 'Declarative preview graph for inbound briefing triage.',
    isLocalPreview: true,
  },
  {
    id: 'asset-product-walkthrough',
    folderId: 'folder-campaigns',
    name: 'studio-overview-walkthrough-draft.mp4',
    category: 'video',
    mimeType: 'video/mp4',
    sizeBytes: 18420000,
    dimensionsOrDuration: '01:42 • 1080p',
    uploadedBy: 'Hannah Park',
    uploadedAt: '2026-08-20',
    tags: ['video', 'onboarding', 'draft'],
    projectIds: ['proj-website-refresh'],
    notes: 'Sample product tour clip placeholder for Video Repurposing preview.',
    isLocalPreview: true,
  },
  {
    id: 'asset-campaign-audio',
    folderId: 'folder-campaigns',
    name: 'executive-briefing-narration-sample.wav',
    category: 'audio',
    mimeType: 'audio/wav',
    sizeBytes: 4210000,
    dimensionsOrDuration: '00:54 • 48kHz',
    uploadedBy: 'Liam Brooks',
    uploadedAt: '2026-08-19',
    tags: ['audio', 'voice', 'sample'],
    projectIds: ['proj-northstar-catalog'],
    notes: 'Voice script sample for AI Voice & Audio Studio testing.',
    isLocalPreview: true,
  },
];

export const FIXTURE_KNOWLEDGE_DOCS: KnowledgeDocument[] = [
  {
    id: 'doc-brand-voice',
    title: 'Brand Voice, Messaging & Visual Identity Standards',
    category: 'Brand Guidelines',
    summary:
      'Canonical tone-of-voice rules, approved teal/warm-white color palette, and anti-hype copywriting principles.',
    content: `# Brand Voice & Identity Standards

## Core Tone Principles
- **Executive and calm:** Prefer concise, concrete statements over generic AI buzzwords.
- **Honest status labeling:** Clearly distinguish interactive previews from live backend capabilities.
- **Structured clarity:** Lead with operational outcomes and clear hierarchy.

## Approved Palette Reference
- Primary Teal: \`#087F75\`
- Warm Canvas: \`#FAFBFA\`
- Surface White: \`#FFFFFF\`
- Soft Mint Accent: \`#DCEFE9\`
- Deep Charcoal Text: \`#17212B\`

> Keep layouts clean and readable across desktop, tablet, and mobile viewports.`,
    tags: ['brand', 'design-system', 'editorial'],
    author: 'Maya Lin',
    version: 3,
    updatedAt: '2026-08-26',
    isLocalPreview: true,
  },
  {
    id: 'doc-aeo-playbook',
    title: 'Answer Engine Optimization (AEO) Content Playbook',
    category: 'AEO Research',
    summary:
      'Internal checklist for structuring FAQs, product specs, and comparison pages for conversational discovery.',
    content: `# AEO Content Checklist

## Page Structure Rules
1. Answer the core buyer question within the first two sentences.
2. Use explicit semantic headings (\`h1\`, \`h2\`, \`h3\`) without skipped levels.
3. Keep product terminology identical across docs, landing pages, and studio descriptions.

## Verification Loop
- Map 20+ comparison queries per product pillar.
- Audit claims so every capability statement matches actual shipped behavior.`,
    tags: ['aeo', 'seo', 'playbook'],
    author: 'David Ortiz',
    version: 2,
    updatedAt: '2026-08-24',
    isLocalPreview: true,
  },
  {
    id: 'doc-workspace-rbac',
    title: 'Workspace Role Governance & Approval SOP',
    category: 'SOPs & Playbooks',
    summary:
      'Standard operating procedure describing Owner, Admin, Manager, Editor, and Viewer responsibilities.',
    content: `# Workspace Role Governance

## Role Tiers
- **Owner & Admin:** Manage workspace configuration, budgets, destructive deletions, and member roles.
- **Manager:** Review AI agent approvals, strategic plans, and publishing actions.
- **Editor:** Create and update projects, tasks, documents, and studio drafts.
- **Viewer:** Read-only access across workspace surfaces.

## Escalation Rule
Sensitive external mutations should always pause for Manager or Admin sign-off.`,
    tags: ['rbac', 'security', 'governance'],
    author: 'Priya Nair',
    version: 1,
    updatedAt: '2026-08-21',
    isLocalPreview: true,
  },
  {
    id: 'doc-icp-profiles',
    title: 'Primary Audience & ICP Profiles (B2B SaaS & Agencies)',
    category: 'Audience & ICP',
    summary:
      'Reference persona profiles for founders, heads of growth, operations leads, and agency directors.',
    content: `# Target ICP Summary

## Persona 1: Head of Growth (B2B SaaS)
- **Pain point:** Tool sprawl across writing, research, AEO tracking, and campaign planning.
- **Desired outcome:** One brand-consistent workspace linking research to published assets.

## Persona 2: Digital Agency Director
- **Pain point:** Maintaining strict client separation across multiple organizations.
- **Desired outcome:** Isolated client workspaces with predictable role permissions.`,
    tags: ['icp', 'strategy', 'marketing'],
    author: 'Hannah Park',
    version: 2,
    updatedAt: '2026-08-18',
    isLocalPreview: true,
  },
];

export const WORKFLOW_NODE_PALETTE: Array<{
  kind: WorkflowNodeKind;
  label: string;
  description: string;
  defaultTitle: string;
  defaultSubtitle: string;
  defaultConfig: Record<string, string>;
}> = [
  {
    kind: 'trigger',
    label: 'Workspace Trigger',
    description: 'Start when a project, form, schedule, or webhook event occurs.',
    defaultTitle: 'Scheduled Weekly Trigger',
    defaultSubtitle: 'Mondays at 09:00 UTC (Preview)',
    defaultConfig: { triggerType: 'schedule', schedule: '0 9 * * 1', source: 'Workspace Event' },
  },
  {
    kind: 'ai_step',
    label: 'AI Synthesis Step',
    description: 'Run a structured prompt grounded in workspace knowledge.',
    defaultTitle: 'Synthesize Workspace Brief',
    defaultSubtitle: 'Target engine: Structured LLM (Planned)',
    defaultConfig: { studio: 'ai-research', outputFormat: 'Markdown Dossier', grounding: 'Knowledge Base' },
  },
  {
    kind: 'condition',
    label: 'Condition / Gate',
    description: 'Branch execution or pause for manager approval.',
    defaultTitle: 'Manager Approval Checkpoint',
    defaultSubtitle: 'Requires WORKSPACE_MANAGER+',
    defaultConfig: { rule: 'requiresApproval == true', reviewerRole: 'WORKSPACE_MANAGER' },
  },
  {
    kind: 'action',
    label: 'Workspace Action',
    description: 'Create a project task, draft document, or update record.',
    defaultTitle: 'Create Follow-Up Task',
    defaultSubtitle: 'Target: Active Project Board',
    defaultConfig: { targetModule: 'Projects', actionType: 'create_task', priority: 'MEDIUM' },
  },
  {
    kind: 'notification',
    label: 'Team Notification',
    description: 'Dispatch an in-app workspace digest or alert.',
    defaultTitle: 'Send Workspace Digest',
    defaultSubtitle: 'Channel: In-App Notification Center',
    defaultConfig: { channel: 'in_app', audience: 'Workspace Editors & Managers' },
  },
];

export const FIXTURE_WORKFLOWS: CustomerWorkflow[] = [
  {
    id: 'wf-aeo-weekly-brief',
    name: 'Weekly AEO Question Digest',
    description:
      'Collects newly tagged buyer questions, drafts a structured research brief, pauses for manager review, and posts a workspace digest.',
    status: 'PREVIEW_PUBLISHED',
    category: 'Research & AEO',
    triggerLabel: 'Weekly Schedule (Mon 09:00)',
    updatedAt: '3 hours ago',
    nodes: [
      {
        id: 'n-1',
        kind: 'trigger',
        title: 'Weekly Schedule Trigger',
        subtitle: 'Runs Mondays at 09:00 UTC (Preview)',
        config: { triggerType: 'schedule', schedule: '0 9 * * 1', source: 'AEO Research Queue' },
      },
      {
        id: 'n-2',
        kind: 'ai_step',
        title: 'Summarize New Buyer Questions',
        subtitle: 'Grounded in Knowledge Base + SEO & AEO Studio',
        config: { studio: 'seo-aeo', outputFormat: 'Executive Brief', grounding: 'Brand + AEO Docs' },
      },
      {
        id: 'n-3',
        kind: 'condition',
        title: 'Manager Review Gate',
        subtitle: 'Pause for approval before publishing tasks',
        config: { rule: 'confidenceScore < 0.85 || externalImpact', reviewerRole: 'WORKSPACE_MANAGER' },
      },
      {
        id: 'n-4',
        kind: 'notification',
        title: 'Notify Growth Workspace',
        subtitle: 'Posts summary card to Notification Center',
        config: { channel: 'in_app', audience: 'Growth Team' },
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'wf-content-qa',
    name: 'Editorial Brand-Voice Check',
    description:
      'Reviews newly created Writing Studio drafts against Brand Guidelines and flags off-tone sections.',
    status: 'DRAFT',
    category: 'Content & Marketing',
    triggerLabel: 'Document Draft Saved',
    updatedAt: 'Yesterday',
    nodes: [
      {
        id: 'n-21',
        kind: 'trigger',
        title: 'Draft Saved Event',
        subtitle: 'Triggered from AI Writing Studio',
        config: { triggerType: 'event', source: 'AI Writing & Copy Studio' },
      },
      {
        id: 'n-22',
        kind: 'ai_step',
        title: 'Evaluate Brand Voice Alignment',
        subtitle: 'Compares draft to Brand Guidelines v3',
        config: { studio: 'ai-writing', outputFormat: 'Checklist JSON', grounding: 'doc-brand-voice' },
      },
      {
        id: 'n-23',
        kind: 'action',
        title: 'Attach Review Checklist to Project',
        subtitle: 'Creates review subtask for editor',
        config: { targetModule: 'Projects', actionType: 'create_task', priority: 'MEDIUM' },
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'wf-asset-triage',
    name: 'Incoming Asset Tagging Pipeline',
    description:
      'Organizes newly registered campaign assets into folders and prepares metadata review reminders.',
    status: 'PAUSED',
    category: 'Operations',
    triggerLabel: 'Asset Metadata Registered',
    updatedAt: '3 days ago',
    nodes: [
      {
        id: 'n-31',
        kind: 'trigger',
        title: 'New Asset Registered',
        subtitle: 'Asset Library folder event',
        config: { triggerType: 'event', source: 'Asset Library' },
      },
      {
        id: 'n-32',
        kind: 'notification',
        title: 'Alert Workspace Librarian',
        subtitle: 'Requests folder & tag confirmation',
        config: { channel: 'in_app', audience: 'Workspace Admins' },
      },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_WORKFLOW_RUNS: WorkflowSampleRun[] = [
  {
    id: 'run-sample-1',
    workflowId: 'wf-aeo-weekly-brief',
    status: 'SAMPLE_SUCCESS',
    startedAt: 'Sample • 2026-08-26 09:00 UTC',
    durationLabel: 'Illustrative 4.2s',
    summary: 'Sample dry-run trace: 4 nodes validated, manager checkpoint reached cleanly.',
    isSampleRun: true,
  },
  {
    id: 'run-sample-2',
    workflowId: 'wf-aeo-weekly-brief',
    status: 'SAMPLE_WARNING',
    startedAt: 'Sample • 2026-08-19 09:00 UTC',
    durationLabel: 'Illustrative 5.1s',
    summary: 'Sample dry-run trace: paused awaiting human approval at Node 3.',
    isSampleRun: true,
  },
  {
    id: 'run-sample-3',
    workflowId: 'wf-content-qa',
    status: 'SAMPLE_SUCCESS',
    startedAt: 'Sample • 2026-08-25 14:15 UTC',
    durationLabel: 'Illustrative 2.8s',
    summary: 'Sample dry-run trace: brand guideline checklist prepared locally.',
    isSampleRun: true,
  },
];

export const FIXTURE_NOTIFICATIONS: CustomerNotification[] = [
  {
    id: 'notif-1',
    title: 'Approval checkpoint ready for review',
    description:
      'Weekly AEO Question Digest (sample workflow preview) paused at the Manager Review Gate.',
    category: 'workflow',
    timestamp: '18 minutes ago',
    read: false,
    href: '/workflows/wf-aeo-weekly-brief',
    isLocalPreview: true,
  },
  {
    id: 'notif-2',
    title: 'Project moved to Review',
    description:
      'Hannah Park updated Enterprise Product Site Refresh after verifying tablet responsiveness.',
    category: 'project',
    timestamp: '2 hours ago',
    read: false,
    href: '/projects/proj-website-refresh',
    isLocalPreview: true,
  },
  {
    id: 'notif-3',
    title: '7 MVP Preview studios available to explore',
    description:
      'Open the 28-Studio Directory to try interactive frontend previews across Creation, Research, and Business OS.',
    category: 'studio',
    timestamp: 'Yesterday',
    read: false,
    href: '/studios',
    isLocalPreview: true,
  },
  {
    id: 'notif-4',
    title: 'Workspace role policy documented',
    description:
      'Priya Nair added Workspace Role Governance & Approval SOP to the Knowledge Base.',
    category: 'governance',
    timestamp: '2 days ago',
    read: true,
    href: '/knowledge/doc-workspace-rbac',
    isLocalPreview: true,
  },
  {
    id: 'notif-5',
    title: 'Billing & credit metering preview available',
    description:
      'Review the planned workspace tier structure and credit architecture in Credits & Billing.',
    category: 'billing',
    timestamp: '4 days ago',
    read: true,
    href: '/billing',
    isLocalPreview: true,
  },
];

export const FIXTURE_ACTIVITY: CustomerActivityEntry[] = [
  {
    id: 'act-1',
    actor: 'Maya Lin',
    action: 'reviewed buyer prompt matrix in',
    target: 'SEO & AEO Intelligence Studio',
    category: 'studio',
    timestamp: '25m ago',
    href: '/studios/seo-aeo',
    isLocalPreview: true,
  },
  {
    id: 'act-2',
    actor: 'David Ortiz',
    action: 'updated task status in',
    target: 'Q3 AEO Visibility & Content Sprint',
    category: 'project',
    timestamp: '2h ago',
    href: '/projects/proj-q3-aeo-launch',
    isLocalPreview: true,
  },
  {
    id: 'act-3',
    actor: 'Priya Nair',
    action: 'validated 4-node sequence in',
    target: 'Weekly AEO Question Digest',
    category: 'workflow',
    timestamp: '4h ago',
    href: '/workflows/wf-aeo-weekly-brief',
    isLocalPreview: true,
  },
  {
    id: 'act-4',
    actor: 'Hannah Park',
    action: 'published v3 of',
    target: 'Brand Voice, Messaging & Visual Identity Standards',
    category: 'governance',
    timestamp: 'Yesterday',
    href: '/knowledge/doc-brand-voice',
    isLocalPreview: true,
  },
];

export const FIXTURE_BILLING_PREVIEW = {
  planName: 'Growth Workspace (Illustrative Preview)',
  planStatus: 'Pricing & Billing Coming Soon',
  illustrativeCreditsUsed: 640,
  illustrativeCreditsQuota: 2500,
  usageByPillar: [
    { pillar: 'Creation Studios', units: 280, sharePct: 44 },
    { pillar: 'Intelligence & Research', units: 190, sharePct: 30 },
    { pillar: 'Agents & Automation', units: 115, sharePct: 18 },
    { pillar: 'Operations & Business OS', units: 55, sharePct: 8 },
  ],
  usageHistory: [
    {
      id: 'usage-1',
      date: '2026-08-26 (Sample)',
      studio: 'SEO & AEO Intelligence Studio',
      action: 'Sample Audit Dossier Preview',
      illustrativeUnits: '4 units (TBD)',
      actor: 'Maya Lin',
    },
    {
      id: 'usage-2',
      date: '2026-08-25 (Sample)',
      studio: 'AI Writing & Copy Studio',
      action: 'Long-Form Draft Preview',
      illustrativeUnits: '2 units (TBD)',
      actor: 'David Ortiz',
    },
    {
      id: 'usage-3',
      date: '2026-08-24 (Sample)',
      studio: 'Autonomous Agents Studio',
      action: 'Scoped Trace Review Preview',
      illustrativeUnits: '6 units (TBD)',
      actor: 'Priya Nair',
    },
  ],
  plannedTiers: [
    {
      id: 'starter',
      name: 'Starter Workspace',
      priceLabel: 'TBD',
      summary: 'Single workspace with core studios and baseline monthly credits (rates TBD).',
      current: false,
      highlights: ['1 Isolated Workspace', 'Core Studios as Released', 'Standard RBAC'],
    },
    {
      id: 'growth',
      name: 'Growth & Teams',
      priceLabel: 'TBD',
      summary: 'Multi-workspace collaboration, full 28-studio rollout, and approval gates.',
      current: true,
      highlights: ['Multi-Workspace Support', 'All 28 Studios as Shipped', 'Manager Approval Queues'],
    },
    {
      id: 'enterprise',
      name: 'Agency & Enterprise',
      priceLabel: 'Custom',
      summary: 'Multi-client Agency Partner Portal, custom pooled quotas, and tailored onboarding.',
      current: false,
      highlights: ['Agency Partner Portal', 'Custom Pooled Credits', 'Dedicated Architecture Review'],
    },
  ],
} as const;

export const FIXTURE_TEAM_MEMBERS: TeamMemberFixture[] = [
  {
    id: 'mem-1',
    name: 'Maya Lin',
    email: 'maya.lin@acme-growth.example',
    role: 'WORKSPACE_OWNER',
    status: 'ACTIVE',
    lastActive: 'Active now (Preview)',
  },
  {
    id: 'mem-2',
    name: 'Priya Nair',
    email: 'priya.nair@acme-growth.example',
    role: 'WORKSPACE_ADMIN',
    status: 'ACTIVE',
    lastActive: '25m ago',
  },
  {
    id: 'mem-3',
    name: 'David Ortiz',
    email: 'david.ortiz@acme-growth.example',
    role: 'WORKSPACE_MANAGER',
    status: 'ACTIVE',
    lastActive: '2h ago',
  },
  {
    id: 'mem-4',
    name: 'Hannah Park',
    email: 'hannah.park@acme-growth.example',
    role: 'EDITOR',
    status: 'ACTIVE',
    lastActive: 'Yesterday',
  },
  {
    id: 'mem-5',
    name: 'Liam Brooks',
    email: 'liam.brooks@acme-growth.example',
    role: 'VIEWER',
    status: 'INVITED_PREVIEW',
    lastActive: 'Pending invite (Preview)',
  },
];

export const FIXTURE_SESSIONS: DeviceSessionFixture[] = [
  {
    id: 'sess-1',
    device: 'Desktop Workstation (Sample)',
    browser: 'Chrome on Windows',
    locationLabel: 'Current Preview Session',
    lastSeen: 'Active now',
    current: true,
  },
  {
    id: 'sess-2',
    device: 'Mobile Companion (Sample)',
    browser: 'AEO Nexus Mobile Preview',
    locationLabel: 'Sample Remote Device',
    lastSeen: '3 hours ago',
    current: false,
  },
];

export const INITIAL_USER_PROFILE = {
  firstName: 'Maya',
  lastName: 'Lin',
  email: 'maya.lin@acme-growth.example',
  jobTitle: 'Head of Growth & Operations',
  timezone: 'UTC-05:00 (Eastern Time)',
  bio: 'Leading AEO visibility, workspace governance, and AI studio adoption across product and marketing.',
};

export const INITIAL_NOTIFICATION_PREFS = {
  workflowApprovals: true,
  projectMentions: true,
  studioReleaseNotes: true,
  weeklyDigestEmail: false,
  securityAlerts: true,
};
