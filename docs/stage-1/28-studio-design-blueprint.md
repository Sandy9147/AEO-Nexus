# AEO Nexus — 28-Studio Master Design Blueprint
**Document ID:** `STAGE-1-DOC-04`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Overview & Studio Design Principles

AEO Nexus incorporates 28 purpose-built AI studios. Each studio is designed around the specific ergonomic requirements of its medium rather than forced into a generic dashboard card layout.

### The 4 Foundation Workspace Archetypes:
1. **Conversation & Prompt Archetype:** Multi-turn chat stream, model switcher, attachment tray, and response inspector (e.g. AI Chat, Chatbot, AI Agents).
2. **Generation & Inspector Archetype:** Dual-pane layout with prompt/parameter controls on the left and high-fidelity output canvas/gallery on the right (e.g. AI Image, Video, Voice, Writing, Document).
3. **Visual Builder & Timeline Archetype:** Full-screen interactive drag-and-drop or timeline workspace with component library and live preview (e.g. Website, App Builder, Design, Video Repurposing, Automation).
4. **Data Grid & Operational Kanban Archetype:** High-density tables, Kanban columns, charts, and modal inspector panels (e.g. Business OS, Sales & CRM, Marketing, E-commerce, Data & Analytics).

---

## 2. Studio Specifications (1 through 28)

---

### Studio 1: AI Chat Studio
- **Purpose & Target Users:** Conversational AI, multi-model prompting, ideation, and reasoning for knowledge workers, executives, and researchers.
- **Main Landing / Workspace:** Full-height conversation view with collapsible left thread drawer, central conversation thread, and sticky prompt input box with model badges.
- **Main Tabs & Navigation:** `Active Chat`, `Artifacts`, `System Prompts / Personas`, `Session Settings`.
- **Primary Actions:** `New Chat`, `Switch Model (Gemini / Claude / GPT / DeepSeek)`, `Export Thread`, `Fork Conversation`.
- **Input & Config Panel:** Auto-expanding prompt bar with attachment button, voice dictation toggle, web search toggle, and temperature slider popup.
- **Results & Output Presentation:** Clean markdown rendering with syntax-highlighted code blocks, copy/run buttons, and LaTeX KaTeX math rendering.
- **History & Saved Projects:** Left thread drawer grouped by `Today`, `Previous 7 Days`, `Previous 30 Days` with search filter.
- **Templates & Presets:** Quick prompt starter pills above empty chat input (`Draft Marketing Strategy`, `Analyze Financial Report`, `Debug TypeScript`).
- **Settings:** Default foundation model, default system instructions, token limit cap, response creativity level.
- **States:**
  - *Empty:* Centered brand mark with prompt starter chips.
  - *Loading:* Subtle animated pulsing typing indicator with model thinking state collapsible block.
  - *Error:* Red alert callout with 1-click `Retry with Alternate Model` button.
- **Mobile Experience:** Full-width single column; thread list slides out as drawer; prompt bar sticks above virtual keyboard.
- **Shared Components:** Button, Input, Modal, Badge, DropdownMenu.
- **Studio-Specific Components:** ChatThreadStream, ModelPickerDropdown, CodeBlockViewer, PromptStarterPill.

---

### Studio 2: AI Image Studio
- **Purpose & Target Users:** Text-to-image, image-to-image, inpainting, style transfer, and brand asset generation for designers, marketers, and creators.
- **Main Landing / Workspace:** Split layout: Left parameter sidebar (width 340px) + Right responsive masonry generation gallery and active canvas zoom viewport.
- **Main Tabs & Navigation:** `Generate`, `Inpaint & Edit`, `Upscale & Enhance`, `My Gallery`, `Brand Styles`.
- **Primary Actions:** `Generate (Credits Pill)`, `Download 4K`, `Upscale 4x`, `Send to Video Studio`, `Vary (Subtle / Strong)`.
- **Input & Config Panel:** Positive prompt textarea, negative prompt textarea, aspect ratio selector (`1:1`, `16:9`, `9:16`, `4:5`, `3:2`), style preset grid, generation count slider (1–4), seed input.
- **Results & Output Presentation:** 4-quadrant responsive image card grid with hover action overlays (zoom, download, variations, copy prompt).
- **History & Saved Projects:** Chronological feed of prompt batches with thumbnail strips and metadata.
- **Templates & Presets:** Photographic, Cinematic, 3D Render, Vector Illustration, Watercolor, Corporate Minimalist.
- **Settings:** Default provider (FLUX, Imagen 3, Stable Diffusion XL), auto-upscale preference, safe search filter.
- **States:**
  - *Empty:* Gallery showcase of curated community inspiration prompts.
  - *Loading:* Shimmering skeleton cards with step progress bar (`Rendering step 18/30`).
  - *Error:* Card with detailed failure reason (e.g. content safety violation or provider timeout) and credit refund toast.
- **Mobile Experience:** Tabbed layout switching between `Configure Prompt` and `Output Gallery`.
- **Shared Components:** Card, Button, Input, Badge, FileUploader, Modal.
- **Studio-Specific Components:** AspectRatioSelector, StylePresetCard, ImageLightboxViewer, ImageInpaintCanvas.

---

### Studio 3: AI Video Studio
- **Purpose & Target Users:** Text-to-video, image-to-video, motion control, and cinematic scene creation for video editors, social creators, and advertisers.
- **Main Landing / Workspace:** 3-zone layout: Left prompt & camera motion panel + Center 16:9 high-definition video viewport + Bottom multi-clip scene timeline.
- **Main Tabs & Navigation:** `Scene Generator`, `Camera Motion`, `Audio & Voiceover`, `Render Queue`, `Exports`.
- **Primary Actions:** `Generate Video (Credits)`, `Extend Video (+4s)`, `Render 1080p / 4K`, `Send to Video Repurposing`.
- **Input & Config Panel:** Prompt input, first-frame image uploader, camera motion controls (Pan, Tilt, Zoom, Roll, Orbit), duration slider (4s / 8s / 16s), motion bucket slider.
- **Results & Output Presentation:** Custom video player with playback speed controls, loop toggle, frame-by-frame scrubber, and aspect ratio crop overlays.
- **History & Saved Projects:** Project bins containing saved sequences and generated raw shots.
- **Templates & Presets:** Drone Aerial, FPV Flythrough, Product 360 Spin, Hyper-lapse, Cinematic Tracking Shot.
- **Settings:** Default video engine (Sora, Runway Gen-3, Pika, Kling), default resolution (720p vs 1080p).
- **States:**
  - *Empty:* Hero video template showcase with `Create First Video` CTA.
  - *Loading:* Animated progress circle with estimated render time (`Rendering: 45s remaining`).
  - *Error:* Explicit render failure modal with retry button.
