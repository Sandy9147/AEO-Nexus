/**
 * AEO Nexus 28-Studio Canonical Registry
 * Master catalog and single source of truth for all 28 purpose-built AI studios.
 * Reconciled against Stage 1 Taxonomy (Document ID: STAGE-1-DOC-03 & STAGE-1-DOC-04).
 */

export type StudioPillar =
  | 'Creation'
  | 'Intelligence & Research'
  | 'Operations & Business OS'
  | 'Agents & Automation'
  | 'Developer & Integration';

export type WorkspaceTemplateType =
  | 'conversational'           // Template A
  | 'creative-generation'      // Template B
  | 'editor'                   // Template C
  | 'builder'                  // Template D
  | 'research-intelligence'    // Template E
  | 'campaign-marketing'       // Template F
  | 'workflow'                 // Template G
  | 'business-management';     // Template H

/**
 * Explicit implementation status:
 * - available: Capability is actually implemented and end-to-end usable.
 * - preview: Interface or partial capability exists, but backend engine is incomplete.
 * - planned: Roadmap specification; not yet implemented in backend.
 */
export type StudioStatus = 'available' | 'preview' | 'planned';

export interface StudioContextualAction {
  label: string;
  actionId: string;
  primary?: boolean;
  icon?: string;
}

export interface StudioDefinition {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  pillar: StudioPillar;
  category: StudioPillar;
  templateType: WorkspaceTemplateType;
  iconName: string;
  route: string;
  status: StudioStatus;
  badge?: string;
  supportedEngines: string[]; // Planned / target foundation engines
  keyFeatures: string[];      // Planned / targeted studio features
  contextualActions: StudioContextualAction[];
  defaultCreditsCost: string; // Estimated credit cost per operation
}

