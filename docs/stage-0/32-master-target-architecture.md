# AEO Nexus — Master Target Architecture Specification (Stage 0.5)

**Document Reference:** `docs/stage-0/32-master-target-architecture.md`  
**Author:** Chief Software Architect & Security Architect  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Single Authoritative System Architecture covering all 5 Web Portals, Mobile App, API, Worker, Data, AI Providers, and Security Infrastructure.

---

## 1. System Vision & Architectural Philosophy

AEO Nexus is engineered as a **Modular Monolith** with decoupled asynchronous worker processing. It replaces fragmented AI point solutions by integrating 28 AI studios onto a single, high-performance, multi-tenant substrate.

### Core Architectural Principles:
1. **Shared Foundation Substrate:** Avoid building 28 isolated AI backends. All studios strictly consume common platform primitives (Identity, Credit Ledger, Generation Engine, Storage, Knowledge Hub).
2. **Double-Entry Ledger Governance:** No external AI provider invocation occurs without prior atomic credit reservation in PostgreSQL.
3. **Decoupled Asynchronous Processing:** Long-running generative tasks (images, videos, research, documents) are offloaded to dedicated BullMQ worker queues, maintaining sub-100ms API response times.
4. **Zero-Egress Asset Delivery:** Media assets flow directly between user browsers/workers and Cloudflare R2 via presigned URLs, eliminating host bandwidth saturation and egress charges.
5. **Strict Multi-Tenant Isolation:** Workspace-scoped schemas and query filters guarantee complete tenant separation at rest and in transit.

---

## 2. High-Level Master Architecture Diagram

```
                                  [GLOBAL USERS / CLIENTS]
                                             |
             +-------------------------------+-------------------------------+
             |                               |                               |
    [5 Web Portals (Next.js 14)]     [Flutter Mobile]           [Public API / Webhooks]
    - Customer Web (Port 3001)       - iOS & Android            - REST / SSE Streams
    - Agency Web   (Port 3002)         Native Clients           - Third-party Integrations
    - Admin Web    (Port 3003)
    - Superadmin   (Port 3004)
    - Public Web   (Port 3000)
             |                               |                               |
             +-------------------------------+-------------------------------+
                                             |
                                 [Cloudflare Edge Network]
                     (Anycast DNS, DDoS Shield, WAF, SSL, Caching)
                                             |
                                             v
               +-------------------------------------------------------------+
               |              AEO NEXUS NESTJS MODULAR API (Port 4000)       |
               |                                                             |
               |  [Security & Auth]     [Tenancy & RBAC]   [Credit & Billing]|
               |   - JWT / TOTP MFA      - Workspace Scope  - Immutable Ledger|
               |   - Redis Rate Limiter  - Member Roles     - Stripe Webhooks |
               |                                                             |
               |  [AI Gateway]          [Assets & Storage] [Knowledge Hub]   |
               |   - Model Registry      - R2 Presigning    - Vector Embeds  |
               |   - Dynamic Fallback    - Quota Enforcer   - Document OCR   |
               +-------------------------------------------------------------+
                        |                          |                  |
           (Database / State)             (Job Dispatch)       (Direct Upload)
                        v                          v                  v
               [Neon PostgreSQL]          [Redis / BullMQ Bus]   [Cloudflare R2]
               - 26 Prisma Models         - fast-text            - Presigned URLs
               - pgvector Extension       - heavy-image          - Zero Egress
               - Immutable Ledger         - video-render         - Media Buckets
                        ^                 - sandbox-build             ^
                        |                          |                  |
                        +--------------------+     |                  |
                                             |     v                  |
                                 +-----------------------------+      |
                                 |  BULLMQ WORKER ENGINE       |------+
                                 |  (apps/worker)              |
                                 |  - Two-Phase Reservation    |
                                 |  - Provider Invocation      |
                                 |  - Telemetry & Settlement   |
                                 +-----------------------------+
                                                |
                                                v
                              [EXTERNAL UPSTREAM PROVIDER APIS]
               +-------------------------------------------------------------+
               |  [LLM / Reasoning]    [Diffusion / Images]  [Video Engines] |
               |   - Google Gemini      - Fal.ai (Flux)       - Runway Gen-3 |
               |   - Anthropic Claude   - OpenAI DALL-E 3     - Luma Labs    |
               |   - OpenAI GPT-4o                            - Kling AI     |
               |                                                             |
               |  [Voice & Audio]      [Search & Scraping]   [Sandboxing]    |
               |   - ElevenLabs Flash   - SerpAPI / Tavily    - E2B MicroVMs |
               |   - Deepgram Nova-2    - Browserless                        |
               +-------------------------------------------------------------+
```

---

## 3. Detailed Component Architecture

### 3.1 Client & Presentation Tier (6 Applications)
* **Customer Web (`apps/customer-web`):** Primary business cockpit for SMBs, solo creators, and teams. Built with Next.js 14 (App Router), Inter typography, and signature green aesthetic (`#087F75`).
* **Agency Web (`apps/agency-web`):** Multi-tenant client management portal permitting marketing agencies to manage 10–50 client sub-workspaces, brand kits, and shared credit pools.
* **Admin Web (`apps/admin-web`):** Operational cockpit for internal operations, tenant health, credit adjustments, and tier management.
* **Super Admin Web (`apps/superadmin-web`):** Security and executive portal for system-wide configuration, provider failover controls, and audit log inspection.
* **Public Web (`apps/web`):** SEO-optimized marketing website, documentation, and public pricing pages.
* **Flutter Mobile App (`apps/mobile`):** iOS and Android mobile companion supporting real-time chat, task approvals, generation push notifications, and quick voice memos.