- **Mobile Experience:** Portrait preview mode with horizontal clip scroller below.
- **Shared Components:** Button, Modal, Card, Badge, Slider.
- **Studio-Specific Components:** VideoPlayerScrubber, CameraMotionWheel, SceneTimelineTrack, VideoExportModal.

---

### Studio 4: AI Voice & Audio Studio
- **Purpose & Target Users:** Text-to-speech, voice cloning, audio cleanup, podcast production, and sound design for content creators, agencies, and broadcasters.
- **Main Landing / Workspace:** Central audio workstation with script text editor, voice selector drawer, and bottom interactive waveform scrubber.
- **Main Tabs & Navigation:** `Text to Speech`, `Voice Cloning`, `Audio Cleanup`, `Sound Effects`, `Voice Library`.
- **Primary Actions:** `Generate Audio`, `Play / Pause (Space)`, `Clone My Voice`, `Download WAV / MP3`, `Send to Video Studio`.
- **Input & Config Panel:** Script input with phonetic pronunciation tags, emotional tone selector (Authoritative, Cheerful, Calm, Empathetic), speaking rate, pitch slider.
- **Results & Output Presentation:** Interactive visual waveform display with scrubbing handle, timecode indicators, and sentence marker pins.
- **History & Saved Projects:** Audio take manager allowing A/B comparison between different voice models.
- **Templates & Presets:** Podcast Host, Commercial Voiceover, Explainer Video Narrator, Audiobook Reader, Meditative Guide.
- **Settings:** Audio sample rate (44.1kHz vs 48kHz), default voice, noise reduction threshold.
- **States:**
  - *Empty:* Voice sampler cards with quick `Listen Sample` buttons.
  - *Loading:* Oscillating waveform animation during neural audio synthesis.
  - *Error:* Banner highlighting unpronounceable characters or text limit overflow.
- **Mobile Experience:** Mobile recording interface with prominent record button and simplified voice chips.
- **Shared Components:** Button, Card, Dropdown, Modal, Badge, FileUploader.
- **Studio-Specific Components:** WaveformScrubber, VoicePickerCard, PitchSpeedSlider, AudioTakeComparer.

---

### Studio 5: AI Writing Studio
- **Purpose & Target Users:** Long-form writing, technical articles, essays, and copywriting for authors, content managers, and marketers.
- **Main Landing / Workspace:** Medium-style distraction-free rich-text document editor with collapsible AI copilot sidebar on right.
- **Main Tabs & Navigation:** `Document Editor`, `Outline Builder`, `SEO Score & Density`, `Revisions History`, `Export`.
- **Primary Actions:** `Write Next Paragraph`, `Rewrite / Improve Tone`, `Shorten / Expand`, `Check Plagiarism`, `Export DOCX / PDF`.
- **Input & Config Panel:** Right copilot sidebar with prompt instruction box, tone picker, target audience, keyword insertion list, and reading-level target.
- **Results & Output Presentation:** Live formatted rich text document supporting headings, blockquotes, tables, inline citations, and word count telemetry.
- **History & Saved Projects:** Version history timeline with diff comparison and restore capability.
- **Templates & Presets:** Thought Leadership Article, Press Release, Case Study, Product Review, Whitepaper.
- **Settings:** Default tone, target reading grade level (Flesch-Kincaid), language.
- **States:**
  - *Empty:* Blank document with floating template starter menu.
  - *Loading:* Inline ghost text streaming in real time with smooth cursor animation.
  - *Error:* Toast notification alerting when token limit is reached.
- **Mobile Experience:** Full-screen editor with bottom AI action toolbar (Rewrite, Expand, Summarize).
- **Shared Components:** Button, Input, Modal, Dropdown, Badge, Tabs.
- **Studio-Specific Components:** RichTextEditor, InlineAICopilotToolbar, ReadingLevelGauge, VersionDiffViewer.

---

### Studio 6: AI Book & Publishing Studio
- **Purpose & Target Users:** Full-length book generation, chapter planning, manuscript formatting, and EPUB export for authors, researchers, and publishers.
- **Main Landing / Workspace:** Multi-chapter book hierarchy sidebar on left + Central manuscript editor + Right character & world-building bible panel.
- **Main Tabs & Navigation:** `Manuscript`, `Chapter Outline`, `Character Bible`, `Cover Designer`, `Publishing Export`.
- **Primary Actions:** `Generate Chapter Outline`, `Write Selected Chapter`, `Compile Full Book`, `Export EPUB / PDF / KDP`.
- **Input & Config Panel:** Book premise, genre, narrative POV (First person / Third person limited), pacing setting, target word count.
- **Results & Output Presentation:** Book previewer simulating physical printed pages or Kindle e-reader layouts.
- **History & Saved Projects:** Multi-book bookshelf view with chapter completion percentages.
- **Templates & Presets:** Non-Fiction Business Guide, Fiction Novel, Technical Handbook, Self-Help Book, Children's Story.
- **Settings:** Trim size (6x9 in, 5.5x8.5 in), font family (Garamond, Merriweather, Georgia), margins.
- **States:**
  - *Empty:* `Start New Book` wizard prompting for title and synopsis.
  - *Loading:* Progress modal indicating chapter compilation (`Synthesizing Chapter 4: 65%`).
  - *Error:* Alert indicating plot inconsistency or chapter length deviation.
- **Mobile Experience:** Read-only proofreading mode with chapter selection drawer.
- **Shared Components:** Sidebar, Button, Modal, Card, Table, Breadcrumbs.
- **Studio-Specific Components:** ChapterTreeNav, BookReaderSimulator, CharacterBibleCard, EPubCompilerModal.

---

