export type SuperAdminPreviewViewMode = 'populated' | 'empty' | 'loading' | 'error';

export type TenantStatus = 'ACTIVE' | 'TRIAL' | 'UNDER_REVIEW' | 'SUSPENDED';

export interface SuperAdminTenant {
  id: string;
  name: string;
  slug: string;
  segment: 'Enterprise' | 'Growth Team' | 'Individual';
  status: TenantStatus;
  planId: string;
  planName: string;
  ownerName: string;
  ownerEmail: string;
  agencyId: string | null;
  region: string;
  userCount: number;
  projectCount: number;
  illustrativeUnitsUsed: number;
  illustrativeUnitsQuota: number;
  createdAt: string;
  lastActive: string;
  governanceNotes: string;
  recentProjects: Array<{ id: string; name: string; status: string; studiosCount: number }>;
  isLocalPreview: true;
}

export type GlobalUserStatus = 'ACTIVE' | 'INVITED' | 'SUSPENDED';
export type GlobalUserScopeRole =
  | 'TENANT_OWNER'
  | 'WORKSPACE_ADMIN'
  | 'AGENCY_PARTNER'
  | 'MEMBER'
  | 'VIEWER';

export interface SuperAdminGlobalUser {
  id: string;
  name: string;
  email: string;
  tenantId: string;
  tenantName: string;
  agencyName: string | null;
  role: GlobalUserScopeRole;
  status: GlobalUserStatus;
  mfaStatus: 'Enrolled (Sample)' | 'Pending';
  lastActive: string;
  joinedAt: string;
  region: string;
  isLocalPreview: true;
}

export type AgencyOperationalStatus = 'ACTIVE' | 'PENDING_VERIFICATION' | 'SUSPENDED';

export interface SuperAdminAgency {
  id: string;
  name: string;
  slug: string;
  primaryContact: string;
  email: string;
  status: AgencyOperationalStatus;
  verified: boolean;
  region: string;
  tenantIds: string[];
  staffCount: number;
  activeProjectsCount: number;
  onboardingPct: number;
  createdAt: string;
  recentActivity: Array<{ id: string; summary: string; timestamp: string }>;
  isLocalPreview: true;
}

export type StudioRolloutStage = 'GA_PREVIEW' | 'BETA_COHORT' | 'CANARY' | 'PLANNED';

export interface SuperAdminStudioConfig {
  slug: string;
  visibleGlobally: boolean;
  rolloutStage: StudioRolloutStage;
  rolloutPct: number;
  illustrativeMonthlyRuns: number;
  activeTenantsSample: number;
}

export interface SuperAdminPlan {
  id: string;
  name: string;
  tier: 'Starter' | 'Growth' | 'Agency & Enterprise';
  audience: string;
  commercialPriceLabel: string;
  illustrativeRevenueNote: string;
  seatLimitLabel: string;
  workspaceLimitLabel: string;
  monthlyUnitQuotaLabel: string;
  studioAccessLabel: string;
  activeSubscriptionsPreview: number;
  features: {
    multiWorkspace: boolean;
    agencyDelegation: boolean;
    customRbac: boolean;
    dedicatedSupportSla: boolean;
    ssoPreview: boolean;
  };
  isLocalPreview: true;
}

export type FeatureFlagEnv = 'Production Preview' | 'Staging Preview' | 'Canary';

export interface SuperAdminFeatureFlag {
  id: string;
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  environment: FeatureFlagEnv;
  rolloutPct: number;
  consequential: boolean;
  tenantOverrides: Array<{ tenantId: string; tenantName: string; enabled: boolean }>;
  ownerTeam: string;
  updatedAt: string;
  isLocalPreview: true;
}

export interface PlatformConfigState {
  platformName: string;
  supportEmail: string;
  primaryDomain: string;
  defaultRegion: string;
  maintenanceModePreview: boolean;
  maintenanceMessage: string;
  publicRegistrationMode: 'Open Preview' | 'Invite-Only Preview' | 'Paused Preview';
  agencySelfSignupEnabled: boolean;
  requireMfaForOperatorsPreview: boolean;
}

export interface SecurityEventFixture {
  id: string;
  severity: 'INFO' | 'WARNING' | 'HIGH';
  eventType: string;
  actor: string;
  sourceIpSample: string;
  scope: string;
  outcome: 'ALLOWED' | 'BLOCKED' | 'CHALLENGED';
  timestamp: string;
  isFixtureAuditRecord: true;
}

export interface SystemHealthServiceFixture {
  id: string;
  name: string;
  component: string;
  status: 'HEALTHY_SAMPLE' | 'DEGRADED_SAMPLE' | 'STANDBY_SAMPLE';
  latencySampleMs: number;
  uptimeSample: string;
  detail: string;
  isIllustrative: true;
}

export interface LatencyTrendPoint {
  window: string;
  p95LatencyMs: number;
  errorRatePct: number;
  jobsProcessed: number;
}

export type SupportPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type SupportTicketStatus = 'OPEN' | 'IN_PROGRESS' | 'ESCALATED' | 'RESOLVED';

