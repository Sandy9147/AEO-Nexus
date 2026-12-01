/**
 * AEO Nexus Admin Portal — Isolated Deterministic Frontend Fixture Layer
 *
 * BOUNDARY RULE:
 * All records in this file are strictly local frontend fixtures for Stage F5.
 * Zero backend requests, zero Stripe calls, zero R2 uploads, and zero auth
 * tokens/sessions are executed or represented as live platform data.
 */

export type AdminPreviewViewMode = 'populated' | 'empty' | 'loading' | 'error';

export type CustomerStatus = 'ACTIVE' | 'TRIAL' | 'SUSPENDED';
export type CustomerAccountType = 'Individual' | 'Team' | 'Enterprise';

export interface AdminCustomerRecord {
  id: string;
  name: string;
  organization: string;
  email: string;
  accountType: CustomerAccountType;
  status: CustomerStatus;
  registeredAt: string;
  registrationBucket: '7d' | '30d' | '90d' | 'older';
  workspaceCount: number;
  agencyId: string | null;
  subscriptionId: string;
  lastActive: string;
  region: string;
  notes: string;
  recentActivity: Array<{ id: string; summary: string; timestamp: string }>;
  isLocalPreview: true;
}

export type AgencyStatus = 'ACTIVE' | 'PENDING_VERIFICATION' | 'SUSPENDED';

export interface AdminAgencyRecord {
  id: string;
  name: string;
  slug: string;
  primaryContact: string;
  email: string;
  status: AgencyStatus;
  verificationLabel: 'Verified Partner (Preview)' | 'Verification Pending' | 'Under Review';
  onboardingPct: number;
  memberCount: number;
  workspaceCount: number;
  customerIds: string[];
  region: string;
  createdAt: string;
  notes: string;
  isLocalPreview: true;
}

export type AdminProjectStatus = 'ACTIVE' | 'PLANNING' | 'IN_REVIEW' | 'COMPLETED' | 'PAUSED';

export interface AdminProjectRecord {
  id: string;
  name: string;
  summary: string;
  customerId: string;
  agencyId: string | null;
  ownerName: string;
  status: AdminProjectStatus;
  progress: number;
  studioSlugs: string[];
  updatedAt: string;
  activity: Array<{ id: string; actor: string; summary: string; timestamp: string }>;
  isLocalPreview: true;
}

export interface StudioAdminConfigPreview {
  slug: string;
  visibleInCatalog: boolean;
  availabilityMode: 'MVP_PREVIEW' | 'BETA_PREVIEW' | 'ROADMAP_LOCKED';
  illustrativeRuns30d: number;
  illustrativeActiveWorkspaces: number;
  rateLimitTierLabel: string;
}

export type SubscriptionStatus = 'ACTIVE_PREVIEW' | 'TRIAL_PREVIEW' | 'PAST_DUE_PREVIEW' | 'PAUSED_PREVIEW';

export interface AdminSubscriptionRecord {
  id: string;
  customerId: string;
  planId: string;
  planName: string;
  status: SubscriptionStatus;
  billingCycle: 'Monthly (TBD)' | 'Annual (TBD)' | 'Custom Contract';
  renewalDate: string;
  seatsUsed: number;
  seatsQuota: number;
  illustrativeCreditsUsed: number;
  illustrativeCreditsQuota: number;
  commercialLabel: string;
  isLocalPreview: true;
}

export interface AdminPlanBlueprint {
  id: string;
  name: string;
  audience: string;
  priceLabel: 'TBD' | 'Custom';
  seatLimitLabel: string;
  creditAllowanceLabel: string;
  activePreviewCount: number;
  highlights: string[];
}

export type ContentStatus = 'DRAFT' | 'PUBLISHED_PREVIEW' | 'ARCHIVED';
export type ContentKind = 'Blog Article' | 'Platform Guide' | 'Release Note' | 'Playbook';

export interface AdminContentRecord {
  id: string;
  title: string;
  slug: string;
  kind: ContentKind;
  status: ContentStatus;
  author: string;
  summary: string;
  markdownBody: string;
  updatedAt: string;
  isLocalPreview: true;
}

export type SupportPriority = 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
export type SupportStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING_CUSTOMER' | 'RESOLVED';

export interface SupportMessageFixture {
  id: string;
  senderName: string;
  senderRole: 'Customer' | 'Support Agent';
  body: string;
  timestamp: string;
}