### Studio 7: AI Document & PDF Studio
- **Purpose & Target Users:** PDF intelligence, multi-document Q&A, contract analysis, and summary generation for legal, finance, and operations teams.
- **Main Landing / Workspace:** Dual-pane layout: Left interactive PDF viewer with text highlight overlay + Right conversational chat & extraction copilot.
- **Main Tabs & Navigation:** `Document View`, `Key Takeaways`, `Table & Data Extraction`, `Compare Documents`, `Audit Trail`.
- **Primary Actions:** `Upload PDF`, `Summarize Document`, `Extract Financial Tables`, `Verify Citations`, `Export Analysis`.
- **Input & Config Panel:** Drag-and-drop document dropzone; query input bar with quick prompt chips (`List key risks`, `Summarize obligations`, `Extract payment terms`).
- **Results & Output Presentation:** Structured extraction cards linked directly to highlighted bounding boxes in the original PDF canvas.
- **History & Saved Projects:** Indexed document archive with search by document name, date, and extracted tags.
- **Templates & Presets:** NDA Analysis, Vendor Agreement Review, Quarterly Earnings Analysis, Research Paper Summary.
- **Settings:** OCR accuracy mode, citation strictly grounded mode, language translation.
- **States:**
  - *Empty:* File upload hero container with drag-and-drop highlight.
  - *Loading:* PDF rendering skeleton with OCR indexing progress bar.
  - *Error:* Unsupported document format alert or scanned PDF quality warning.
- **Mobile Experience:** Single-column toggle between `PDF View` and `Chat Insights`.
- **Shared Components:** FileUploader, Button, Input, Modal, Badge, Table.
- **Studio-Specific Components:** PdfCanvasRenderer, CitationBoundingBox, ExtractedDataTable.

---

### Studio 8: AI Design Studio
- **Purpose & Target Users:** Marketing graphics, social banners, vector assets, logos, and UI layouts for brand designers and marketing teams.
- **Main Landing / Workspace:** Canvas workspace (Figma/Canva style) with top toolbar, left component/shape asset drawer, central infinite canvas, and right property inspector.
- **Main Tabs & Navigation:** `Canvas`, `Layers`, `Brand Kit`, `Generative Fill`, `Export Assets`.
- **Primary Actions:** `Generate Element`, `Remove Background`, `Vectorize`, `Magic Resize`, `Export PNG/SVG/PDF`.
- **Input & Config Panel:** Right property inspector displaying dimensions, fill, stroke, typography, opacity, shadow, and AI prompt replacement controls.
- **Results & Output Presentation:** Zoomable, pan-able multi-artboard canvas with snap guides and layer selection indicators.
- **History & Saved Projects:** Design project grid with visual thumbnails and revision dates.
- **Templates & Presets:** Instagram Post, LinkedIn Banner, YouTube Thumbnail, App Store Screenshot, SaaS Display Ad.
- **Settings:** Color space (sRGB vs CMYK), snap to grid tolerance, export DPI.
- **States:**
  - *Empty:* Artboard size picker modal with common social/ad dimensions.
  - *Loading:* Generative fill loading shimmer over selected canvas bounding box.
  - *Error:* Toast alert on asset import failure.
- **Mobile Experience:** Simplified mobile template customizer allowing text and image replacement.
- **Shared Components:** Button, Input, DropdownMenu, Modal, Slider.
- **Studio-Specific Components:** InfiniteCanvasViewport, LayerTreeList, PropertyInspectorPanel, CanvasZoomToolbar.

---

### Studio 9: AI Website Studio
- **Purpose & Target Users:** Instant full-stack website generation, visual block editing, and 1-click publishing for founders, marketers, and agencies.
- **Main Landing / Workspace:** Central live responsive viewport (Desktop, Tablet, Mobile) + Left page tree and section component drawer + Right style and content editor.
- **Main Tabs & Navigation:** `Visual Editor`, `Pages & Routing`, `Theme & Typography`, `SEO & Meta`, `Publish & Domains`.
- **Primary Actions:** `Generate Full Website`, `Add Section Block`, `Preview Live`, `Publish to Custom Domain`, `Export Code`.
- **Input & Config Panel:** AI prompt bar for full-site synthesis (`Generate high-converting SaaS landing page for an AI accounting tool`), section block configurator, color scheme picker.
- **Results & Output Presentation:** Interactive iframe rendering clean HTML/Tailwind with live editable inline text.
- **History & Saved Projects:** Website project listing with publish status indicators (`Live`, `Draft`).
- **Templates & Presets:** B2B SaaS, Professional Agency, E-commerce Storefront, Portfolio, Newsletter Landing.
- **Settings:** Custom domain DNS setup, SSL certificate status, analytics script injection.
- **States:**
  - *Empty:* Multi-step website generator wizard (Business Name -> Industry -> Color Theme -> Goal).
  - *Loading:* Animated blueprint generation animation with phase indicators (`Synthesizing Copy... Generating Assets... Structuring Layout...`).
  - *Error:* Domain DNS misconfiguration banner.
- **Mobile Experience:** Responsive preview inspection mode and mobile content editor.
- **Shared Components:** Button, Input, Modal, Badge, Table, Breadcrumbs.
- **Studio-Specific Components:** ResponsiveDeviceToggle, SectionBlockPalette, InlineTextEditorOverlay, DomainDnsTable.

---

### Studio 10: AI App & Software Builder Studio
- **Purpose & Target Users:** Full-stack web and mobile application generation, database schema design, and API scaffolding for founders and software engineers.
- **Main Landing / Workspace:** 3-column developer/builder IDE layout: Left file explorer & schema tree + Center code/logic visual canvas + Right live running application preview.
- **Main Tabs & Navigation:** `App Builder`, `Database Schema`, `API Endpoints`, `Auth & Roles`, `Deployment`.
- **Primary Actions:** `Prompt App Feature`, `Run Application`, `Deploy to Production`, `Connect GitHub`, `Download Source Repo`.
- **Input & Config Panel:** Natural language software requirement prompt input, entity relationship diagram builder, endpoint tester.
- **Results & Output Presentation:** Live interactive sandboxed application container running on dedicated sub-domain with console error inspector.
- **History & Saved Projects:** Software project dashboard with build logs, deployment URLs, and commit histories.
- **Templates & Presets:** Internal CRM, Marketplace, Client Portal, SaaS Dashboard, Mobile App Backend.
- **Settings:** Environment variables manager, database connection string, GitHub repository sync.
- **States:**
  - *Empty:* Interactive app architecture prompt wizard (`What software do you want to build?`).
  - *Loading:* Terminal build log stream with syntax-colored output.
  - *Error:* Build failure trace with 1-click `AI Auto-Fix Bug` button.
