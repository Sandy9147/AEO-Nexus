# AEO Nexus — 28-Studio Comprehensive Dependency Matrix (Stage 0.3)

**Document Reference:** `docs/stage-0/17-28-studio-dependency-matrix.md`  
**Author:** Principal Product Architect, AI Systems Architect & Technical Program Manager  
**Status:** Studio Dependency Matrix  
**Baseline Commit:** `4d778f9`  
**Classification Standards:** `IMPLEMENTED`, `PARTIALLY_IMPLEMENTED`, `PLANNED`, `BLOCKED`, `NOT_REQUIRED`.

---

## 1. Complete 28-Studio Inventory

This matrix establishes the comprehensive architectural, technical, operational, and dependency requirements for every one of the 28 planned studios in the AEO Nexus AI Super-Platform.

---

### [STUDIO-001] AI Chat & Conversational Assistant
- **Purpose:** Conversational business co-pilot capable of contextual multi-turn reasoning, file analysis, and agent tool execution.
- **Target Users:** All workspace members, founders, marketing managers, researchers.
- **Major Capabilities:** Streaming responses, model selector, conversation history, citations, tool invocation rendering.
- **Current Status:** **PARTIALLY_IMPLEMENTED**
- **Existing Modules & Packages:** `apps/api/src/ai/conversations/`, `packages/ai/`, `apps/customer-web/src/app/agent/conversations/`.
- **Required Frontend:** Multi-turn chat UI with markdown rendering, code block syntax highlighting, file upload tray, model switcher, and citation inspection popover.
- **Required Backend:** Conversational streaming controller (Server-Sent Events / SSE), context memory window manager, prompt assembly service.
- **Required Database:** `AiConversation`, `AiMessage`, vector embedding indexes for conversation memory.
- **Required AI Providers:** Google Gemini (1.5 Flash / 2.0 Flash), OpenAI (GPT-4o / GPT-4o Mini), Anthropic (Claude 3.5 Sonnet).
- **Required Generation Job Type:** `generation.chat.stream` (near-realtime streaming).
- **Required Storage:** `AST-002` for temporary user chat attachments (PDFs, images).
- **Required Billing Controls:** Per-token input/output accounting (`BILL-002`), credit pre-reservation (`BILL-001`).
- **Required Integrations:** None (internal platform tools).
- **Security Requirements:** Isolate user input from system instructions (prompt injection defense), sanitize markdown against XSS.
- **Dependencies:** `CORE-001`, `CORE-002`, `AI-001`, `AI-002`, `AI-004`, `KNW-001`, `BILL-001`, `BILL-002`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User can initiate a chat session, select a model, stream responses with citations, and review conversation history across devices.
- **Priority:** **P0 (Launch Essential)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-002] AI Image Studio
- **Purpose:** High-resolution digital asset generation, graphic editing, inpainting, and marketing visual synthesis.
- **Target Users:** Designers, marketers, e-commerce managers, content creators.
- **Major Capabilities:** Text-to-image, image-to-image, style presets, aspect ratio controls, negative prompts, background removal.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None (only generic `AssetsModule` exists).
- **Required Frontend:** Visual gallery, prompt builder, aspect ratio selector (`1:1`, `16:9`, `9:16`, `4:5`), image preview modal, zoom & pan inspector.
- **Required Backend:** Asynchronous image generation processor, Replicate/OpenAI image adapters.
- **Required Database:** `ImageGenerationJob`, `Asset` association, generation seed metadata.
- **Required AI Providers:** Replicate (Black Forest Labs Flux 1.1 Pro / Schnell), OpenAI (DALL-E 3).
- **Required Generation Job Type:** `generation.media.image` (asynchronous BullMQ worker queue).
- **Required Storage:** `AST-002` (Cloudflare R2) with automated WebP thumbnailing.
- **Required Billing Controls:** Fixed credit fee per image resolution (e.g. 15 credits for SD, 80 credits for HD), atomic pre-reservation lock.
- **Required Integrations:** Replicate API / Fal.ai / OpenAI Images API.
- **Security Requirements:** Content moderation filter preventing generation of illegal, abusive, or harmful imagery.
- **Dependencies:** `CORE-002`, `AI-001`, `AI-002`, `GEN-001`, `BILL-001`, `BILL-002`, `AST-001`, `AST-002`, `INFRA-002`.
- **Upstream Blockers:** `GEN-001` (Unified Generation Engine), `AST-002` (R2 Storage).
- **Acceptance Criteria:** User submits image prompt -> job runs asynchronously -> image and thumbnail saved in R2 -> credits settled correctly.
- **Priority:** **P1 (Wave 3 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-003] AI Video Studio
- **Purpose:** Text-to-video and image-to-video generative synthesis for promotional clips, ads, and brand animations.
- **Target Users:** Content marketers, social media managers, creative directors.
- **Major Capabilities:** Text-to-video, image-to-video, motion control, duration selection (5s/10s), camera angle control.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Video timeline player, prompt storyboard, aspect ratio selector, rendering status indicator with progress percentage.
- **Required Backend:** Asynchronous polling worker, upstream webhook receiver, MP4 metadata parser.
- **Required Database:** `VideoGenerationJob`, `Asset` association, video resolution and framerate metadata.
- **Required AI Providers:** Replicate / Fal.ai (Runway Gen-3 Alpha, Kling 1.5, Luma Dream Machine, Minimax).
- **Required Generation Job Type:** `generation.media.video` (high-latency queue, 5–15 minute execution limit).
- **Required Storage:** `AST-002` (Cloudflare R2) with automated video poster and thumbnail generation.
- **Required Billing Controls:** Per-second or per-clip credit fee (e.g. 500 credits per 5s clip), strict pre-reservation lock.
- **Required Integrations:** Replicate / Runway / Kling APIs.
- **Security Requirements:** Video content moderation, anti-deepfake safeguards, automated malware scanning on binary ingest.
- **Dependencies:** `CORE-002`, `AI-001`, `GEN-001`, `BILL-001`, `AST-001`, `AST-002`, `INFRA-002`.
- **Upstream Blockers:** `GEN-001`, `AST-002`, `BILL-001`.
- **Acceptance Criteria:** User submits video request -> credits locked -> asynchronous render completes -> video playable in dashboard.
- **Priority:** **P2 (Wave 4 Priority)**
- **Complexity:** **VERY_HIGH**

