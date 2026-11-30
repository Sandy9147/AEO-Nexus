# AEO Nexus — Master Development Roadmap & Work Package Registry (Stage 0.5)

**Document Reference:** `docs/stage-0/33-master-development-roadmap.md`  
**Author:** Technical Program Manager & Engineering Delivery Lead  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Capacity Assumption:** Core Engineering Team of 2–3 Full-Stack Engineers operating in 2-week agile sprints.

---

## 1. Master Phase Progression & Critical Path

The development roadmap is structured into **6 sequential engineering phases**:

```
[Phase 7B: Core Platform Hardening & Credit Ledger]  (Critical Path Milestone 1)
                     |
                     v
[Phase 8: Seven-Studio Commercial Launch MVP]        (Critical Path Milestone 2 - Public Beta)
                     |
                     +-------------------------------+
                     |                               |
                     v                               v
[Phase 9: Visual & Audio Media Expansion]    [Phase 10: Building & Web Studios]
 (Studios: Image, Voice, Video, Design)       (Studios: Website, App Builder)
                     |                               |
                     +-------------------------------+
                     |
                     v
[Phase 11: Business, Marketing & CRM Suite]
 (Studios: Marketing, Social, CRM, Chatbot, LMS)
                     |
                     v
[Phase 12: Enterprise Marketplace & Multi-Region Cloud]
 (Global API, Custom Plugins, Multi-Region Expansion)
```

---

## 2. Comprehensive Work Package Registry

### Phase 7B: Core Platform Hardening & Foundations

#### Work Package: `WP-7B.1-01` — Environment Validation & Security Configuration
* **Objective:** Remove valid-looking static secrets from `.env.example`, enforce fail-closed runtime checks in production, and synchronize environment schemas across packages.
* **Business Value:** Prevents accidental leakage of default credentials and eliminates deployment misconfigurations.
* **Technical Scope:** Update root `.env.example`, `apps/api/.env.example`, and implement strict Joi/Zod runtime environment validation in `ConfigModule`.
* **Packages Affected:** `apps/api`, `apps/worker`, `@aeo-nexus/config`.
* **Dependencies:** None (Baseline `4d778f9`).
* **Security Implications:** Enforces `SEC-01`; rejects placeholder secrets in staging and production.
* **Database / Migration:** None.
* **API Requirements:** API fails to boot with informative console logs if any required secret is missing or set to a placeholder.
* **UI Requirements:** None.
* **Testing Requirements:** Unit test verifying boot failure with placeholder secrets; integration test with valid dummy configs.
* **Acceptance Criteria:** `apps/api` and `apps/worker` boot cleanly in dev; throw fatal error on startup if `JWT_SECRET` contains "placeholder" when `NODE_ENV=production`.
* **Complexity:** **LOW** | **Risk:** **LOW** | **Blocking Decisions:** None.

---

#### Work Package: `WP-7B.1-02` — Distributed Redis Sliding-Window Rate Limiting
* **Objective:** Replace in-memory rate limiting with a Redis-backed sliding-window token bucket to protect against distributed brute force and API abuse.
* **Business Value:** Prevents denial-of-service, credential stuffing, and unmetered API abuse across horizontally scaled instances.
* **Technical Scope:** Rewrite `RateLimiterGuard` in `apps/api/src/common/guards/rate-limiter.guard.ts` using Redis atomic Lua scripts.
* **Packages Affected:** `apps/api`, `@aeo-nexus/config`.
* **Dependencies:** `WP-7B.1-01`, Redis connection in `ConfigModule`.
* **Security Implications:** Enforces `SEC-02`; throttles unauthenticated IP endpoints (5 req/min on `/auth/login`) and authenticated user endpoints (100 req/min).
* **Database / Migration:** None (Redis key state only).
* **API Requirements:** Returns HTTP 429 (`TOO_MANY_REQUESTS`) with standard headers (`Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`).
* **UI Requirements:** Friendly client-side toast notifications upon receiving HTTP 429.
* **Testing Requirements:** Concurrent load tests simulating 50 requests in 1 second; verification of HTTP 429 response after limit.
* **Acceptance Criteria:** All unit and integration tests pass; Redis correctly decrements token buckets across separate requests.
* **Complexity:** **MEDIUM** | **Risk:** **LOW** | **Blocking Decisions:** None.

---

