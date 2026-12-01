/**
 * AEO Nexus Public Website Isolated Content & Sample Fixtures
 *
 * BOUNDARY & HONESTY RULES:
 * - Pricing tiers are explicitly labeled "Coming Soon / Illustrative Structure" — no invented final dollar prices or billing entitlements.
 * - Blog/insight articles are explicitly marked as sample preview guides — never presented as published external case studies.
 * - No fabricated customer counts, live AI model availability claims, live payment claims, or unverified security certifications.
 */

export interface SolutionBlueprint {
  slug: string;
  group: 'capability' | 'industry';
  badge: string;
  name: string;
  tagline: string;
  summary: string;
  challenges: string[];
  intendedCapabilities: string[];
  workflowSteps: Array<{ step: string; detail: string }>;
  relatedStudioSlugs: string[];
  readinessNote: string;
}

export const SOLUTION_BLUEPRINTS: SolutionBlueprint[] = [
  // =========================================================================
  // Core Product & Capability Solution Pages (6 Required Pages)
  // =========================================================================
  {
    slug: 'ai-agents',
    group: 'capability',
    badge: 'Product Capability',
    name: 'AI Agents',
    tagline:
      'Scoped autonomous agents with tool-call visibility, execution traces, and human-in-the-loop approvals.',
    summary:
      'AEO Nexus is designed around controlled autonomy. Instead of opaque black-box bots, workspace agents operate within explicit role boundaries, log execution steps, and route sensitive mutations through human review checkpoints.',
    challenges: [
      'Uncontrolled prompt tools executing actions without auditability or workspace permissions',
      'Disconnected chat interfaces that cannot inspect projects, brand rules, or workspace knowledge',
      'Lack of clear human approval gates before publishing or modifying operational records',
    ],
    intendedCapabilities: [
      'Workspace-scoped agent conversations grounded in business profile and knowledge base records',
      'Step-by-step execution trace inspection for tool calls and reasoning checkpoints',
      'Human-in-the-loop approval queues for manager and admin review',
      'Role-enforced access boundaries and configurable usage guardrails',
    ],
    workflowSteps: [
      {
        step: '1. Define Scope & Directives',
        detail: 'Configure workspace instructions, permitted tools, and approval sensitivity.',
      },
      {
        step: '2. Ground in Workspace Context',
        detail: 'Attach brand guidelines, knowledge documents, and active project milestones.',
      },
      {
        step: '3. Review Execution Traces',
        detail: 'Inspect structured tool steps and approve or reject sensitive proposed actions.',
      },
    ],
    relatedStudioSlugs: ['ai-agents', 'ai-chat', 'chatbot', 'business-os'],
    readinessNote:
      'Agent workspace interfaces are available in interactive preview; live multi-provider streaming execution and autonomous background tool runners are scheduled for backend integration.',
  },
  {
    slug: 'ai-workflows',
    group: 'capability',
    badge: 'Product Capability',
    name: 'AI Workflows',
    tagline:
      'Structured trigger-to-action pipelines connecting workspace events, AI steps, and asynchronous queues.',
    summary:
      'Compose repeatable multi-step operating procedures where triggers, conditional branches, AI transformations, and downstream notifications run on a single governed timeline.',
    challenges: [
      'Teams re-running the same manual prompt sequences across disconnected browser tabs',
      'Fragile point-to-point scripts with no retry policy, visibility, or workspace audit log',
      'Inconsistent output quality when prompts are detached from brand and schema standards',
    ],
    intendedCapabilities: [
      'Visual trigger, AI step, routing condition, and notification sequence architecture',
      'Asynchronous queue-backed execution design with retry and dead-letter visibility',
      'Reusable workflow templates shared across workspace teams',
      'Dry-run structural validation prior to enabling automated schedules',
    ],
    workflowSteps: [
      {
        step: '1. Select Trigger Source',
        detail: 'Start workflows from workspace events, schedules, or incoming webhooks.',
      },
      {
        step: '2. Chain AI & Logic Nodes',
        detail: 'Combine extraction, summarization, classification, and branching steps.',
      },
      {
        step: '3. Monitor Queue Health',
        detail: 'Track step status, execution duration, and failure recovery policies.',
      },
    ],
    relatedStudioSlugs: ['automation', 'integration-api', 'ai-agents', 'productivity'],
    readinessNote:
      'Workflow node architecture and validation interfaces are currently in frontend preview; live BullMQ worker execution and external webhook delivery are planned for subsequent backend stages.',
  },
  {
    slug: 'business-automation',
    group: 'capability',
    badge: 'Product Capability',
    name: 'Business Automation',
    tagline:
      'Unify workspaces, projects, tasks, CRM pipelines, catalogs, and role governance into one operating system.',
    summary:
      'Replace fragmented spreadsheets and disconnected point tools with a multi-tenant Business OS that aligns strategy, execution boards, team permissions, and operational records.',
    challenges: [
      'Operational context split across separate CRM, task tracker, wiki, and file storage apps',
      'Unclear workspace ownership and inconsistent permission models across teams and clients',
      'Manual status reporting between strategic plans and day-to-day project tasks',
    ],
    intendedCapabilities: [
      'Multi-tenant workspace isolation with Owner, Admin, Manager, Editor, and Viewer roles',
      'Connected Discover → Plan → Build → Projects lifecycle across a single workspace',
      'Structured boards for tasks, deals, product catalogs, and internal training tracks',
      'Centralized asset folders and versioned knowledge documents',
    ],
    workflowSteps: [
      {
        step: '1. Configure Business & Brand Context',
        detail: 'Establish company profile, brand tokens, and workspace membership roles.',
      },
      {
        step: '2. Align Plans to Projects',
        detail: 'Convert strategic initiatives into tracked project milestones and task boards.',
      },
      {
        step: '3. Govern Across Teams',
        detail: 'Audit member permissions, workspace settings, and operational records.',
      },
    ],
    relatedStudioSlugs: ['business-os', 'sales-crm', 'ecommerce', 'learning-lms'],
    readinessNote:
      'Core workspace, project, task, and role governance structures are part of the platform foundation; specialized CRM, e-commerce, and LMS studio backends are on the product roadmap.',
  },
  {
    slug: 'content-and-marketing',
    group: 'capability',
    badge: 'Product Capability',
    name: 'Content & Marketing',
    tagline:
      'Brand-consistent copywriting, multi-channel campaign planning, visual studios, and web publishing workflows.',
    summary:
      'Coordinate editorial writing, campaign messaging, social calendars, video repurposing, and website assembly from one brand-aware workspace.',
    challenges: [
      'Off-brand copy and visual drift across social, web, ad channels, and long-form docs',
      'Repetitive manual reformatting of one core campaign into dozens of channel variations',
      'Siloed creative assets with no shared link to research findings or brand voice guidelines',
    ],
    intendedCapabilities: [
      'Structured long-form writing, document assembly, and book publishing studios',
      'Multi-channel campaign messaging and social scheduling workspaces',
      'Planned multimodal image, video, voice, and clip-repurposing studio interfaces',
      'Modular website builder workspaces synced to workspace brand tokens',
    ],
    workflowSteps: [
      {
        step: '1. Lock Brand Guidelines',
        detail: 'Store voice, color palette, and messaging pillars in the workspace brand profile.',
      },
      {
        step: '2. Draft Across Studios',
        detail: 'Create articles, landing pages, ad copy, and visual concepts in dedicated workspaces.',
      },
      {
        step: '3. Review & Package Assets',
        detail: 'Export structured deliverables and organize reusable media in workspace libraries.',
      },
    ],
    relatedStudioSlugs: [
      'ai-writing',
      'marketing-advertising',
      'social-media',
      'ai-website',
      'ai-image',
      'video-repurposing',
    ],
    readinessNote:
      'Writing and campaign workspace interfaces are available as interactive previews; multimodal image, video, audio, and external social publishing connectors are roadmap milestones.',
  },
  {
    slug: 'research-and-productivity',
    group: 'capability',
    badge: 'Product Capability',
    name: 'Research & Productivity',
    tagline:
      'Turn unstructured market questions, competitive signals, and team notes into verified dossiers and daily action.',
    summary:
      'Equip strategy and operations teams with structured research workspaces, competitor tracking, audience profiles, knowledge bases, and personal execution tools.',
    challenges: [
      'Hours spent assembling scattered browser tabs into repeatable market or competitor briefs',
      'Insights trapped in static slides instead of flowing into goals, roadmaps, and daily tasks',
      'Teams duplicating research because verified citations are not stored in a shared hub',
    ],
    intendedCapabilities: [
      'Structured research dossiers separating findings, opportunities, competitors, and sources',
      'Versioned workspace knowledge repository for internal briefs and SOPs',
      'Personal productivity workflows for prioritizing tasks and extracting meeting actions',
      'Planned natural-language data analytics and curriculum authoring studios',
    ],
    workflowSteps: [
      {
        step: '1. Frame the Investigation',
        detail: 'Define target markets, competitor cohorts, and research questions.',
      },
      {
        step: '2. Synthesize Structured Dossiers',
        detail: 'Organize findings with clear source references and opportunity tags.',
      },
      {
        step: '3. Convert to Execution',
        detail: 'Feed research outputs directly into strategic plans and daily task lists.',
      },
    ],
    relatedStudioSlugs: ['ai-research', 'data-analytics', 'productivity', 'ai-document'],
    readinessNote:
      'Research dossier and productivity interfaces are in MVP preview; live web crawling, automated data warehouse SQL execution, and calendar sync integrations are planned.',
  },
  {
    slug: 'seo-and-aeo',
    group: 'capability',
    badge: 'Product Capability',
    name: 'SEO & AEO Intelligence',
    tagline:
      'Prepare your brand, structured content, and entity authority for both search engines and AI answer engines.',
    summary:
      'Answer Engine Optimization (AEO) extends traditional search visibility into conversational discovery. AEO Nexus structures your business facts, entity relationships, and editorial content for clarity and citation readiness.',
    challenges: [
      'Prospects asking AI assistants for category recommendations and missing your brand entirely',
      'Unstructured pages with unclear claims, missing schema semantics, and thin factual depth',
      'Disconnection between keyword/question research, content creation, and website structure',
    ],
    intendedCapabilities: [
      'Dedicated AEO query tracking and question-gap organization inside Discover workspaces',
      'Structured dossier workflows comparing brand positioning against category competitors',
      'Brand entity consistency across website sections, copy studios, and knowledge bases',
      'Planned automated answer-engine citation monitoring and schema audit tooling',
    ],
    workflowSteps: [
      {
        step: '1. Audit Core Buyer Questions',
        detail: 'Map high-intent informational and comparison prompts buyers ask AI systems.',
      },
      {
        step: '2. Strengthen Entity Clarity',
        detail: 'Align product specs, structured headings, and authoritative documentation.',
      },
      {
        step: '3. Publish & Iterate',
        detail: 'Ship clear pages and guides, then track visibility gaps across quarters.',
      },
    ],
    relatedStudioSlugs: ['seo-aeo', 'ai-research', 'ai-writing', 'ai-website'],
    readinessNote:
      'SEO & AEO Studio interfaces are available in interactive preview; automated multi-engine live crawling and citation-frequency telemetry are scheduled for backend delivery.',
  },

  // =========================================================================
  // Preserved Industry Solution Blueprints (Zero 404 regressions)
  // =========================================================================
  {
    slug: 'saas',
    group: 'industry',
    badge: 'Industry Blueprint',
    name: 'SaaS & Technology Teams',
    tagline:
      'Align product positioning, technical documentation, AEO visibility, and go-to-market operations.',
    summary:
      'Built for software teams that need consistent product narratives across marketing pages, docs, research dossiers, and workspace execution.',
    challenges: [
      'Rising acquisition costs and crowded comparison queries across search and AI assistants',
      'Product, docs, and growth teams working from conflicting messaging spreadsheets',
      'Manual coordination between release roadmaps, launch copy, and website updates',
    ],
    intendedCapabilities: [
      'Unified product context shared across writing, research, and website builder studios',
      'Structured technical docs and comparison content designed for AEO clarity',
      'Multi-workspace separation across distinct product lines or business units',
    ],
    workflowSteps: [
      { step: '1. Centralize Positioning', detail: 'Capture ICPs, specs, and differentiators once.' },
      { step: '2. Run AEO & Competitor Audits', detail: 'Identify high-intent product questions.' },
      { step: '3. Coordinate Launch Assets', detail: 'Draft docs, landing pages, and release campaigns.' },
    ],
    relatedStudioSlugs: ['seo-aeo', 'ai-writing', 'ai-website', 'developer-studio'],
    readinessNote:
      'Blueprint reflects intended AEO Nexus workspace workflows; individual studio statuses are marked transparently in the 28-studio directory.',
  },
  {
    slug: 'ecommerce',
    group: 'industry',
    badge: 'Industry Blueprint',
    name: 'E-Commerce & Direct-to-Consumer',
    tagline:
      'Organize product storytelling, catalog copy workflows, and omnichannel campaign messaging.',
    summary:
      'Designed for commerce operators seeking structured catalog workflows, brand-consistent campaign copy, and clearer product discovery.',
    challenges: [
      'Maintaining accurate, consistent product descriptions across growing SKU catalogs',
      'Fragmented ad creative, social planning, and store landing page updates',
      'Difficulty standing out in conversational product-discovery queries',
    ],
    intendedCapabilities: [
      'Dedicated E-Commerce Studio board and structured SKU enrichment workflows',
      'Consistent brand voice across social, ad campaigns, and storefront copy',
      'Planned catalog import and visual creative generation studio support',
    ],
    workflowSteps: [
      { step: '1. Structure Product Catalog', detail: 'Standardize SKU metadata and value props.' },
      { step: '2. Generate Campaign Sets', detail: 'Draft channel-ready messaging per collection.' },
      { step: '3. Track Discovery Gaps', detail: 'Align buyer FAQs and comparison guides.' },
    ],
    relatedStudioSlugs: ['ecommerce', 'marketing-advertising', 'social-media', 'ai-image'],
    readinessNote:
      'E-Commerce and creative generation studio backends are on the roadmap; frontend preview workflows are available for evaluation.',
  },
  {
    slug: 'healthcare',
    group: 'industry',
    badge: 'Industry Blueprint',
    name: 'Healthcare & Regulated Organizations',
    tagline:
      'Prioritize factual review, workspace isolation, and clear human approval checkpoints.',
    summary:
      'Structured for teams where factual accuracy, controlled member permissions, and human sign-off matter more than unchecked speed.',
    challenges: [
      'High risk from unreviewed AI copy or unverified public claims',
      'Strict organizational boundaries across clinics, divisions, or service lines',
      'Need for transparent review records before operational changes go live',
    ],
    intendedCapabilities: [
      'Role-based workspace governance and manager approval workflows',
      'Source-grounded research dossiers and versioned internal knowledge documents',
      'Clear separation between draft previews and approved deliverables',
    ],
    workflowSteps: [
      { step: '1. Curate Approved Knowledge', detail: 'Maintain verified internal reference docs.' },
      { step: '2. Enforce Approval Gates', detail: 'Require manager sign-off on sensitive outputs.' },
      { step: '3. Audit Workspace Access', detail: 'Restrict writes by workspace role.' },
    ],
    relatedStudioSlugs: ['ai-document', 'ai-research', 'business-os', 'ai-agents'],
    readinessNote:
      'Note: AEO Nexus does not currently claim HIPAA or formal healthcare regulatory certifications. Review the Security Overview for current architecture status.',
  },
  {
    slug: 'professional-services',
    group: 'industry',
    badge: 'Industry Blueprint',
    name: 'Consulting & Professional Services',
    tagline:
      'Turn specialist expertise into structured research briefs, proposals, and client workspaces.',
    summary:
      'Helps advisory firms organize client engagements, research syntheses, proposal templates, and thought-leadership publishing.',
    challenges: [
      'Senior partners spending excessive time assembling repeat proposals and briefs',
      'Client knowledge scattered across email threads and disconnected folders',
      'Inconsistent quality and branding across practice areas',
    ],
    intendedCapabilities: [
      'Dedicated workspaces per engagement or practice line with strict tenant boundaries',
      'Structured research dossiers, executive briefs, and document studio workflows',
      'Agency & partner portal architecture for multi-client oversight',
    ],
    workflowSteps: [
      { step: '1. Structure Client Context', detail: 'Capture engagement scope and brand voice.' },
      { step: '2. Synthesize Market Briefs', detail: 'Organize findings and recommendations.' },
      { step: '3. Deliver Proposals & Plans', detail: 'Package clear roadmaps and project tasks.' },
    ],
    relatedStudioSlugs: ['ai-document', 'ai-research', 'sales-crm', 'business-os'],
    readinessNote:
      'Document PDF synthesis and multi-client agency backend APIs are scheduled for post-frontend implementation.',
  },
];

