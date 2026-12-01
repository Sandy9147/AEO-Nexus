/**
 * AEO Nexus Agency Portal — Isolated Deterministic Frontend Fixture Layer
 *
 * BOUNDARY RULE:
 * All datasets in this module are strictly local frontend fixtures used to render
 * populated, empty, loading, and error states during Stage F4.
 * Zero backend API calls, zero R2 uploads, zero Stripe checkout calls, and zero
 * auth tokens or sessions are created or accessed by this module.
 */

export type AgencyPreviewViewMode = 'populated' | 'empty' | 'loading' | 'error';

export type ClientStatus = 'ACTIVE' | 'ONBOARDING' | 'AT_RISK' | 'PAUSED';

export interface ClientOnboardingStep {
  id: string;
  title: string;
  ownerRole: string;
  completed: boolean;
  notes: string;
}

export interface AgencyClient {
  id: string;
  name: string;
  slug: string;
  industry: string;
  website: string;
  status: ClientStatus;
  accountLead: string;
  servicePackageId: string;
  workspaceCount: number;
  studioSlugs: string[];
  isolationMode: 'Row-Level Strict (Planned)' | 'Dedicated Partition (Enterprise Planned)';
  healthScore: number;
  illustrativeCreditsUsed: number;
  illustrativeCreditsCap: number;
  brandVoice: string;
  primaryContactName: string;
  primaryContactEmail: string;
  onboardingSteps: ClientOnboardingStep[];
  updatedAt: string;
  isLocalPreview: true;
}

export type AgencyProjectStatus = 'ACTIVE' | 'PLANNING' | 'IN_REVIEW' | 'COMPLETED' | 'ON_HOLD';

export interface AgencyProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export interface AgencyProject {
  id: string;
  clientId: string;
  name: string;
  summary: string;
  status: AgencyProjectStatus;
  owner: string;
  dueDate: string;
  progress: number;
  studioSlugs: string[];
  milestones: AgencyProjectMilestone[];
  updatedAt: string;
  isLocalPreview: true;
}

export type AgencyTaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE';
export type AgencyTaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface AgencyTask {
  id: string;
  clientId: string;
  projectId: string;
  title: string;
  status: AgencyTaskStatus;
  priority: AgencyTaskPriority;
  assigneeId: string;
  dueDate: string;
  effortHours: number;
  isLocalPreview: true;
}

export type AgencyStaffRole =
  | 'AGENCY_PARTNER'
  | 'ACCOUNT_DIRECTOR'
  | 'AEO_STRATEGIST'
  | 'CONTENT_LEAD'
  | 'AUTOMATION_ENGINEER'
  | 'ANALYST';

export interface AgencyStaffMember {
  id: string;
  name: string;
  email: string;
  role: AgencyStaffRole;
  status: 'ACTIVE' | 'INVITED_PREVIEW';
  assignedClientIds: string[];
  capacityPct: number;
  specialty: string;
}

export interface AgencyServicePackage {
  id: string;
  name: string;
  tierLabel: string;
  pricingLabel: 'TBD' | 'Custom Scope';
  cadence: string;
  summary: string;
  deliverables: string[];
  includedStudios: string[];
  activeClientCount: number;
  isLocalPreview: true;
}

export type ProposalStatus = 'DRAFT' | 'SENT_PREVIEW' | 'APPROVED_PREVIEW' | 'REVISION_REQUESTED';

export interface AgencyProposal {
  id: string;
  clientId: string;
  title: string;
  servicePackageId: string;
  status: ProposalStatus;
  owner: string;
  updatedAt: string;
  commercialLabel: string;
  markdownBody: string;
  deliverableHighlights: string[];
  isLocalPreview: true;
}

export interface AgencyReportRecord {
  id: string;
  clientId: string;
  title: string;
  periodLabel: string;
  status: 'READY_PREVIEW' | 'DRAFT';
  aeoReadinessIndex: number;
  slaOnTimePct: number;
  deliverablesCompleted: number;
  summary: string;
  updatedAt: string;
  isLocalPreview: true;
}

export type AgencyAssetCategory = 'playbook' | 'template' | 'brand_kit' | 'report_deck' | 'dataset';

export interface AgencyAsset {
  id: string;
  name: string;
  category: AgencyAssetCategory;
  clientId: string | 'SHARED';
  mimeType: string;
  sizeLabel: string;
  uploadedBy: string;
  updatedAt: string;
  tags: string[];
  notes: string;
  isLocalPreview: true;
}

export type AgencyNotificationCategory = 'client' | 'delivery' | 'proposal' | 'onboarding' | 'billing';

export interface AgencyNotification {
  id: string;
  title: string;
  description: string;
  category: AgencyNotificationCategory;
  timestamp: string;
  read: boolean;
  href: string;
  isLocalPreview: true;
}