export interface AdminSupportTicket {
  id: string;
  subject: string;
  customerId: string;
  requesterEmail: string;
  priority: SupportPriority;
  status: SupportStatus;
  assigneeName: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  messages: SupportMessageFixture[];
  isLocalPreview: true;
}

export interface AdminAuditRecord {
  id: string;
  actor: string;
  actorRole: string;
  action: string;
  target: string;
  category: 'tenant' | 'studio' | 'billing' | 'security' | 'support' | 'content';
  status: 'SUCCESS' | 'WARNING' | 'DENIED';
  timestamp: string;
  isFixtureAuditRecord: true;
}

export type AdminRole =
  | 'PLATFORM_ADMIN'
  | 'SUPPORT_AGENT'
  | 'BILLING_OPERATOR'
  | 'CONTENT_MODERATOR';

export interface AdminTeamMember {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: 'ACTIVE' | 'INVITED_PREVIEW';
  lastSeen: string;
  mfaPreviewStatus: 'Enrolled (Sample)' | 'Pending';
}

export type AdminNotificationCategory = 'tenant' | 'support' | 'moderation' | 'billing' | 'system';

export interface AdminNotification {
  id: string;
  title: string;
  description: string;
  category: AdminNotificationCategory;
  timestamp: string;
  read: boolean;
  href: string;
  isLocalPreview: true;
}

