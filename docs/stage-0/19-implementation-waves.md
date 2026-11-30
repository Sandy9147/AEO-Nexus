# AEO Nexus — 10-Wave Implementation Roadmap (Stage 0.3)

**Document Reference:** `docs/stage-0/19-implementation-waves.md`  
**Author:** Technical Program Manager & Principal Software Architect  
**Status:** Implementation Roadmap  
**Baseline Commit:** `4d778f9`  
**Sequencing Strategy:** Strict dependency-first progression from cryptographic and billing infrastructure to multi-modal generation and advanced enterprise autonomy.

---

## 1. Multi-Wave Phased Trajectory Overview

```mermaid
timeline
    title AEO Nexus 10-Wave Product Enablement Trajectory
    Wave 0 (Complete) : Security Hardening (Phase 7A.3) : Monorepo Stability
    Wave 1 : Unified Generation Engine : Double-Entry Ledger : R2 Storage
    Wave 2 : 01 AI Chat : 05 AI Writing
    Wave 3 : 02 AI Image : 04 AI Voice : 07 Document & PDF : 08 AI Design
    Wave 4 : 03 AI Video : 13 Video Repurposing
    Wave 5 : 09 AI Website : 20 Developer Studio : 10 App Builder
    Wave 6 : 11 AI Research : 12 SEO & AEO : 26 Data & Analytics
    Wave 7 : 16 AI Chatbot : 17 AI Agents : 18 Automation
    Wave 8 : 14 Marketing & Ads : 15 Social Media : 24 Communication
    Wave 9 : 21 Productivity : 22 Business OS : 23 Sales CRM : 25 E-commerce
    Wave 10 : 06 AI Book : 19 Learning LMS : 27 Personal : 28 Integration & API
```

---

## 2. Detailed Wave Specifications (Waves 0 through 10)

### WAVE 0 — Existing Foundation & Security Hardening (Completed Baseline)
- **Prerequisites:** None.
- **Studios Included:** Foundations for `21 Productivity` and `22 Business OS`.
- **Shared Components Required:** `CORE-001`, `CORE-002`, `CORE-003`, `SEC-001`.
- **Deliverables:**
  - Hardened AES-256-GCM TOTP encryption at rest.
  - Mandatory UUID `jti` MFA challenges with atomic conditional consumption.
  - Step-up authentication (password + fresh TOTP) for recovery code regeneration.
  - 15-package clean monorepo typecheck and Flutter static analysis pass.
- **Exit Criteria:** All 22 Phase 7A.3 security verification test scenarios passing (`test-phase7a3-remediation-suite.ts`).
- **Risks:** In-memory rate limiting and local filesystem uploads require resolution in Wave 1.
- **Testing Requirements:** Phase 7A.3 suite, full monorepo typecheck, Flutter analysis.

---

### WAVE 1 — Unified AI Platform Infrastructure (Critical Path)
- **Prerequisites:** Wave 0 completed.
- **Studios Included:** Platform foundation (unblocks all subsequent studios).
- **Shared Components Required:** `BILL-001` (Double-entry Credit Ledger), `BILL-003` (Stripe Billing), `AST-002` (Cloudflare R2), `GEN-001` (Unified Generation Engine), `INFRA-001` (Redis Rate Limiting).
- **Deliverables:**
  - `CreditWallet`, `CreditReservation`, `CreditLedgerEntry` Prisma models and atomic pre-reservation services.
  - Cloudflare R2 presigned upload/download adapter in `AssetsModule`.
  - Unified `GenerationJob` state machine and BullMQ worker queues (`apps/worker`).
  - Redis-backed sliding-window rate limiting in `RateLimiterGuard`.
- **Exit Criteria:** Automated test verifying that concurrent generation requests lock credits atomically, write to R2, and settle balances without leakage.
- **Risks:** Race conditions in wallet balances under heavy concurrent load (mitigated by row-level locking `SELECT ... FOR UPDATE`).
- **Parallel Work:** Stripe onboarding and Cloudflare R2 bucket provisioning.

---