export const ALL_STUDIOS: StudioDefinition[] = [
  // ==========================================
  // PILLAR 1: CREATION STUDIOS (12 Studios)
  // ==========================================
  {
    id: 'studio-ai-chat',
    slug: 'ai-chat',
    name: 'AI Chat Studio',
    tagline: 'Multi-model reasoning, interactive conversations, and knowledge synthesis.',
    description: 'Conversational workspace designed for complex multi-turn prompting, document analysis, and model comparison across leading foundation providers.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'conversational',
    iconName: 'MessageSquare',
    route: '/studios/ai-chat',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: GPT-4o', 'Target: Claude 3.5 Sonnet', 'Target: Gemini 1.5 Pro'],
    keyFeatures: ['Multi-Turn Thread History', 'Syntax-Highlighted Code Blocks', 'Context Injection', 'Markdown Export'],
    contextualActions: [
      { label: 'New Chat', actionId: 'new-chat', primary: true, icon: 'Plus' },
      { label: 'Export Thread', actionId: 'export-thread', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 1 Credit / Turn',
  },
  {
    id: 'studio-ai-writing',
    slug: 'ai-writing',
    name: 'AI Writing & Copy Studio',
    tagline: 'Long-form editorial, conversion copywriting, and brand-consistent storytelling.',
    description: 'Structured editorial workspace with living document outline, formatting tools, reading metrics, and tone-of-voice control.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'editor',
    iconName: 'FileText',
    route: '/studios/ai-writing',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: Claude 3.5 Sonnet', 'Target: GPT-4o', 'Target: Mistral Large'],
    keyFeatures: ['Section Outline Navigator', 'Word & Reading Metrics', 'Tone Adjuster', 'Markdown Exporter'],
    contextualActions: [
      { label: 'New Document', actionId: 'new-doc', primary: true, icon: 'Plus' },
      { label: 'Export Markdown', actionId: 'export-doc', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 2 Credits / Run',
  },
  {
    id: 'studio-ai-image',
    slug: 'ai-image',
    name: 'AI Image & Visual Studio',
    tagline: 'High-fidelity visual generation, aspect control, and style synthesis.',
    description: 'Visual generation workspace featuring aspect ratio selection, negative prompt controls, and generation history filmstrip.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'creative-generation',
    iconName: 'Image',
    route: '/studios/ai-image',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: FLUX.1 Pro', 'Planned: Stable Diffusion 3.5', 'Planned: Midjourney API'],
    keyFeatures: ['Aspect Ratio Selector (1:1, 16:9, 9:16)', 'Negative Prompt Filter', 'Asset Gallery', 'Seed Control'],
    contextualActions: [
      { label: 'Generate Assets', actionId: 'generate-image', primary: true, icon: 'Sparkles' },
      { label: 'Reset Parameters', actionId: 'reset-image', icon: 'RotateCcw' },
    ],
    defaultCreditsCost: 'Est. 4 Credits / Asset',
  },
  {
    id: 'studio-ai-video',
    slug: 'ai-video',
    name: 'AI Video Production Studio',
    tagline: 'Scene motion generation, camera movement directing, and cinematic video creation.',
    description: 'Timeline-oriented video workspace with prompt animation controls, camera motion parameters, and clip playback previews.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'creative-generation',
    iconName: 'Video',
    route: '/studios/ai-video',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Runway Gen-3', 'Planned: Luma Dream Machine', 'Planned: Kling AI'],
    keyFeatures: ['Motion Vector Controls', 'Camera Pan/Tilt Simulator', 'Aspect Presets', 'Batch Exporter'],
    contextualActions: [
      { label: 'Render Scene', actionId: 'render-video', primary: true, icon: 'Film' },
      { label: 'Extend Video', actionId: 'extend-video', icon: 'Plus' },
    ],
    defaultCreditsCost: 'Est. 12 Credits / Clip',
  },
  {
    id: 'studio-ai-voice',
    slug: 'ai-voice',
    name: 'AI Voice & Audio Studio',
    tagline: 'Neural speech synthesis, voice cloning, and audio cleanup.',
    description: 'Dedicated acoustic workspace featuring script transcription, phonetic pronunciation tags, emotional tone selector, and waveform playback.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'creative-generation',
    iconName: 'Mic',
    route: '/studios/ai-voice',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: ElevenLabs v2', 'Planned: Whisper Large', 'Planned: Deepgram Nova'],
    keyFeatures: ['Phonetic Script Editor', 'Voice Persona Selector', 'Waveform Visualizer', 'Audio Normalizer'],
    contextualActions: [
      { label: 'Synthesize Audio', actionId: 'synthesize-voice', primary: true, icon: 'Volume2' },
      { label: 'Download WAV', actionId: 'download-audio', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 3 Credits / Min',
  },
  {
    id: 'studio-ai-design',
    slug: 'ai-design',
    name: 'AI Design & UI Studio',
    tagline: 'Brand assets, responsive layouts, design token generation, and vector canvases.',
    description: 'Interactive design canvas workspace for generating brand kits, SVG vector illustrations, and Tailwind UI components.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'editor',
    iconName: 'Palette',
    route: '/studios/ai-design',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Vector AI', 'Planned: Canvas Engine', 'Planned: Tailwind Gen'],
    keyFeatures: ['Token Palette Generator', 'SVG Code Inspector', 'Component Previewer', 'Export CSS/JSON'],
    contextualActions: [
      { label: 'New Canvas', actionId: 'new-canvas', primary: true, icon: 'Plus' },
      { label: 'Export Tokens', actionId: 'export-tokens', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 3 Credits / Canvas',
  },
  {
    id: 'studio-ai-website',
    slug: 'ai-website',
    name: 'AI Website Builder Studio',
    tagline: 'Multi-device web generation, component assembly, and staged previewing.',
    description: 'Builder workspace featuring responsive device viewports (Desktop, Tablet, Mobile), component tree, and instant previewing.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'builder',
    iconName: 'Globe',
    route: '/studios/ai-website',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: Next.js Engine', 'Planned: Tailwind Gen', 'Planned: SEO Synthesizer'],
    keyFeatures: ['Multi-Device Viewports', 'Component Hierarchy Tree', 'Theme Syncer', 'Staging Deployer'],
    contextualActions: [
      { label: 'Publish Staging', actionId: 'publish-site', primary: true, icon: 'UploadCloud' },
      { label: 'Edit Source', actionId: 'edit-source', icon: 'Code' },
    ],
    defaultCreditsCost: 'Est. 10 Credits / Site',
  },
  {
    id: 'studio-ai-app',
    slug: 'ai-app',
    name: 'AI App Builder Studio',
    tagline: 'Full-stack application synthesis, Flutter mobile scaffolding, and API integration.',
    description: 'Software generation environment featuring data model schema design, API contract preview, and cross-platform UI synthesis.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'builder',
    iconName: 'Smartphone',
    route: '/studios/ai-app',
    status: 'planned',
    badge: 'Roadmap Wave 4',
    supportedEngines: ['Planned: Fullstack Engine', 'Planned: Flutter Gen', 'Planned: NestJS Synthesizer'],
    keyFeatures: ['Schema Architecture Designer', 'Cross-Platform Code View', 'API Wiring Inspector', 'Docker Preview'],
    contextualActions: [
      { label: 'Compile App', actionId: 'compile-app', primary: true, icon: 'Play' },
      { label: 'Export Repo', actionId: 'export-repo', icon: 'GitBranch' },
    ],
    defaultCreditsCost: 'Est. 15 Credits / Project',
  },
  {
    id: 'studio-ai-book',
    slug: 'ai-book',
    name: 'AI Book & Publishing Studio',
    tagline: 'Multi-chapter longform manuscripts, narrative structuring, and EPUB packaging.',
    description: 'Manuscript composition suite with chapter structuring, character arc tracking, continuity verification, and publication formatting.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'editor',
    iconName: 'BookOpen',
    route: '/studios/ai-book',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Claude 3.5 Sonnet (200k)', 'Planned: Longform Synthesizer'],
    keyFeatures: ['Chapter Hierarchy Navigator', 'Continuity Validator', 'Character Arc Manager', 'EPUB/PDF Builder'],
    contextualActions: [
      { label: 'New Chapter', actionId: 'new-chapter', primary: true, icon: 'Plus' },
      { label: 'Compile Book', actionId: 'compile-book', icon: 'Book' },
    ],
    defaultCreditsCost: 'Est. 5 Credits / Chapter',
  },
  {
    id: 'studio-ai-document',
    slug: 'ai-document',
    name: 'AI Document & PDF Studio',
    tagline: 'Structured business reports, contracts, legal templates, and PDF publishing.',
    description: 'Document engineering environment for generating compliant executive briefs, formal proposals, NDAs, and formatted PDF deliverables.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'editor',
    iconName: 'FileCheck',
    route: '/studios/ai-document',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: Document AI', 'Planned: PDF Synthesizer', 'Planned: Legal Template Gen'],
    keyFeatures: ['Contract Clause Library', 'Signature Field Anchors', 'PDF Pagination Engine', 'Watermark Manager'],
    contextualActions: [
      { label: 'Generate PDF', actionId: 'generate-pdf', primary: true, icon: 'FileText' },
      { label: 'Insert Clause', actionId: 'insert-clause', icon: 'Plus' },
    ],
    defaultCreditsCost: 'Est. 2 Credits / Doc',
  },
  {
    id: 'studio-video-repurposing',
    slug: 'video-repurposing',
    name: 'Video Repurposing Studio',
    tagline: 'Long-form video splitting, automated viral hook detection, and vertical clip conversion.',
    description: 'Post-production repurposing suite with automated speaker detection, aspect ratio reframing (16:9 to 9:16), and auto-caption styling.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'campaign-marketing',
    iconName: 'Scissors',
    route: '/studios/video-repurposing',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Whisper Diarization', 'Planned: Auto-Clipper', 'Planned: FFmpeg Cloud'],
    keyFeatures: ['Viral Hook Detection', 'Multi-Track Reframing', 'Animated Dynamic Subtitles', 'Multi-Platform Export'],
    contextualActions: [
      { label: 'Auto-Clip Video', actionId: 'auto-clip', primary: true, icon: 'Sparkles' },
      { label: 'Batch Export', actionId: 'batch-export', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 8 Credits / Video',
  },
  {
    id: 'studio-personal-creation',
    slug: 'personal-creation',
    name: 'Personal Creation Studio',
    tagline: 'Personalized avatars, custom portrait synthesis, and consumer creative media.',
    description: 'Creative studio for stylized avatars, family portrait restoration, personal branding visuals, and generative art experimentation.',
    pillar: 'Creation',
    category: 'Creation',
    templateType: 'creative-generation',
    iconName: 'Sparkles',
    route: '/studios/personal-creation',
    status: 'planned',
    badge: 'Roadmap Wave 4',
    supportedEngines: ['Planned: Multimodal Creator', 'Planned: Avatar Engine', 'Planned: SD 3.5 Turbo'],
    keyFeatures: ['Personal Avatar Customizer', 'Style Filter Bank', 'High-Res Upscaling', 'Asset Bins'],
    contextualActions: [
      { label: 'Generate Avatar', actionId: 'generate-avatar', primary: true, icon: 'User' },
      { label: 'Vary Style', actionId: 'vary-style', icon: 'RefreshCw' },
    ],
    defaultCreditsCost: 'Est. 2 Credits / Asset',
  },

  // ====================================================
  // PILLAR 2: INTELLIGENCE & RESEARCH STUDIOS (4 Studios)
  // ====================================================
  {
    id: 'studio-ai-research',
    slug: 'ai-research',
    name: 'AI Research Studio',
    tagline: 'Autonomous web investigation, multi-source fact-checking, and structured dossiers.',
    description: 'Deep intelligence workspace with citation discovery, source reliability scoring, executive briefing extraction, and literature review tools.',
    pillar: 'Intelligence & Research',
    category: 'Intelligence & Research',
    templateType: 'research-intelligence',
    iconName: 'Compass',
    route: '/studios/ai-research',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: SerpAPI Scraper', 'Target: Perplexity Sonar', 'Target: Gemini 1.5 Pro'],
    keyFeatures: ['Multi-Source Verification', 'Domain Authority Scoring', 'Key Finding Checklist', 'Dossier Exporter'],
    contextualActions: [
      { label: 'New Investigation', actionId: 'new-research', primary: true, icon: 'Search' },
      { label: 'Export Dossier', actionId: 'export-dossier', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 5 Credits / Dossier',
  },
  {
    id: 'studio-seo-aeo',
    slug: 'seo-aeo',
    name: 'SEO & AEO Intelligence Studio',
    tagline: 'Answer engine optimization, query share of model, and competitive search auditing.',
    description: 'Search visibility intelligence suite analyzing visibility inside AI answer engines (ChatGPT, Perplexity, Gemini, Google SGE) and Google SERP.',
    pillar: 'Intelligence & Research',
    category: 'Intelligence & Research',
    templateType: 'research-intelligence',
    iconName: 'TrendingUp',
    route: '/studios/seo-aeo',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: Answer Engine Crawler', 'Target: SERP Analytics', 'Target: LLM Mention Tracker'],
    keyFeatures: ['Model Share of Voice', 'Crawl Simulation', 'Competitor Gap Matrix', 'Schema Audit'],
    contextualActions: [
      { label: 'Run AEO Audit', actionId: 'run-audit', primary: true, icon: 'Activity' },
      { label: 'Export Report', actionId: 'export-report', icon: 'FileText' },
    ],
    defaultCreditsCost: 'Est. 4 Credits / Audit',
  },
  {
    id: 'studio-data-analytics',
    slug: 'data-analytics',
    name: 'Data & Analytics Studio',
    tagline: 'Natural language SQL queries, automated cohort telemetry, and predictive charting.',
    description: 'Business intelligence interface converting plain-English questions into validated database queries, interactive graphs, and variance forecasts.',
    pillar: 'Intelligence & Research',
    category: 'Intelligence & Research',
    templateType: 'research-intelligence',
    iconName: 'BarChart2',
    route: '/studios/data-analytics',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: Text-to-SQL Engine', 'Planned: Python Sandbox', 'Planned: Chart AI'],
    keyFeatures: ['Natural Language Query Bar', 'Schema Diagram Visualizer', 'Dynamic Chart Builder', 'CSV/Parquet Export'],
    contextualActions: [
      { label: 'Query Dataset', actionId: 'query-data', primary: true, icon: 'Database' },
      { label: 'Export CSV', actionId: 'export-csv', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 3 Credits / Query',
  },
  {
    id: 'studio-learning-lms',
    slug: 'learning-lms',
    name: 'Learning & LMS Studio',
    tagline: 'Curriculum generation, interactive quiz synthesis, and employee upskilling tracks.',
    description: 'Educational architecture suite for drafting step-by-step training modules, flashcards, interactive quizzes, and certification paths.',
    pillar: 'Intelligence & Research',
    category: 'Intelligence & Research',
    templateType: 'business-management',
    iconName: 'GraduationCap',
    route: '/studios/learning-lms',
    status: 'planned',
    badge: 'Roadmap Wave 4',
    supportedEngines: ['Planned: Curriculum Synthesizer', 'Planned: Quiz Gen', 'Planned: Audio Narrator'],
    keyFeatures: ['Course Syllabus Planner', 'Interactive Quiz Builder', 'Learner Progress Matrix', 'SCORM Export'],
    contextualActions: [
      { label: 'Create Course', actionId: 'create-course', primary: true, icon: 'Plus' },
      { label: 'Export SCORM', actionId: 'export-scorm', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 4 Credits / Course',
  },

  // ========================================================
  // PILLAR 3: OPERATIONS & BUSINESS OS STUDIOS (7 Studios)
  // ========================================================
  {
    id: 'studio-business-os',
    slug: 'business-os',
    name: 'Business OS Core Studio',
    tagline: 'Multi-tenant organization cockpit, workspace isolation, and operational governance.',
    description: 'Central operational control plane overseeing business profiles, workspace members, project hierarchies, tasks, and credit wallet allocations.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'business-management',
    iconName: 'Briefcase',
    route: '/studios/business-os',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: Prisma Tenant Ledger', 'Target: Organization Governance API'],
    keyFeatures: ['Workspace Switcher', 'Member Role Matrix', 'Project Kanban & Gantt', 'Usage Quota Monitor'],
    contextualActions: [
      { label: 'New Project', actionId: 'new-project', primary: true, icon: 'Plus' },
      { label: 'Manage Roles', actionId: 'manage-roles', icon: 'Users' },
    ],
    defaultCreditsCost: 'Included in Base Plan',
  },
  {
    id: 'studio-sales-crm',
    slug: 'sales-crm',
    name: 'Sales & CRM Studio',
    tagline: 'Lead scoring, pipeline forecasting, and automated client intelligence.',
    description: 'High-density client relationship pipeline with automated lead scoring, communication summaries, deal stages, and revenue forecasting.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'business-management',
    iconName: 'Kanban',
    route: '/studios/sales-crm',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: Lead Scoring AI', 'Planned: Pipeline Forecaster', 'Planned: Email Summarizer'],
    keyFeatures: ['Opportunity Kanban Columns', 'Activity Timeline Feeds', 'Deal Value Calculator', 'CSV Contact Importer'],
    contextualActions: [
      { label: 'Add Lead', actionId: 'add-lead', primary: true, icon: 'UserPlus' },
      { label: 'Export Pipeline', actionId: 'export-pipeline', icon: 'Download' },
    ],
    defaultCreditsCost: 'Included in Base Plan',
  },
  {
    id: 'studio-marketing-advertising',
    slug: 'marketing-advertising',
    name: 'Marketing & Advertising Studio',
    tagline: 'Cross-channel ad campaigns, conversion copywriting, and creative asset bundles.',
    description: 'Omnichannel campaign launchpad generating copy variations for Meta, Google Ads, LinkedIn, and X with CTR projections and budget simulation.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'campaign-marketing',
    iconName: 'Megaphone',
    route: '/studios/marketing-advertising',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Ad Copy Generator', 'Planned: Multi-Channel Formatter', 'Planned: CTR Estimator'],
    keyFeatures: ['Multi-Channel Ad Tabs', 'Headline Variation Grid', 'Budget Split Calculator', 'Copy-to-Clipboard Hub'],
    contextualActions: [
      { label: 'New Campaign', actionId: 'new-campaign', primary: true, icon: 'Plus' },
      { label: 'Export Ad Bundle', actionId: 'export-ads', icon: 'Download' },
    ],
    defaultCreditsCost: 'Est. 4 Credits / Campaign',
  },
  {
    id: 'studio-social-media',
    slug: 'social-media',
    name: 'Social Media Studio',
    tagline: 'Content calendar scheduling, multi-platform formatting, and automated post generation.',
    description: 'Editorial calendar and social publishing engine with auto-resizing, thread scheduling, hashtag research, and engagement telemetry.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'campaign-marketing',
    iconName: 'Share2',
    route: '/studios/social-media',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Social Planner AI', 'Planned: Content Repurposer', 'Planned: Auto-Scheduler'],
    keyFeatures: ['Monthly Calendar Grid', 'Thread Splitter Tool', 'Hashtag Recommender', 'Post Preview Modals'],
    contextualActions: [
      { label: 'Schedule Post', actionId: 'schedule-post', primary: true, icon: 'Calendar' },
      { label: 'Repurpose URL', actionId: 'repurpose-url', icon: 'Repeat' },
    ],
    defaultCreditsCost: 'Est. 3 Credits / Batch',
  },
  {
    id: 'studio-productivity',
    slug: 'productivity',
    name: 'Personal Productivity Studio',
    tagline: 'Task prioritization, smart calendar sync, and meeting action-item extraction.',
    description: 'Personal execution workspace aggregating cross-project deliverables, Eisenhower matrix prioritization, and meeting summary action items.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'workflow',
    iconName: 'CheckSquare',
    route: '/studios/productivity',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: Task Prioritizer API', 'Target: Meeting Summarizer Engine'],
    keyFeatures: ['Eisenhower Task Matrix', 'Daily Agenda Schedule', 'Action Item Extractor', 'Focus Session Timer'],
    contextualActions: [
      { label: 'New Task', actionId: 'new-task', primary: true, icon: 'Plus' },
      { label: 'Sync Calendar', actionId: 'sync-cal', icon: 'RefreshCw' },
    ],
    defaultCreditsCost: 'Included in Base Plan',
  },
  {
    id: 'studio-communication',
    slug: 'communication',
    name: 'Unified Communication Studio',
    tagline: 'Omnichannel inbox, automated customer reply drafting, and support triage.',
    description: 'Unified conversational inbox consolidating email, SMS, and ticket communications with AI-assisted response drafting and intent classification.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'conversational',
    iconName: 'Mail',
    route: '/studios/communication',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Omnichannel Gateway', 'Planned: Intent Classifier', 'Planned: Draft AI'],
    keyFeatures: ['Unified Message Stream', 'Intent Classification Tag', '1-Click Draft Insertion', 'SLA Response Clock'],
    contextualActions: [
      { label: 'Compose Message', actionId: 'compose-msg', primary: true, icon: 'Send' },
      { label: 'Mark Resolved', actionId: 'resolve-thread', icon: 'Check' },
    ],
    defaultCreditsCost: 'Est. 1 Credit / Turn',
  },
  {
    id: 'studio-ecommerce',
    slug: 'ecommerce',
    name: 'E-Commerce Studio',
    tagline: 'Product catalog enrichment, SEO-optimized descriptions, and inventory velocity forecasting.',
    description: 'Merchandising and catalog automation workspace generating high-converting SKU copy, attribute tags, category hierarchies, and pricing audits.',
    pillar: 'Operations & Business OS',
    category: 'Operations & Business OS',
    templateType: 'business-management',
    iconName: 'ShoppingBag',
    route: '/studios/ecommerce',
    status: 'planned',
    badge: 'Roadmap Wave 4',
    supportedEngines: ['Planned: Catalog AI', 'Planned: Dynamic Pricing AI', 'Planned: Inventory Forecaster'],
    keyFeatures: ['SKU Bulk Generator', 'Pricing Margin Calculator', 'Attribute Normalizer', 'Shopify CSV Export'],
    contextualActions: [
      { label: 'Import Catalog', actionId: 'import-catalog', primary: true, icon: 'Upload' },
      { label: 'Enrich SKUs', actionId: 'enrich-skus', icon: 'Sparkles' },
    ],
    defaultCreditsCost: 'Included in Base Plan',
  },

  // ===================================================
  // PILLAR 4: AGENTS & AUTOMATION STUDIOS (3 Studios)
  // ===================================================
  {
    id: 'studio-chatbot',
    slug: 'chatbot',
    name: 'Chatbot Studio',
    tagline: 'Customer-facing conversational bots, RAG vector grounding, and embeddable widgets.',
    description: 'Embeddable customer bot builder supporting custom domain vector ingestion, rule fallback trees, custom CSS theming, and iframe deployment.',
    pillar: 'Agents & Automation',
    category: 'Agents & Automation',
    templateType: 'conversational',
    iconName: 'MessageCircle',
    route: '/studios/chatbot',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: RAG Vector Indexer', 'Planned: Bot Runtime API'],
    keyFeatures: ['Vector Grounding Vault', 'Widget Appearance Customizer', 'Fallback Escalation Rules', 'Embed Script Generator'],
    contextualActions: [
      { label: 'New Bot Widget', actionId: 'new-bot', primary: true, icon: 'Plus' },
      { label: 'Get Embed Code', actionId: 'get-embed', icon: 'Code' },
    ],
    defaultCreditsCost: 'Est. 1 Credit / 20 Chats',
  },
  {
    id: 'studio-ai-agents',
    slug: 'ai-agents',
    name: 'Autonomous Agents Studio',
    tagline: 'Multi-agent orchestration, tool usage, ReAct execution loops, and human-in-the-loop approvals.',
    description: 'Autonomous agent coordinator defining system prompts, scoped tool permissions, goal verification checkpoints, and detailed step execution traces.',
    pillar: 'Agents & Automation',
    category: 'Agents & Automation',
    templateType: 'conversational',
    iconName: 'Bot',
    route: '/studios/ai-agents',
    status: 'preview',
    badge: 'MVP Preview',
    supportedEngines: ['Target: ReAct Agent Framework', 'Target: Scoped Tool Broker'],
    keyFeatures: ['Tool Permission Sandbox', 'Execution Trace Inspector', 'Human Approval Checkpoint', 'Agent Goal Tracker'],
    contextualActions: [
      { label: 'Deploy Agent', actionId: 'deploy-agent', primary: true, icon: 'Play' },
      { label: 'View Trace Logs', actionId: 'view-trace', icon: 'Terminal' },
    ],
    defaultCreditsCost: 'Est. 6 Credits / Task',
  },
  {
    id: 'studio-automation',
    slug: 'automation',
    name: 'Automation & Workflows Studio',
    tagline: 'Visual trigger-action node builder, webhook brokers, and scheduled asynchronous jobs.',
    description: 'Workflow execution canvas linking triggers (incoming webhooks, cron timers) with AI actions (summarization, vision, extraction) and webhooks.',
    pillar: 'Agents & Automation',
    category: 'Agents & Automation',
    templateType: 'workflow',
    iconName: 'Zap',
    route: '/studios/automation',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: BullMQ Queue Engine', 'Planned: Webhook Broker', 'Planned: Cron Scheduler'],
    keyFeatures: ['Visual Node Sequencer', 'Webhook Payload Debugger', 'Retry & Dead-Letter Policy', 'Graph Preview Validation'],
    contextualActions: [
      { label: 'New Workflow', actionId: 'new-workflow', primary: true, icon: 'Plus' },
      { label: 'Preview Validation', actionId: 'test-workflow', icon: 'Play' },
    ],
    defaultCreditsCost: 'Est. 1 Credit / 10 Runs',
  },

  // ========================================================
  // PILLAR 5: DEVELOPER & INTEGRATION STUDIOS (2 Studios)
  // ========================================================
  {
    id: 'studio-developer-studio',
    slug: 'developer-studio',
    name: 'Developer Studio & Sandbox',
    tagline: 'Browser IDE, sandbox execution, code generation, and API schema testing.',
    description: 'Developer workspace featuring multi-file code editing, terminal execution preview, schema linting, and rapid algorithm experimentation.',
    pillar: 'Developer & Integration',
    category: 'Developer & Integration',
    templateType: 'builder',
    iconName: 'Code2',
    route: '/studios/developer-studio',
    status: 'planned',
    badge: 'Roadmap Wave 3',
    supportedEngines: ['Planned: Monaco Web IDE', 'Planned: Sandbox Runner API'],
    keyFeatures: ['Multi-Tab Monaco Editor', 'Terminal Output Panel', 'Dependency Manifest Inspector', 'Git Branch Simulator'],
    contextualActions: [
      { label: 'Run Sandbox', actionId: 'run-sandbox', primary: true, icon: 'Play' },
      { label: 'Commit Changes', actionId: 'commit-sandbox', icon: 'GitCommit' },
    ],
    defaultCreditsCost: 'Est. 5 Credits / Hour',
  },
  {
    id: 'studio-integration-api',
    slug: 'integration-api',
    name: 'Integration & API Studio',
    tagline: 'API key management, webhook event delivery, OAuth connections, and rate-limit governance.',
    description: 'Enterprise integration gateway managing scoped API keys, webhook signing secrets, third-party credentials, and request rate-limit telemetry.',
    pillar: 'Developer & Integration',
    category: 'Developer & Integration',
    templateType: 'workflow',
    iconName: 'Puzzle',
    route: '/studios/integration-api',
    status: 'planned',
    badge: 'Roadmap Wave 2',
    supportedEngines: ['Planned: API Gateway Controller', 'Planned: Webhook Signer', 'Planned: OAuth Broker'],
    keyFeatures: ['Scoped API Key Manager', 'Webhook Payload Inspector', 'Rate Limit Monitor', 'Third-Party Connectors'],
    contextualActions: [
      { label: 'Generate API Key', actionId: 'new-key', primary: true, icon: 'Key' },
      { label: 'Test Webhook Endpoint', actionId: 'test-webhook', icon: 'Send' },
    ],
    defaultCreditsCost: 'Included in Base Plan',
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  'Creation',
  'Intelligence & Research',
  'Operations & Business OS',
  'Agents & Automation',
  'Developer & Integration',
];

export const STUDIO_REGISTRY: StudioDefinition[] = ALL_STUDIOS;

export function getStudioBySlug(slug: string): StudioDefinition | undefined {
  return ALL_STUDIOS.find((s) => s.slug === slug || s.id === slug);
}

export function getStudiosByPillar(pillar: StudioPillar): StudioDefinition[] {
  return ALL_STUDIOS.filter((s) => s.pillar === pillar);
}