---

### [STUDIO-004] AI Voice & Audio Studio
- **Purpose:** Realistic text-to-speech voiceovers, AI voice cloning, podcast generation, and multilingual audio dubbing.
- **Target Users:** Podcasters, educators, video creators, support teams.
- **Major Capabilities:** Multilingual TTS, voice selection library, voice cloning, audio speed/pitch controls, MP3/WAV download.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Audio waveform visualizer, voice selector modal, voice cloning sample upload tray, preview audio player.
- **Required Backend:** ElevenLabs / OpenAI Audio adapter, audio stream pipe, buffer-to-storage pipeline.
- **Required Database:** `VoiceGenerationJob`, `VoiceProfile`, `Asset` association.
- **Required AI Providers:** ElevenLabs API, OpenAI TTS (`tts-1-hd`).
- **Required Generation Job Type:** `generation.media.audio` (asynchronous queue).
- **Required Storage:** `AST-002` (Cloudflare R2) for MP3 storage and voice clone training samples.
- **Required Billing Controls:** Per-character credit billing (e.g. 35 credits per 1,000 characters).
- **Required Integrations:** ElevenLabs API.
- **Security Requirements:** Biometric consent verification for custom voice cloning to prevent impersonation fraud.
- **Dependencies:** `CORE-002`, `AI-001`, `GEN-001`, `BILL-001`, `AST-001`, `AST-002`, `INFRA-002`.
- **Upstream Blockers:** `GEN-001`, `AST-002`.
- **Acceptance Criteria:** User enters script, selects voice -> audio generated and playable with full scrub controls.
- **Priority:** **P2 (Wave 3 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-005] AI Writing Studio
- **Purpose:** Long-form article drafting, copy editing, tone rewriting, executive summaries, and multi-format copywriting.
- **Target Users:** Bloggers, copywriters, executives, technical writers.
- **Major Capabilities:** Rich-text WYSIWYG editor, tone selector, length expander/summarizer, grammar checks, DOCX/Markdown export.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Completion logic exists; dedicated rich editor UI required).
- **Existing Modules & Packages:** `apps/api/src/ai/`, `packages/ai/`.
- **Required Frontend:** TipTap / Lexical rich-text editor, inline AI command palette (floating bubble menu), revision history.
- **Required Backend:** Writing assistant service supporting inline replace, expand, shorten, and rephrase prompts.
- **Required Database:** `WritingDocument`, `DocumentRevision`, `Workspace` association.
- **Required AI Providers:** Anthropic (Claude 3.5 Sonnet), OpenAI (GPT-4o), Google Gemini (1.5 Pro).
- **Required Generation Job Type:** `generation.text.stream`.
- **Required Storage:** Optional export storage (`AST-002`).
- **Required Billing Controls:** Token-based credit metering (`BILL-002`).
- **Required Integrations:** None.
- **Security Requirements:** Input sanitization, data isolation per workspace.
- **Dependencies:** `CORE-001`, `CORE-002`, `AI-001`, `AI-002`, `KNW-001`, `BILL-001`, `BILL-002`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User can draft, highlight text, trigger AI inline transformations, and export to Markdown/DOCX.
- **Priority:** **P1 (Wave 2 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-006] AI Book & Publishing Studio
- **Purpose:** Full-length non-fiction and fiction book drafting, chapter outlining, EPUB formatting, and cover design integration.
- **Target Users:** Authors, educators, thought leaders, publishers.
- **Major Capabilities:** Multi-chapter outline generation, chapter-by-chapter drafting, manuscript compilation, EPUB/PDF export.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Book hierarchy sidebar (Chapters, Subsections), manuscript reader/editor, export settings panel.
- **Required Backend:** Manuscript compiler service, chapter DAG generation worker, EPUB generator (`epub-gen`).
- **Required Database:** `BookProject`, `BookChapter`, `BookExport`.
- **Required AI Providers:** Claude 3.5 Sonnet (large context window), GPT-4o.
- **Required Generation Job Type:** `generation.workflow.book` (multi-stage batch processing).
- **Required Storage:** `AST-002` (compiled EPUB/PDF storage).
- **Required Billing Controls:** Per-chapter credit allocation with bulk manuscript pre-reservation.
- **Required Integrations:** None.
- **Security Requirements:** Intellectual property protection, workspace asset privacy.
- **Dependencies:** `STUDIO-005` (Writing), `CORE-002`, `AI-001`, `GEN-001`, `BILL-001`, `AST-002`.
- **Upstream Blockers:** `STUDIO-005`, `GEN-001`.
- **Acceptance Criteria:** User creates book outline -> generates chapters sequentially -> downloads valid formatted EPUB file.
- **Priority:** **P3 (Wave 10 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-007] AI Document & PDF Studio
- **Purpose:** Deep analysis of business documents, contracts, financial reports, PDF chat, and automated data extraction.
- **Target Users:** Legal, finance, operations, enterprise analysts.
- **Major Capabilities:** PDF/DOCX ingestion, page-level visual citations, tabular data extraction, summarization, contract comparison.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Raw text ingestion in `KnowledgeDocument`; PDF parser required).
- **Existing Modules & Packages:** `apps/api/src/knowledge/`.
- **Required Frontend:** Split-screen PDF viewer + chat panel, text highlight citations, extracted tables export.
- **Required Backend:** PDF parsing worker (pdf-parse / OCR), semantic text chunker, vector indexing service.
- **Required Database:** `KnowledgeDocument`, `DocumentChunk`, `DocumentVectorIndex`.
- **Required AI Providers:** Google Gemini 1.5 Pro (native PDF/multimodal processing), OpenAI text-embeddings-3.
- **Required Generation Job Type:** `generation.document.parse` (asynchronous indexing).
- **Required Storage:** `AST-002` (encrypted PDF storage).
- **Required Billing Controls:** Per-page parsing credit fee + standard token chat metering.
- **Required Integrations:** None.
- **Security Requirements:** Redaction of sensitive personal information (PII), strict tenant isolation for proprietary contracts.
- **Dependencies:** `CORE-002`, `AI-001`, `KNW-001`, `AST-001`, `AST-002`, `BILL-001`.
- **Upstream Blockers:** `KNW-001` (pgvector RAG), `AST-002` (R2 Storage).
- **Acceptance Criteria:** User uploads PDF -> document parsed and indexed -> user queries document with clickable page citations.
- **Priority:** **P1 (Wave 3 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-008] AI Design Studio
- **Purpose:** Creation of social media banners, marketing graphics, ad creatives, and vector brand kits.
- **Target Users:** Marketers, social media managers, graphic designers.
- **Major Capabilities:** Brand kit synchronization (colors, fonts, logo), template resizing, drag-and-drop graphic canvas, SVG generation.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (`BrandProfile` exists in `business`; canvas editor required).
- **Existing Modules & Packages:** `apps/api/src/business/` (`BrandProfile`).
- **Required Frontend:** HTML5 Canvas / Fabric.js or Konva.js graphic editor, layer manager, text styler, template browser.
- **Required Backend:** Image composition service (Sharp), SVG generator, automated multi-aspect ratio exporter.
- **Required Database:** `DesignProject`, `DesignLayer`, `DesignTemplate`.
- **Required AI Providers:** Replicate (Flux for background assets), Claude 3.5 Sonnet (SVG generation).
- **Required Generation Job Type:** `generation.media.image`.
- **Required Storage:** `AST-002` (PNG, JPG, SVG export storage).
- **Required Billing Controls:** Per-generation credit fee.
- **Required Integrations:** None.
- **Security Requirements:** Content validation, sanitize uploaded user SVGs against malicious scripts.
- **Dependencies:** `STUDIO-002` (Image), `CORE-002`, `AST-001`, `AST-002`, `BILL-001`.
- **Upstream Blockers:** `STUDIO-002`, `AST-002`.
- **Acceptance Criteria:** User selects template -> brand kit applied automatically -> AI modifies elements -> exports high-res PNG.
- **Priority:** **P2 (Wave 3 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-009] AI Website Studio
- **Purpose:** Automated generation, editing, and publishing of high-converting business websites with integrated AEO/SEO metadata.
- **Target Users:** Small business owners, agencies, marketing teams.
- **Major Capabilities:** Multi-page site generation, theme customization, visual section editor, mobile preview, custom domain mapping.
- **Current Status:** **PARTIALLY_IMPLEMENTED**
- **Existing Modules & Packages:** `apps/api/src/build/`, `apps/worker/src/processors/website-generation.processor.ts`, `apps/customer-web/src/app/build/websites/`.
- **Required Frontend:** Visual section re-ordering, inline copy editor, real-time iframe preview (desktop/tablet/mobile), DNS setup guide.
- **Required Backend:** Component tree generator, Schema.org JSON-LD generator, static site compiler, custom domain SSL verification service.
- **Required Database:** `Website`, `WebsitePage`, `WebsiteSection`, `WebsiteTheme`, `WebsiteAsset`.
- **Required AI Providers:** Claude 3.5 Sonnet / GPT-4o (structured section JSON generation).
- **Required Generation Job Type:** `generation.website.scaffold` (asynchronous worker).
- **Required Storage:** `AST-002` (compiled static assets and uploaded site images).
- **Required Billing Controls:** Credits per full site generation or per page generation.
- **Required Integrations:** Cloudflare Custom Hostnames (SSL for SaaS) for automated custom domain routing.
- **Security Requirements:** HTML output sanitization (DOMPurify) preventing injection of malicious customer scripts.
- **Dependencies:** `CORE-002`, `AI-001`, `GEN-001`, `AST-001`, `AST-002`, `BILL-001`, `INFRA-002`.
- **Upstream Blockers:** Visual editor UI, Cloudflare SSL for SaaS setup.
- **Acceptance Criteria:** User inputs business profile -> complete multi-page site generated with theme -> preview works -> domain attaches.
- **Priority:** **P1 (Wave 5 Priority)**
- **Complexity:** **VERY_HIGH**