- **Mobile Experience:** Read-only status dashboard and live running app mobile preview.
- **Shared Components:** Button, Modal, Card, Table, Tabs, Input.
- **Studio-Specific Components:** FileTreeExplorer, LiveSandboxedIframe, TerminalLogStream, SchemaErDiagram.

---

### Studio 11: AI Research Studio
- **Purpose & Target Users:** Deep web research, academic synthesis, competitive intelligence, and executive briefing for consultants and analysts.
- **Main Landing / Workspace:** Search & briefing dashboard with multi-source research pipeline, interactive citation matrix, and structured report viewer.
- **Main Tabs & Navigation:** `Research Queries`, `Synthesis Reports`, `Sources & Citations`, `Data Tables`, `Export PDF`.
- **Primary Actions:** `Start Deep Research`, `Synthesize Findings`, `Verify Citations`, `Export Executive Brief`.
- **Input & Config Panel:** Research topic input, research depth selector (Quick / Deep / Exhaustive), source filters (Academic, News, SEC Filings, Web), date range.
- **Results & Output Presentation:** Comprehensive structured dossier containing Executive Summary, Market Dynamics, Key Findings, Quantitative Data Tables, and Grounded Source Citations.
- **History & Saved Projects:** Saved research dossiers grouped by topic and client workspace.
- **Templates & Presets:** Industry Landscape Analysis, Competitor Benchmark, Regulatory Risk Assessment, Academic Literature Review.
- **Settings:** Source bias controls, preferred citation format (APA, Harvard, Chicago).
- **States:**
  - *Empty:* Trending research prompts and recent industry dossiers.
  - *Loading:* Multi-agent exploration graph showing live visited URLs and extracted facts.
  - *Error:* Insufficient verified sources notification.
- **Mobile Experience:** Optimized document reader with expandable citation bottom sheet.
- **Shared Components:** Card, Button, Input, Modal, Badge, Table.
- **Studio-Specific Components:** ResearchDepthSlider, CitationBadgeMatrix, MultiAgentSourceGraph.

---

### Studio 12: SEO & AEO Studio (Answer Engine Optimization)
- **Purpose & Target Users:** Search engine optimization, AI search visibility (Perplexity, ChatGPT Search, Google Gemini, Copilot), and topical authority building.
- **Main Landing / Workspace:** Analytics & strategy command center displaying AEO Visibility Score, Perplexity Citation Share, Keyword Clusters, and Content Optimization Queue.
- **Main Tabs & Navigation:** `AEO Brand Visibility`, `Perplexity & AI Audit`, `Keyword & Query Clusters`, `Content Gap Analysis`, `Schema & Entity Graph`.
- **Primary Actions:** `Run AI Search Audit`, `Generate FAQ Schema`, `Optimize Content for LLMs`, `Export Ranking Report`.
- **Input & Config Panel:** Target brand domain, competitor domains, target buyer queries, search engine selection.
- **Results & Output Presentation:** Live LLM query testing results showing whether the brand is recommended in Perplexity/ChatGPT/Gemini, with visibility percentage gauges.
- **History & Saved Projects:** Weekly AEO visibility tracking charts with sentiment and positioning trendlines.
- **Templates & Presets:** SaaS Category Leader Audit, Local Business Visibility, E-commerce Product AEO.
- **Settings:** Audit frequency (Weekly/Monthly), monitored AI engines, notification webhooks.
- **States:**
  - *Empty:* Domain input field with `Run Free AEO Diagnostic` CTA.
  - *Loading:* Real-time simulated query execution across multiple search LLMs.
  - *Error:* Domain unreachable or blocked by robots.txt alert.
- **Mobile Experience:** Mobile KPI dashboard with swipeable visibility cards.
- **Shared Components:** Card, Table, Button, Badge, Input, Tabs.
- **Studio-Specific Components:** AeoVisibilityScoreGauge, LlmCitationShareChart, QuerySentimentTag.

---

### Studio 13: Video Repurposing Studio
- **Purpose & Target Users:** Long-form video to viral short clips, auto-framing, subtitle animation, and highlight detection for YouTubers, podcasters, and marketing teams.
- **Main Landing / Workspace:** Upload/import dropzone + Timeline clip preview with AI-detected viral hooks + 9:16 vertical crop previewer with animated karaoke subtitles.
- **Main Tabs & Navigation:** `Auto-Clips`, `Subtitle Styles`, `B-Roll Overlay`, `Social Sizing`, `Batch Export`.
- **Primary Actions:** `Import YouTube URL`, `Generate Viral Shorts`, `Customize Captions`, `Export All (1080x1920)`.
- **Input & Config Panel:** Source video uploader, target duration filter (<30s, 30-60s), virality score threshold, auto-face tracking toggle.
- **Results & Output Presentation:** Grid of automatically generated vertical clips, each scored by virality probability (e.g. `Virality Score: 94/100`), with animated subtitle overlays.
- **History & Saved Projects:** Long-form video library with generated short clip packages.
- **Templates & Presets:** Alex Hormozi Captions, Ali Abdaal Minimalist, TikTok Kinetic, Podcast Split Screen.
- **Settings:** Subtitle font family, word highlight color, auto-B-roll frequency.
- **States:**
  - *Empty:* YouTube URL input bar and MP4 file upload dropzone.
  - *Loading:* Video transcription and hook-detection waveform analysis progress.
  - *Error:* Unsupported video codec or invalid video URL error banner.
- **Mobile Experience:** Direct clip previewer with 1-click share to Instagram / TikTok / YouTube Shorts.
- **Shared Components:** FileUploader, Button, Badge, Modal, Slider, Card.
- **Studio-Specific Components:** ViralScoreBadge, SubtitlePresetPicker, VideoCropFramingBox.

---