export function getSolutionBySlug(slug: string): SolutionBlueprint | undefined {
  return SOLUTION_BLUEPRINTS.find((s) => s.slug === slug);
}

// =========================================================================
// Pricing Tiers — Strictly Coming Soon / Illustrative Structure
// =========================================================================
export interface PricingTierPreview {
  id: string;
  name: string;
  statusLabel: string;
  priceLabel: string;
  audience: string;
  description: string;
  highlighted?: boolean;
  plannedHighlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_TIERS: PricingTierPreview[] = [
  {
    id: 'starter',
    name: 'Starter Workspace',
    statusLabel: 'Pricing Coming Soon',
    priceLabel: 'TBD',
    audience: 'For solo founders & small teams evaluating AEO Nexus',
    description:
      'Core single-workspace access designed for exploring foundational AI studios, projects, and knowledge tools.',
    plannedHighlights: [
      'Single isolated workspace',
      'Core Creation, Research & Business OS studios (as released)',
      'Structured Business & Brand Profile',
      'Baseline monthly AI credit allocation (rates TBD)',
      'Standard workspace role controls',
    ],
    ctaLabel: 'Join Early Access',
    ctaHref: '/register',
  },
  {
    id: 'growth',
    name: 'Growth & Teams',
    statusLabel: 'Pricing Coming Soon',
    priceLabel: 'TBD',
    audience: 'For scaling marketing, product, and operations teams',
    description:
      'Multi-seat collaboration with expanded studio access, workflow automation, and higher workspace governance controls.',
    highlighted: true,
    plannedHighlights: [
      'Multiple isolated team workspaces',
      'Full 28-studio catalog access as milestones ship',
      'Human-in-the-loop agent approval workflows',
      'Higher pooled credit quotas & top-up packs (rates TBD)',
      'Expanded asset storage & versioned knowledge base',
    ],
    ctaLabel: 'Request Early Access',
    ctaHref: '/contact',
  },
  {
    id: 'agency-enterprise',
    name: 'Agency & Enterprise',
    statusLabel: 'Custom Scope',
    priceLabel: 'Custom',
    audience: 'For multi-client agencies and larger organizations',
    description:
      'Dedicated multi-client agency portal workflows, governance controls, custom usage quotas, and tailored onboarding.',
    plannedHighlights: [
      'Multi-client Agency Partner Portal access',
      'Granular organization & workspace RBAC governance',
      'Custom credit allocation across client workspaces',
      'Dedicated onboarding and architectural consultation',
      'Custom contractual and deployment planning',
    ],
    ctaLabel: 'Contact Sales Team',
    ctaHref: '/contact',
  },
];

export interface PricingComparisonRow {
  capability: string;
  category: string;
  starter: string;
  growth: string;
  enterprise: string;
}

export const PRICING_COMPARISON_ROWS: PricingComparisonRow[] = [
  {
    capability: 'Isolated Workspaces',
    category: 'Platform Core',
    starter: '1 Workspace (Planned)',
    growth: 'Multi-Workspace (Planned)',
    enterprise: 'Custom / Multi-Client',
  },
  {
    capability: '28 Canonical AI Studios',
    category: 'AI Studios',
    starter: 'Core Studios',
    growth: 'Full Catalog (As Shipped)',
    enterprise: 'Full Catalog + Early Waves',
  },
  {
    capability: 'Projects, Tasks & Knowledge Base',
    category: 'Operations',
    starter: 'Included',
    growth: 'Included',
    enterprise: 'Included',
  },
  {
    capability: 'Discover, Plan & Website Builder',
    category: 'Lifecycle',
    starter: 'Standard Limits',
    growth: 'Expanded Limits',
    enterprise: 'Custom Limits',
  },
  {
    capability: 'Workspace RBAC Roles',
    category: 'Governance',
    starter: 'Standard Roles',
    growth: 'Full Role Matrix',
    enterprise: 'Workspace + Agency Roles',
  },
  {
    capability: 'AI Credit Allocation & Top-Ups',
    category: 'Credits',
    starter: 'Baseline Pool (TBD)',
    growth: 'Team Pool + Packs (TBD)',
    enterprise: 'Custom Pooled Quotas',
  },
  {
    capability: 'Agency Partner Portal',
    category: 'Portals',
    starter: '—',
    growth: '—',
    enterprise: 'Included (Planned)',
  },
];

// =========================================================================
// Categorized FAQ Items
// =========================================================================
export interface FaqItem {
  id: string;
  category: 'Platform' | 'Studios' | 'Pricing & Credits' | 'Security & Status';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-what-is',
    category: 'Platform',
    question: 'What is AEO Nexus?',
    answer:
      'AEO Nexus is a unified AI business operating system architecture designed to bring together 28 purpose-built AI studios, business workflows, autonomous agents, project execution, knowledge management, and Answer Engine Optimization (AEO) inside multi-tenant workspaces.',
  },
  {
    id: 'faq-what-is-aeo',
    category: 'Platform',
    question: 'What does Answer Engine Optimization (AEO) mean?',
    answer:
      'Answer Engine Optimization focuses on structuring your company facts, product documentation, brand entities, and editorial content so both traditional search engines and conversational AI assistants can understand and cite your business accurately.',
  },
  {
    id: 'faq-portals',
    category: 'Platform',
    question: 'Why does AEO Nexus include multiple portals?',
    answer:
      'Different operational roles require clear separation of concerns. AEO Nexus separates the Public Website, Customer Workspace Portal, Agency Partner Portal, Admin Operations Console, Superadmin Control Center, and Flutter Mobile Companion App under a unified identity architecture.',
  },
  {
    id: 'faq-studios-status',
    category: 'Studios',
    question: 'Are all 28 AI studios connected to live AI models today?',
    answer:
      'No. AEO Nexus follows a transparent release status model in the canonical studio registry: 7 studios are currently in MVP Preview with interactive frontend workspaces, and 21 studios are in Roadmap / Planned phases while backend provider integrations and workers are completed.',
  },
  {
    id: 'faq-studio-templates',
    category: 'Studios',
    question: 'How are the 28 studios organized?',
    answer:
      'The 28 studios are grouped into five canonical pillars: Creation (12 studios), Intelligence & Research (4 studios), Operations & Business OS (7 studios), Agents & Automation (3 studios), and Developer & Integration (2 studios).',
  },
  {
    id: 'faq-pricing-final',
    category: 'Pricing & Credits',
    question: 'Are final subscription prices and billing available right now?',
    answer:
      'Not yet. Pricing tiers on this site represent the planned packaging structure only. Final pricing, billing intervals, credit rates, and live payment processing have not been finalized or enabled.',
  },
  {
    id: 'faq-credits-work',
    category: 'Pricing & Credits',
    question: 'How is the AEO Nexus credit system intended to work?',
    answer:
      'Instead of charging separate subscriptions for every creative, research, and automation tool, AEO Nexus is designed around a unified workspace credit ledger. Lighter operations (such as chat turns) will consume fewer credits than heavier compute tasks (such as video synthesis or full-site generation), while base workspace operations are planned to be included in the base plan.',
  },
  {
    id: 'faq-security-certs',
    category: 'Security & Status',
    question: 'Does AEO Nexus hold SOC 2, ISO 27001, or HIPAA certifications?',
    answer:
      'No. AEO Nexus does not currently claim external third-party compliance certifications. Our Security Overview documents the implemented application security controls (such as role-based workspace access, password hashing, MFA architecture, and session management) transparently.',
  },
  {
    id: 'faq-contact-response',
    category: 'Security & Status',
    question: 'How does the Contact form work during the frontend preview stage?',
    answer:
      'During the frontend-first build stage, the contact form validates your input locally and shows an explicit local preview confirmation without claiming submission to a live CRM or email backend. A dedicated public inquiry API endpoint is tracked in the backend integration checklist.',
  },
];