---

### [STUDIO-010] AI App & Software Builder Studio
- **Purpose:** Natural-language generation of full-stack mini-apps, customer portals, internal tools, and database dashboards.
- **Target Users:** Non-technical founders, operations teams, internal tools developers.
- **Major Capabilities:** Schema generation, CRUD interface scaffolding, authentication wiring, sandboxed live preview, one-click hosting.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Split-view code/preview panel, data schema visualizer, UI component picker.
- **Required Backend:** Code scaffolding service, AST parser, isolated container execution environment.
- **Required Database:** `AppProject`, `AppSchema`, `AppDeployment`.
- **Required AI Providers:** Claude 3.5 Sonnet (specialized code generation).
- **Required Generation Job Type:** `generation.code.app`.
- **Required Storage:** `AST-002` (zipped source code and bundle artifacts).
- **Required Billing Controls:** Per-app generation and hosting compute credits.
- **Required Integrations:** Docker/container runtime.
- **Security Requirements:** Strict sandbox isolation: user-generated code must never execute on platform host servers.
- **Dependencies:** `CORE-002`, `AI-001`, `GEN-001`, `BILL-001`, `DEV-001`.
- **Upstream Blockers:** Secure container execution sandbox.
- **Acceptance Criteria:** User describes an inventory tool -> schema and React UI generated -> executes interactively in sandboxed preview.
- **Priority:** **P3 (Wave 5 Priority)**
- **Complexity:** **VERY_HIGH**