export interface SupportThreadEntry {
  id: string;
  author: string;
  role: 'Customer' | 'Admin Support' | 'Superadmin Escalation';
  body: string;
  timestamp: string;
}

export interface SuperAdminSupportTicket {
  id: string;
  subject: string;
  tenantId: string;
  tenantName: string;
  requesterName: string;
  requesterEmail: string;
  priority: SupportPriority;
  status: SupportTicketStatus;
  escalated: boolean;
  assigneeName: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  messages: SupportThreadEntry[];
  isLocalPreview: true;
}

export interface PlatformActivityRecord {
  id: string;
  actor: string;
  actorTier: 'Superadmin' | 'Platform Admin' | 'Agency' | 'System Fixture';
  action: string;
  target: string;
  domain: 'tenant' | 'user' | 'agency' | 'studio' | 'flag' | 'security' | 'billing';
  outcome: 'SUCCESS' | 'WARNING' | 'DENIED';
  timestamp: string;
  isFixtureAuditRecord: true;
}

export type SuperAdminOperatorRole =
  | 'ROOT_SUPERADMIN'
  | 'PLATFORM_SECURITY_LEAD'
  | 'INFRASTRUCTURE_OPERATOR'
  | 'COMMERCIAL_GOVERNANCE';

export interface SuperAdminOperator {
  id: string;
  name: string;
  email: string;
  role: SuperAdminOperatorRole;
  status: 'ACTIVE' | 'INVITED_PREVIEW';
  mfaHardwareKeySample: 'FIDO2 Enrolled (Sample)' | 'Pending Enrollment';
  lastSeen: string;
}

export type SuperAdminNotificationCategory =
  | 'escalation'
  | 'security'
  | 'health'
  | 'tenant'
  | 'rollout';

export interface SuperAdminNotification {
  id: string;
  title: string;
  description: string;
  category: SuperAdminNotificationCategory;
  severity: 'info' | 'warning' | 'danger';
  timestamp: string;
  read: boolean;
  href: string;
  isLocalPreview: true;
}