// =========================================================================
// Clearly Labeled Sample Resources & Insights
// =========================================================================
export interface SampleResourceArticle {
  slug: string;
  type: 'Sample Guide' | 'Sample Insight' | 'Architecture Note';
  category: string;
  title: string;
  summary: string;
  readTime: string;
  updatedLabel: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  relatedStudioSlugs: string[];
}

export const SAMPLE_RESOURCES: SampleResourceArticle[] = [
  {
    slug: 'understanding-answer-engine-optimization',
    type: 'Sample Guide',
    category: 'AEO & Search Strategy',
    title: 'Foundations of Answer Engine Optimization (AEO) for Modern Teams',
    summary:
      'A clearly labeled sample guide outlining how structured brand entities, concise documentation, and clear factual hierarchy support visibility in AI-assisted discovery.',
    readTime: '4 min sample read',
    updatedLabel: 'Sample Preview Content',
    sections: [
      {
        heading: 'Why Entity Clarity Matters',
        paragraphs: [
          'Traditional search optimization focused heavily on keyword repetition and backlink volume. Conversational answer engines instead synthesize structured claims, clear definitions, and verifiable product details across multiple sources.',
          'Organizing your business profile, product specifications, and FAQs with consistent terminology helps both human buyers and automated retrieval systems understand what your product actually does.',
        ],
      },
      {
        heading: 'Connecting Research to Publishing',
        paragraphs: [
          'Within the AEO Nexus architecture, the Discover and SEO & AEO Intelligence workspaces are designed to map buyer questions before teams draft pages or knowledge articles.',
          'Keeping research, brand guidelines, and website structure in one workspace reduces contradictory messaging across marketing channels.',
        ],
      },
    ],
    relatedStudioSlugs: ['seo-aeo', 'ai-research', 'ai-writing'],
  },
  {
    slug: 'designing-governed-ai-workspaces',
    type: 'Architecture Note',
    category: 'Platform Architecture',
    title: 'Multi-Tenant Workspaces and Role-Based AI Governance',
    summary:
      'Sample architecture overview explaining how AEO Nexus separates workspace data, enforces member roles, and structures human approval checkpoints for AI agents.',
    readTime: '5 min sample read',
    updatedLabel: 'Sample Preview Content',
    sections: [
      {
        heading: 'Workspace Isolation by Default',
        paragraphs: [
          'Every organization, brand kit, knowledge document, project, and AI conversation in AEO Nexus is scoped to a workspace boundary. Role checks distinguish Owners, Admins, Managers, Editors, and Viewers.',
          'Separating read-only collaborators from workspace administrators prevents accidental changes to AI budgets, member rosters, or published assets.',
        ],
      },
      {
        heading: 'Human-in-the-Loop Controls',
        paragraphs: [
          'Autonomous workflows become trustworthy when sensitive actions pause for explicit review. The Autonomous Agents Studio is designed around visible execution traces and approval queues rather than silent background mutations.',
        ],
      },
    ],
    relatedStudioSlugs: ['business-os', 'ai-agents', 'automation'],
  },
  {
    slug: 'organizing-28-studios-into-five-pillars',
    type: 'Sample Insight',
    category: 'Product Design',
    title: 'Why 28 Purpose-Built Studios Beat One Generic Chat Box',
    summary:
      'Sample product note examining why specialized interfaces for writing, visual generation, research dossiers, campaigns, workflows, and business ops improve daily productivity.',
    readTime: '3 min sample read',
    updatedLabel: 'Sample Preview Content',
    sections: [
      {
        heading: 'Matching Interface Ergonomics to the Task',
        paragraphs: [
          'A single chat thread works well for quick Q&A, but breaks down when editing multi-section documents, comparing research citations, planning social calendars, or managing pipeline boards.',
          'AEO Nexus organizes 28 canonical studios across five pillars—Creation, Intelligence & Research, Operations & Business OS, Agents & Automation, and Developer & Integration—built on reusable workspace templates.',
        ],
      },
      {
        heading: 'Transparent Milestone Rollout',
        paragraphs: [
          'Each studio clearly displays whether it is currently an interactive MVP Preview or part of a scheduled Roadmap wave so teams always know what is ready today versus what is upcoming.',
        ],
      },
    ],
    relatedStudioSlugs: ['ai-chat', 'ai-writing', 'business-os', 'developer-studio'],
  },
];

