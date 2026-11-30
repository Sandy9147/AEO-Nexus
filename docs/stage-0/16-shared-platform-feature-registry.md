# AEO Nexus — Shared Platform Feature Registry (Stage 0.3)

**Document Reference:** `docs/stage-0/16-shared-platform-feature-registry.md`  
**Author:** Principal Product Architect & SaaS Platform Architect  
**Status:** Feature Registry Specification  
**Baseline Commit:** `4d778f9`  
**Classification Standards:** `IMPLEMENTED`, `PARTIALLY_IMPLEMENTED`, `PLANNED`, `BLOCKED`, `NOT_REQUIRED`.

---

## 1. Foundation Platform Services Overview

AEO Nexus establishes 25 centralized shared platform services. All 28 planned studios interface with these capabilities, eliminating code duplication, enforcing security invariants, and ensuring consistent multi-tenant isolation, credit metering, and media handling across the super-platform.

---

## 2. Shared Platform Services Registry (CORE, SEC, AI, GEN, BILL, AST, INFRA, WF, COM, KNW, INT, DEV, OPS, GOV)

### 2.1 Identity, Tenancy & Security Foundation

#### [CORE-001] Identity & Authentication Service
- **Description:** Centralized authentication authority providing user credential validation, JWT access and refresh token rotation, session tracking, and password reset flows.
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `apps/api/src/auth/`, `packages/auth/`
- **Required Improvements:** Add device fingerprinting and suspicious login notification alerts.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** PostgreSQL (`User`, `Session`), `@aeo-nexus/auth`.
- **Security Implications:** Issues signed bearer tokens; must enforce token expiration and immediate session invalidation upon revocation.
- **Priority:** **P0 (Critical)**

#### [CORE-002] Workspace & Multi-Tenancy Management
- **Description:** Hierarchical tenant management engine providing isolated workspace provisioning, subdomain slugs, business profile context, and membership mappings.
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `apps/api/src/workspaces/`, `apps/api/src/business/`
- **Required Improvements:** Multi-workspace aggregated billing for agencies; workspace data export bundles.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** `CORE-001` (Identity), PostgreSQL (`Workspace`, `WorkspaceMembership`).
- **Security Implications:** Defines the non-negotiable security boundary. Every database query and asset access must validate the active `workspaceId`.
- **Priority:** **P0 (Critical)**

#### [CORE-003] Role-Based Access Control (RBAC) & Permissions
- **Description:** Dual-tier authorization matrix governing platform operations (`PlatformRole`) and workspace-level collaboration (`WorkspaceRole`).
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `packages/permissions/`, `apps/api/src/auth/guards/`
- **Required Improvements:** Custom role definitions for Enterprise tier workspaces.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** `CORE-001`, `CORE-002`.
- **Security Implications:** Enforces granular principle of least privilege, preventing unauthorized tenant mutation or platform elevation.
- **Priority:** **P0 (Critical)**

#### [SEC-001] Cryptographic MFA & Security Enforcement
- **Description:** Multi-factor authentication engine with AES-256-GCM encrypted TOTP secrets at rest, monotonic BigInt step replay prevention, UUID-based one-time challenge tokens, and keyed HMAC-SHA256 recovery code hashing.
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `apps/api/src/auth/mfa.service.ts`, `apps/api/src/auth/auth.service.ts`
- **Required Improvements:** WebAuthn / FIDO2 hardware passkey support (planned for enterprise).
- **Dependent Studios:** Required for Admin/Superadmin portals, optional opt-in for all customer workspace users.
- **Dependencies of Its Own:** `CORE-001`, `MFA_ENCRYPTION_KEY`, `MFA_RECOVERY_PEPPER`.
- **Security Implications:** Prevents credential stuffing and unauthorized administrative session hijacking.
- **Priority:** **P0 (Critical)**

