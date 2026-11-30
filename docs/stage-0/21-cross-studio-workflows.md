# AEO Nexus — Cross-Studio Integration Workflows (Stage 0.3)

**Document Reference:** `docs/stage-0/21-cross-studio-workflows.md`  
**Author:** Principal Product Architect & Solutions Architect  
**Status:** Workflow Integration Specification  
**Baseline Commit:** `4d778f9`  

---

## 1. Multi-Studio Business Workflows Overview

AEO Nexus derives its primary competitive advantage not from isolated AI tools, but from fluid, interconnected multi-studio business workflows. Information gathered in one studio automatically enriches, informs, and accelerates downstream creation across the platform.

---

## 2. The 8 Core Cross-Studio Workflows

### Workflow 1: Research $\rightarrow$ Strategic Plan $\rightarrow$ Writing $\rightarrow$ Website Publication
- **Trigger:** Founder creates a new business project or launches a market entry initiative.
- **Required Studios:** `11 AI Research` $\rightarrow$ `12 SEO & AEO` $\rightarrow$ `05 AI Writing` $\rightarrow$ `09 AI Website`.
- **Shared Assets & Context:** `BusinessProfile`, `ResearchFinding`, `OpportunityScore`, `BrandProfile` (colors/fonts), `Website` entity.
- **Data Transfer:** Research findings and competitor gap data pass to Plan Orchestrator to generate page sections. Content is written by Writing engine and injected directly into `WebsitePage.sections`.
- **Permissions:** `WORKSPACE_OWNER` or `WORKSPACE_ADMIN`.
- **Credit Accounting:** Multi-stage atomic reservations: 50 credits for research -> 20 credits for strategic plan -> 100 credits for multi-page website generation.
- **Approval Requirements:** Review and approval required before publishing site to custom domain (`MUTATING_HIGH`).
- **Failure & Retry Behavior:** If website generation fails, unspent website credits are refunded immediately; research and planning outputs remain saved in workspace.

---

### Workflow 2: Image Generation $\rightarrow$ Brand Design $\rightarrow$ Marketing Campaign
- **Trigger:** Marketing team requests visual ad assets for a product launch.
- **Required Studios:** `02 AI Image` $\rightarrow$ `08 AI Design` $\rightarrow$ `14 Marketing & Advertising`.
- **Shared Assets & Context:** Brand kit colors, uploaded logo asset, generated background imagery, campaign audience targets.
- **Data Transfer:** Image generation outputs a high-res PNG into `AST-002`. Design Studio imports image into canvas, overlays brand typography, and exports multi-format banner ads. Marketing Studio attaches ads to campaign copy.
- **Permissions:** `WORKSPACE_MEMBER` (role with asset creation rights).
- **Credit Accounting:** 15 credits per raw image + 10 credits per ad copy variant.
- **Approval Requirements:** Marketing lead signs off on visual assets before export.
- **Failure & Retry Behavior:** Automatic provider fallback if primary image model rate-limits; manual retry for graphic adjustments without re-paying raw generation fee.

---

### Workflow 3: Video Generation $\rightarrow$ Video Repurposing $\rightarrow$ Social Publishing
- **Trigger:** Video team uploads a 20-minute product demo or renders an AI video.
- **Required Studios:** `03 AI Video` $\rightarrow$ `13 Video Repurposing` $\rightarrow$ `15 Social Media`.
- **Shared Assets & Context:** Raw MP4 video asset, Whisper VTT transcript, viral hook timestamps, social channel tokens.
- **Data Transfer:** Video file is transcoded by FFmpeg worker. 3 vertical 9:16 clips are extracted with animated subtitles and passed directly to Social Media Studio as draft scheduled posts.
- **Permissions:** `WORKSPACE_MEMBER` with marketing privileges.
- **Credit Accounting:** 300 credits for video rendering + 60 credits for FFmpeg transcription/clipping (2 credits/minute).
- **Approval Requirements:** User previews vertical clips and approves social schedule before automated publishing.
- **Failure & Retry Behavior:** If social token has expired, post remains in `DRAFT_FAILED_AUTH` with notification to re-authenticate.

---