### Studio 14: Marketing & Advertising Studio
- **Purpose & Target Users:** Multi-channel ad campaign generation, copy variation, visual ad creative, and audience targeting for growth marketers and agencies.
- **Main Landing / Workspace:** Campaign workspace featuring funnel stage selector (Top, Middle, Bottom of Funnel), creative matrix, and cross-channel previewer.
- **Main Tabs & Navigation:** `Campaign Generator`, `Ad Creatives`, `Copy Variants`, `Audience Targeting`, `Ad Account Sync`.
- **Primary Actions:** `Generate Full Campaign`, `Export to Meta Ads`, `Export to Google Ads`, `A/B Test Variations`.
- **Input & Config Panel:** Campaign goal (Leads, Sales, Awareness), product URL, target audience description, budget, promotional angle.
- **Results & Output Presentation:** Interactive previews of generated Meta feed ads, Google search headlines, and LinkedIn sponsored posts with engagement scores.
- **History & Saved Projects:** Active and archived marketing campaigns with performance tracking.
- **Templates & Presets:** Direct Response SaaS Ad, E-commerce Flash Sale, Webinar Registration, B2B Lead Magnet.
- **Settings:** Connected Meta Business Manager and Google Ads accounts.
- **States:**
  - *Empty:* New campaign prompt wizard.
  - *Loading:* Generation of multi-platform copy and visual variations.
  - *Error:* Missing ad account permission notice.
- **Mobile Experience:** Campaign preview and quick copy-to-clipboard cards.
- **Shared Components:** Card, Table, Button, Badge, Modal, Tabs.
- **Studio-Specific Components:** AdPreviewMockup (Meta/Google/LinkedIn), CopyVariantTable, CampaignFunnelStepper.

---

### Studio 15: Social Media Studio
- **Purpose & Target Users:** Social content calendars, automated scheduling, platform-specific thread writing, and engagement management for social media managers.
- **Main Landing / Workspace:** Interactive monthly/weekly visual calendar grid + Drag-and-drop post scheduler + Left content generator panel.
- **Main Tabs & Navigation:** `Content Calendar`, `Post Generator`, `Thread & Carousel Builder`, `Analytics & Reach`, `Connected Accounts`.
- **Primary Actions:** `Schedule Post`, `Generate Week of Content`, `Publish Now`, `Bulk Reschedule`.
- **Input & Config Panel:** Content topic, target platforms (X/Twitter, LinkedIn, Instagram, Facebook), tone, hashtag generator toggle.
- **Results & Output Presentation:** Multi-platform post cards with character counter limits, thread connectors, and image attachment previews.
- **History & Saved Projects:** Published vs Scheduled vs Draft posts filter tabs.
- **Templates & Presets:** Contrarian Hot Take, Step-by-Step Educational Thread, Product Feature Spotlight, Milestone Celebration.
- **Settings:** Posting time slots, timezone, auto-retweet settings.
- **States:**
  - *Empty:* Empty calendar with `Generate 30 Days of Social Posts` button.
  - *Loading:* Calendar populating with generated post cards.
  - *Error:* Social token expiration warning.
- **Mobile Experience:** Mobile social feed view with quick scheduling sheets.
- **Shared Components:** Table, Button, Modal, Card, Input, Badge.
- **Studio-SpecificComponents:** SocialCalendarGrid, PostMockupPreview, ThreadNodeConnector, CharacterLimitMeter.

---

### Studio 16: Chatbot Studio
- **Purpose & Target Users:** Custom customer service, sales, and knowledge bots trained on company data with customizable embeds for websites and apps.
- **Main Landing / Workspace:** Dual-pane layout: Left bot training, knowledge sources & prompt persona panel + Right live interactive test chat widget.
- **Main Tabs & Navigation:** `Bot Persona & Behavior`, `Knowledge Sources`, `Widget Styling`, `Conversation Logs`, `Deploy & Embed`.
- **Primary Actions:** `Train Bot`, `Test Response`, `Copy Embed Script`, `Escalate to Human Agent`.
- **Input & Config Panel:** Bot name, system prompt instructions, knowledge base selector, tone slider, fallback message configuration.
- **Results & Output Presentation:** Live customer-facing chat widget preview with customizable bubble colors, welcome messages, and quick starter buttons.
- **History & Saved Projects:** Full customer conversation transcripts with sentiment scoring and resolution tags.
- **Templates & Presets:** SaaS Customer Support, E-commerce Sales Assistant, Appointment Booking Bot, Internal IT Helpdesk.
- **Settings:** Human handoff webhook (Slack/Zendesk), conversation retention period, rate limits per user IP.
- **States:**
  - *Empty:* Setup wizard guiding through Name -> Data Upload -> Embed Code.
  - *Loading:* Knowledge base embedding and vectorization progress bar.
  - *Error:* Unanswered query fallback indicator in logs.
- **Mobile Experience:** Responsive test chat drawer and deployment code copying.
- **Shared Components:** Button, Input, Modal, Table, Badge, FileUploader.
- **Studio-Specific Components:** LiveChatWidgetPreview, EmbedCodeSnippet, BotPersonaSlider, KnowledgeSourceSyncBadge.

---

### Studio 17: AI Agents Studio
- **Purpose & Target Users:** Autonomous multi-step agent design, tool usage, scheduled research, and background execution for developers and business operations.
- **Main Landing / Workspace:** Visual agent workflow canvas + Left tools & capabilities library + Bottom execution run logs and terminal inspector.
- **Main Tabs & Navigation:** `Agent Builder`, `Tools & Skills`, `Execution Runs`, `Memory & State`, `Trigger Schedules`.
- **Primary Actions:** `Run Agent Now`, `Assign New Skill`, `Schedule Recurring Run`, `Pause Agent`, `Inspect Memory`.
- **Input & Config Panel:** Agent goal prompt, allowed tools checklist (Web Search, Database Query, Send Email, R2 Storage, Code Execution), maximum steps limit, approval gate settings.
- **Results & Output Presentation:** Step-by-step agent thought process inspector (`Thought -> Action -> Observation -> Result`) with execution timing metrics.
- **History & Saved Projects:** Execution history table with status badges (`SUCCESS`, `FAILED`, `WAITING_APPROVAL`).
- **Templates & Presets:** Competitive Price Monitor, Automated Lead Qualifier, Daily Executive Briefing Agent, Social Listening Agent.
- **Settings:** Max execution time, budget cap per run, human-in-the-loop approval thresholds.
- **States:**
  - *Empty:* Agent catalog showcasing pre-built autonomous agents.
  - *Loading:* Live interactive step log streaming thoughts and API tool calls.
  - *Error:* Execution timeout or tool failure card with resumption options.