export function getSampleResourceBySlug(slug: string): SampleResourceArticle | undefined {
  return SAMPLE_RESOURCES.find((r) => r.slug === slug);
}

// =========================================================================
// Documentation & Support Guides
// =========================================================================
export const DOC_TRACKS = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    badge: 'Core Guide',
    description:
      'Understand the AEO Nexus workspace model, account registration flow, and how the five portals fit together.',
    steps: [
      'Create an account via /register (when connected to the API) or explore public studio previews.',
      'Select or initialize a workspace and configure your Business Profile and Brand Guidelines.',
      'Invite workspace collaborators with appropriate Owner, Admin, Manager, Editor, or Viewer roles.',
      'Navigate between the 28-studio catalog, Projects, Assets, Discover, Plan, and Build workspaces.',
    ],
  },
  {
    id: 'studio-architecture',
    title: '28-Studio Architecture',
    badge: 'Catalog Spec',
    description:
      'Learn how the five canonical pillars and eight reusable workspace templates structure AI-assisted work.',
    steps: [
      'Creation (12 studios): Chat, Writing, Image, Video, Voice, Design, Website, App, Book, Document, Repurposing, Personal.',
      'Intelligence & Research (4 studios): AI Research, SEO & AEO, Data & Analytics, Learning & LMS.',
      'Operations & Business OS (7 studios): Business OS Core, Sales CRM, Marketing, Social Media, Productivity, Communication, E-Commerce.',
      'Agents & Automation (3) and Developer & Integration (2): Chatbot, Autonomous Agents, Workflows, Developer Sandbox, Integration & API.',
    ],
  },
  {
    id: 'roles-governance',
    title: 'Roles & Workspace Governance',
    badge: 'Security',
    description:
      'Review how workspace roles restrict configuration changes, destructive operations, and approval reviews.',
    steps: [
      'Owners and Admins govern workspace settings, AI configuration, budgets, and destructive deletions.',
      'Managers review agent approvals, approve strategic plans, and oversee publishing actions.',
      'Editors collaborate on projects, tasks, conversations, drafts, and workspace assets.',
      'Viewers retain read-only visibility across workspace resources without write permissions.',
    ],
  },
] as const;

export const SUPPORT_CHANNELS = [
  {
    title: 'Platform & Onboarding Questions',
    description:
      'Need guidance on workspace structure, multi-client agency setup, or planned studio capabilities?',
    actionLabel: 'Open Contact Form',
    href: '/contact',
  },
  {
    title: 'Documentation & Getting Started',
    description:
      'Browse platform architecture concepts, role permissions, and the 28-studio taxonomy.',
    actionLabel: 'Read Documentation',
    href: '/docs',
  },
  {
    title: 'Frequently Asked Questions',
    description:
      'Quick answers covering AEO Nexus capabilities, studio rollout status, credits, and security.',
    actionLabel: 'Browse FAQ',
    href: '/faq',
  },
  {
    title: 'Security & Architecture Inquiries',
    description:
      'Review implemented security controls and transparent scope boundaries before requesting an evaluation.',
    actionLabel: 'Security Overview',
    href: '/security',
  },
] as const;