### WAVE 2 — Core AI Chat & Writing Studios
- **Prerequisites:** Wave 1 completed.
- **Studios Included:** `01 AI Chat`, `05 AI Writing`.
- **Shared Components Required:** `AI-001`, `AI-002`, `GEN-001`, `BILL-001`, `BILL-002`.
- **Deliverables:**
  - Real-time Server-Sent Events (SSE) streaming chat endpoint.
  - Contextual conversation history with model switcher (Claude, GPT-4o, Gemini).
  - TipTap / Lexical rich-text editor with inline AI rewrite commands.
- **Exit Criteria:** Users can stream chat completions across multiple foundation models with accurate per-token credit deduction and conversation persistence.
- **Risks:** Upstream token rate limits during peak usage (mitigated by automated model fallback cascade `AI-003`).
- **Parallel Work:** Writing studio rich-text editor frontend can be built concurrently with chat streaming backend.

---

### WAVE 3 — Image, Design, Document & Voice Creation
- **Prerequisites:** Wave 1 and Wave 2 completed.
- **Studios Included:** `02 AI Image`, `04 AI Voice & Audio`, `07 AI Document & PDF`, `08 AI Design`.
- **Shared Components Required:** `AI-001` (Replicate, ElevenLabs adapters), `AST-001`, `AST-002` (R2 Storage), `KNW-001` (pgvector).
- **Deliverables:**
  - Flux 1.1 Pro / DALL-E 3 image generation worker with aspect ratio presets.
  - ElevenLabs multilingual text-to-speech audio rendering.
  - PDF document parsing, vector chunking, and semantic Q&A viewer with page citations.
  - Brand-synchronized graphic canvas with SVG and high-res PNG export.
- **Exit Criteria:** Asynchronous image and audio jobs process within SLA; outputs persist to R2 with signed delivery; credits deducted accurately.
- **Risks:** Slow upstream rendering times (mitigated by asynchronous polling and client WebSocket progress updates).
- **Parallel Work:** Image generation and Voice TTS adapters run on completely distinct provider APIs and can be built simultaneously.

---

### WAVE 4 — Video Generation & Video Repurposing
- **Prerequisites:** Wave 3 completed (requires robust R2 storage and queue timeouts).
- **Studios Included:** `03 AI Video`, `13 Video Repurposing`.
- **Shared Components Required:** `AI-001` (Runway/Kling adapters), `GEN-001`, `AST-002`, `INFRA-002` (FFmpeg worker).
- **Deliverables:**
  - Text-to-video and image-to-video generative rendering pipelines.
  - FFmpeg automated transcoding worker for vertical clipping (9:16) and silence removal.
  - Automated Whisper transcription with animated burned-in subtitles.
- **Exit Criteria:** 30-minute long-form video processed into 3 short vertical clips with subtitles within 8 minutes.
- **Risks:** High compute and memory footprint of FFmpeg (mitigated by dedicated worker concurrency limits and memory ceilings).
- **Parallel Work:** Generative video adapter and FFmpeg repurposing pipeline are structurally independent.

---

### WAVE 5 — Website, Application & Developer Building
- **Prerequisites:** Wave 1 completed.
- **Studios Included:** `09 AI Website`, `10 AI App Builder`, `20 Developer Studio`.
- **Shared Components Required:** `GEN-001`, `AST-002`, `DEV-001`, Cloudflare SSL for SaaS.
- **Deliverables:**
  - Visual drag-and-drop website section editor with mobile/desktop preview.
  - Cloudflare Custom Hostname automated DNS verification for custom user domains.
  - Developer portal with SHA-256 hashed API key management and webhook subscriptions.
  - Sandboxed code scaffolding for lightweight business applications.
- **Exit Criteria:** User generates a multi-page website, edits content visually, and connects a custom domain with automated SSL.
- **Risks:** Malicious script injection in user-generated websites (mitigated by strict DOMPurify sanitization and sandboxed iframe previews).
- **Parallel Work:** Developer API key management can be implemented in parallel with the website visual editor.

---

### WAVE 6 — Research, SEO/AEO & Intelligence
- **Prerequisites:** Wave 0 completed (core research models already exist in repo).
- **Studios Included:** `11 AI Research`, `12 SEO & AEO`, `26 Data & Analytics`.
- **Shared Components Required:** `AI-001`, `GEN-001`, `KNW-001`, SerpAPI.
- **Deliverables:**
  - Real-time search engine API integration replacing mock research findings.
  - Algorithmic AEO visibility audit scoring LLM citation probability.
  - Interactive credit burn and workspace productivity analytics dashboard (Recharts).