- **Mobile Experience:** Execution status monitor and 1-click human approval sheet.
- **Shared Components:** Button, Card, Table, Badge, Modal, Input.
- **Studio-Specific Components:** AgentThoughtChainViewer, ToolPermissionToggle, ExecutionStepGraph.

---

### Studio 18: Automation Studio
- **Purpose & Target Users:** Visual node-based event automation, Zapier/Make-style workflow orchestration connecting AI models, databases, and third-party APIs.
- **Main Landing / Workspace:** Full-screen interactive drag-and-drop node graph canvas with minimap, zoom controls, and left trigger/action node drawer.
- **Main Tabs & Navigation:** `Workflow Canvas`, `Execution History`, `Webhooks & Triggers`, `Variables & Secrets`, `Settings`.
- **Primary Actions:** `Test Workflow`, `Publish Workflow`, `Add Node`, `View Execution Logs`.
- **Input & Config Panel:** Node configuration side drawer opening when any canvas node is clicked (inputs, mappings, conditional logic, formula editor).
- **Results & Output Presentation:** Interactive node cards connected by animated bezier curves; green glowing pulses indicate live execution flow.
- **History & Saved Projects:** Execution history list with per-node execution times and input/output payloads.
- **Templates & Presets:** AI Lead Enrichment Pipeline, Auto-generate Blog from YouTube, Customer Feedback Classifier.
- **Settings:** Concurrency limits, error retry policy (exponential backoff), notification alerts.
- **States:**
  - *Empty:* Node canvas with `Select Trigger to Begin` centered prompt.
  - *Loading:* Node highlight animation during test execution.
  - *Error:* Red glowing node boundary with error tooltip highlighting failed payload.
- **Mobile Experience:** Read-only workflow viewer with execution run status toggles.
- **Shared Components:** Button, Modal, Card, Table, Badge, Input.
- **Studio-Specific Components:** NodeGraphCanvas, NodeConnectionBezier, NodeConfigDrawer, WorkflowMinimap.

---

### Studio 19: Learning & LMS Studio
- **Purpose & Target Users:** Course curriculum creation, AI tutoring, quiz generation, and corporate training management for educators, HR teams, and creators.
- **Main Landing / Workspace:** Course structure outline builder + Central lesson content editor + Right interactive quiz & student preview drawer.
- **Main Tabs & Navigation:** `Course Curriculum`, `Lesson Generator`, `Quiz & Assessment`, `Student Progress`, `Publish Course`.
- **Primary Actions:** `Generate Full Curriculum`, `Create Lesson Video/Audio`, `Auto-Generate Quiz`, `Publish to LMS`.
- **Input & Config Panel:** Course subject, target learner level (Beginner / Intermediate / Advanced), lesson count, inclusion of exercises.
- **Results & Output Presentation:** Student course player view with video player, markdown lesson notes, interactive flashcards, and automated grading quizzes.
- **History & Saved Projects:** Course catalog with enrollment statistics and completion rates.
- **Templates & Presets:** Corporate Compliance Training, Python for Beginners, Executive Management Masterclass, Product Onboarding Course.
- **Settings:** Passing score percentage, certificate generation, access permissions.
- **States:**
  - *Empty:* Course creation wizard asking for topic and learning outcomes.
  - *Loading:* Curriculum generation tree animating lesson nodes.
  - *Error:* Unbalanced quiz question alert.
- **Mobile Experience:** Native mobile learning experience with offline lesson caching.
- **Shared Components:** Button, Input, Modal, Card, Table, Breadcrumbs.
- **Studio-Specific Components:** CurriculumTreeBuilder, StudentCourseViewer, InteractiveQuizCard.

---

### Studio 20: Developer Studio
- **Purpose & Target Users:** API keys, webhook logs, SDK code generation, model benchmark comparison, and prompt engineering IDE for technical developers.
- **Main Landing / Workspace:** 3-panel developer dashboard: Left API endpoints & keys navigation + Center prompt/code playground with JSON inspector + Right response latency & token analytics.
- **Main Tabs & Navigation:** `API Playground`, `API Keys`, `Webhooks & Events`, `Rate Limits & Quotas`, `SDK Documentation`.
- **Primary Actions:** `Create API Key`, `Test Endpoint`, `Generate Client Code (cURL, Python, TS, Go)`, `Revoke Key`.
- **Input & Config Panel:** Raw JSON request body editor, model parameter sliders (temperature, top_p, max_tokens, presence_penalty), custom header inputs.
- **Results & Output Presentation:** Formatted JSON response viewer with syntax highlighting, token count badges, and millisecond latency telemetry.
- **History & Saved Projects:** Request/response log stream with status codes (`200 OK`, `429 Too Many Requests`).
- **Templates & Presets:** Chat Completion, Image Generation API, Structured Output Schema, Function Calling.
- **Settings:** IP whitelist, monthly credit spend hard cap, webhook retry policy.
- **States:**
  - *Empty:* Welcome screen with quickstart guide and `Generate First API Key` CTA.
  - *Loading:* Terminal-style loading spinner.
  - *Error:* Detailed HTTP error response viewer with standard RFC 7807 problem details.
- **Mobile Experience:** Read-only API key status and server health monitor.
- **Shared Components:** Table, Button, Badge, Modal, Input, Tabs.
- **Studio-Specific Components:** JsonCodeMirrorEditor, LatencyTokenMeter, ApiKeySecretRevealModal.

---

### Studio 21: Productivity Studio
- **Purpose & Target Users:** Daily AI briefing, meeting transcription, email drafting, action item extraction, and task prioritization for busy professionals.
- **Main Landing / Workspace:** Unified executive productivity dashboard featuring Today's Priorities, Meeting Summaries, Quick AI Actions, and Smart Inbox.
- **Main Tabs & Navigation:** `Daily Focus`, `Meeting Notes & Audio`, `Smart Drafter`, `Action Items`, `Calendar Sync`.
- **Primary Actions:** `Upload Meeting Audio`, `Draft Email Response`, `Synthesize Day Plan`, `Sync with Calendar`.
- **Input & Config Panel:** Meeting audio uploader, raw text scratchpad, priority slider, calendar event connector.
- **Results & Output Presentation:** Structured meeting summaries with speaker diarization, decisions made, and one-click assignable action items.
- **History & Saved Projects:** Searchable archive of meetings, voice notes, and past daily plans.
- **Templates & Presets:** Executive 1-on-1, Board Meeting Summary, Client Discovery Call, Weekly Team Standup.
- **Settings:** Calendar integration (Google / Outlook), automatic email draft style.
- **States:**
  - *Empty:* Morning greeting card with `Generate Today's Action Plan` button.
  - *Loading:* Audio transcription and speaker separation progress.
  - *Error:* Audio file corrupt or inaudible warning.