### 3.2 Core API Tier (`apps/api` — NestJS 10 Modular Monolith)
* **`AuthModule` & `MfaModule`:** Enforces email/password authentication, Google OAuth2, mandatory challenge `jti` validation, and TOTP step-up authentication.
* **`RateLimiterModule` (`SEC-02`):** Redis-backed sliding-window rate limiting intercepting requests at the guard level.
* **`BillingModule` (`BILL-001`, `BILL-003`):** Implements `CreditWalletService` with two-phase locking (`SELECT FOR UPDATE`), immutable ledger transactions, and Stripe webhook reconciliation.
* **`AssetsModule` (`SEC-03`, `AST-002`):** Cloudflare R2 presigned URL generator ensuring media files never traverse the API server.
* **`AiModule` (`AI-001`..`AI-004`):** Unified provider registry abstracting Anthropic, OpenAI, Google, Fal.ai, Runway, and ElevenLabs behind standard TypeScript interfaces.

### 3.3 Asynchronous Execution Tier (`apps/worker` — Node.js & BullMQ)
* **Queue Topology:**
  * `queue-text-fast`: High-priority queue for streaming chat completions and summaries.
  * `queue-image-generation`: Medium-concurrency queue for Flux/DALL-E image jobs.
  * `queue-video-render`: Throttled queue (max 2 active jobs per user) for Runway/Luma renders.
  * `queue-research-scrape`: Rate-limited queue for SerpAPI scraping and web crawls.
  * `queue-code-sandbox`: Isolated queue dispatching build commands to E2B microVMs.
* **Two-Phase Settlement Cycle:** Pre-execution credit reservation $\rightarrow$ Provider invocation $\rightarrow$ Exact usage telemetry measurement $\rightarrow$ Commit burned credits $\rightarrow$ Release unused remainder.

### 3.4 Data & State Tier
* **Primary Relational Database:** Neon Serverless PostgreSQL with pooled connections (via PgBouncer), automated autoscaling (0.25 to 8.0 CUs), and point-in-time recovery (PITR).
* **Vector Store:** `pgvector` extension hosted within Neon PostgreSQL, indexing 1536-dimensional chunk embeddings for workspace knowledge retrieval (RAG).
* **Cache & Message Broker:** Redis (Upstash / Dedicated cluster) managing BullMQ job queues, distributed rate limiting tokens, and active user session states.
* **Object Storage:** Cloudflare R2 storing all generated images, video clips, audio MP3s, uploaded documents, and static site assets with **$0 egress fees**.

---

## 4. Resolution of Planning-Stage Conflicts

During Stage 0.5 architectural synthesis, the following 6 conflicts between earlier stages were identified and officially resolved:

| Conflict Domain | Identified Contradiction | Root Cause | Authoritative Architectural Resolution |
| :--- | :--- | :--- | :--- |
| **1. Business OS Identity** | Stage 0.3 listed Business OS as `STUDIO-022`, while Stage 0.2 treated it as shared infrastructure. | Ambiguity between studio features and platform substrate. | **Resolution:** **Business OS is the core platform foundation**, providing workspaces, team roles, audit logs, and settings. Studio 22 surfaces business-specific workflows (executive dashboards, SOPs), while its engine powers all other 27 studios. |
| **2. Credit Value vs. Cost** | Confusion over whether "100 credits = $1.00" represents raw provider cost or platform retail value. | Blending accounting cost with customer-facing pricing. | **Resolution:** **100 credits = USD $1.00 Platform Retail Value ($0.01/credit).** Raw AI provider API costs are decoupled and typically run at $0.0025–$0.0035 per credit, guaranteeing an aggregate 65%–75% gross margin. |
| **3. Credit Expiry & Balance Sheet** | Debate over whether subscription credits should roll over indefinitely or expire monthly. | Customer retention vs. deferred revenue accounting liabilities. | **Resolution:** **Subscription credits strictly expire at monthly billing reset.** Purchased top-up credit packs remain valid for 12 months. This eliminates balance sheet liability while capturing ~20% breakage revenue. |
| **4. Rate Limiting Scope** | Stage 0.1 found in-memory `RateLimiterGuard`, while Stage 0.2 demanded distributed rate limiting. | Codebase tech debt vs target security architecture. | **Resolution:** In-memory throttling is deprecated. Phase 7B Milestone 7B.1 (`SEC-02`) migrates `RateLimiterGuard` to Redis sliding-window token-bucket enforcement. |
| **5. Storage Architecture** | Codebase used local disk uploads; Stage 0.2 specified Cloudflare R2 presigned URLs. | Early prototyping shortcut vs production scalability. | **Resolution:** Local storage is prohibited. All uploads and downloads must utilize Cloudflare R2 presigned URLs generated by `AssetsService` (`SEC-03`), keeping API servers stateless. |
| **6. GPU Inference Strategy** | Questions regarding when to purchase or rent dedicated Nvidia H100 GPU clusters. | AI hype vs SaaS unit economic reality. | **Resolution:** **Zero GPU self-hosting.** Rely strictly on pay-per-generation cloud APIs until sustained steady-state volume exceeds 250,000 media operations/month. |