#### [CORE-004] User Profiles & Organization Settings
- **Description:** Manages individual user profile preferences, avatars, localization timezones, notification channels, and workspace organization metadata.
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `apps/api/src/business/business.service.ts`, `apps/customer-web/src/app/settings/`
- **Required Improvements:** Team-wide working hours and localization format overrides.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** `CORE-001`, `CORE-002`.
- **Security Implications:** User profile updates must not overwrite platform authorization claims.
- **Priority:** **P1 (High)**

---

### 2.2 AI Foundation, Model Registry & Unified Generation

#### [AI-001] AI Provider Registry & Adapter Engine
- **Description:** Pluggable multi-provider abstraction layer standardizing communication with upstream AI cloud APIs (Google Gemini, OpenAI, Anthropic, Replicate, ElevenLabs).
- **Status:** **PARTIALLY_IMPLEMENTED** (LLM providers implemented; image, video, and audio adapters planned).
- **Existing Repository Location:** `packages/ai/src/index.ts`, `apps/api/src/ai/providers/`
- **Required Improvements:** Implement adapters for Replicate (Flux/Runway), ElevenLabs (TTS), and Whisper (STT).
- **Dependent Studios:** Studios 1–17, 20, 22, 23, 26, 27.
- **Dependencies of Its Own:** `@aeo-nexus/config` (API keys).
- **Security Implications:** Secures upstream API credentials; redacts keys from logs and outbound payloads.
- **Priority:** **P0 (Critical)**

#### [AI-002] Multi-Modal Model Catalog & Capability Registry
- **Description:** Centralized metadata catalog indexing supported models, context window limits, token pricing, modality tags, and latency tiers.
- **Status:** **PARTIALLY_IMPLEMENTED** (Text models registered; multi-modal image/video/voice metadata required).
- **Existing Repository Location:** `packages/ai/src/index.ts` (`MODEL_CATALOG`)
- **Required Improvements:** Expand catalog schemas to support pricing per image, pricing per audio minute, and video compute tiers.
- **Dependent Studios:** Studios 1–17, 20.
- **Dependencies of Its Own:** `AI-001`.
- **Security Implications:** Prevents dispatching requests to deprecated, unvetted, or compromised model identifiers.
- **Priority:** **P0 (Critical)**

#### [AI-003] AI Model Router, Circuit Breaker & Fallback Cascade
- **Description:** Dynamic intelligent routing engine directing generation jobs to optimal models based on capability, cost, latency SLAs, and automated circuit-breaker fallback.
- **Status:** **PLANNED** (Basic manual selection exists; automated fallback cascade required).
- **Existing Repository Location:** `apps/api/src/ai/providers/provider.registry.ts`
- **Required Improvements:** Implement exponential backoff retry cascades and consecutive failure circuit breakers.
- **Dependent Studios:** Studios 1–17, 20.
- **Dependencies of Its Own:** `AI-001`, `AI-002`, `INFRA-001` (Redis health state).
- **Security Implications:** Prevents denial-of-service when a primary cloud provider experiences an outage.
- **Priority:** **P1 (High)**

#### [GEN-001] Unified Asynchronous Generation Engine
- **Description:** Universal generation state machine (`QUEUED` -> `VALIDATING` -> `RESERVED` -> `PROCESSING` -> `FINALIZING` -> `COMPLETED`) governing all studio requests.
- **Status:** **PLANNED** (Ad-hoc worker tasks exist; standardized multi-modal state machine required).
- **Existing Repository Location:** `apps/worker/src/processors/`
- **Required Improvements:** Build unified `GenerationJob` Prisma model, unified queue processor, and SSE status streaming endpoint.
- **Dependent Studios:** Studios 1–17, 20, 27.
- **Dependencies of Its Own:** `AI-001`, `BILL-001`, `AST-002`, `INFRA-002`.
- **Security Implications:** Decouples expensive long-running generation from web threads, preventing HTTP connection exhaustion.
- **Priority:** **P0 (Critical)**

---

### 2.3 Financial, Storage & Infrastructure Services