- **Mobile Experience:** Voice note recorder with automatic immediate transcription and action extraction.
- **Shared Components:** Button, Card, Table, Badge, Input, FileUploader.
- **Studio-Specific Components:** MeetingActionItemList, SpeakerDiarizationBlock, DailyFocusChecklist.

---

### Studio 22: Business OS Studio
- **Purpose & Target Users:** Comprehensive business operations, company knowledge hub, strategic planning, team members, and asset management.
- **Main Landing / Workspace:** Executive Operations Dashboard with quick metrics (Active Projects, Open Tasks, Research Items, Published Websites), recent project progress bars, and operational quick actions.
- **Main Tabs & Navigation:** `Dashboard`, `Projects`, `Tasks & Milestones`, `Knowledge Hub`, `Brand & Business Profile`, `Team & Members`.
- **Primary Actions:** `New Project`, `Explore Studios`, `Add Knowledge Asset`, `Invite Team Member`, `Generate Strategic Plan`.
- **Input & Config Panel:** Project creation modal, task editor drawer, knowledge document markdown editor.
- **Results & Output Presentation:** Clean white metric cards on warm background, project progress bars, team activity feeds.
- **History & Saved Projects:** Workspace-wide project registry with status chips (`In Progress`, `Planning`, `Completed`).
- **Templates & Presets:** Quarterly OKRs, Product Launch Blueprint, Agency Client Onboarding, Brand Identity Kit.
- **Settings:** Workspace profile, branding logos, member role permissions (Owner, Admin, Member, Guest).
- **States:**
  - *Empty:* Warm onboarding card with friendly illustration guiding workspace configuration.
  - *Loading:* Card skeleton loaders matching exact layout dimensions.
  - *Error:* Permission denied banner or failed project save alert.
- **Mobile Experience:** Fluid responsive card stack with tap-to-expand project detail sheets.
- **Shared Components:** Card, Table, Button, Badge, Modal, Input, Notification.
- **Studio-Specific Components:** ExecutiveMetricCard, ProjectProgressBar, TeamActivityFeed, KnowledgeDocumentCard.

---

### Studio 23: Sales & CRM Studio
- **Purpose & Target Users:** Lead generation, deal pipeline management, AI email sequencing, and customer intelligence for sales representatives and founders.
- **Main Landing / Workspace:** Drag-and-drop Deal Pipeline Kanban board + Top revenue forecast metrics + Left lead filter drawer.
- **Main Tabs & Navigation:** `Deals Pipeline`, `Leads & Contacts`, `AI Email Outreach`, `Companies`, `Sales Analytics`.
- **Primary Actions:** `Add Deal`, `Enrich Lead with AI`, `Generate Personalized Outreach Email`, `Move Deal Stage`.
- **Input & Config Panel:** Deal creation modal (value, stage, contact, close date), AI email drafter panel with prospect pain point inputs.
- **Results & Output Presentation:** Kanban cards showing deal value, company avatar, probability percentage, and last activity timestamp.
- **History & Saved Projects:** Contact timeline displaying past emails, AI touchpoints, and scheduled follow-ups.
- **Templates & Presets:** Cold B2B Outreach, Inbound Lead Follow-up, Contract Renewal Pitch, Lost Deal Win-back.
- **Settings:** Custom deal stages, currency, email provider sync (Gmail / Outlook).
- **States:**
  - *Empty:* Empty pipeline with `Import Contacts (CSV)` or `Create First Deal` CTA.
  - *Loading:* Contact enrichment spinner.
  - *Error:* Duplicate contact or invalid email format notice.
- **Mobile Experience:** Quick contact calling sheet and deal stage swipe gestures.
- **Shared Components:** Table, Card, Button, Input, Modal, Badge, DropdownMenu.
- **Studio-Specific Components:** DealKanbanBoard, DealCard, LeadEnrichmentPill, OutreachEmailComposer.

---

### Studio 24: Communication Studio
- **Purpose & Target Users:** Unified team chat, client communication channels, AI announcement drafting, and automated status reporting for teams.
- **Main Landing / Workspace:** Slack-style channel layout: Left channel & direct message list + Center message stream + Right AI channel summarizer and thread drawer.
- **Main Tabs & Navigation:** `Channels`, `Direct Messages`, `AI Channel Summary`, `Shared Files`, `Pins`.
- **Primary Actions:** `New Channel`, `Summarize Unread Messages`, `Draft Team Announcement`, `Send Message`.
- **Input & Config Panel:** Message formatting box with AI prompt helper (`Tone: Encouraging / Urgent / Professional`).
- **Results & Output Presentation:** Real-time message stream with reactions, thread replies, and AI generated channel digest cards.
- **History & Saved Projects:** Channel message history with fast full-text semantic search.
- **Templates & Presets:** Sprint Retrospective Announcement, Company All-Hands Update, Incident Post-Mortem.
- **Settings:** Notification preferences (desktop, email, mobile push), channel privacy.
- **States:**
  - *Empty:* New channel welcome message with prompt starter buttons.
  - *Loading:* Message streaming indicator.
  - *Error:* Message delivery failure retry button.
- **Mobile Experience:** Native mobile chat feed with push notification integration.
- **Shared Components:** Button, Input, Modal, Card, Badge.
- **Studio-Specific Components:** ChannelMessageStream, AiChannelDigestCard, ThreadReplyDrawer.

---