---

### [STUDIO-011] AI Research Studio
- **Purpose:** Deep automated market intelligence, competitor benchmarking, audience research, and industry opportunity scoring.
- **Target Users:** Growth strategists, market researchers, founders, product managers.
- **Major Capabilities:** Competitor tracking, gap identification, automated citation compilation, opportunity scoring algorithm, PDF report export.
- **Current Status:** **IMPLEMENTED** (Core database models, worker processor, and customer UI routes exist).
- **Existing Modules & Packages:** `apps/api/src/discover/`, `apps/worker/src/processors/discover-research.processor.ts`, `apps/customer-web/src/app/discover/`.
- **Required Frontend:** Opportunity score cards, competitor matrix table, research report reader.
- **Required Backend:** Research synthesis service, citation extractor, SERP integration adapter.
- **Required Database:** `ResearchProject`, `ResearchFinding`, `OpportunityScore`, `CompetitorInsight`.
- **Required AI Providers:** Google Gemini 1.5 Pro / GPT-4o.
- **Required Generation Job Type:** `generation.research.deep` (BullMQ asynchronous worker).
- **Required Storage:** `AST-002` (for PDF research reports).
- **Required Billing Controls:** Flat credit fee per research project.
- **Required Integrations:** Live search API (SerpAPI / Google Search API / Tavily).
- **Security Requirements:** Validate external scraped URLs against SSRF vulnerabilities.
- **Dependencies:** `CORE-002`, `AI-001`, `GEN-001`, `BILL-001`, `INFRA-002`.
- **Upstream Blockers:** Live web search API integration (currently uses deterministic mock results).
- **Acceptance Criteria:** User inputs niche -> worker conducts analysis -> produces cited findings and opportunity score ranking.
- **Priority:** **P0 (Launch Essential)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-012] SEO & AEO Studio
- **Purpose:** Search Engine Optimization and Answer Engine Optimization (optimizing for ChatGPT, Perplexity, Google SGE, and Claude citations).
- **Target Users:** SEO specialists, content creators, digital agencies.
- **Major Capabilities:** Keyword gap analysis, LLM citation visibility audit, Schema.org structured data generator, content scoring.
- **Current Status:** **IMPLEMENTED** (Algorithmic visibility scoring and Schema.org generation exist in codebase).
- **Existing Modules & Packages:** `apps/api/src/discover/`, `apps/api/src/build/`.
- **Required Frontend:** AEO visibility audit dashboard, keyword tracking charts, schema generator wizard.
- **Required Backend:** Search simulation engine, SERP analyzer, content score evaluator.
- **Required Database:** `AeoAuditResult`, `KeywordTracking`, `SchemaMarkup`.
- **Required AI Providers:** Perplexity API / GPT-4o / Gemini 1.5 Flash.
- **Required Generation Job Type:** `generation.aeo.audit`.
- **Required Storage:** None.
- **Required Billing Controls:** Per-audit credit deduction.
- **Required Integrations:** Search console OAuth (planned).
- **Security Requirements:** Tenant isolation on domain tracking data.
- **Dependencies:** `STUDIO-011` (Research), `CORE-002`, `AI-001`, `BILL-001`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User inputs website URL -> system runs AEO audit -> delivers actionable recommendations to boost AI citations.
- **Priority:** **P1 (Wave 6 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-013] Video Repurposing Studio
- **Purpose:** Automated transcription of long-form video/podcasts into viral short-form clips (TikTok, Reels, Shorts) with dynamic captions.
- **Target Users:** YouTubers, podcasters, social media agencies.
- **Major Capabilities:** Automated silence detection, face-tracking reframing (16:9 to 9:16), word-by-word animated captions, viral hook scoring.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Clip selector timeline, caption style editor, aspect ratio preview.
- **Required Backend:** FFmpeg transcoding worker, Whisper transcription service, hook score analyzer.
- **Required Database:** `RepurposeProject`, `RepurposeClip`, `Asset` association.
- **Required AI Providers:** OpenAI Whisper (transcription), GPT-4o (hook identification).
- **Required Generation Job Type:** `generation.media.repurpose` (heavy compute worker).
- **Required Storage:** `AST-002` (temporary raw video ingestion + final clip storage).
- **Required Billing Controls:** Credit deduction per minute of ingested video.
- **Required Integrations:** FFmpeg binary pipeline in worker container.
- **Security Requirements:** Validate uploaded video formats; strict worker CPU limits.
- **Dependencies:** `STUDIO-003` (Video), `STUDIO-004` (Voice), `CORE-002`, `AST-002`, `GEN-001`, `BILL-001`.
- **Upstream Blockers:** Containerized FFmpeg worker pipeline, `AST-002`.
- **Acceptance Criteria:** User uploads 30-min interview -> worker extracts 3 high-impact vertical clips with animated burned-in subtitles.
- **Priority:** **P2 (Wave 4 Priority)**
- **Complexity:** **VERY_HIGH**

---