#### [BILL-001] Immutable Double-Entry Credit Ledger
- **Description:** Financial accounting engine managing workspace credit balances, atomic pre-execution reservations, idempotent deductions, and failed-job refunds.
- **Status:** **PLANNED**
- **Existing Repository Location:** None (placeholder route in `apps/customer-web/src/app/billing/`).
- **Required Improvements:** Implement `CreditWallet`, `CreditReservation`, and `CreditLedgerEntry` models and transactional services.
- **Dependent Studios:** Studios 1–17, 20, 27 (all studios consuming billable AI/compute resources).
- **Dependencies of Its Own:** `CORE-002` (Workspace boundary), PostgreSQL row locks.
- **Security Implications:** Prevents concurrent balance overspend attacks and eliminates platform financial leakage.
- **Priority:** **P0 (Critical)**

#### [BILL-002] Usage Metering & Upstream Cost Telemetry
- **Description:** Detailed operational accounting tracking raw token counts, compute duration, model usage, and internal fiat provider costs.
- **Status:** **PARTIALLY_IMPLEMENTED**
- **Existing Repository Location:** `apps/api/src/ai/usage/usage.service.ts` (`AiUsageRecord`)
- **Required Improvements:** Add tracking for image counts, audio seconds, and video generation compute units.
- **Dependent Studios:** All studios consuming AI resources.
- **Dependencies of Its Own:** `AI-001`, PostgreSQL (`AiUsageRecord`).
- **Security Implications:** Enables automated abuse detection and anomaly alerting for runaway generation loops.
- **Priority:** **P1 (High)**

#### [BILL-003] Subscription & Payment Management
- **Description:** Payment gateway integration (Stripe) managing monthly subscription tiers, recurring credit grants, top-up package purchases, and automated invoicing.
- **Status:** **PLANNED**
- **Existing Repository Location:** None.
- **Required Improvements:** Implement Stripe webhook handlers (`customer.subscription.created/updated/deleted`, `checkout.session.completed`).
- **Dependent Studios:** Commercial monetization for all studios.
- **Dependencies of Its Own:** `CORE-002`, `BILL-001`, Stripe API SDK.
- **Security Implications:** Secure webhook signature verification (`stripe-signature`) preventing fraudulent credit deposits.
- **Priority:** **P0 (Critical)**

#### [AST-001] Unified Asset & Media Library
- **Description:** Workspace-scoped digital asset management organizing images, videos, audio clips, documents, and generated code into tagged folder hierarchies.
- **Status:** **PARTIALLY_IMPLEMENTED** (Relational metadata models exist; presigned cloud storage required).
- **Existing Repository Location:** `apps/api/src/assets/`, `apps/customer-web/src/app/assets/`
- **Required Improvements:** Add multi-modal thumbnailing, video poster extraction, and metadata tagging.
- **Dependent Studios:** Studios 2–10, 13–15, 21, 22.
- **Dependencies of Its Own:** `CORE-002`, `AST-002`.
- **Security Implications:** Enforces strict workspace access controls on private user files and generated proprietary assets.
- **Priority:** **P1 (High)**

#### [AST-002] Private Object Storage Service (Cloudflare R2)
- **Description:** Zero-egress S3-compatible cloud object storage integration with time-limited presigned upload and download URLs.
- **Status:** **PLANNED** (Local filesystem storage currently used in development).
- **Existing Repository Location:** `apps/api/src/assets/assets.service.ts`
- **Required Improvements:** Implement `@aws-sdk/client-s3` adapter targeting Cloudflare R2 with tenant prefix enforcement.
- **Dependent Studios:** Studios 2–10, 13–15, 27 (all media-generating studios).
- **Dependencies of Its Own:** `CORE-002`, Cloudflare R2 credentials.
- **Security Implications:** Files are stored under private ACLs; downloads require signed authorization to prevent public URL guessing.
- **Priority:** **P0 (Critical)**