export const FIXTURE_CUSTOMERS: AdminCustomerRecord[] = [
  {
    id: 'cust-acme-growth',
    name: 'Maya Lin',
    organization: 'Acme Growth Studio',
    email: 'maya.lin@acme-growth.example',
    accountType: 'Team',
    status: 'ACTIVE',
    registeredAt: '2026-08-22',
    registrationBucket: '7d',
    workspaceCount: 2,
    agencyId: 'ag-northbridge',
    subscriptionId: 'sub-acme-01',
    lastActive: '15m ago',
    region: 'US-East',
    notes: 'Active AEO & content team participating in early frontend preview cohort.',
    recentActivity: [
      { id: 'ca-1', summary: 'Updated Q3 AEO Visibility Sprint milestones', timestamp: '2h ago' },
      { id: 'ca-2', summary: 'Added Brand Voice & Messaging Playbook v3', timestamp: 'Yesterday' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'cust-veridian',
    name: 'Marcus Reid',
    organization: 'Veridian Cloud Systems',
    email: 'm.reid@veridian-cloud.example',
    accountType: 'Enterprise',
    status: 'ACTIVE',
    registeredAt: '2026-08-10',
    registrationBucket: '30d',
    workspaceCount: 4,
    agencyId: 'ag-northbridge',
    subscriptionId: 'sub-veridian-02',
    lastActive: '1h ago',
    region: 'US-West',
    notes: 'Enterprise tenant managed via Northbridge AEO Partners.',
    recentActivity: [
      { id: 'ca-3', summary: 'Reviewed Kubernetes comparison dossier in AI Writing', timestamp: '3h ago' },
      { id: 'ca-4', summary: 'Requested additional sandbox seats via support ticket', timestamp: '2 days ago' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'cust-harborpay',
    name: 'Claire Novak',
    organization: 'HarborPay Treasury',
    email: 'claire@harborpay.example',
    accountType: 'Enterprise',
    status: 'ACTIVE',
    registeredAt: '2026-07-18',
    registrationBucket: '90d',
    workspaceCount: 2,
    agencyId: 'ag-northbridge',
    subscriptionId: 'sub-harbor-03',
    lastActive: '3h ago',
    region: 'EU-West',
    notes: 'Strict compliance governance; manager approval gates enabled in preview.',
    recentActivity: [
      { id: 'ca-5', summary: 'Approved Treasury FAQ compliance pack', timestamp: 'Yesterday' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'cust-solstice',
    name: 'Nadia Patel',
    organization: 'Solstice Home Goods',
    email: 'nadia@solstice-home.example',
    accountType: 'Team',
    status: 'TRIAL',
    registeredAt: '2026-08-25',
    registrationBucket: '7d',
    workspaceCount: 1,
    agencyId: 'ag-cobalt-digital',
    subscriptionId: 'sub-solstice-04',
    lastActive: '5h ago',
    region: 'US-East',
    notes: 'Evaluating E-Commerce and Social Media studio previews during onboarding.',
    recentActivity: [
      { id: 'ca-6', summary: 'Completed workspace onboarding step 2 of 4', timestamp: '5h ago' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'cust-alder-labs',
    name: 'Tomasz Zielinski',
    organization: 'Alder Independent Research',
    email: 'tomasz@alder-labs.example',
    accountType: 'Individual',
    status: 'TRIAL',
    registeredAt: '2026-08-19',
    registrationBucket: '30d',
    workspaceCount: 1,
    agencyId: null,
    subscriptionId: 'sub-alder-05',
    lastActive: 'Yesterday',
    region: 'EU-Central',
    notes: 'Direct self-serve individual account previewing AI Research and SEO & AEO.',
    recentActivity: [
      { id: 'ca-7', summary: 'Explored SEO & AEO Intelligence preview workspace', timestamp: 'Yesterday' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'cust-meridian',
    name: 'Henrik Lind',
    organization: 'Meridian Industrial Robotics',
    email: 'h.lind@meridian-robotics.example',
    accountType: 'Team',
    status: 'SUSPENDED',
    registeredAt: '2026-05-04',
    registrationBucket: 'older',
    workspaceCount: 1,
    agencyId: 'ag-cobalt-digital',
    subscriptionId: 'sub-meridian-06',
    lastActive: '6 days ago',
    region: 'EU-North',
    notes: 'Temporarily suspended in preview pending renewal scope confirmation.',
    recentActivity: [
      { id: 'ca-8', summary: 'Account placed in Suspended Preview status', timestamp: '4 days ago' },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCIES: AdminAgencyRecord[] = [
  {
    id: 'ag-northbridge',
    name: 'Northbridge AEO Partners',
    slug: 'northbridge-aeo',
    primaryContact: 'Elena Vance',
    email: 'elena.vance@northbridge-aeo.example',
    status: 'ACTIVE',
    verificationLabel: 'Verified Partner (Preview)',
    onboardingPct: 100,
    memberCount: 6,
    workspaceCount: 8,
    customerIds: ['cust-acme-growth', 'cust-veridian', 'cust-harborpay'],
    region: 'North America',
    createdAt: '2026-06-12',
    notes: 'Flagship B2B SaaS and FinTech AEO partner managing 3 enterprise/team accounts.',
    isLocalPreview: true,
  },
  {
    id: 'ag-cobalt-digital',
    name: 'Cobalt Growth Collective',
    slug: 'cobalt-growth',
    primaryContact: 'Jordan Reyes',
    email: 'jordan@cobalt-growth.example',
    status: 'PENDING_VERIFICATION',
    verificationLabel: 'Verification Pending',
    onboardingPct: 65,
    memberCount: 4,
    workspaceCount: 3,
    customerIds: ['cust-solstice', 'cust-meridian'],
    region: 'Europe & UK',
    createdAt: '2026-08-08',
    notes: 'Awaiting partner security checklist confirmation before verified badge activation.',
    isLocalPreview: true,
  },
  {
    id: 'ag-summit-ops',
    name: 'Summit AI Operations Guild',
    slug: 'summit-ai-ops',
    primaryContact: 'Aisha Mensah',
    email: 'aisha@summit-ops.example',
    status: 'ACTIVE',
    verificationLabel: 'Verified Partner (Preview)',
    onboardingPct: 90,
    memberCount: 5,
    workspaceCount: 4,
    customerIds: [],
    region: 'APAC',
    createdAt: '2026-07-29',
    notes: 'Workflow automation consultancy onboarding initial pilot workspaces.',
    isLocalPreview: true,
  },
];

export const FIXTURE_ADMIN_PROJECTS: AdminProjectRecord[] = [
  {
    id: 'p-adm-1',
    name: 'Q3 AEO Visibility & Content Sprint',
    summary: 'Buyer prompt gap audit and structured architecture comparison guides.',
    customerId: 'cust-acme-growth',
    agencyId: 'ag-northbridge',
    ownerName: 'Maya Lin',
    status: 'ACTIVE',
    progress: 68,
    studioSlugs: ['seo-aeo', 'ai-writing', 'ai-research'],
    updatedAt: '2h ago',
    activity: [
      { id: 'pa-1', actor: 'Maya Lin', summary: 'Completed 25-prompt buyer query audit', timestamp: '2h ago' },
      { id: 'pa-2', actor: 'Elena Vance', summary: 'Reviewed schema blueprint for agency QA', timestamp: 'Yesterday' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'p-adm-2',
    name: 'Enterprise Cloud Comparison Hub',
    summary: 'Six technical comparison guides with FAQ schema and landing copy.',
    customerId: 'cust-veridian',
    agencyId: 'ag-northbridge',
    ownerName: 'Elena Vance',
    status: 'IN_REVIEW',
    progress: 84,
    studioSlugs: ['seo-aeo', 'ai-website', 'ai-writing'],
    updatedAt: '4h ago',
    activity: [
      { id: 'pa-3', actor: 'Marcus Reid', summary: 'Submitted SME technical notes for guide #4', timestamp: '4h ago' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'p-adm-3',
    name: 'Treasury Buyer FAQ & Authority Library',
    summary: 'Compliance-cleared treasury evaluation answers for enterprise CFOs.',
    customerId: 'cust-harborpay',
    agencyId: 'ag-northbridge',
    ownerName: 'Claire Novak',
    status: 'COMPLETED',
    progress: 100,
    studioSlugs: ['seo-aeo', 'ai-document'],
    updatedAt: 'Yesterday',
    activity: [
      { id: 'pa-4', actor: 'Claire Novak', summary: 'Signed off final 12 compliance modules', timestamp: 'Yesterday' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'p-adm-4',
    name: 'Autumn Collection Catalog Enrichment',
    summary: 'Standardize 48 seasonal SKU descriptions and launch guides.',
    customerId: 'cust-solstice',
    agencyId: 'ag-cobalt-digital',
    ownerName: 'Nadia Patel',
    status: 'PLANNING',
    progress: 32,
    studioSlugs: ['ecommerce', 'ai-writing', 'social-media'],
    updatedAt: '1 day ago',
    activity: [
      { id: 'pa-5', actor: 'Jordan Reyes', summary: 'Uploaded 48 SKU taxonomy fixture', timestamp: '1 day ago' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'p-adm-5',
    name: 'Industrial Specs & Distributor Pack',
    summary: 'Engineering datasheet consolidation for distributor discovery.',
    customerId: 'cust-meridian',
    agencyId: 'ag-cobalt-digital',
    ownerName: 'Henrik Lind',
    status: 'PAUSED',
    progress: 45,
    studioSlugs: ['seo-aeo', 'ai-research'],
    updatedAt: '5 days ago',
    activity: [
      { id: 'pa-6', actor: 'Admin Ops', summary: 'Paused alongside tenant suspension preview', timestamp: '5 days ago' },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_PLANS: AdminPlanBlueprint[] = [
  {
    id: 'plan-starter',
    name: 'Starter Workspace',
    audience: 'Individuals & Early Teams',
    priceLabel: 'TBD',
    seatLimitLabel: 'Up to 3 seats (TBD)',
    creditAllowanceLabel: 'Baseline Monthly Pool (TBD)',
    activePreviewCount: 1,
    highlights: ['1 Isolated Workspace', 'Core Studios as Released', 'Standard RBAC'],
  },
  {
    id: 'plan-growth',
    name: 'Growth & Teams',
    audience: 'Scaling Marketing & Product Teams',
    priceLabel: 'TBD',
    seatLimitLabel: 'Up to 15 seats (TBD)',
    creditAllowanceLabel: 'Expanded Monthly Pool (TBD)',
    activePreviewCount: 3,
    highlights: ['Multi-Workspace Support', 'All 28 Studios as Shipped', 'Approval Gates'],
  },
  {
    id: 'plan-enterprise',
    name: 'Agency & Enterprise',
    audience: 'Agencies & Regulated Enterprises',
    priceLabel: 'Custom',
    seatLimitLabel: 'Custom Seat Allocation',
    creditAllowanceLabel: 'Pooled Multi-Tenant Quota (Custom)',
    activePreviewCount: 2,
    highlights: ['Agency Partner Portal', 'Dedicated Tenant Partitions', 'Custom Governance SLA'],
  },
];

export const FIXTURE_SUBSCRIPTIONS: AdminSubscriptionRecord[] = [
  {
    id: 'sub-acme-01',
    customerId: 'cust-acme-growth',
    planId: 'plan-growth',
    planName: 'Growth & Teams',
    status: 'ACTIVE_PREVIEW',
    billingCycle: 'Monthly (TBD)',
    renewalDate: '2026-09-22 (Sample)',
    seatsUsed: 5,
    seatsQuota: 15,
    illustrativeCreditsUsed: 640,
    illustrativeCreditsQuota: 2500,
    commercialLabel: 'Pricing TBD — No Live Charge',
    isLocalPreview: true,
  },
  {
    id: 'sub-veridian-02',
    customerId: 'cust-veridian',
    planId: 'plan-enterprise',
    planName: 'Agency & Enterprise',
    status: 'ACTIVE_PREVIEW',
    billingCycle: 'Custom Contract',
    renewalDate: '2027-02-10 (Sample)',
    seatsUsed: 18,
    seatsQuota: 30,
    illustrativeCreditsUsed: 1420,
    illustrativeCreditsQuota: 5000,
    commercialLabel: 'Custom Scope — Illustrative Preview',
    isLocalPreview: true,
  },
  {
    id: 'sub-harbor-03',
    customerId: 'cust-harborpay',
    planId: 'plan-enterprise',
    planName: 'Agency & Enterprise',
    status: 'ACTIVE_PREVIEW',
    billingCycle: 'Annual (TBD)',
    renewalDate: '2027-07-18 (Sample)',
    seatsUsed: 12,
    seatsQuota: 25,
    illustrativeCreditsUsed: 890,
    illustrativeCreditsQuota: 4000,
    commercialLabel: 'Custom Scope — Illustrative Preview',
    isLocalPreview: true,
  },
  {
    id: 'sub-solstice-04',
    customerId: 'cust-solstice',
    planId: 'plan-growth',
    planName: 'Growth & Teams',
    status: 'TRIAL_PREVIEW',
    billingCycle: 'Monthly (TBD)',
    renewalDate: '2026-09-08 (Trial End Sample)',
    seatsUsed: 3,
    seatsQuota: 15,
    illustrativeCreditsUsed: 310,
    illustrativeCreditsQuota: 2500,
    commercialLabel: 'Preview Trial — No Card Collected',
    isLocalPreview: true,
  },
  {
    id: 'sub-alder-05',
    customerId: 'cust-alder-labs',
    planId: 'plan-starter',
    planName: 'Starter Workspace',
    status: 'TRIAL_PREVIEW',
    billingCycle: 'Monthly (TBD)',
    renewalDate: '2026-09-02 (Trial End Sample)',
    seatsUsed: 1,
    seatsQuota: 3,
    illustrativeCreditsUsed: 120,
    illustrativeCreditsQuota: 1000,
    commercialLabel: 'Preview Trial — No Card Collected',
    isLocalPreview: true,
  },
  {
    id: 'sub-meridian-06',
    customerId: 'cust-meridian',
    planId: 'plan-growth',
    planName: 'Growth & Teams',
    status: 'PAUSED_PREVIEW',
    billingCycle: 'Monthly (TBD)',
    renewalDate: 'Paused (Sample)',
    seatsUsed: 4,
    seatsQuota: 15,
    illustrativeCreditsUsed: 1190,
    illustrativeCreditsQuota: 2500,
    commercialLabel: 'Pricing TBD — Subscription Paused Preview',
    isLocalPreview: true,
  },
];

export const FIXTURE_CONTENT_ITEMS: AdminContentRecord[] = [
  {
    id: 'cnt-aeo-guide',
    title: 'Answer Engine Optimization Architecture for B2B SaaS Teams',
    slug: 'aeo-architecture-b2b-saas',
    kind: 'Platform Guide',
    status: 'PUBLISHED_PREVIEW',
    author: 'Editorial Governance Team',
    summary: 'How structured buyer questions, clean semantic HTML, and verified claims improve conversational discovery.',
    markdownBody: `# Answer Engine Optimization Architecture

## Core Foundations
- Answer primary buyer questions clearly in the opening paragraph.
- Keep product capabilities strictly aligned with shipped functionality.
- Organize documentation into canonical, machine-readable headings.

> **Preview Notice:** Editing or changing publication state updates local in-memory state only.`,
    updatedAt: '2026-08-25',
    isLocalPreview: true,
  },
  {
    id: 'cnt-28-studios-overview',
    title: 'Inside the 28-Studio Multi-Portal Operating System',
    slug: 'inside-28-studio-os',
    kind: 'Blog Article',
    status: 'PUBLISHED_PREVIEW',
    author: 'Product Marketing',
    summary: 'Overview of the 5 studio pillars uniting creation, intelligence, operations, automation, and developer workflows.',
    markdownBody: `# Inside the 28-Studio Operating System

## Five Unified Pillars
1. **Creation** — Writing, Design, Video, Voice, Website, and Documents.
2. **Intelligence & Research** — SEO & AEO, Deep Research, Analytics, and Audience Insight.
3. **Operations & Business OS** — CRM, Finance, HR, E-Commerce, and Business Management.
4. **Agents & Automation** — Scoped Autonomous Agents and Approval-Gated Workflows.
5. **Developer & Integration** — Code, API, and Connector tooling.`,
    updatedAt: '2026-08-22',
    isLocalPreview: true,
  },
  {
    id: 'cnt-agency-isolation-draft',
    title: 'Multi-Client Workspace Isolation for Digital Agencies (Draft)',
    slug: 'multi-client-workspace-isolation',
    kind: 'Playbook',
    status: 'DRAFT',
    author: 'Security & Architecture',
    summary: 'Draft playbook explaining tenant isolation boundaries between client accounts and agency partner seats.',
    markdownBody: `# Multi-Client Workspace Isolation (Draft)

## Design Principles
- Strict tenant scoping per managed client partition.
- Explicit role separation between Platform Admins, Agency Staff, and Customer Members.
- Zero cross-tenant leakage across knowledge bases and asset libraries.`,
    updatedAt: '2026-08-26',
    isLocalPreview: true,
  },
  {
    id: 'cnt-legacy-v1-notes',
    title: 'Archived Phase 1 Prototype Architecture Notes',
    slug: 'archived-phase-1-notes',
    kind: 'Release Note',
    status: 'ARCHIVED',
    author: 'Engineering Ops',
    summary: 'Historical archive preserved for internal engineering reference.',
    markdownBody: `# Phase 1 Prototype Archive

Superseded by the unified Stage F1–F5 frontend design system and canonical 28-studio registry.`,
    updatedAt: '2026-06-02',
    isLocalPreview: true,
  },
];

export const FIXTURE_SUPPORT_TICKETS: AdminSupportTicket[] = [
  {
    id: 'tkt-1042',
    subject: 'Requesting additional preview workspace seats for Q3 AEO sprint',
    customerId: 'cust-veridian',
    requesterEmail: 'm.reid@veridian-cloud.example',
    priority: 'HIGH',
    status: 'OPEN',
    assigneeName: 'Samira Okafor',
    category: 'Workspaces & Seats',
    createdAt: '2026-08-26 11:20 UTC',
    updatedAt: '35m ago',
    messages: [
      {
        id: 'm-1',
        senderName: 'Marcus Reid',
        senderRole: 'Customer',
        body: 'Hi team — we are onboarding 4 technical SMEs to review our comparison guides and need seat quota guidance for our preview workspace.',
        timestamp: '2026-08-26 11:20 UTC',
      },
      {
        id: 'm-2',
        senderName: 'Samira Okafor',
        senderRole: 'Support Agent',
        body: 'Thanks Marcus! Reviewing your Enterprise preview allocation now and coordinating with your agency partner Elena Vance.',
        timestamp: '2026-08-26 11:48 UTC',
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'tkt-1041',
    subject: 'Agency partner verification checklist submission',
    customerId: 'cust-solstice',
    requesterEmail: 'jordan@cobalt-growth.example',
    priority: 'URGENT',
    status: 'IN_PROGRESS',
    assigneeName: 'Daniel Park',
    category: 'Agency Verification',
    createdAt: '2026-08-25 16:05 UTC',
    updatedAt: '2h ago',
    messages: [
      {
        id: 'm-3',
        senderName: 'Jordan Reyes',
        senderRole: 'Customer',
        body: 'We submitted our multi-client governance checklist for Cobalt Growth Collective. Could an admin confirm verification review status?',
        timestamp: '2026-08-25 16:05 UTC',
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'tkt-1039',
    subject: 'Clarification on upcoming commercial credit unit schedule',
    customerId: 'cust-acme-growth',
    requesterEmail: 'maya.lin@acme-growth.example',
    priority: 'MEDIUM',
    status: 'WAITING_CUSTOMER',
    assigneeName: 'Samira Okafor',
    category: 'Billing & Plans',
    createdAt: '2026-08-24 09:15 UTC',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm-4',
        senderName: 'Maya Lin',
        senderRole: 'Customer',
        body: 'When commercial billing launches, will credits pool across our two Growth workspaces?',
        timestamp: '2026-08-24 09:15 UTC',
      },
      {
        id: 'm-5',
        senderName: 'Samira Okafor',
        senderRole: 'Support Agent',
        body: 'Final commercial pricing and pooling rules are currently TBD prior to GA. We have noted your feedback for the product billing team.',
        timestamp: '2026-08-24 10:02 UTC',
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'tkt-1035',
    subject: 'Export format question for compliance-cleared FAQ modules',
    customerId: 'cust-harborpay',
    requesterEmail: 'claire@harborpay.example',
    priority: 'LOW',
    status: 'RESOLVED',
    assigneeName: 'Daniel Park',
    category: 'Studios & Exports',
    createdAt: '2026-08-20 14:40 UTC',
    updatedAt: '4 days ago',
    messages: [
      {
        id: 'm-6',
        senderName: 'Claire Novak',
        senderRole: 'Customer',
        body: 'Confirmed Markdown rendering matches our internal compliance format. Thanks for the walkthrough!',
        timestamp: '2026-08-21 08:30 UTC',
      },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_AUDIT_RECORDS: AdminAuditRecord[] = [
  {
    id: 'aud-901',
    actor: 'Daniel Park',
    actorRole: 'PLATFORM_ADMIN',
    action: 'Updated studio rollout preview metadata',
    target: 'seo-aeo (SEO & AEO Intelligence)',
    category: 'studio',
    status: 'SUCCESS',
    timestamp: '2026-08-26 14:12 UTC (Fixture)',
    isFixtureAuditRecord: true,
  },
  {
    id: 'aud-900',
    actor: 'Samira Okafor',
    actorRole: 'SUPPORT_AGENT',
    action: 'Replied to support ticket',
    target: 'tkt-1042 (Veridian Cloud Systems)',
    category: 'support',
    status: 'SUCCESS',
    timestamp: '2026-08-26 11:48 UTC (Fixture)',
    isFixtureAuditRecord: true,
  },
  {
    id: 'aud-899',
    actor: 'Rachel Kim',
    actorRole: 'BILLING_OPERATOR',
    action: 'Paused subscription preview record',
    target: 'sub-meridian-06 (Meridian Industrial Robotics)',
    category: 'billing',
    status: 'WARNING',
    timestamp: '2026-08-25 18:30 UTC (Fixture)',
    isFixtureAuditRecord: true,
  },
  {
    id: 'aud-898',
    actor: 'Owen Morales',
    actorRole: 'CONTENT_MODERATOR',
    action: 'Approved platform guide preview',
    target: 'aeo-architecture-b2b-saas',
    category: 'content',
    status: 'SUCCESS',
    timestamp: '2026-08-25 15:05 UTC (Fixture)',
    isFixtureAuditRecord: true,
  },
  {
    id: 'aud-897',
    actor: 'Automated RBAC Guard (Sample)',
    actorRole: 'SYSTEM_POLICY',
    action: 'Blocked customer-role access attempt to /admin',
    target: 'External session check (Sample)',
    category: 'security',
    status: 'DENIED',
    timestamp: '2026-08-24 22:19 UTC (Fixture)',
    isFixtureAuditRecord: true,
  },
  {
    id: 'aud-896',
    actor: 'Daniel Park',
    actorRole: 'PLATFORM_ADMIN',
    action: 'Marked agency partner verified in preview',
    target: 'ag-northbridge (Northbridge AEO Partners)',
    category: 'tenant',
    status: 'SUCCESS',
    timestamp: '2026-08-23 10:40 UTC (Fixture)',
    isFixtureAuditRecord: true,
  },
];

export const FIXTURE_ADMIN_TEAM: AdminTeamMember[] = [
  {
    id: 'adm-1',
    name: 'Daniel Park',
    email: 'daniel.park@aeonexus.example',
    role: 'PLATFORM_ADMIN',
    status: 'ACTIVE',
    lastSeen: 'Active now (Preview)',
    mfaPreviewStatus: 'Enrolled (Sample)',
  },
  {
    id: 'adm-2',
    name: 'Samira Okafor',
    email: 'samira.okafor@aeonexus.example',
    role: 'SUPPORT_AGENT',
    status: 'ACTIVE',
    lastSeen: '25m ago',
    mfaPreviewStatus: 'Enrolled (Sample)',
  },
  {
    id: 'adm-3',
    name: 'Rachel Kim',
    email: 'rachel.kim@aeonexus.example',
    role: 'BILLING_OPERATOR',
    status: 'ACTIVE',
    lastSeen: '2h ago',
    mfaPreviewStatus: 'Enrolled (Sample)',
  },
  {
    id: 'adm-4',
    name: 'Owen Morales',
    email: 'owen.morales@aeonexus.example',
    role: 'CONTENT_MODERATOR',
    status: 'ACTIVE',
    lastSeen: 'Yesterday',
    mfaPreviewStatus: 'Pending',
  },
];

export const ADMIN_ROLE_PERMISSIONS: Record<
  AdminRole,
  { label: string; scope: string; capabilities: string[] }
> = {
  PLATFORM_ADMIN: {
    label: 'Platform Admin',
    scope: 'Full operational administration (isolated from customer private content)',
    capabilities: [
      'Manage customer & agency account lifecycle',
      'Configure studio catalog visibility & feature flags',
      'Inspect read-only audit activity & manage admin team roles',
    ],
  },
  SUPPORT_AGENT: {
    label: 'Support Agent',
    scope: 'Customer support & onboarding troubleshooting',
    capabilities: [
      'Triage and respond to support tickets',
      'Inspect account & workspace metadata',
      'Escalate verification or billing issues',
    ],
  },
  BILLING_OPERATOR: {
    label: 'Billing Operator',
    scope: 'Subscription plans & quota operations',
    capabilities: [
      'Inspect subscription states & renewal schedules',
      'Manage credit quota overrides once billing connects',
      'Review commercial tier blueprints',
    ],
  },
  CONTENT_MODERATOR: {
    label: 'Content Moderator',
    scope: 'Public guides, blog articles, and resource catalog',
    capabilities: [
      'Create, edit, publish preview, and archive platform content',
      'Review editorial compliance standards',
      'Maintain release notes and playbooks',
    ],
  },
};

export const FIXTURE_ADMIN_NOTIFICATIONS: AdminNotification[] = [
  {
    id: 'adn-1',
    title: 'Urgent agency verification ticket awaiting review',
    description: 'Cobalt Growth Collective submitted partner verification checklist (tkt-1041).',
    category: 'support',
    timestamp: '35m ago',
    read: false,
    href: '/support/tkt-1041',
    isLocalPreview: true,
  },
  {
    id: 'adn-2',
    title: 'New customer registration preview',
    description: 'Solstice Home Goods registered a Team trial workspace via Cobalt Growth Collective.',
    category: 'tenant',
    timestamp: '4h ago',
    read: false,
    href: '/customers/cust-solstice',
    isLocalPreview: true,
  },
  {
    id: 'adn-3',
    title: 'Draft playbook awaiting editorial review',
    description: 'Multi-Client Workspace Isolation for Digital Agencies is in Draft status.',
    category: 'moderation',
    timestamp: 'Yesterday',
    read: false,
    href: '/content/cnt-agency-isolation-draft',
    isLocalPreview: true,
  },
  {
    id: 'adn-4',
    title: 'Subscription billing integration remains deferred',
    description: 'Review illustrative subscription tiers and metering layouts in Subscriptions.',
    category: 'billing',
    timestamp: '2 days ago',
    read: true,
    href: '/subscriptions',
    isLocalPreview: true,
  },
];

export const FIXTURE_REGISTRATION_SERIES = [
  { label: 'Mar', customers: 14, agencies: 2 },
  { label: 'Apr', customers: 22, agencies: 3 },
  { label: 'May', customers: 31, agencies: 4 },
  { label: 'Jun', customers: 44, agencies: 6 },
  { label: 'Jul', customers: 58, agencies: 8 },
  { label: 'Aug', customers: 76, agencies: 11 },
] as const;

export const FIXTURE_PILLAR_USAGE_CHART = [
  { pillar: 'Creation', sharePct: 38, sampleRuns: 1840 },
  { pillar: 'Intelligence & Research', sharePct: 27, sampleRuns: 1310 },
  { pillar: 'Agents & Automation', sharePct: 16, sampleRuns: 780 },
  { pillar: 'Operations & Business OS', sharePct: 12, sampleRuns: 590 },
  { pillar: 'Developer & Integration', sharePct: 7, sampleRuns: 340 },
] as const;

export const INITIAL_SYSTEM_SETTINGS = {
  platformName: 'AEO Nexus',
  supportEmail: 'support@aeonexus.example',
  defaultRegion: 'US-East (Primary Preview)',
  maintenanceNoticeBanner: '',
  brandPrimaryHex: '#087F75',
  publicPortalUrl: 'https://aeonexus.example (Preview)',
};

export const INITIAL_FEATURE_FLAGS = {
  selfServeRegistrationPreview: true,
  agencyPartnerPortalPreview: true,
  studioRoadmapVisibility: true,
  managerApprovalGatesDefault: true,
  strictMaintenanceBanner: false,
};