#### Work Package: `WP-7B.1-03` — Cloudflare R2 Presigned Object Storage Adapter
* **Objective:** Eliminate local host file storage by integrating Cloudflare R2 presigned upload/download URLs directly with user clients.
* **Business Value:** Prevents host disk space exhaustion and eliminates thousands of dollars in AWS bandwidth egress fees.
* **Technical Scope:** Create `R2StorageAdapter` implementing `StorageService` interface in `apps/api/src/assets/storage/`. Implement `POST /workspaces/:id/assets/presign-upload` and `GET /workspaces/:id/assets/:assetId/presign-download`.
* **Packages Affected:** `apps/api`, `@aeo-nexus/contracts`, `@aeo-nexus/ui`.
* **Dependencies:** `WP-7B.1-01`.
* **Security Implications:** Enforces `SEC-03`; presigned URLs expire in 15 minutes; strict MIME-type and size validation (max 100 MB).
* **Database / Migration:** Add `storageKey`, `storageBucket`, and `byteSize` fields to Prisma `Asset` model.
* **API Requirements:** Issues presigned S3-compatible PUT/GET URLs scoped to `tenantId/workspaceId/assetId`.
* **UI Requirements:** Direct client-side file upload progress bar in Customer and Agency portals.
* **Testing Requirements:** End-to-end integration test uploading a test image to R2 and verifying public read via presigned token.
* **Acceptance Criteria:** Local filesystem upload paths removed; assets upload directly to R2 bucket.
* **Complexity:** **MEDIUM** | **Risk:** **LOW** | **Blocking Decisions:** Cloudflare R2 bucket credentials provisioned.

---

#### Work Package: `WP-7B.2-01` — Immutable Credit Ledger Schema & Two-Phase Engine
* **Objective:** Implement the double-entry credit ledger database schema and atomic reservation service.
* **Business Value:** Guarantees zero negative-balance financial exposure and provides auditable tracking of every credit burned.
* **Technical Scope:** Create Prisma models `CreditWallet`, `CreditReservation`, `CreditLedgerEntry`. Build `CreditWalletService` with atomic `reserve()`, `settle()`, `release()`, and `refund()` operations using PostgreSQL row locks (`SELECT FOR UPDATE`).
* **Packages Affected:** `apps/api`, `packages/database`, `@aeo-nexus/contracts`.
* **Dependencies:** `WP-7B.1-01`.
* **Security Implications:** Enforces `BILL-001`; prevents double-spend race conditions during concurrent generations.
* **Database / Migration:** New Prisma migration adding ledger models with composite indexes on `(workspaceId, status)`.
* **API Requirements:** Internal service methods; `GET /workspaces/:id/billing/wallet` endpoint.
* **UI Requirements:** Credit wallet balance pill rendered in the top header of `CustomerShell`.
* **Testing Requirements:** High-concurrency race condition tests (50 concurrent generation requests against a wallet with balance for only 5).
* **Acceptance Criteria:** Exactly 5 requests succeed, 45 fail with HTTP 402 (`INSUFFICIENT_CREDITS`), and balance never drops below zero.
* **Complexity:** **HIGH** | **Risk:** **MEDIUM** | **Blocking Decisions:** Confirmation of credit reference ratio (100 credits = $1.00 USD).

---

#### Work Package: `WP-7B.3-01` — Unified Generation Engine & BullMQ Orchestrator
* **Objective:** Implement the universal generation state machine in `apps/worker` to process AI jobs asynchronously.
* **Business Value:** Protects API responsiveness, ensures graceful retries, and enables unified multi-provider fallback.
* **Technical Scope:** Create Prisma model `GenerationJob`. Implement BullMQ processors for `fast-text`, `heavy-image`, and `video-render` queues. Wire two-phase credit settlement on job completion.
* **Packages Affected:** `apps/api`, `apps/worker`, `packages/database`, `@aeo-nexus/contracts`.
* **Dependencies:** `WP-7B.2-01`.
* **Security Implications:** Enforces `GEN-001`; hard timeouts (120s max for text/image, 300s for video); maximum 2 retries before Dead-Letter Queue (DLQ).
* **Database / Migration:** Migration adding `GenerationJob` model with tracking columns (`prompt`, `tokensUsed`, `cost`, `status`).
* **API Requirements:** `POST /workspaces/:id/generations/dispatch` and SSE streaming endpoint `GET /workspaces/:id/generations/:id/stream`.
* **UI Requirements:** Real-time generation progress spinner and animated completion toasts.
* **Testing Requirements:** Integration tests simulating worker execution, provider timeout, and DLQ quarantine.
* **Acceptance Criteria:** BullMQ jobs execute asynchronously; credits are locked at dispatch, committed on success, and released on failure.
* **Complexity:** **HIGH** | **Risk:** **MEDIUM** | **Blocking Decisions:** None.