#### [INFRA-001] Redis Cache & Distributed Mutex Engine
- **Description:** High-speed in-memory data store supporting BullMQ queue states, Redlock distributed locking, and distributed rate limiting.
- **Status:** **PARTIALLY_IMPLEMENTED** (ioredis active for BullMQ; Redlock and rate-limiting integration required).
- **Existing Repository Location:** `apps/worker/src/main.ts`, `docker-compose.yml`
- **Required Improvements:** Wire Redis into `RateLimiterGuard` and implement distributed mutex utilities.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** Redis 7 host/container.
- **Security Implications:** Prevents brute-force attacks and race conditions across parallel horizontal API nodes.
- **Priority:** **P0 (Critical)**

#### [INFRA-002] Background Worker Orchestration Engine
- **Description:** Asynchronous worker runtime managing multiple queue priorities, worker concurrency, delayed retries, and graceful process shutdown.
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `apps/worker/`
- **Required Improvements:** Add dead-letter queue persistence table (`FailedJob`) in Prisma.
- **Dependent Studios:** All studios executing asynchronous tasks.
- **Dependencies of Its Own:** `INFRA-001` (Redis), PostgreSQL (Prisma).
- **Security Implications:** Isolates untrusted AI execution and heavy compute away from the public web server process.
- **Priority:** **P0 (Critical)**

---

### 2.4 Agent, Workflow, Knowledge & Integration Services

#### [AI-004] AI Agent & Tool Execution Registry
- **Description:** Agent runtime orchestrating multi-step LLM tool calling, parameter schema validation, sandboxed execution, and human approval checkpoints.
- **Status:** **IMPLEMENTED**
- **Existing Repository Location:** `apps/api/src/ai/orchestration/`, `apps/api/src/ai/tools/`, `apps/api/src/ai/approvals/`
- **Required Improvements:** Support autonomous multi-agent delegation swarms.
- **Dependent Studios:** Studios 1, 11, 12, 16, 17, 18, 22.
- **Dependencies of Its Own:** `AI-001`, `CORE-002`.
- **Security Implications:** Restricts agent tool capabilities; high-impact mutations require human-in-the-loop authorization.
- **Priority:** **P1 (High)**

#### [WF-001] Workflow Automation Engine
- **Description:** Directed acyclic graph (DAG) runner orchestrating chained multi-step pipelines across research, planning, content generation, and publishing.
- **Status:** **PARTIALLY_IMPLEMENTED** (Core runner exists in package; visual trigger editor required).
- **Existing Repository Location:** `packages/workflow-engine/`
- **Required Improvements:** Integrate BullMQ workflow job orchestrator and visual canvas UI.
- **Dependent Studios:** Studios 11, 12, 14, 15, 18, 22.
- **Dependencies of Its Own:** `INFRA-002`, `AI-004`.
- **Security Implications:** Validates step execution bounds and prevents infinite workflow loops.
- **Priority:** **P1 (High)**

#### [KNW-001] Search & Knowledge Retrieval (RAG)
- **Description:** Knowledge base management indexing structured business context, reference documents, and website content for retrieval-augmented generation.
- **Status:** **PARTIALLY_IMPLEMENTED** (Document models exist; vector embeddings and similarity search required).
- **Existing Repository Location:** `apps/api/src/knowledge/`
- **Required Improvements:** Implement vector chunking and pgvector embeddings integration.
- **Dependent Studios:** Studios 1, 5, 7, 9, 11, 12, 16, 17, 22.
- **Dependencies of Its Own:** `AI-001` (Embeddings), `AST-001`, PostgreSQL (`KnowledgeDocument`).
- **Security Implications:** Strict tenant isolation: knowledge queries must never leak embeddings across workspace boundaries.
- **Priority:** **P1 (High)**

#### [COM-001] Multi-Channel Notification Service
- **Description:** Broadcasts workspace alerts, task completion updates, credit warnings, and system announcements via in-app toast, real-time events, and email.
- **Status:** **PARTIALLY_IMPLEMENTED** (In-app notifications and SendGrid email adapter exist).
- **Existing Repository Location:** `apps/api/src/notifications/`, `apps/api/src/email/`
- **Required Improvements:** Web push notifications and Slack webhook dispatch.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** `CORE-002`, SendGrid API SDK.
- **Security Implications:** Rate-limit outgoing email dispatch to prevent transactional email spam or spoofing.
- **Priority:** **P2 (Medium)**