export interface AgencyActivityEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  clientName: string;
  category: AgencyNotificationCategory;
  timestamp: string;
  href: string;
  isLocalPreview: true;
}

export const FIXTURE_SERVICE_PACKAGES: AgencyServicePackage[] = [
  {
    id: 'pkg-aeo-foundation',
    name: 'AEO Visibility & Authority Sprint',
    tierLabel: 'Core Retainer Blueprint',
    pricingLabel: 'TBD',
    cadence: 'Monthly Cadence (Commercial Terms TBD)',
    summary:
      'Buyer-question discovery, structured comparison pages, schema playbooks, and editorial voice governance.',
    deliverables: [
      'Monthly 25-prompt AEO question gap audit',
      '4 structured long-form authority guides',
      'Knowledge Base & FAQ schema maintenance',
      'Executive monthly visibility scorecard',
    ],
    includedStudios: ['seo-aeo', 'ai-research', 'ai-writing', 'ai-document'],
    activeClientCount: 3,
    isLocalPreview: true,
  },
  {
    id: 'pkg-full-growth',
    name: 'Full-Stack Growth & Web Operations',
    tierLabel: 'Multi-Channel Blueprint',
    pricingLabel: 'TBD',
    cadence: 'Monthly Cadence (Commercial Terms TBD)',
    summary:
      'Combines AEO intelligence, landing-page refreshes, omnichannel campaign production, and monthly reporting.',
    deliverables: [
      'Everything in AEO Visibility Sprint',
      'Modular landing-page refresh & CRO copy sprints',
      'Cross-channel campaign & social repurposing kit',
      'Bi-weekly account director review calls',
    ],
    includedStudios: ['seo-aeo', 'ai-website', 'ai-design', 'marketing-advertising', 'social-media'],
    activeClientCount: 2,
    isLocalPreview: true,
  },
  {
    id: 'pkg-agent-ops',
    name: 'Governed AI Workflows & Agent Ops',
    tierLabel: 'Enterprise Custom Blueprint',
    pricingLabel: 'Custom Scope',
    cadence: 'Quarterly Architecture & Retainer',
    summary:
      'Approval-gated workflow blueprints, isolated client knowledge bases, and role-governed AI studio rollouts.',
    deliverables: [
      'Custom workflow blueprints with manager approval gates',
      'Dedicated client knowledge base taxonomy',
      'Team RBAC governance and review SOPs',
      'Quarterly executive optimization roadmap',
    ],
    includedStudios: ['ai-agents', 'automation', 'business-os', 'ai-chat'],
    activeClientCount: 1,
    isLocalPreview: true,
  },
];