### Workflow 4: Business Knowledge $\rightarrow$ AI Chat Co-Pilot $\rightarrow$ Autonomous Agent
- **Trigger:** Employee asks a complex strategic question in AI Chat ("What are our standard contract terms and how should we reply to vendor X?").
- **Required Studios:** `22 Business OS` $\rightarrow$ `07 Document & PDF` $\rightarrow$ `01 AI Chat` $\rightarrow$ `17 AI Agents`.
- **Shared Assets & Context:** Ingested company PDF policy documents, `BusinessProfile`, conversational thread history.
- **Data Transfer:** Chat co-pilot performs vector search on `KNW-001`, identifies policy gaps, and recommends delegating vendor response drafting to an Autonomous Agent. Agent triggers tool execution.
- **Permissions:** `WORKSPACE_MEMBER`.
- **Credit Accounting:** Standard token-metered chat fees + per-step agent execution fees.
- **Approval Requirements:** Agent drafting email pauses for human approval before sending.
- **Failure & Retry Behavior:** Agent run aborts if maximum iterations (10 steps) exceeded without resolution.

---

### Workflow 5: AI Website $\rightarrow$ Customer Support Chatbot $\rightarrow$ Sales CRM
- **Trigger:** Visitor lands on a generated business website and interacts with the chat widget.
- **Required Studios:** `09 AI Website` $\rightarrow$ `16 AI Chatbot` $\rightarrow$ `23 Sales & CRM`.
- **Shared Assets & Context:** Website FAQ content, business hours, brand colors, contact records.
- **Data Transfer:** Embeddable chatbot script answers questions using website knowledge. When visitor provides an email address, chatbot fires an internal event creating a new `Lead` in Sales & CRM Studio.
- **Permissions:** Public visitor input -> authenticated workspace tenant storage.
- **Credit Accounting:** Chatbot token consumption debited from workspace owner's credit wallet.
- **Approval Requirements:** None (automated lead capture).
- **Failure & Retry Behavior:** If CRM insertion encounters a database conflict, lead data is cached in Redis queue and retried with backoff.

---

### Workflow 6: Document Ingestion $\rightarrow$ Semantic Extraction $\rightarrow$ Knowledge Base $\rightarrow$ AI Copilot
- **Trigger:** User uploads 50-page technical manual or company SOP.
- **Required Studios:** `07 Document & PDF` $\rightarrow$ `22 Business OS` $\rightarrow$ `01 AI Chat`.
- **Shared Assets & Context:** Encrypted PDF asset, parsed markdown text, vector chunks, embedding vectors.
- **Data Transfer:** Document parsing worker extracts text, generates vector embeddings via OpenAI `text-embedding-3`, and indexes chunks in `KNW-001`. AI Chat immediately queries the indexed knowledge base with page citations.
- **Permissions:** `WORKSPACE_MEMBER`.
- **Credit Accounting:** 2 credits per parsed page + standard vector storage allocation.
- **Approval Requirements:** None.
- **Failure & Retry Behavior:** Corrupt PDF pages trigger partial document warning; successfully extracted pages remain indexed.

---

### Workflow 7: Product Catalog $\rightarrow$ AI Marketing Copy $\rightarrow$ E-commerce Store
- **Trigger:** Merchant adds 10 new inventory items to their online catalog.
- **Required Studios:** `25 E-commerce` $\rightarrow$ `05 AI Writing` $\rightarrow$ `14 Marketing & Ads` $\rightarrow$ `09 AI Website`.
- **Shared Assets & Context:** Product titles, SKU numbers, product photography, Stripe checkout links.
- **Data Transfer:** Writing Studio batch-generates persuasive product descriptions and SEO tags. Marketing Studio generates promotional ad variations. Website Studio publishes product cards to the online store.
- **Permissions:** `WORKSPACE_OWNER` or `WORKSPACE_ADMIN`.
- **Credit Accounting:** 5 credits per product description generated.
- **Approval Requirements:** Merchant reviews copy before publishing live to store.
- **Failure & Retry Behavior:** Failed description jobs retry up to 3 times; failures display inline error in product editor.

---

### Workflow 8: Developer Studio $\rightarrow$ AI App Builder $\rightarrow$ Deployment & Webhooks
- **Trigger:** Developer defines an internal customer feedback tool via prompt.
- **Required Studios:** `20 Developer Studio` $\rightarrow$ `10 AI App Builder` $\rightarrow$ `28 Integration & API`.
- **Shared Assets & Context:** Data schema definition, React frontend code, platform API keys, webhook endpoints.
- **Data Transfer:** App Builder generates schema and React components in a sandboxed container. Developer Studio registers API keys and binds webhook events (`feedback.submitted`).
- **Permissions:** `WORKSPACE_OWNER` or verified Developer role.
- **Credit Accounting:** 100 credits for app generation + ongoing compute hosting credits.
- **Approval Requirements:** Admin approval required for public internet deployment.
- **Failure & Retry Behavior:** Compilation errors in user-generated app trigger automated AI error correction loop (up to 2 repair attempts).