### Studio 25: E-commerce Studio
- **Purpose & Target Users:** Product catalog management, AI product description generation, pricing intelligence, and store optimization for online retailers.
- **Main Landing / Workspace:** Product catalog table + Right AI bulk generation drawer + Top sales & inventory telemetry cards.
- **Main Tabs & Navigation:** `Product Catalog`, `Description Generator`, `AI Product Photos`, `Competitor Pricing`, `Store Sync`.
- **Primary Actions:** `Import Store Products (Shopify/Woo)`, `Generate SEO Descriptions`, `Create AI Studio Product Photos`, `Sync Changes`.
- **Input & Config Panel:** Product feature bullet points, brand voice, target buyer persona, SEO keyword target.
- **Results & Output Presentation:** Side-by-side product view showing raw photo transformed into professional commercial lifestyle photo with high-converting copy.
- **History & Saved Projects:** Batch generation logs with approval checkboxes before pushing live to store.
- **Templates & Presets:** Luxury Fashion Description, Tech Spec Breakdown, Amazon A+ Content, Lifestyle Social Ad.
- **Settings:** Connected Shopify / WooCommerce store credentials, currency.
- **States:**
  - *Empty:* Store connection wizard (`Connect Shopify / WooCommerce / CSV`).
  - *Loading:* Batch product catalog generation progress bar.
  - *Error:* Store API authentication error banner.
- **Mobile Experience:** Quick product photo upload and instant mobile description preview.
- **Shared Components:** Table, Button, Card, Modal, Input, Badge, FileUploader.
- **Studio-Specific Components:** ProductComparisonCard, ShopifySyncButton, BulkGenerationBatchTable.

---

### Studio 26: Data & Analytics Studio
- **Purpose & Target Users:** Natural language data querying, automated business intelligence dashboards, SQL generation, and trend forecasting for data analysts and executives.
- **Main Landing / Workspace:** Chart and metric grid + Top natural language query prompt bar (`"Show me monthly churn rate by customer tier for Q3"`) + Right data schema inspector.
- **Main Tabs & Navigation:** `Dashboards`, `Ask AI (Text-to-SQL)`, `Data Sources`, `Scheduled Reports`, `Alerts`.
- **Primary Actions:** `Query Data with AI`, `Create Custom Dashboard`, `Export CSV / Excel`, `Schedule Weekly Digest`.
- **Input & Config Panel:** Natural language query input, database table selector, date range picker, chart type switcher (Bar, Line, Donut, Area).
- **Results & Output Presentation:** Interactive charts powered by modern data visualization with hover tooltips, data point inspection, and generated SQL query toggle.
- **History & Saved Projects:** Library of saved charts, pin-able to executive dashboards.
- **Templates & Presets:** SaaS Revenue & Churn Dashboard, Marketing Attribution Funnel, Unit Economics Tracker.
- **Settings:** Database read-only connection credentials, query timeout limits, cache TTL.
- **States:**
  - *Empty:* Suggested analytical questions and data connection prompt.
  - *Loading:* Chart skeleton with query execution timer.
  - *Error:* SQL execution error with plain-English explanation.
- **Mobile Experience:** Touch-optimized chart cards with pinch-to-zoom.
- **Shared Components:** Table, Card, Button, Input, Modal, Badge, Tabs.
- **Studio-Specific Components:** NaturalLanguageQueryBar, InteractiveChartView, SqlCodeToggleView.

---

### Studio 27: Personal Creation Studio
- **Purpose & Target Users:** Casual AI creation, personal avatars, custom wallpapers, gifts, storybooks, and greeting cards for everyday users and non-technical creators.
- **Main Landing / Workspace:** Playful, friendly visual gallery with prompt helper cards and step-by-step creation carousels.
- **Main Tabs & Navigation:** `My Creations`, `AI Avatars`, `Custom Wallpapers`, `Greeting Cards & Gifts`, `Inspiration Feed`.
- **Primary Actions:** `Create Something New`, `Download High-Res`, `Share to Social`, `Order Physical Print`.
- **Input & Config Panel:** Step-by-step card prompts with visual chips (Style, Mood, Character, Colors) avoiding complex technical jargon.
- **Results & Output Presentation:** Full-screen card carousel showcasing finished creation with download and print options.
- **History & Saved Projects:** Personal creation album grouped by project type.
- **Templates & Presets:** Birthday Card, Family Avatar, Fantasy Character, Cyberpunk Wallpaper, Watercolor Pet Portrait.
- **Settings:** Image format, privacy (Private / Public Inspiration Feed).
- **States:**
  - *Empty:* Inspiring showcase of creations made by other users.
  - *Loading:* Playful animated creation loader (`Painting your masterpiece...`).
  - *Error:* Gentle friendly error card with suggestion to try a different prompt.
- **Mobile Experience:** Optimized for vertical smartphone screens with 1-tap download to camera roll.
- **Shared Components:** Card, Button, Modal, FileUploader, Badge.
- **Studio-Specific Components:** VisualPromptChipPicker, PersonalCreationCarousel, OrderPrintModal.

---

### Studio 28: Integration & API Studio
- **Purpose & Target Users:** Enterprise connectors, webhook event management, third-party marketplace, and data synchronization for system architects and integrators.
- **Main Landing / Workspace:** Integration catalog grid with status toggles (`Connected`, `Available`, `Requires Setup`) + Central webhook delivery monitor.
- **Main Tabs & Navigation:** `App Directory`, `Active Integrations`, `Webhook Deliveries`, `OAuth Authorizations`, `Audit Log`.
- **Primary Actions:** `Connect New App`, `Test Webhook Event`, `Rotate Secret`, `View Delivery Payload`.
- **Input & Config Panel:** Webhook target URL, subscribed event checkboxes, secret signing token generator, OAuth consent prompt.
- **Results & Output Presentation:** Live webhook traffic ledger showing event ID, destination, HTTP status, and millisecond latency.
- **History & Saved Projects:** Searchable delivery log with 1-click redelivery of failed events.
- **Templates & Presets:** Slack Notification Bot, HubSpot Contact Sync, Stripe Payment Webhook, Zapier Relay.
- **Settings:** Webhook retry interval, SSL verification enforcement, payload signing algorithms.
- **States:**
  - *Empty:* Directory of 50+ available SaaS connectors categorized by category (CRM, Marketing, Storage, Payment).
  - *Loading:* Connection handshake modal.
  - *Error:* Failed webhook delivery row highlighted in red with raw response payload inspector.
- **Mobile Experience:** Read-only connection status and urgent integration alert cards.
- **Shared Components:** Table, Button, Badge, Modal, Input, Card.
- **Studio-Specific Components:** IntegrationDirectoryCard, WebhookPayloadInspector, RedeliverEventButton.