#### [INT-001] Third-Party Integrations & OAuth Hub
- **Description:** Manages external third-party service connections, OAuth2 authorization exchanges, and token refreshes (e.g. Google Drive, Slack, Shopify, HubSpot).
- **Status:** **PLANNED**
- **Existing Repository Location:** `apps/customer-web/src/app/integrations/` (placeholder)
- **Required Improvements:** Build unified OAuth token encryption vault and connection lifecycle service.
- **Dependent Studios:** Studios 14, 15, 18, 20, 23, 25, 28.
- **Dependencies of Its Own:** `CORE-002`, AES-256-GCM token encryption.
- **Security Implications:** Third-party OAuth refresh tokens must be encrypted at rest; tokens must never be exposed to frontend code.
- **Priority:** **P2 (Medium)**

#### [DEV-001] API Key & Developer Access Platform
- **Description:** Enables programmatic access to platform APIs for developer workspaces, featuring scoped API keys, usage limits, and webhook event subscriptions.
- **Status:** **PARTIALLY_IMPLEMENTED** (OpenAPI Swagger docs and client SDK exist; key management console planned).
- **Existing Repository Location:** `packages/api-client/`, `packages/contracts/`, `apps/api/src/main.ts`
- **Required Improvements:** Implement hashed API key verification guard and webhook delivery worker.
- **Dependent Studios:** Studio 20 (Developer Studio), Studio 28 (Integration & API).
- **Dependencies of Its Own:** `CORE-001`, `CORE-002`, `INFRA-001`.
- **Security Implications:** API keys must be hashed using SHA-256 upon creation; full plaintext keys must only be shown once.
- **Priority:** **P2 (Medium)**

#### [SEC-002] Centralized Audit Logging Service
- **Description:** Immutable security event journal recording authentication events, MFA verifications, role updates, high-impact agent tool approvals, and billing settlements.
- **Status:** **PARTIALLY_IMPLEMENTED** (Session and approval logs exist; unified audit table planned).
- **Existing Repository Location:** `apps/api/src/auth/`, `apps/api/src/ai/approvals/`
- **Required Improvements:** Build centralized `AuditLog` Prisma model and audit query endpoint for enterprise admins.
- **Dependent Studios:** All 28 Studios.
- **Dependencies of Its Own:** `CORE-001`, `CORE-002`, PostgreSQL.
- **Security Implications:** Audit records must be append-only with strict immutability.
- **Priority:** **P1 (High)**

#### [OPS-001] Monitoring, Telemetry & Observability
- **Description:** System health monitoring, error tracking, API performance telemetry, and queue latency metrics.
- **Status:** **PARTIALLY_IMPLEMENTED** (Terminus health checks active; Sentry and Prometheus export planned).
- **Existing Repository Location:** `apps/api/src/health/`
- **Required Improvements:** Integrate Sentry error monitoring and Prometheus metrics middleware.
- **Dependent Studios:** Platform operational oversight.
- **Dependencies of Its Own:** NestJS Terminus.
- **Security Implications:** Telemetry data must never log sensitive customer prompts, API secrets, or PII.
- **Priority:** **P1 (High)**

#### [GOV-001] Administrative Governance & Platform Inspection
- **Description:** Internal platform management console allowing authorized superadmins to inspect system health, manage tenant quotas, and manage platform security.
- **Status:** **PARTIALLY_IMPLEMENTED** (Superadmin portal shell and platform RBAC guards exist).
- **Existing Repository Location:** `apps/superadmin-web/`, `apps/api/src/auth/guards/platform-role.guard.ts`
- **Required Improvements:** Complete tenant quota override and platform financial reconciliation views.
- **Dependent Studios:** Platform-wide oversight.
- **Dependencies of Its Own:** `CORE-003`, `SEC-001`.
- **Security Implications:** Strictly restricted to `PLATFORM_SUPER_ADMIN` with mandatory MFA enforcement.
- **Priority:** **P1 (High)**