### [STUDIO-014] Marketing & Advertising Studio
- **Purpose:** Full-funnel campaign creation, ad copywriting (Meta, Google, LinkedIn), audience targeting recommendations, and A/B variant testing.
- **Target Users:** Marketing directors, growth hackers, PPC agencies.
- **Major Capabilities:** Ad copy generation with character count limits, audience persona matching, campaign strategy roadmaps, ad asset export.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Strategic plans exist in `apps/api/src/plan`; ad-specific tooling required).
- **Existing Modules & Packages:** `apps/api/src/plan/`, `apps/customer-web/src/app/plan/`.
- **Required Frontend:** Campaign creation wizard, multi-platform ad preview cards (Google Search preview, Meta feed preview).
- **Required Backend:** Ad copy generator service with strict platform character limit rules.
- **Required Database:** `MarketingCampaign`, `AdVariant`, `TargetAudience` association.
- **Required AI Providers:** GPT-4o / Claude 3.5 Sonnet.
- **Required Generation Job Type:** `generation.text.ad`.
- **Required Storage:** Optional image ad exports (`AST-002`).
- **Required Billing Controls:** Per-campaign generation credit fee.
- **Required Integrations:** Meta Ads API / Google Ads API (optional for direct export).
- **Security Requirements:** Secure storage of ad copy and confidential campaign timing.
- **Dependencies:** `CORE-002`, `AI-001`, `BILL-001`, `STUDIO-008` (Design).
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User defines product -> receives 5 structured Google Search ads and 3 Meta carousel concepts matching brand voice.
- **Priority:** **P2 (Wave 8 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-015] Social Media Studio
- **Purpose:** AI social media post drafting, content calendars, multi-platform scheduling, and engagement analytics.
- **Target Users:** Social media managers, influencers, brand communicators.
- **Major Capabilities:** Multi-platform post generation (X, LinkedIn, Instagram), hashtag optimization, visual content calendar, scheduled publishing.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Interactive calendar view (monthly/weekly), post preview drawer, publishing time optimizer.
- **Required Backend:** Post scheduling cron worker, social media OAuth token manager, publishing webhook dispatcher.
- **Required Database:** `SocialPost`, `SocialAccount`, `ContentCalendar`.
- **Required AI Providers:** Claude 3.5 Sonnet / GPT-4o Mini.
- **Required Generation Job Type:** `generation.text.social`.
- **Required Storage:** `AST-002` (attached media).
- **Required Billing Controls:** Per-post generation credit fee.
- **Required Integrations:** X API, LinkedIn API, Meta Graph API.
- **Security Requirements:** Encrypted storage of third-party OAuth access tokens (`INT-001`).
- **Dependencies:** `CORE-002`, `AI-001`, `INT-001`, `BILL-001`, `AST-001`.
- **Upstream Blockers:** `INT-001` (OAuth Hub).
- **Acceptance Criteria:** User schedules 10 posts -> system drafts content with hashtags -> dispatches to LinkedIn at scheduled time.
- **Priority:** **P2 (Wave 8 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-016] AI Chatbot Studio
- **Purpose:** Embeddable customer-facing website chat widgets trained on workspace business context, FAQs, and support docs.
- **Target Users:** Customer support teams, e-commerce stores, B2B lead generation.
- **Major Capabilities:** Embeddable JS script (`<script>`), custom bot branding/colors, FAQ knowledge ingestion, lead capture forms, live agent handoff.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Internal `/ai/agent` endpoint exists; public embed script and widget required).
- **Existing Modules & Packages:** `apps/api/src/ai/`.
- **Required Frontend:** Widget appearance customizer (colors, greeting, position), test playground, lead inbox table.
- **Required Backend:** Public-facing lightweight chat endpoint with strict domain origin validation and rate limiting.
- **Required Database:** `ChatbotConfig`, `ChatbotSession`, `ChatbotLead`.
- **Required AI Providers:** Gemini 1.5 Flash / GPT-4o Mini (cost-effective low-latency).
- **Required Generation Job Type:** `generation.chat.widget`.
- **Required Storage:** None.
- **Required Billing Controls:** Per-conversation or per-message token metering charged to workspace owner.
- **Required Integrations:** Public `<script>` CDN delivery.
- **Security Requirements:** Whitelist domain validation, prompt injection protection preventing chatbot from revealing internal system instructions or other tenants' data.
- **Dependencies:** `CORE-002`, `AI-001`, `KNW-001`, `BILL-001`, `BILL-002`.
- **Upstream Blockers:** Public embed script, domain whitelist guard.
- **Acceptance Criteria:** User adds `<script>` tag to external website -> widget appears -> answers customer questions using workspace knowledge base.
- **Priority:** **P1 (Wave 7 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-017] AI Agents Studio
- **Purpose:** Autonomous multi-step goal execution agents capable of orchestrating web searches, calculations, file modifications, and human-approved operations.
- **Target Users:** Power users, developers, operations leads, enterprise automation.
- **Major Capabilities:** Autonomous task planning, tool execution logs, human approval checkpoints, agent run replay, custom tool registration.
- **Current Status:** **IMPLEMENTED** (Core orchestrator, approval models, and run tracking exist).
- **Existing Modules & Packages:** `apps/api/src/ai/orchestration/`, `apps/api/src/ai/tools/`, `apps/api/src/ai/approvals/`, `apps/customer-web/src/app/agent/runs/`.
- **Required Frontend:** Agent execution timeline visualizer, pending approval modal, tool input/output inspector.
- **Required Backend:** Multi-step agent loop with max-iteration guards and safety abort mechanisms.
- **Required Database:** `AiAgent`, `AiApprovalRequest`, `AiMessage` (tool call executions).
- **Required AI Providers:** Claude 3.5 Sonnet / GPT-4o (high-accuracy function calling).
- **Required Generation Job Type:** `generation.agent.run` (multi-turn worker loop).
- **Required Storage:** Optional tool output artifacts (`AST-002`).
- **Required Billing Controls:** Per-step token metering + per-tool execution fees.
- **Required Integrations:** Platform tool registry (`AI-004`).
- **Security Requirements:** High-risk actions (`MUTATING_HIGH`) strictly halt execution until authorized human approval is granted.
- **Dependencies:** `CORE-002`, `AI-001`, `AI-004`, `BILL-001`, `BILL-002`, `INFRA-002`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** Agent given a multi-step objective -> plans steps -> executes tools -> requests approval for high-risk action -> completes goal.
- **Priority:** **P0 (Launch Essential)**
- **Complexity:** **HIGH**