---

#### Work Package: `WP-7B.4-01` — Customer & Admin Billing Dashboards
* **Objective:** Surface real-time credit balances, usage breakdowns, and Stripe subscription management in Customer and Admin portals.
* **Business Value:** Provides complete financial transparency, increases top-up pack purchases, and reduces billing support requests.
* **Technical Scope:** Build `/billing` views in `apps/customer-web` and `apps/admin-web`. Wire Stripe customer portal redirect.
* **Packages Affected:** `apps/customer-web`, `apps/admin-web`, `apps/api`, `@aeo-nexus/ui`.
* **Dependencies:** `WP-7B.2-01`, `WP-7B.3-01`.
* **Security Implications:** Users can only view billing data for workspaces where they possess `OWNER` or `ADMIN` roles.
* **Database / Migration:** None.
* **API Requirements:** `GET /workspaces/:id/billing/history` and `POST /workspaces/:id/billing/create-checkout-session`.
* **UI Requirements:** Clean card layouts showing plan status, available credits, credit consumption by studio, and purchase buttons.
* **Testing Requirements:** E2E tests verifying credit balance display and checkout session initialization.
* **Acceptance Criteria:** Customer can purchase credit top-ups; wallet balance increments in real time via Stripe webhooks.
* **Complexity:** **MEDIUM** | **Risk:** **LOW** | **Blocking Decisions:** Stripe API keys configured.

---

### Phase 8: Seven-Studio Commercial Launch MVP

| Work Package ID | Studio Focus | Core Implementation Deliverable | Complexity | Risk |
| :--- | :--- | :--- | :--- | :--- |
| **`WP-MVP-01`** | **01 AI Chat** | SSE streaming completion endpoint; model selector (Gemini Flash vs GPT-4o-mini); conversation history. | **MEDIUM** | Low |
| **`WP-MVP-02`** | **05 AI Writing** | TipTap rich-text editor; tone and template selector (Blog, Email, Copy); context injection from Brand Kit. | **MEDIUM** | Low |
| **`WP-MVP-03`** | **11 AI Research** | Production SerpAPI web search integration; structured market report generator; source citation links. | **MEDIUM** | Low |
| **`WP-MVP-04`** | **12 SEO & AEO** | Keyword clustering engine; Schema.org JSON-LD generator; answer engine optimization audit matrix. | **MEDIUM** | Low |
| **`WP-MVP-05`** | **17 AI Agents** | Autonomous ReAct execution loop in `workflow-engine`; tool registry (search, calculator, scraper); 10-step cap. | **HIGH** | Medium |
| **`WP-MVP-06`** | **21 Productivity** | Project board views (Kanban/List); task assignments; real-time status updates; activity timeline. | **LOW** | Low |
| **`WP-MVP-07`** | **22 Business OS** | Workspace settings; brand voice profile; team invitations; RBAC permission enforcement; audit logging. | **LOW** | Low |
| **`WP-MVP-08`** | **Cross-Studio** | Wire `Research -> Plan -> Copy` pipeline; shared context injection across the 7 launch studios. | **MEDIUM** | Low |

---

## 3. Parallelization Matrix & Schedulable Tracks

To maximize delivery velocity with a 2–3 engineer capacity, work is divided into two parallel engineering tracks:

```
Track A (Backend, Infrastructure & Security):
[WP-7B.1-01 (Env/Security)] -> [WP-7B.1-02 (Redis Limits)] -> [WP-7B.1-03 (R2 Storage)] -> [WP-7B.2-01 (Ledger)] -> [WP-7B.3-01 (Worker Engine)]

Track B (Frontend UI/UX, Portals & Studios):
[Customer Shell & Green UI] -> [WP-MVP-01 (Chat UI/SSE)] -> [WP-MVP-02 (Writing Editor)] -> [WP-7B.4-01 (Billing UI)] -> [WP-MVP-08 (Cross-Studio)]
```
Track A and Track B merge at **Milestone 7B.4**, enabling complete end-to-end testing prior to opening the Commercial MVP beta.