export const FIXTURE_TENANTS: SuperAdminTenant[] = [
  {
    id: 'ten-acme-growth',
    name: 'Acme Growth Studio',
    slug: 'acme-growth',
    segment: 'Growth Team',
    status: 'ACTIVE',
    planId: 'plan-growth',
    planName: 'Growth & Teams',
    ownerName: 'Maya Lin',
    ownerEmail: 'maya.lin@acme-growth.example',
    agencyId: 'ag-northbridge',
    region: 'US-East',
    userCount: 14,
    projectCount: 6,
    illustrativeUnitsUsed: 1840,
    illustrativeUnitsQuota: 5000,
    createdAt: '2026-06-14',
    lastActive: '12m ago',
    governanceNotes: 'Early preview cohort tenant operating across SEO/AEO and AI Writing studios.',
    recentProjects: [
      { id: 'prj-101', name: 'Q3 AEO Visibility Sprint', status: 'ACTIVE', studiosCount: 4 },
      { id: 'prj-102', name: 'Buyer Comparison Knowledge Base', status: 'IN_REVIEW', studiosCount: 3 },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ten-veridian-cloud',
    name: 'Veridian Cloud Systems',
    slug: 'veridian-cloud',
    segment: 'Enterprise',
    status: 'ACTIVE',
    planId: 'plan-enterprise',
    planName: 'Agency & Enterprise',
    ownerName: 'Marcus Reid',
    ownerEmail: 'm.reid@veridian-cloud.example',
    agencyId: 'ag-northbridge',
    region: 'US-West',
    userCount: 38,
    projectCount: 11,
    illustrativeUnitsUsed: 6420,
    illustrativeUnitsQuota: 15000,
    createdAt: '2026-05-03',
    lastActive: '28m ago',
    governanceNotes: 'Multi-workspace enterprise tenant managed jointly with Northbridge AEO Partners.',
    recentProjects: [
      { id: 'prj-201', name: 'Enterprise Cloud Comparison Hub', status: 'ACTIVE', studiosCount: 5 },
      { id: 'prj-202', name: 'Developer Docs & API Portal Refresh', status: 'ACTIVE', studiosCount: 4 },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ten-harborpay',
    name: 'HarborPay Treasury',
    slug: 'harborpay-treasury',
    segment: 'Enterprise',
    status: 'ACTIVE',
    planId: 'plan-enterprise',
    planName: 'Agency & Enterprise',
    ownerName: 'Claire Novak',
    ownerEmail: 'claire@harborpay.example',
    agencyId: 'ag-northbridge',
    region: 'EU-West',
    userCount: 22,
    projectCount: 7,
    illustrativeUnitsUsed: 3190,
    illustrativeUnitsQuota: 12000,
    createdAt: '2026-05-22',
    lastActive: '1h ago',
    governanceNotes: 'Regulated FinTech partition with approval gates and EU data-residency preview tag.',
    recentProjects: [
      { id: 'prj-301', name: 'CFO Treasury Authority Library', status: 'COMPLETED', studiosCount: 3 },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ten-solstice-home',
    name: 'Solstice Home Goods',
    slug: 'solstice-home',
    segment: 'Growth Team',
    status: 'TRIAL',
    planId: 'plan-growth',
    planName: 'Growth & Teams',
    ownerName: 'Nadia Patel',
    ownerEmail: 'nadia@solstice-home.example',
    agencyId: 'ag-cobalt-digital',
    region: 'EU-West',
    userCount: 9,
    projectCount: 3,
    illustrativeUnitsUsed: 740,
    illustrativeUnitsQuota: 5000,
    createdAt: '2026-08-19',
    lastActive: '2h ago',
    governanceNotes: 'Retail catalog enrichment trial coordinated with Cobalt Growth Collective.',
    recentProjects: [
      { id: 'prj-401', name: 'Autumn SKU Catalog Enrichment', status: 'PLANNING', studiosCount: 3 },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ten-alder-labs',
    name: 'Alder Research Labs',
    slug: 'alder-labs',
    segment: 'Individual',
    status: 'UNDER_REVIEW',
    planId: 'plan-starter',
    planName: 'Starter Workspace',
    ownerName: 'Devon Brooks',
    ownerEmail: 'devon@alder-labs.example',
    agencyId: null,
    region: 'US-East',
    userCount: 3,
    projectCount: 2,
    illustrativeUnitsUsed: 410,
    illustrativeUnitsQuota: 1500,
    createdAt: '2026-08-24',
    lastActive: '5h ago',
    governanceNotes: 'Flagged for routine domain verification review prior to expanded quota preview.',
    recentProjects: [
      { id: 'prj-501', name: 'Biotech Literature Synthesis', status: 'ACTIVE', studiosCount: 2 },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ten-meridian-mfg',
    name: 'Meridian Industrial Group',
    slug: 'meridian-industrial',
    segment: 'Growth Team',
    status: 'SUSPENDED',
    planId: 'plan-growth',
    planName: 'Growth & Teams',
    ownerName: 'Henrik Lind',
    ownerEmail: 'h.lind@meridian-mfg.example',
    agencyId: 'ag-cobalt-digital',
    region: 'EU-Central',
    userCount: 11,
    projectCount: 4,
    illustrativeUnitsUsed: 2950,
    illustrativeUnitsQuota: 5000,
    createdAt: '2026-04-11',
    lastActive: '6 days ago',
    governanceNotes: 'Placed in Suspended Preview state pending commercial renewal scope review.',
    recentProjects: [
      { id: 'prj-601', name: 'Distributor Spec Datasheets', status: 'PAUSED', studiosCount: 2 },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_GLOBAL_USERS: SuperAdminGlobalUser[] = [
  {
    id: 'usr-maya-lin',
    name: 'Maya Lin',
    email: 'maya.lin@acme-growth.example',
    tenantId: 'ten-acme-growth',
    tenantName: 'Acme Growth Studio',
    agencyName: 'Northbridge AEO Partners',
    role: 'TENANT_OWNER',
    status: 'ACTIVE',
    mfaStatus: 'Enrolled (Sample)',
    lastActive: '12m ago',
    joinedAt: '2026-06-14',
    region: 'US-East',
    isLocalPreview: true,
  },
  {
    id: 'usr-marcus-reid',
    name: 'Marcus Reid',
    email: 'm.reid@veridian-cloud.example',
    tenantId: 'ten-veridian-cloud',
    tenantName: 'Veridian Cloud Systems',
    agencyName: 'Northbridge AEO Partners',
    role: 'TENANT_OWNER',
    status: 'ACTIVE',
    mfaStatus: 'Enrolled (Sample)',
    lastActive: '28m ago',
    joinedAt: '2026-05-03',
    region: 'US-West',
    isLocalPreview: true,
  },
  {
    id: 'usr-elena-vance',
    name: 'Elena Vance',
    email: 'elena.vance@northbridge-aeo.example',
    tenantId: 'ten-veridian-cloud',
    tenantName: 'Veridian Cloud Systems',
    agencyName: 'Northbridge AEO Partners',
    role: 'AGENCY_PARTNER',
    status: 'ACTIVE',
    mfaStatus: 'Enrolled (Sample)',
    lastActive: '18m ago',
    joinedAt: '2026-05-05',
    region: 'US-East',
    isLocalPreview: true,
  },
  {
    id: 'usr-claire-novak',
    name: 'Claire Novak',
    email: 'claire@harborpay.example',
    tenantId: 'ten-harborpay',
    tenantName: 'HarborPay Treasury',
    agencyName: 'Northbridge AEO Partners',
    role: 'WORKSPACE_ADMIN',
    status: 'ACTIVE',
    mfaStatus: 'Enrolled (Sample)',
    lastActive: '1h ago',
    joinedAt: '2026-05-22',
    region: 'EU-West',
    isLocalPreview: true,
  },
  {
    id: 'usr-nadia-patel',
    name: 'Nadia Patel',
    email: 'nadia@solstice-home.example',
    tenantId: 'ten-solstice-home',
    tenantName: 'Solstice Home Goods',
    agencyName: 'Cobalt Growth Collective',
    role: 'TENANT_OWNER',
    status: 'ACTIVE',
    mfaStatus: 'Pending',
    lastActive: '2h ago',
    joinedAt: '2026-08-19',
    region: 'EU-West',
    isLocalPreview: true,
  },
  {
    id: 'usr-devon-brooks',
    name: 'Devon Brooks',
    email: 'devon@alder-labs.example',
    tenantId: 'ten-alder-labs',
    tenantName: 'Alder Research Labs',
    agencyName: null,
    role: 'MEMBER',
    status: 'INVITED',
    mfaStatus: 'Pending',
    lastActive: '5h ago',
    joinedAt: '2026-08-24',
    region: 'US-East',
    isLocalPreview: true,
  },
  {
    id: 'usr-henrik-lind',
    name: 'Henrik Lind',
    email: 'h.lind@meridian-mfg.example',
    tenantId: 'ten-meridian-mfg',
    tenantName: 'Meridian Industrial Group',
    agencyName: 'Cobalt Growth Collective',
    role: 'TENANT_OWNER',
    status: 'SUSPENDED',
    mfaStatus: 'Enrolled (Sample)',
    lastActive: '6 days ago',
    joinedAt: '2026-04-11',
    region: 'EU-Central',
    isLocalPreview: true,
  },
];

export const FIXTURE_AGENCIES: SuperAdminAgency[] = [
  {
    id: 'ag-northbridge',
    name: 'Northbridge AEO Partners',
    slug: 'northbridge-aeo',
    primaryContact: 'Elena Vance',
    email: 'elena.vance@northbridge-aeo.example',
    status: 'ACTIVE',
    verified: true,
    region: 'North America',
    tenantIds: ['ten-acme-growth', 'ten-veridian-cloud', 'ten-harborpay'],
    staffCount: 8,
    activeProjectsCount: 14,
    onboardingPct: 100,
    createdAt: '2026-04-20',
    recentActivity: [
      { id: 'aga-1', summary: 'Completed Q3 AEO QA review across 3 managed tenants', timestamp: '1h ago' },
      { id: 'aga-2', summary: 'Published compliance FAQ playbook for HarborPay Treasury', timestamp: 'Yesterday' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ag-cobalt-digital',
    name: 'Cobalt Growth Collective',
    slug: 'cobalt-growth',
    primaryContact: 'Jordan Reyes',
    email: 'jordan@cobalt-growth.example',
    status: 'PENDING_VERIFICATION',
    verified: false,
    region: 'Europe & UK',
    tenantIds: ['ten-solstice-home', 'ten-meridian-mfg'],
    staffCount: 5,
    activeProjectsCount: 4,
    onboardingPct: 70,
    createdAt: '2026-07-12',
    recentActivity: [
      { id: 'aga-3', summary: 'Submitted partner security attestation draft for review', timestamp: '4h ago' },
    ],
    isLocalPreview: true,
  },
  {
    id: 'ag-summit-ops',
    name: 'Summit AI Operations Guild',
    slug: 'summit-ai-ops',
    primaryContact: 'Aisha Mensah',
    email: 'aisha@summit-ops.example',
    status: 'ACTIVE',
    verified: true,
    region: 'APAC',
    tenantIds: [],
    staffCount: 6,
    activeProjectsCount: 3,
    onboardingPct: 92,
    createdAt: '2026-06-28',
    recentActivity: [
      { id: 'aga-4', summary: 'Configured sandbox workflow templates for APAC pilot cohort', timestamp: '2 days ago' },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_PLANS: SuperAdminPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter Workspace',
    tier: 'Starter',
    audience: 'Individual creators & early AEO pilot workspaces',
    commercialPriceLabel: 'TBD (Pricing Unconfirmed)',
    illustrativeRevenueNote: 'Illustrative preview tier — no live charges',
    seatLimitLabel: 'Up to 3 seats (TBD)',
    workspaceLimitLabel: '1 tenant workspace',
    monthlyUnitQuotaLabel: '1,500 illustrative units / mo',
    studioAccessLabel: 'Core creation & SEO/AEO studios',
    activeSubscriptionsPreview: 1,
    features: {
      multiWorkspace: false,
      agencyDelegation: false,
      customRbac: false,
      dedicatedSupportSla: false,
      ssoPreview: false,
    },
    isLocalPreview: true,
  },
  {
    id: 'plan-growth',
    name: 'Growth & Teams',
    tier: 'Growth',
    audience: 'Scaling product, growth, and content teams',
    commercialPriceLabel: 'TBD (Commercial Schedule Pending)',
    illustrativeRevenueNote: 'Illustrative preview tier — no Stripe connection',
    seatLimitLabel: 'Up to 20 seats (TBD)',
    workspaceLimitLabel: 'Up to 5 workspaces',
    monthlyUnitQuotaLabel: '5,000 illustrative units / mo',
    studioAccessLabel: 'All 28 studios as rolled out',
    activeSubscriptionsPreview: 3,
    features: {
      multiWorkspace: true,
      agencyDelegation: true,
      customRbac: false,
      dedicatedSupportSla: false,
      ssoPreview: false,
    },
    isLocalPreview: true,
  },
  {
    id: 'plan-enterprise',
    name: 'Agency & Enterprise',
    tier: 'Agency & Enterprise',
    audience: 'Multi-tenant agencies & regulated enterprises',
    commercialPriceLabel: 'Custom (Contract Scope TBD)',
    illustrativeRevenueNote: 'Custom commercial terms — illustrative quota only',
    seatLimitLabel: 'Custom seat pool',
    workspaceLimitLabel: 'Unlimited isolated partitions',
    monthlyUnitQuotaLabel: '15,000+ pooled illustrative units / mo',
    studioAccessLabel: 'All 28 studios + custom rollout controls',
    activeSubscriptionsPreview: 2,
    features: {
      multiWorkspace: true,
      agencyDelegation: true,
      customRbac: true,
      dedicatedSupportSla: true,
      ssoPreview: true,
    },
    isLocalPreview: true,
  },
];

export const FIXTURE_FEATURE_FLAGS: SuperAdminFeatureFlag[] = [
  {
    id: 'ff-aeo-citation-graph',
    key: 'studio.aeo_citation_graph_v2',
    name: 'AEO Citation Graph v2',
    description: 'Enables multi-engine citation coverage breakdown inside the SEO & AEO Studio.',
    enabled: true,
    environment: 'Production Preview',
    rolloutPct: 100,
    consequential: false,
    tenantOverrides: [
      { tenantId: 'ten-acme-growth', tenantName: 'Acme Growth Studio', enabled: true },
      { tenantId: 'ten-veridian-cloud', tenantName: 'Veridian Cloud Systems', enabled: true },
    ],
    ownerTeam: 'Intelligence Pillar',
    updatedAt: '2026-08-26',
    isLocalPreview: true,
  },
  {
    id: 'ff-agency-delegated-approvals',
    key: 'agency.delegated_approval_gates',
    name: 'Delegated Agency Approval Gates',
    description: 'Allows agency partners to submit deliverables into tenant sign-off queues.',
    enabled: true,
    environment: 'Production Preview',
    rolloutPct: 75,
    consequential: true,
    tenantOverrides: [
      { tenantId: 'ten-harborpay', tenantName: 'HarborPay Treasury', enabled: true },
      { tenantId: 'ten-solstice-home', tenantName: 'Solstice Home Goods', enabled: false },
    ],
    ownerTeam: 'Agency Operations',
    updatedAt: '2026-08-25',
    isLocalPreview: true,
  },
  {
    id: 'ff-business-os-ledger',
    key: 'studio.business_os_multi_entity',
    name: 'Business OS Multi-Entity Ledger',
    description: 'Exposes multi-subsidiary operational dashboards inside Business Management Studio.',
    enabled: false,
    environment: 'Staging Preview',
    rolloutPct: 25,
    consequential: true,
    tenantOverrides: [
      { tenantId: 'ten-veridian-cloud', tenantName: 'Veridian Cloud Systems', enabled: true },
    ],
    ownerTeam: 'Operations Pillar',
    updatedAt: '2026-08-23',
    isLocalPreview: true,
  },
  {
    id: 'ff-autonomous-workflow-guardrails',
    key: 'agents.approval_mandatory_guardrail',
    name: 'Mandatory Human-in-the-Loop Agent Guardrail',
    description: 'Requires operator confirmation before autonomous workflows execute external steps.',
    enabled: true,
    environment: 'Production Preview',
    rolloutPct: 100,
    consequential: true,
    tenantOverrides: [],
    ownerTeam: 'Platform Security',
    updatedAt: '2026-08-27',
    isLocalPreview: true,
  },
  {
    id: 'ff-canary-voice-synthesis',
    key: 'studio.voice_multilingual_canary',
    name: 'Multilingual Voice Studio Canary',
    description: 'Canary preview of multi-locale script adaptation inside AI Voice Studio.',
    enabled: false,
    environment: 'Canary',
    rolloutPct: 10,
    consequential: false,
    tenantOverrides: [
      { tenantId: 'ten-acme-growth', tenantName: 'Acme Growth Studio', enabled: true },
    ],
    ownerTeam: 'Creation Pillar',
    updatedAt: '2026-08-21',
    isLocalPreview: true,
  },
];

export const INITIAL_PLATFORM_CONFIG: PlatformConfigState = {
  platformName: 'AEO Nexus Platform',
  supportEmail: 'platform-ops@aeonexus.example',
  primaryDomain: 'app.aeonexus.example',
  defaultRegion: 'US-East (Primary Preview)',
  maintenanceModePreview: false,
  maintenanceMessage:
    'Scheduled platform maintenance preview banner — no live services are interrupted.',
  publicRegistrationMode: 'Invite-Only Preview',
  agencySelfSignupEnabled: true,
  requireMfaForOperatorsPreview: true,
};

export const FIXTURE_SECURITY_EVENTS: SecurityEventFixture[] = [
  {
    id: 'sec-901',
    severity: 'HIGH',
    eventType: 'Non-Superadmin Role Blocked at Root Guard (Fixture)',
    actor: 'support.ops@aeonexus.example',
    sourceIpSample: '198.51.100.42 (RFC 5737 Sample)',
    scope: 'Superadmin Control Center',
    outcome: 'BLOCKED',
    timestamp: '2026-08-27 08:14 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'sec-902',
    severity: 'WARNING',
    eventType: 'MFA Step-Up Challenge Triggered on Flag Rollout (Fixture)',
    actor: 'r.kulkarni@aeonexus.example',
    sourceIpSample: '203.0.113.19 (RFC 5737 Sample)',
    scope: 'Global Feature Flags',
    outcome: 'CHALLENGED',
    timestamp: '2026-08-27 06:40 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'sec-903',
    severity: 'INFO',
    eventType: 'Tenant Partition Boundary Check Passed (Fixture)',
    actor: 'system-policy-scanner',
    sourceIpSample: 'Internal Preview',
    scope: 'All 6 Sample Tenants',
    outcome: 'ALLOWED',
    timestamp: '2026-08-27 04:00 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'sec-904',
    severity: 'INFO',
    eventType: 'Hardware Security Key Policy Verified (Fixture)',
    actor: 's.chen@aeonexus.example',
    sourceIpSample: '192.0.2.88 (RFC 5737 Sample)',
    scope: 'Superadmin Team',
    outcome: 'ALLOWED',
    timestamp: '2026-08-26 21:15 UTC',
    isFixtureAuditRecord: true,
  },
];

export const FIXTURE_HEALTH_SERVICES: SystemHealthServiceFixture[] = [
  {
    id: 'svc-api',
    name: 'Core API Gateway (apps/api)',
    component: 'NestJS REST & Auth Plane',
    status: 'HEALTHY_SAMPLE',
    latencySampleMs: 42,
    uptimeSample: '99.98% (Sample)',
    detail: 'Illustrative preview metric — live telemetry connects post-backend.',
    isIllustrative: true,
  },
  {
    id: 'svc-worker',
    name: 'Async Studio Workers (apps/worker)',
    component: 'BullMQ Job Processors',
    status: 'HEALTHY_SAMPLE',
    latencySampleMs: 118,
    uptimeSample: '99.95% (Sample)',
    detail: '4 illustrative worker pools; queue depth nominal in fixture data.',
    isIllustrative: true,
  },
  {
    id: 'svc-postgres',
    name: 'PostgreSQL Multi-Tenant Cluster',
    component: 'Primary + Read Replica (Sample)',
    status: 'HEALTHY_SAMPLE',
    latencySampleMs: 9,
    uptimeSample: '99.99% (Sample)',
    detail: 'Illustrative connection pool 24/100; zero live DB connection in F6.',
    isIllustrative: true,
  },
  {
    id: 'svc-redis',
    name: 'Redis Queue & Rate-Limit Cache',
    component: 'BullMQ Broker & Session Store',
    status: 'DEGRADED_SAMPLE',
    latencySampleMs: 64,
    uptimeSample: '99.91% (Sample)',
    detail: 'Simulated elevated retry latency fixture to demonstrate warning UI.',
    isIllustrative: true,
  },
  {
    id: 'svc-storage',
    name: 'Object Storage Partition (R2 / S3)',
    component: 'Tenant Media & Exports',
    status: 'STANDBY_SAMPLE',
    latencySampleMs: 0,
    uptimeSample: 'Not Connected',
    detail: 'Storage provider integration deferred until backend stage.',
    isIllustrative: true,
  },
];

export const FIXTURE_LATENCY_SERIES: LatencyTrendPoint[] = [
  { window: '00:00', p95LatencyMs: 38, errorRatePct: 0.08, jobsProcessed: 1120 },
  { window: '04:00', p95LatencyMs: 41, errorRatePct: 0.11, jobsProcessed: 1380 },
  { window: '08:00', p95LatencyMs: 54, errorRatePct: 0.19, jobsProcessed: 2410 },
  { window: '12:00', p95LatencyMs: 68, errorRatePct: 0.24, jobsProcessed: 3190 },
  { window: '16:00', p95LatencyMs: 49, errorRatePct: 0.14, jobsProcessed: 2840 },
  { window: '20:00', p95LatencyMs: 42, errorRatePct: 0.09, jobsProcessed: 1960 },
];

export const FIXTURE_SUPPORT_TICKETS: SuperAdminSupportTicket[] = [
  {
    id: 'esc-301',
    subject: 'Enterprise SSO SAML metadata preparation for HarborPay EU partition',
    tenantId: 'ten-harborpay',
    tenantName: 'HarborPay Treasury',
    requesterName: 'Claire Novak',
    requesterEmail: 'claire@harborpay.example',
    priority: 'CRITICAL',
    status: 'ESCALATED',
    escalated: true,
    assigneeName: 'Rohan Kulkarni',
    category: 'Security & SSO',
    createdAt: '2026-08-26',
    updatedAt: '45m ago',
    messages: [
      {
        id: 'em-1',
        author: 'Claire Novak',
        role: 'Customer',
        body: 'Requesting Superadmin review of our SAML group-to-role mapping blueprint before backend SSO launch.',
        timestamp: '2026-08-26 14:10 UTC',
      },
      {
        id: 'em-2',
        author: 'Platform Support Queue',
        role: 'Admin Support',
        body: 'Escalated to Superadmin Security Lead because tenant SSO bindings require Tier-0 platform review.',
        timestamp: '2026-08-26 15:02 UTC',
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'esc-302',
    subject: 'Multi-tenant studio quota pool inquiry for Northbridge AEO Partners',
    tenantId: 'ten-veridian-cloud',
    tenantName: 'Veridian Cloud Systems',
    requesterName: 'Elena Vance',
    requesterEmail: 'elena.vance@northbridge-aeo.example',
    priority: 'HIGH',
    status: 'ESCALATED',
    escalated: true,
    assigneeName: 'Sora Chen',
    category: 'Commercial & Quotas',
    createdAt: '2026-08-25',
    updatedAt: '3h ago',
    messages: [
      {
        id: 'em-3',
        author: 'Elena Vance',
        role: 'Customer',
        body: 'Can our agency pool illustrative monthly units across Veridian Cloud and Acme Growth during beta?',
        timestamp: '2026-08-25 11:20 UTC',
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'esc-303',
    subject: 'Verify Cobalt Growth Collective partner onboarding checklist',
    tenantId: 'ten-solstice-home',
    tenantName: 'Solstice Home Goods',
    requesterName: 'Jordan Reyes',
    requesterEmail: 'jordan@cobalt-growth.example',
    priority: 'MEDIUM',
    status: 'IN_PROGRESS',
    escalated: false,
    assigneeName: 'Amira Haddad',
    category: 'Agency Onboarding',
    createdAt: '2026-08-24',
    updatedAt: '6h ago',
    messages: [
      {
        id: 'em-4',
        author: 'Jordan Reyes',
        role: 'Customer',
        body: 'Submitted domain ownership and partner workspace isolation checklist for approval.',
        timestamp: '2026-08-24 09:45 UTC',
      },
    ],
    isLocalPreview: true,
  },
  {
    id: 'esc-304',
    subject: 'Confirm archival export workflow timeline for Meridian Industrial',
    tenantId: 'ten-meridian-mfg',
    tenantName: 'Meridian Industrial Group',
    requesterName: 'Henrik Lind',
    requesterEmail: 'h.lind@meridian-mfg.example',
    priority: 'LOW',
    status: 'OPEN',
    escalated: false,
    assigneeName: 'Unassigned',
    category: 'Account Lifecycle',
    createdAt: '2026-08-22',
    updatedAt: '1 day ago',
    messages: [
      {
        id: 'em-5',
        author: 'Henrik Lind',
        role: 'Customer',
        body: 'Checking when suspended-tenant archive downloads will be available after backend rollout.',
        timestamp: '2026-08-22 16:30 UTC',
      },
    ],
    isLocalPreview: true,
  },
];

export const FIXTURE_PLATFORM_ACTIVITY: PlatformActivityRecord[] = [
  {
    id: 'act-701',
    actor: 'Sora Chen',
    actorTier: 'Superadmin',
    action: 'Updated rollout percentage preview (75%)',
    target: 'agency.delegated_approval_gates',
    domain: 'flag',
    outcome: 'SUCCESS',
    timestamp: '2026-08-27 08:30 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'act-702',
    actor: 'Rohan Kulkarni',
    actorTier: 'Superadmin',
    action: 'Reviewed security attestation for EU tenant partition',
    target: 'HarborPay Treasury',
    domain: 'security',
    outcome: 'SUCCESS',
    timestamp: '2026-08-27 07:45 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'act-703',
    actor: 'Platform Admin Ops',
    actorTier: 'Platform Admin',
    action: 'Attempted root feature flag override without Tier-0 scope',
    target: 'agents.approval_mandatory_guardrail',
    domain: 'security',
    outcome: 'DENIED',
    timestamp: '2026-08-27 06:12 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'act-704',
    actor: 'Amira Haddad',
    actorTier: 'Superadmin',
    action: 'Verified agency partner directory record',
    target: 'Northbridge AEO Partners',
    domain: 'agency',
    outcome: 'SUCCESS',
    timestamp: '2026-08-26 19:20 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'act-705',
    actor: 'System Fixture',
    actorTier: 'System Fixture',
    action: 'Logged simulated Redis queue retry warning',
    target: 'Redis Queue & Rate-Limit Cache',
    domain: 'tenant',
    outcome: 'WARNING',
    timestamp: '2026-08-26 17:05 UTC',
    isFixtureAuditRecord: true,
  },
  {
    id: 'act-706',
    actor: 'Sora Chen',
    actorTier: 'Superadmin',
    action: 'Published illustrative plan quota blueprint (Pricing TBD)',
    target: 'Agency & Enterprise Plan',
    domain: 'billing',
    outcome: 'SUCCESS',
    timestamp: '2026-08-25 14:50 UTC',
    isFixtureAuditRecord: true,
  },
];

export const FIXTURE_SUPERADMIN_TEAM: SuperAdminOperator[] = [
  {
    id: 'sa-sora',
    name: 'Sora Chen',
    email: 's.chen@aeonexus.example',
    role: 'ROOT_SUPERADMIN',
    status: 'ACTIVE',
    mfaHardwareKeySample: 'FIDO2 Enrolled (Sample)',
    lastSeen: '5m ago',
  },
  {
    id: 'sa-rohan',
    name: 'Rohan Kulkarni',
    email: 'r.kulkarni@aeonexus.example',
    role: 'PLATFORM_SECURITY_LEAD',
    status: 'ACTIVE',
    mfaHardwareKeySample: 'FIDO2 Enrolled (Sample)',
    lastSeen: '22m ago',
  },
  {
    id: 'sa-amira',
    name: 'Amira Haddad',
    email: 'a.haddad@aeonexus.example',
    role: 'INFRASTRUCTURE_OPERATOR',
    status: 'ACTIVE',
    mfaHardwareKeySample: 'FIDO2 Enrolled (Sample)',
    lastSeen: '1h ago',
  },
  {
    id: 'sa-liam',
    name: 'Liam O’Connor',
    email: 'l.oconnor@aeonexus.example',
    role: 'COMMERCIAL_GOVERNANCE',
    status: 'INVITED_PREVIEW',
    mfaHardwareKeySample: 'Pending Enrollment',
    lastSeen: 'Never (Preview Invite)',
  },
];

export const FIXTURE_NOTIFICATIONS: SuperAdminNotification[] = [
  {
    id: 'sn-1',
    title: 'Critical Escalation: HarborPay EU SAML Review',
    description: 'Support ticket esc-301 was escalated for Tier-0 Superadmin security sign-off.',
    category: 'escalation',
    severity: 'danger',
    timestamp: '45m ago',
    read: false,
    href: '/support/esc-301',
    isLocalPreview: true,
  },
  {
    id: 'sn-2',
    title: 'Illustrative Health Alert: Redis Retry Latency',
    description: 'Sample fixture shows elevated retry latency (64ms) on Redis queue broker.',
    category: 'health',
    severity: 'warning',
    timestamp: '2h ago',
    read: false,
    href: '/health',
    isLocalPreview: true,
  },
  {
    id: 'sn-3',
    title: 'Security Guard Fixture: Non-Root Access Blocked',
    description: 'Fixture security log recorded a blocked root-flag attempt from a standard admin role.',
    category: 'security',
    severity: 'warning',
    timestamp: '3h ago',
    read: false,
    href: '/security',
    isLocalPreview: true,
  },
  {
    id: 'sn-4',
    title: 'New Agency Partner Awaiting Verification',
    description: 'Cobalt Growth Collective completed 70% of partner onboarding checklist.',
    category: 'tenant',
    severity: 'info',
    timestamp: '5h ago',
    read: true,
    href: '/agencies/ag-cobalt-digital',
    isLocalPreview: true,
  },
  {
    id: 'sn-5',
    title: 'Studio Rollout Update: AEO Citation Graph v2',
    description: 'Preview rollout reached 100% across eligible Growth & Enterprise sample tenants.',
    category: 'rollout',
    severity: 'info',
    timestamp: 'Yesterday',
    read: true,
    href: '/feature-flags',
    isLocalPreview: true,
  },
];

export const FIXTURE_REGISTRATION_SERIES = [
  { month: 'Mar', tenants: 12, agencies: 2 },
  { month: 'Apr', tenants: 19, agencies: 3 },
  { month: 'May', tenants: 28, agencies: 4 },
  { month: 'Jun', tenants: 39, agencies: 6 },
  { month: 'Jul', tenants: 52, agencies: 8 },
  { month: 'Aug', tenants: 68, agencies: 11 },
];

export const FIXTURE_PILLAR_USAGE = [
  { pillar: 'Creation', runs: 14820, sharePct: 31 },
  { pillar: 'Intelligence & Research', runs: 12340, sharePct: 26 },
  { pillar: 'Operations & Business OS', runs: 8950, sharePct: 19 },
  { pillar: 'Agents & Automation', runs: 6720, sharePct: 14 },
  { pillar: 'Developer & Integration', runs: 4890, sharePct: 10 },
];

export const AUTHORITY_COMPARISON_MATRIX = [
  {
    capability: 'Global Tenant Suspension & Partition Oversight',
    superadmin: 'Full Root Control (Preview)',
    admin: 'Single-Tenant Review Only',
    agency: 'No Access',
  },
  {
    capability: 'Global Feature Flags & Percentage Rollouts',
    superadmin: 'Full Root Control (Preview)',
    admin: 'Read-Only Visibility',
    agency: 'No Access',
  },
  {
    capability: '28-Studio Global Registry Visibility & Stage',
    superadmin: 'Global Rollout Control',
    admin: 'Catalog Preview Toggle',
    agency: 'Consume Assigned Studios',
  },
  {
    capability: 'Commercial Plan & Quota Blueprint Definitions',
    superadmin: 'Define & Governance Sign-Off',
    admin: 'Inspect Tenant Subscriptions',
    agency: 'View Assigned Plan Only',
  },
  {
    capability: 'Platform Security Policies, MFA & Root Team Roles',
    superadmin: 'Tier-0 Authority',
    admin: 'Standard Staff Roles Only',
    agency: 'Agency Staff Roles Only',
  },
  {
    capability: 'System Health, Workers & Queue Operations',
    superadmin: 'Global Infrastructure View',
    admin: 'No Access',
    agency: 'No Access',
  },
];