---

### [STUDIO-018] Automation Studio
- **Purpose:** Visual event-driven workflow automation connecting platform triggers (e.g. new form submission, completed research) to automated actions.
- **Target Users:** Operations managers, growth marketers, non-technical builders.
- **Major Capabilities:** Visual node-based workflow builder, triggers (webhook, schedule, event), actions (AI generation, email, update record).
- **Current Status:** **PARTIALLY_IMPLEMENTED** (BullMQ worker and `workflow-engine` package exist; visual builder required).
- **Existing Modules & Packages:** `packages/workflow-engine/`, `apps/worker/`.
- **Required Frontend:** React Flow node canvas, trigger/action configuration drawer, execution history run logs.
- **Required Backend:** Workflow execution dispatcher, conditional branching evaluator, error retry handler.
- **Required Database:** `WorkflowDefinition`, `WorkflowTrigger`, `WorkflowAction`, `WorkflowExecution`.
- **Required AI Providers:** Optional LLM transformation nodes.
- **Required Generation Job Type:** `generation.workflow.execution`.
- **Required Storage:** None.
- **Required Billing Controls:** Per-execution credit fees for automation steps.
- **Required Integrations:** Incoming webhooks and outgoing HTTP webhooks.
- **Security Requirements:** Prevent infinite execution loops (max execution depth = 25); rate-limit incoming webhook triggers.
- **Dependencies:** `CORE-002`, `WF-001`, `INFRA-002`, `BILL-001`.
- **Upstream Blockers:** Visual workflow builder canvas UI.
- **Acceptance Criteria:** When a research project completes, automatically trigger an AI summary and dispatch an email notification to the team.
- **Priority:** **P2 (Wave 7 Priority)**
- **Complexity:** **VERY_HIGH**

---

### [STUDIO-019] Learning & LMS Studio
- **Purpose:** AI curriculum design, automated course creation, video lesson structuring, and interactive employee/customer training quizzes.
- **Target Users:** Corporate trainers, educators, course creators, HR teams.
- **Major Capabilities:** Course syllabus generator, lesson script drafting, quiz generation, learner progress tracking, completion certificates.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Course outline builder, learner viewing portal, quiz player, certificate PDF download.
- **Required Backend:** Course generation service, quiz scoring engine, certificate PDF generator.
- **Required Database:** `Course`, `CourseModule`, `CourseLesson`, `Quiz`, `LearnerEnrollment`.
- **Required AI Providers:** GPT-4o / Claude 3.5 Sonnet.
- **Required Generation Job Type:** `generation.text.course`.
- **Required Storage:** `AST-002` (lesson media and certificate PDFs).
- **Required Billing Controls:** Per-course generation credit fee.
- **Required Integrations:** None.
- **Security Requirements:** Tenant isolation on proprietary training materials and learner records.
- **Dependencies:** `CORE-002`, `AI-001`, `BILL-001`, `AST-002`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User inputs topic -> complete 5-module course with lesson content and 10 quiz questions generated automatically.
- **Priority:** **P3 (Wave 10 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-020] Developer Studio
- **Purpose:** Programmatic developer access, API key self-service, webhook subscriptions, schema SDK generators, and code integration sandboxes.
- **Target Users:** Software engineers, technical integration partners, DevOps teams.
- **Major Capabilities:** Scoped API key generation, webhook event testing console, interactive API documentation (Swagger/OpenAPI), SDK downloads.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (OpenAPI docs exist at `/docs`; key management UI required).
- **Existing Modules & Packages:** `packages/api-client/`, `packages/contracts/`, `apps/api/src/main.ts`.
- **Required Frontend:** Developer dashboard, API key management table, webhook endpoint management with delivery attempt logs.
- **Required Backend:** API key authentication middleware, SHA-256 key hasher, webhook delivery worker with HMAC signatures.
- **Required Database:** `ApiKey`, `WebhookSubscription`, `WebhookDeliveryLog`.
- **Required AI Providers:** None.
- **Required Generation Job Type:** None.
- **Required Storage:** None.
- **Required Billing Controls:** Rate limits tied to subscription tier (`BILL-003`); optional metered API billing.
- **Required Integrations:** Standard outgoing HTTP webhooks.
- **Security Requirements:** API keys hashed with SHA-256; webhook payloads signed with HMAC-SHA256 (`x-nexus-signature`).
- **Dependencies:** `CORE-001`, `CORE-002`, `DEV-001`, `INFRA-001`.
- **Upstream Blockers:** API key verification guard.
- **Acceptance Criteria:** Developer generates API key -> authenticates curl request -> receives JSON response -> configures webhook for real-time events.
- **Priority:** **P1 (Wave 5 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-021] Productivity Studio
- **Purpose:** Integrated project management, Kanban task boards, milestone tracking, priority matrices, and team productivity feeds.
- **Target Users:** All workspace members, project managers, agency teams.
- **Major Capabilities:** Kanban board, list/table task views, priority assignment, milestone deadlines, task comments.
- **Current Status:** **IMPLEMENTED**
- **Existing Modules & Packages:** `apps/api/src/projects/`, `apps/customer-web/src/app/projects/`.
- **Required Frontend:** Drag-and-drop Kanban board, task detail modal, filter by assignee/status/priority.
- **Required Backend:** Project & Task CRUD service, activity log emitter.
- **Required Database:** `Project`, `ProjectTask`, `WorkspaceMembership`.
- **Required AI Providers:** Optional task decomposition assistant (AI break task into sub-tasks).
- **Required Generation Job Type:** `generation.text.fast`.
- **Required Storage:** Optional task file attachments (`AST-002`).
- **Required Billing Controls:** Core features free within subscription; AI task auto-generation consumes small credit amount.
- **Required Integrations:** None.
- **Security Requirements:** Workspace tenant isolation; task assignment restricted to verified workspace members.
- **Dependencies:** `CORE-001`, `CORE-002`, `CORE-003`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User creates project -> adds tasks -> drags tasks across Kanban columns -> team members receive assignment notifications.
- **Priority:** **P0 (Launch Essential)**
- **Complexity:** **LOW**