export const FIXTURE_CLIENTS: AgencyClient[] = [
  {
    id: 'cli-veridian-cloud',
    name: 'Veridian Cloud Systems',
    slug: 'veridian-cloud',
    industry: 'B2B Cloud Infrastructure',
    website: 'https://veridian-cloud.example',
    status: 'ACTIVE',
    accountLead: 'Elena Vance',
    servicePackageId: 'pkg-full-growth',
    workspaceCount: 2,
    studioSlugs: ['seo-aeo', 'ai-research', 'ai-writing', 'ai-website'],
    isolationMode: 'Dedicated Partition (Enterprise Planned)',
    healthScore: 94,
    illustrativeCreditsUsed: 1420,
    illustrativeCreditsCap: 3000,
    brandVoice: 'Authoritative, technical, evidence-led',
    primaryContactName: 'Marcus Reid',
    primaryContactEmail: 'm.reid@veridian-cloud.example',
    onboardingSteps: [
      { id: 'ob-v1', title: 'Provision isolated client workspace metadata', ownerRole: 'Account Director', completed: true, notes: 'Verified in preview' },
      { id: 'ob-v2', title: 'Upload Brand Voice & Technical Glossary', ownerRole: 'Content Lead', completed: true, notes: 'v2 approved' },
      { id: 'ob-v3', title: 'Complete baseline 25-query AEO gap audit', ownerRole: 'AEO Strategist', completed: true, notes: 'Scorecard delivered' },
      { id: 'ob-v4', title: 'Sign off Q3 deliverable calendar', ownerRole: 'Client Sponsor', completed: true, notes: 'Active delivery' },
    ],
    updatedAt: '40m ago',
    isLocalPreview: true,
  },
  {
    id: 'cli-harbor-fintech',
    name: 'HarborPay Treasury',
    slug: 'harborpay-treasury',
    industry: 'B2B FinTech & Payments',
    website: 'https://harborpay.example',
    status: 'ACTIVE',
    accountLead: 'Marcus Chen',
    servicePackageId: 'pkg-aeo-foundation',
    workspaceCount: 1,
    studioSlugs: ['seo-aeo', 'ai-research', 'ai-document'],
    isolationMode: 'Row-Level Strict (Planned)',
    healthScore: 88,
    illustrativeCreditsUsed: 890,
    illustrativeCreditsCap: 2000,
    brandVoice: 'Compliant, clear, executive',
    primaryContactName: 'Claire Novak',
    primaryContactEmail: 'claire@harborpay.example',
    onboardingSteps: [
      { id: 'ob-h1', title: 'Provision isolated client workspace metadata', ownerRole: 'Account Director', completed: true, notes: 'Completed' },
      { id: 'ob-h2', title: 'Compliance & editorial approval SOP signed', ownerRole: 'AEO Strategist', completed: true, notes: 'Legal reviewed' },
      { id: 'ob-h3', title: 'Complete baseline AEO query benchmark', ownerRole: 'Analyst', completed: true, notes: 'Delivered' },
      { id: 'ob-h4', title: 'Configure monthly executive scorecard cadence', ownerRole: 'Account Director', completed: true, notes: 'Active' },
    ],
    updatedAt: '2 hours ago',
    isLocalPreview: true,
  },
  {
    id: 'cli-solstice-commerce',
    name: 'Solstice Home Goods',
    slug: 'solstice-home',
    industry: 'Direct-to-Consumer E-Commerce',
    website: 'https://solstice-home.example',
    status: 'ONBOARDING',
    accountLead: 'Elena Vance',
    servicePackageId: 'pkg-full-growth',
    workspaceCount: 1,
    studioSlugs: ['ecommerce', 'ai-writing', 'social-media', 'ai-design'],
    isolationMode: 'Row-Level Strict (Planned)',
    healthScore: 82,
    illustrativeCreditsUsed: 310,
    illustrativeCreditsCap: 2000,
    brandVoice: 'Warm, tactile, minimalist',
    primaryContactName: 'Nadia Patel',
    primaryContactEmail: 'nadia@solstice-home.example',
    onboardingSteps: [
      { id: 'ob-s1', title: 'Kickoff call & workspace scope confirmed', ownerRole: 'Account Director', completed: true, notes: 'Notes logged' },
      { id: 'ob-s2', title: 'Collect product taxonomy & seasonal SKU catalog', ownerRole: 'Content Lead', completed: true, notes: '48 SKUs received' },
      { id: 'ob-s3', title: 'Approve editorial voice & visual brand kit', ownerRole: 'Client Sponsor', completed: false, notes: 'Awaiting client review' },
      { id: 'ob-s4', title: 'Launch first 30-day sprint in Projects', ownerRole: 'Account Director', completed: false, notes: 'Scheduled next week' },
    ],
    updatedAt: '4 hours ago',
    isLocalPreview: true,
  },
  {
    id: 'cli-kestrel-health',
    name: 'Kestrel Clinical Analytics',
    slug: 'kestrel-clinical',
    industry: 'Healthcare SaaS',
    website: 'https://kestrel-clinical.example',
    status: 'ONBOARDING',
    accountLead: 'Sonia Alvarez',
    servicePackageId: 'pkg-agent-ops',
    workspaceCount: 2,
    studioSlugs: ['ai-agents', 'automation', 'ai-research', 'business-os'],
    isolationMode: 'Dedicated Partition (Enterprise Planned)',
    healthScore: 79,
    illustrativeCreditsUsed: 185,
    illustrativeCreditsCap: 2500,
    brandVoice: 'Clinical, precise, governance-first',
    primaryContactName: 'Dr. Omar Farooq',
    primaryContactEmail: 'ofarooq@kestrel-clinical.example',
    onboardingSteps: [
      { id: 'ob-k1', title: 'Security & RBAC governance intake completed', ownerRole: 'Agency Partner', completed: true, notes: 'Role matrix drafted' },
      { id: 'ob-k2', title: 'Define human-approval workflow boundaries', ownerRole: 'Automation Engineer', completed: false, notes: 'In architecture review' },
      { id: 'ob-k3', title: 'Import approved public product documentation', ownerRole: 'Content Lead', completed: false, notes: 'Pending client upload' },
      { id: 'ob-k4', title: 'Dry-run weekly executive briefing blueprint', ownerRole: 'Automation Engineer', completed: false, notes: 'Not started' },
    ],
    updatedAt: 'Yesterday',
    isLocalPreview: true,
  },
  {
    id: 'cli-meridian-robotics',
    name: 'Meridian Industrial Robotics',
    slug: 'meridian-robotics',
    industry: 'Industrial Automation',
    website: 'https://meridian-robotics.example',
    status: 'AT_RISK',
    accountLead: 'Marcus Chen',
    servicePackageId: 'pkg-aeo-foundation',
    workspaceCount: 1,
    studioSlugs: ['seo-aeo', 'ai-writing', 'sales-crm'],
    isolationMode: 'Row-Level Strict (Planned)',
    healthScore: 64,
    illustrativeCreditsUsed: 1190,
    illustrativeCreditsCap: 1500,
    brandVoice: 'Direct, engineering-grade, ROI-focused',
    primaryContactName: 'Henrik Lind',
    primaryContactEmail: 'h.lind@meridian-robotics.example',
    onboardingSteps: [
      { id: 'ob-m1', title: 'Workspace provisioned', ownerRole: 'Account Director', completed: true, notes: 'Done' },
      { id: 'ob-m2', title: 'Brand voice documented', ownerRole: 'Content Lead', completed: true, notes: 'Done' },
      { id: 'ob-m3', title: 'Baseline AEO scorecard delivered', ownerRole: 'AEO Strategist', completed: true, notes: 'Done' },
      { id: 'ob-m4', title: 'Client SME review SLA alignment', ownerRole: 'Account Director', completed: false, notes: 'Follow-up required' },
    ],
    updatedAt: '2 days ago',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_STAFF: AgencyStaffMember[] = [
  {
    id: 'staff-elena',
    name: 'Elena Vance',
    email: 'elena.vance@northbridge-aeo.example',
    role: 'AGENCY_PARTNER',
    status: 'ACTIVE',
    assignedClientIds: ['cli-veridian-cloud', 'cli-solstice-commerce'],
    capacityPct: 78,
    specialty: 'Multi-Client Strategy & Enterprise Governance',
  },
  {
    id: 'staff-marcus',
    name: 'Marcus Chen',
    email: 'marcus.chen@northbridge-aeo.example',
    role: 'ACCOUNT_DIRECTOR',
    status: 'ACTIVE',
    assignedClientIds: ['cli-harbor-fintech', 'cli-meridian-robotics'],
    capacityPct: 86,
    specialty: 'B2B FinTech & Industrial Account Delivery',
  },
  {
    id: 'staff-sonia',
    name: 'Sonia Alvarez',
    email: 'sonia.alvarez@northbridge-aeo.example',
    role: 'AEO_STRATEGIST',
    status: 'ACTIVE',
    assignedClientIds: ['cli-veridian-cloud', 'cli-harbor-fintech', 'cli-kestrel-health'],
    capacityPct: 82,
    specialty: 'Answer Engine Optimization & Query Taxonomy',
  },
  {
    id: 'staff-devon',
    name: 'Devon Brooks',
    email: 'devon.brooks@northbridge-aeo.example',
    role: 'CONTENT_LEAD',
    status: 'ACTIVE',
    assignedClientIds: ['cli-veridian-cloud', 'cli-solstice-commerce', 'cli-meridian-robotics'],
    capacityPct: 74,
    specialty: 'Editorial Systems & Brand Voice QA',
  },
  {
    id: 'staff-priya',
    name: 'Priya Menon',
    email: 'priya.menon@northbridge-aeo.example',
    role: 'AUTOMATION_ENGINEER',
    status: 'ACTIVE',
    assignedClientIds: ['cli-kestrel-health', 'cli-veridian-cloud'],
    capacityPct: 65,
    specialty: 'Approval-Gated Workflows & Studio Templates',
  },
  {
    id: 'staff-noah',
    name: 'Noah Takahashi',
    email: 'noah.takahashi@northbridge-aeo.example',
    role: 'ANALYST',
    status: 'INVITED_PREVIEW',
    assignedClientIds: ['cli-harbor-fintech'],
    capacityPct: 40,
    specialty: 'Performance Reporting & Citation Scorecards',
  },
];

export const FIXTURE_AGENCY_PROJECTS: AgencyProject[] = [
  {
    id: 'aproj-veridian-q3',
    clientId: 'cli-veridian-cloud',
    name: 'Q3 Cloud Comparison Hub & AEO Refresh',
    summary:
      'Deliver 6 technical comparison guides, FAQ schema blocks, and refreshed enterprise landing copy.',
    status: 'ACTIVE',
    owner: 'Elena Vance',
    dueDate: '2026-09-28',
    progress: 72,
    studioSlugs: ['seo-aeo', 'ai-writing', 'ai-website'],
    milestones: [
      { id: 'ms-1', title: 'Buyer question taxonomy signed off', dueDate: '2026-08-18', completed: true },
      { id: 'ms-2', title: 'Draft 4 comparison dossiers in AI Writing Studio', dueDate: '2026-09-05', completed: true },
      { id: 'ms-3', title: 'Client technical SME review & schema QA', dueDate: '2026-09-18', completed: false },
      { id: 'ms-4', title: 'Publish & deliver Q3 executive summary', dueDate: '2026-09-28', completed: false },
    ],
    updatedAt: '1 hour ago',
    isLocalPreview: true,
  },
  {
    id: 'aproj-harbor-compliance',
    clientId: 'cli-harbor-fintech',
    name: 'Treasury Buyer FAQ & Authority Library',
    summary:
      'Build compliance-approved answer pages for CFO and treasury evaluation prompts.',
    status: 'IN_REVIEW',
    owner: 'Marcus Chen',
    dueDate: '2026-09-14',
    progress: 88,
    studioSlugs: ['seo-aeo', 'ai-document', 'ai-research'],
    milestones: [
      { id: 'ms-5', title: 'Compliance phrasing guide approved', dueDate: '2026-08-10', completed: true },
      { id: 'ms-6', title: 'Draft 12 treasury FAQ modules', dueDate: '2026-08-30', completed: true },
      { id: 'ms-7', title: 'Final client legal sign-off', dueDate: '2026-09-14', completed: false },
    ],
    updatedAt: '3 hours ago',
    isLocalPreview: true,
  },
  {
    id: 'aproj-solstice-launch',
    clientId: 'cli-solstice-commerce',
    name: 'Autumn Collection Catalog & Campaign Kit',
    summary:
      'Standardize 48 seasonal product descriptions, collection landing blocks, and launch emails.',
    status: 'PLANNING',
    owner: 'Devon Brooks',
    dueDate: '2026-10-08',
    progress: 28,
    studioSlugs: ['ecommerce', 'ai-writing', 'social-media'],
    milestones: [
      { id: 'ms-8', title: 'SKU catalog import & taxonomy audit', dueDate: '2026-08-28', completed: true },
      { id: 'ms-9', title: 'Brand voice calibration sample pack', dueDate: '2026-09-12', completed: false },
      { id: 'ms-10', title: 'Full collection copy & launch assets', dueDate: '2026-10-08', completed: false },
    ],
    updatedAt: '6 hours ago',
    isLocalPreview: true,
  },
  {
    id: 'aproj-kestrel-workflows',
    clientId: 'cli-kestrel-health',
    name: 'Approval-Gated Clinical Briefing Blueprint',
    summary:
      'Design a 4-node workflow blueprint with manager sign-off for weekly product release digests.',
    status: 'PLANNING',
    owner: 'Priya Menon',
    dueDate: '2026-10-20',
    progress: 35,
    studioSlugs: ['ai-agents', 'automation', 'business-os'],
    milestones: [
      { id: 'ms-11', title: 'Document workspace RBAC approval gates', dueDate: '2026-09-02', completed: true },
      { id: 'ms-12', title: 'Walkthrough visual workflow preview with sponsor', dueDate: '2026-09-22', completed: false },
    ],
    updatedAt: 'Yesterday',
    isLocalPreview: true,
  },
  {
    id: 'aproj-meridian-recovery',
    clientId: 'cli-meridian-robotics',
    name: 'Industrial Specs & Distributor AEO Pack',
    summary:
      'Consolidate technical datasheets and buyer comparison tables for distributor discovery.',
    status: 'ON_HOLD',
    owner: 'Marcus Chen',
    dueDate: '2026-09-30',
    progress: 50,
    studioSlugs: ['seo-aeo', 'ai-writing'],
    milestones: [
      { id: 'ms-13', title: 'Audit top 15 engineering buyer queries', dueDate: '2026-08-15', completed: true },
      { id: 'ms-14', title: 'Receive updated robotics spec sheets from SME', dueDate: '2026-09-08', completed: false },
    ],
    updatedAt: '2 days ago',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_TASKS: AgencyTask[] = [
  {
    id: 'atask-1',
    clientId: 'cli-veridian-cloud',
    projectId: 'aproj-veridian-q3',
    title: 'Finalize Kubernetes vs Bare-Metal comparison table',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    assigneeId: 'staff-sonia',
    dueDate: '2026-09-06',
    effortHours: 6,
    isLocalPreview: true,
  },
  {
    id: 'atask-2',
    clientId: 'cli-veridian-cloud',
    projectId: 'aproj-veridian-q3',
    title: 'QA FAQ structured headings across 4 guides',
    status: 'IN_REVIEW',
    priority: 'MEDIUM',
    assigneeId: 'staff-devon',
    dueDate: '2026-09-09',
    effortHours: 4,
    isLocalPreview: true,
  },
  {
    id: 'atask-3',
    clientId: 'cli-harbor-fintech',
    projectId: 'aproj-harbor-compliance',
    title: 'Package compliance-approved FAQ deck for CFO sign-off',
    status: 'IN_REVIEW',
    priority: 'HIGH',
    assigneeId: 'staff-marcus',
    dueDate: '2026-09-11',
    effortHours: 3,
    isLocalPreview: true,
  },
  {
    id: 'atask-4',
    clientId: 'cli-solstice-commerce',
    projectId: 'aproj-solstice-launch',
    title: 'Prepare 5 sample SKU tone-of-voice drafts',
    status: 'TODO',
    priority: 'MEDIUM',
    assigneeId: 'staff-devon',
    dueDate: '2026-09-12',
    effortHours: 5,
    isLocalPreview: true,
  },
  {
    id: 'atask-5',
    clientId: 'cli-kestrel-health',
    projectId: 'aproj-kestrel-workflows',
    title: 'Map Manager & Admin approval thresholds for clinical digests',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    assigneeId: 'staff-priya',
    dueDate: '2026-09-15',
    effortHours: 8,
    isLocalPreview: true,
  },
  {
    id: 'atask-6',
    clientId: 'cli-meridian-robotics',
    projectId: 'aproj-meridian-recovery',
    title: 'Follow up with client engineering lead on spec sheet sign-off',
    status: 'TODO',
    priority: 'HIGH',
    assigneeId: 'staff-marcus',
    dueDate: '2026-09-07',
    effortHours: 2,
    isLocalPreview: true,
  },
  {
    id: 'atask-7',
    clientId: 'cli-veridian-cloud',
    projectId: 'aproj-veridian-q3',
    title: 'Export August AEO citation readiness baseline',
    status: 'DONE',
    priority: 'LOW',
    assigneeId: 'staff-sonia',
    dueDate: '2026-08-29',
    effortHours: 3,
    isLocalPreview: true,
  },
];

export const FIXTURE_PROPOSALS: AgencyProposal[] = [
  {
    id: 'prop-veridian-q4',
    clientId: 'cli-veridian-cloud',
    title: 'Q4 Expansion: Autonomous Agent Ops & Multi-Region AEO',
    servicePackageId: 'pkg-agent-ops',
    status: 'SENT_PREVIEW',
    owner: 'Elena Vance',
    updatedAt: '3 hours ago',
    commercialLabel: 'Custom Scope (Commercial Terms TBD)',
    deliverableHighlights: [
      '2 regional AEO content hubs (EMEA & North America)',
      'Approval-gated release-note synthesis workflow blueprint',
      'Executive monthly visibility & governance review',
    ],
    markdownBody: `# Q4 Expansion Proposal — Veridian Cloud Systems

## Executive Summary
Building on Q3 AEO foundations, this proposal expands Veridian Cloud Systems into multi-region buyer intelligence and approval-gated release communications.

## Planned Scope of Deliverables
1. **Multi-Region Question Taxonomy:** 50 localized technical buyer queries across EMEA and North America.
2. **Governed Release Workflows:** Manager-approved briefing drafts grounded in Veridian technical documentation.
3. **Executive Reporting Cadence:** Monthly readiness scorecard with clear attribution notes.

> **Preview Disclosure:** Commercial pricing and contract execution are marked **TBD / Custom Scope** in frontend preview mode.`,
    isLocalPreview: true,
  },
  {
    id: 'prop-solstice-phase2',
    clientId: 'cli-solstice-commerce',
    title: 'Holiday Omnichannel Campaign & Product AEO Pack',
    servicePackageId: 'pkg-full-growth',
    status: 'DRAFT',
    owner: 'Devon Brooks',
    updatedAt: 'Yesterday',
    commercialLabel: 'Retainer Scope (Pricing TBD)',
    deliverableHighlights: [
      'Gift-guide answer hubs structured for conversational shopping queries',
      'Seasonal landing page copy refresh & creative briefs',
      'Weekly delivery check-ins through Q4 launch',
    ],
    markdownBody: `# Holiday Campaign & Product AEO Proposal — Solstice Home Goods

## Objective
Prepare Solstice Home Goods for peak seasonal discovery with structured buying guides, gift FAQs, and cohesive omnichannel messaging.

## Core Workstreams
- **Structured Buying Guides:** 6 high-intent room & gift guides.
- **SKU Enrichment:** Consistent sizing, care, and materials answers across 48 flagship items.
- **Creative Alignment:** Brand-safe campaign briefs ready for internal design review.`,
    isLocalPreview: true,
  },
  {
    id: 'prop-harbor-renewal',
    clientId: 'cli-harbor-fintech',
    title: 'H2 Treasury Authority Retainer Renewal',
    servicePackageId: 'pkg-aeo-foundation',
    status: 'APPROVED_PREVIEW',
    owner: 'Marcus Chen',
    updatedAt: '4 days ago',
    commercialLabel: 'Renewal Blueprint (Pricing TBD)',
    deliverableHighlights: [
      'Monthly compliance-cleared treasury buyer guides',
      'Quarterly competitive answer-engine gap benchmark',
      'Dedicated legal-review workflow checklist',
    ],
    markdownBody: `# H2 Renewal Scope — HarborPay Treasury

## Confirmed Priorities
- Maintain 100% legal review compliance across all published treasury FAQs.
- Expand executive comparison guides for mid-market CFO evaluation prompts.
- Deliver monthly leadership summaries with clear SLA tracking.`,
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_REPORTS: AgencyReportRecord[] = [
  {
    id: 'rep-veridian-aug',
    clientId: 'cli-veridian-cloud',
    title: 'August AEO Readiness & Delivery Scorecard',
    periodLabel: 'Aug 2026 (Sample)',
    status: 'READY_PREVIEW',
    aeoReadinessIndex: 86,
    slaOnTimePct: 96,
    deliverablesCompleted: 14,
    summary:
      'Strong coverage across core Kubernetes and cloud governance prompts; 4 comparison hubs cleared technical QA.',
    updatedAt: 'Yesterday',
    isLocalPreview: true,
  },
  {
    id: 'rep-harbor-aug',
    clientId: 'cli-harbor-fintech',
    title: 'August FinTech Authority & Compliance Report',
    periodLabel: 'Aug 2026 (Sample)',
    status: 'READY_PREVIEW',
    aeoReadinessIndex: 81,
    slaOnTimePct: 100,
    deliverablesCompleted: 11,
    summary:
      'All 11 deliverables passed compliance review on first submission with improved FAQ schema completeness.',
    updatedAt: '2 days ago',
    isLocalPreview: true,
  },
  {
    id: 'rep-meridian-aug',
    clientId: 'cli-meridian-robotics',
    title: 'August Industrial Discovery Diagnostic',
    periodLabel: 'Aug 2026 (Sample)',
    status: 'DRAFT',
    aeoReadinessIndex: 63,
    slaOnTimePct: 78,
    deliverablesCompleted: 5,
    summary:
      'Two engineering datasheets remain pending client SME sign-off; recovery checklist queued for September.',
    updatedAt: '3 days ago',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_ASSETS: AgencyAsset[] = [
  {
    id: 'aasset-aeo-sop',
    name: 'Northbridge-AEO-Audit-Playbook-v4.pdf',
    category: 'playbook',
    clientId: 'SHARED',
    mimeType: 'application/pdf',
    sizeLabel: '3.2 MB',
    uploadedBy: 'Sonia Alvarez',
    updatedAt: '2026-08-26',
    tags: ['sop', 'aeo', 'agency-standard'],
    notes: 'Canonical 25-prompt discovery checklist used across all new client onboardings.',
    isLocalPreview: true,
  },
  {
    id: 'aasset-proposal-template',
    name: 'Executive-Proposal-Deliverable-Template.md',
    category: 'template',
    clientId: 'SHARED',
    mimeType: 'text/markdown',
    sizeLabel: '48 KB',
    uploadedBy: 'Elena Vance',
    updatedAt: '2026-08-24',
    tags: ['proposal', 'markdown', 'reusable'],
    notes: 'Standardized client-facing scope template with transparent preview disclosures.',
    isLocalPreview: true,
  },
  {
    id: 'aasset-veridian-brand',
    name: 'Veridian-Cloud-Brand-Messaging-Kit.pdf',
    category: 'brand_kit',
    clientId: 'cli-veridian-cloud',
    mimeType: 'application/pdf',
    sizeLabel: '5.8 MB',
    uploadedBy: 'Devon Brooks',
    updatedAt: '2026-08-22',
    tags: ['brand', 'veridian', 'approved'],
    notes: 'Approved technical voice, architecture terminology, and visual contrast rules.',
    isLocalPreview: true,
  },
  {
    id: 'aasset-harbor-scorecard',
    name: 'HarborPay-August-Scorecard-Deck.pdf',
    category: 'report_deck',
    clientId: 'cli-harbor-fintech',
    mimeType: 'application/pdf',
    sizeLabel: '2.1 MB',
    uploadedBy: 'Marcus Chen',
    updatedAt: '2026-08-25',
    tags: ['report', 'executive', 'harborpay'],
    notes: 'Sample monthly client review deck prepared for CFO leadership review.',
    isLocalPreview: true,
  },
  {
    id: 'aasset-solstice-skus',
    name: 'Solstice-Autumn-48-SKU-Taxonomy.csv',
    category: 'dataset',
    clientId: 'cli-solstice-commerce',
    mimeType: 'text/csv',
    sizeLabel: '112 KB',
    uploadedBy: 'Devon Brooks',
    updatedAt: '2026-08-23',
    tags: ['ecommerce', 'taxonomy', 'csv'],
    notes: 'Structured seasonal product metadata used to ground Writing Studio drafts.',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_NOTIFICATIONS: AgencyNotification[] = [
  {
    id: 'anotif-1',
    title: 'Client onboarding step awaiting sponsor review',
    description: 'Solstice Home Goods editorial voice & visual brand kit is ready for approval.',
    category: 'onboarding',
    timestamp: '22m ago',
    read: false,
    href: '/onboarding',
    isLocalPreview: true,
  },
  {
    id: 'anotif-2',
    title: 'Proposal preview shared with Veridian Cloud Systems',
    description: 'Elena Vance marked Q4 Expansion: Autonomous Agent Ops as Sent (Preview).',
    category: 'proposal',
    timestamp: '3h ago',
    read: false,
    href: '/proposals',
    isLocalPreview: true,
  },
  {
    id: 'anotif-3',
    title: 'Client health watch: Meridian Industrial Robotics',
    description: 'Project deliverables paused pending client SME datasheet sign-off.',
    category: 'client',
    timestamp: 'Yesterday',
    read: false,
    href: '/clients/cli-meridian-robotics',
    isLocalPreview: true,
  },
  {
    id: 'anotif-4',
    title: 'August scorecards prepared for 2 active clients',
    description: 'Review Veridian Cloud and HarborPay sample performance summaries in Reports.',
    category: 'delivery',
    timestamp: '2 days ago',
    read: true,
    href: '/reports',
    isLocalPreview: true,
  },
  {
    id: 'anotif-5',
    title: 'Pooled agency credit quota architecture preview',
    description: 'Inspect client-level credit caps and planned agency tiers in Billing & Quotas.',
    category: 'billing',
    timestamp: '4 days ago',
    read: true,
    href: '/billing',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_ACTIVITY: AgencyActivityEntry[] = [
  {
    id: 'aact-1',
    actor: 'Elena Vance',
    action: 'updated proposal preview for',
    target: 'Q4 Expansion: Autonomous Agent Ops',
    clientName: 'Veridian Cloud Systems',
    category: 'proposal',
    timestamp: '40m ago',
    href: '/proposals',
    isLocalPreview: true,
  },
  {
    id: 'aact-2',
    actor: 'Marcus Chen',
    action: 'moved milestone to In Review on',
    target: 'Treasury Buyer FAQ & Authority Library',
    clientName: 'HarborPay Treasury',
    category: 'delivery',
    timestamp: '2h ago',
    href: '/projects/aproj-harbor-compliance',
    isLocalPreview: true,
  },
  {
    id: 'aact-3',
    actor: 'Devon Brooks',
    action: 'completed SKU catalog intake for',
    target: 'Solstice Home Goods Onboarding',
    clientName: 'Solstice Home Goods',
    category: 'onboarding',
    timestamp: '5h ago',
    href: '/onboarding',
    isLocalPreview: true,
  },
  {
    id: 'aact-4',
    actor: 'Priya Menon',
    action: 'mapped approval gates in',
    target: 'Approval-Gated Clinical Briefing Blueprint',
    clientName: 'Kestrel Clinical Analytics',
    category: 'delivery',
    timestamp: 'Yesterday',
    href: '/projects/aproj-kestrel-workflows',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCY_BILLING = {
  planName: 'Agency Partner Multi-Client Tier (Illustrative Preview)',
  planStatus: 'Commercial Agency Pricing & Billing Coming Soon',
  pooledCreditsUsed: 3995,
  pooledCreditsQuota: 10500,
  plannedTiers: [
    {
      id: 'boutique',
      name: 'Boutique Agency',
      priceLabel: 'TBD',
      summary: 'Up to 10 isolated client workspaces with shared playbooks and monthly credit pool.',
      current: false,
      highlights: ['Up to 10 Client Partitions', 'Shared Agency Asset Library', 'Standard Partner RBAC'],
    },
    {
      id: 'partner',
      name: 'Growth Agency Partner',
      priceLabel: 'TBD',
      summary: 'Multi-client orchestration, client-level credit caps, white-label report previews, and approval queues.',
      current: true,
      highlights: ['Up to 35 Client Partitions', 'Per-Client Credit Caps', 'Client Deliverable & Proposal Previews'],
    },
    {
      id: 'enterprise-agency',
      name: 'Global Network / Holding Co.',
      priceLabel: 'Custom',
      summary: 'Dedicated tenant partitions, custom pooled credit volumes, SSO, and tailored onboarding.',
      current: false,
      highlights: ['Unlimited Client Partitions', 'Dedicated Tenant Partitions', 'Custom SLA & Security Review'],
    },
  ],
} as const;

export const INITIAL_AGENCY_PROFILE = {
  agencyName: 'Northbridge AEO Partners',
  legalEntity: 'Northbridge Digital Operations LLC (Sample)',
  website: 'https://northbridge-aeo.example',
  contactEmail: 'partners@northbridge-aeo.example',
  timezone: 'UTC-05:00 (Eastern Time)',
  whiteLabelDomain: 'portal.northbridge-aeo.example (Preview Only)',
  brandPrimaryHex: '#087F75',
  summary:
    'Specialized B2B growth and Answer Engine Optimization partner managing isolated client workspaces across SaaS, FinTech, and Commerce.',
};

export const INITIAL_AGENCY_NOTIFICATION_PREFS = {
  onboardingAlerts: true,
  proposalStatusChanges: true,
  clientHealthWarnings: true,
  weeklyPartnerDigest: false,
  creditThresholdAlerts: true,
};