- **Exit Criteria:** Live research query returns real-world competitors with live citations; AEO audit delivers actionable schema recommendations.
- **Risks:** Web search provider rate limits or latency spikes.
- **Parallel Work:** Analytics charts can be developed in parallel with the live search integration.

---

### WAVE 7 — Agents, Chatbots & Automation
- **Prerequisites:** Wave 2 (Chat) and Wave 5 (Websites) completed.
- **Studios Included:** `16 AI Chatbot`, `17 AI Agents`, `18 Automation`.
- **Shared Components Required:** `AI-004` (Agent & Tool Registry), `WF-001` (Workflow DAG Engine), `KNW-001`.
- **Deliverables:**
  - Public embeddable JavaScript chat widget (`<script>`) with domain origin whitelisting.
  - Autonomous multi-step agent tool execution with human-in-the-loop approval gates.
  - Visual node-based workflow builder (React Flow) connecting triggers and actions.
- **Exit Criteria:** Agent autonomously plans and executes a multi-step research-to-email workflow; embedded chatbot answers external visitor questions accurately.
- **Risks:** Infinite loops in user-defined automations (mitigated by hard execution depth limit = 25).
- **Parallel Work:** Embedded chatbot widget frontend and automation workflow engine backend can proceed in parallel.

---

### WAVE 8 — Marketing, Social & Communication
- **Prerequisites:** Wave 3 (Design) and Wave 6 (Research) completed.
- **Studios Included:** `14 Marketing & Advertising`, `15 Social Media`, `24 Communication`.
- **Shared Components Required:** `INT-001` (OAuth Token Vault), `COM-001` (Notification Gateway), `AST-002`.
- **Deliverables:**
  - Multi-platform ad copy generator with character count constraints.
  - Social media visual calendar with scheduled background publishing.
  - Real-time team commenting threads on workspace assets via WebSockets.
- **Exit Criteria:** Scheduled social post dispatches successfully to connected LinkedIn/X account at the designated UTC timestamp.
- **Risks:** Third-party OAuth token expiration or revoked permissions (mitigated by automated token refresh worker).
- **Parallel Work:** Ad copy generator and real-time team commenting proceed independently.

---

### WAVE 9 — Business OS, CRM, E-commerce & Productivity
- **Prerequisites:** Wave 5 (Websites) and Wave 8 (Marketing) completed.
- **Studios Included:** `21 Productivity`, `22 Business OS`, `23 Sales & CRM`, `25 E-commerce`.
- **Shared Components Required:** `CORE-002`, `BILL-001`, Stripe Connect.
- **Deliverables:**
  - Full deal pipeline Kanban board with automated AI follow-up sequences.
  - Product catalog manager with Stripe payment link generator and order tracking.
  - Enhanced team milestone planning and workspace operational telemetry.
- **Exit Criteria:** Online customer purchases product through generated website checkout -> order recorded -> CRM lead status updated.
- **Risks:** E-commerce payment failures or webhook drops (mitigated by idempotent Stripe webhook processing).
- **Parallel Work:** CRM pipeline and E-commerce store manager can be built simultaneously.

---

### WAVE 10 — Learning, Integrations, Marketplace & Enterprise
- **Prerequisites:** All prior waves established.
- **Studios Included:** `06 AI Book & Publishing`, `19 Learning & LMS`, `27 Personal Creation`, `28 Integration & API`.
- **Shared Components Required:** `INT-001`, `DEV-001`, `GOV-001`.
- **Deliverables:**
  - Multi-chapter book compiler and EPUB generator.
  - Interactive course builder with automated quiz generator and certificate export.
  - Third-party app directory marketplace with one-click SaaS connectors (Slack, Google Drive, Shopify).
  - Enterprise single sign-on (SAML/SSO) and custom data export bundles.
- **Exit Criteria:** User compiles complete 10-chapter EPUB book; enterprise client connects custom SAML provider.
- **Risks:** High complexity of enterprise SAML integrations.
- **Parallel Work:** Book publisher and Learning LMS develop independently.