---

### [STUDIO-022] Business OS Studio
- **Purpose:** Centralized business operational operating system managing business context, entity profiles, brand kits, goals, and workspace telemetry.
- **Target Users:** Business owners, executives, founders.
- **Major Capabilities:** Structured business profile wizard, brand kit management, strategic goal setting, workspace health telemetry.
- **Current Status:** **IMPLEMENTED**
- **Existing Modules & Packages:** `apps/api/src/business/`, `apps/api/src/workspaces/`, `apps/customer-web/src/app/onboarding/`, `apps/customer-web/src/app/dashboard/`.
- **Required Frontend:** Guided onboarding wizard, brand kit editor, KPI dashboard overview cards.
- **Required Backend:** Business profile service, workspace summary aggregator (`/dashboard-summary`).
- **Required Database:** `BusinessProfile`, `BrandProfile`, `TargetAudience`, `BusinessGoal`, `Workspace`.
- **Required AI Providers:** Context injection into all downstream generation prompts.
- **Required Generation Job Type:** None.
- **Required Storage:** `AST-002` (brand logo assets).
- **Required Billing Controls:** Core platform capability included in all plans.
- **Required Integrations:** None.
- **Security Requirements:** Tenant isolation on confidential company profile and business strategy data.
- **Dependencies:** `CORE-001`, `CORE-002`, `CORE-003`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User completes onboarding -> business context automatically enriches all downstream research, copy, and website generation.
- **Priority:** **P0 (Launch Essential)**
- **Complexity:** **LOW**

---

### [STUDIO-023] Sales & CRM Studio
- **Purpose:** AI-powered sales pipeline management, lead scoring, deal tracking, automated follow-up email sequencing, and contact management.
- **Target Users:** Sales representatives, account executives, agency business developers.
- **Major Capabilities:** Lead capture, deal pipeline stages (Kanban), AI lead qualification score, personalized outreach email drafting.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Deal pipeline Kanban board, contact directory table, email sequence editor.
- **Required Backend:** CRM service, lead scoring evaluator, email sequence dispatch worker.
- **Required Database:** `Contact`, `Lead`, `Deal`, `PipelineStage`, `SalesActivity`.
- **Required AI Providers:** GPT-4o / Claude 3.5 Sonnet (personalized sales copy and lead scoring).
- **Required Generation Job Type:** `generation.text.sales`.
- **Required Storage:** None.
- **Required Billing Controls:** Per-enrichment and per-outreach generation credit fee.
- **Required Integrations:** Transactional email / SMTP / SendGrid.
- **Security Requirements:** Customer contact data encryption at rest; GDPR compliance for contact deletion.
- **Dependencies:** `CORE-002`, `AI-001`, `COM-001`, `BILL-001`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** Lead created -> AI calculates qualification score -> drafts customized outreach email based on lead's industry context.
- **Priority:** **P2 (Wave 9 Priority)**
- **Complexity:** **HIGH**

---

### [STUDIO-024] Communication Studio
- **Purpose:** Internal workspace team communication, thread discussions, direct messaging, and contextual collaboration on platform assets.
- **Target Users:** Workspace team members, agency-client collaborators.
- **Major Capabilities:** Asset commenting threads, real-time workspace activity feed, in-app notification center.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Notifications and email exist; real-time messaging required).
- **Existing Modules & Packages:** `apps/api/src/notifications/`, `apps/api/src/email/`.
- **Required Frontend:** Notification dropdown center, asset comment sidebar, real-time message indicator.
- **Required Backend:** Real-time event gateway (WebSocket / Socket.io / SSE), notification dispatcher.
- **Required Database:** `Notification`, `CommentThread`, `Comment`.
- **Required AI Providers:** None.
- **Required Generation Job Type:** None.
- **Required Storage:** None.
- **Required Billing Controls:** Included in base platform tiers.
- **Required Integrations:** SendGrid email adapter.
- **Security Requirements:** WebSocket connection authentication via verified JWT session token; cross-workspace channel isolation.
- **Dependencies:** `CORE-001`, `CORE-002`, `COM-001`.
- **Upstream Blockers:** WebSocket gateway implementation.
- **Acceptance Criteria:** User @mentions colleague on a project -> colleague receives immediate in-app notification and email alert.
- **Priority:** **P1 (Wave 8 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-025] E-commerce Studio
- **Purpose:** Product catalog management, AI product description generation, inventory tracking, and Stripe checkout store builder.
- **Target Users:** Online store owners, digital product sellers, dropshippers.
- **Major Capabilities:** Product catalog CRUD, AI high-converting product copy generation, variant management (size/color), Stripe checkout payment link generator.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Product inventory table, product editor with image gallery, store checkout settings panel.
- **Required Backend:** E-commerce catalog service, Stripe Connect seller onboarding, order webhook listener.
- **Required Database:** `Product`, `ProductVariant`, `ProductOrder`, `StripeStoreConfig`.
- **Required AI Providers:** GPT-4o Mini (batch product description generation).
- **Required Generation Job Type:** `generation.text.ecommerce`.
- **Required Storage:** `AST-002` (product imagery).
- **Required Billing Controls:** Standard generation credits for copywriting + standard payment platform fee on orders.
- **Required Integrations:** Stripe Connect.
- **Security Requirements:** PCI-DSS compliance (delegate all cardholder data handling to Stripe Hosted Checkout).
- **Dependencies:** `STUDIO-009` (Website), `CORE-002`, `AST-002`, `BILL-001`.
- **Upstream Blockers:** `STUDIO-009` (Website Builder), Stripe Connect integration.
- **Acceptance Criteria:** User adds product -> AI writes description -> creates live Stripe checkout link -> orders recorded in dashboard.
- **Priority:** **P3 (Wave 9 Priority)**
- **Complexity:** **VERY_HIGH**

---

### [STUDIO-026] Data & Analytics Studio
- **Purpose:** Workspace performance analytics, AI usage cost breakdowns, research trend insights, and executive business reporting.
- **Target Users:** Executives, operations leads, agency account managers.
- **Major Capabilities:** Interactive visual charts, credit consumption breakdowns by studio, marketing KPI tracking, export to CSV/PDF.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Summary endpoint `/dashboard-summary` and `AiUsageRecord` exist).
- **Existing Modules & Packages:** `apps/api/src/ai/usage/`, `apps/api/src/workspaces/`.
- **Required Frontend:** Recharts / Chart.js dashboards, date range pickers, credit burn velocity charts.
- **Required Backend:** Time-series aggregation service, daily usage rollup queries.
- **Required Database:** `AiUsageRecord`, `CreditLedgerEntry`, `WorkspaceTelemetry`.
- **Required AI Providers:** Optional LLM insights generator (automated textual summary of monthly performance).
- **Required Generation Job Type:** None.
- **Required Storage:** Optional CSV/PDF export storage (`AST-002`).
- **Required Billing Controls:** Included in base platform tiers.
- **Required Integrations:** None.
- **Security Requirements:** Restrict sensitive financial analytics and credit burn views to workspace owners and billing operators.
- **Dependencies:** `CORE-002`, `CORE-003`, `BILL-001`, `BILL-002`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User views analytics dashboard -> filters by last 30 days -> sees accurate chart of credit usage and project completions.
- **Priority:** **P1 (Wave 6 Priority)**
- **Complexity:** **MEDIUM**

---

### [STUDIO-027] Personal Creation Studio
- **Purpose:** Creative writing, personal journaling, story generation, and casual artistic creation for non-commercial users.
- **Target Users:** Creative writers, hobbyists, students.
- **Major Capabilities:** Creative prompt presets, character creator, story arc builder, personal thought journal.
- **Current Status:** **PLANNED**
- **Existing Modules & Packages:** None.
- **Required Frontend:** Clean distraction-free writing canvas, mood/theme selector.
- **Required Backend:** Creative writing prompts service.
- **Required Database:** `PersonalProject`, `StoryEntry`.
- **Required AI Providers:** Claude 3.5 Haiku / GPT-4o Mini (low-cost storytelling).
- **Required Generation Job Type:** `generation.text.creative`.
- **Required Storage:** None.
- **Required Billing Controls:** Consumer credit tier metering.
- **Required Integrations:** None.
- **Security Requirements:** Private individual encryption options for personal journal entries.
- **Dependencies:** `STUDIO-005` (Writing), `CORE-001`, `AI-001`, `BILL-001`.
- **Upstream Blockers:** None.
- **Acceptance Criteria:** User selects "Sci-Fi Story" preset -> inputs character names -> AI generates narrative chapter.
- **Priority:** **P3 (Wave 10 Priority)**
- **Complexity:** **LOW**

---

### [STUDIO-028] Integration & API Studio
- **Purpose:** Centralized hub for managing third-party connectors (Slack, Google Workspace, Shopify, HubSpot) and external API access.
- **Target Users:** Technical workspace owners, systems integrators, enterprise IT.
- **Major Capabilities:** One-click OAuth app directory, connection status monitors, webhook test runner, API rate limit monitors.
- **Current Status:** **PARTIALLY_IMPLEMENTED** (Client SDK and contracts exist; OAuth connection vault required).
- **Existing Modules & Packages:** `packages/api-client/`, `packages/contracts/`, `apps/customer-web/src/app/integrations/`.
- **Required Frontend:** App directory grid (cards with "Connect" buttons), connection settings modal, event log viewer.
- **Required Backend:** OAuth token exchange service, webhook event dispatcher, connector health checker.
- **Required Database:** `IntegrationConnection`, `OAuthTokenEnvelope`, `WebhookEvent`.
- **Required AI Providers:** None.
- **Required Generation Job Type:** None.
- **Required Storage:** None.
- **Required Billing Controls:** Included in platform tiers; enterprise connectors gated by plan.
- **Required Integrations:** Slack API, Google Workspace API, HubSpot API.
- **Security Requirements:** Third-party OAuth tokens encrypted at rest via AES-256-GCM; strict token refresh boundary.
- **Dependencies:** `CORE-002`, `INT-001`, `DEV-001`, `INFRA-001`.
- **Upstream Blockers:** `INT-001` (OAuth Token Vault).
- **Acceptance Criteria:** User clicks "Connect Slack" -> authenticates OAuth -> system stores encrypted token -> sends platform alerts to Slack channel.
- **Priority:** **P2 (Wave 10 Priority)**
- **Complexity:** **HIGH**
