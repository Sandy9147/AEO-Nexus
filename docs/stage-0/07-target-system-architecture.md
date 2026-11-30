# AEO Nexus — Target System Architecture Blueprint (Stage 0.2)

**Document Reference:** `docs/stage-0/07-target-system-architecture.md`  
**Author:** Principal Software Architect & AI Platform Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** High-level System Architecture, Shared Platform Services, Modular Monolith Boundaries, and Scalability Trajectory.

---

## 1. Current Architecture Baseline & Gap Analysis

Based on the Stage 0.1 audit, the current repository implements a modern TypeScript monorepo with clean separation between client portals, backend API, worker processing, and domain packages.

### 1.1 Component Status Classification

| Architecture Component | Current State | Repository Evidence | Classification |
| :--- | :--- | :--- | :--- |
| **Monorepo Structure** | pnpm workspace + Turborepo | `pnpm-workspace.yaml`, `turbo.json` | **IMPLEMENTED** |
| **Client Portals** | Next.js 14 App Router (5 portals) | `apps/*-web` | **IMPLEMENTED** (Customer/Public complete; Agency/Admin shells) |
| **Mobile Application** | Flutter 3.x with Riverpod & GoRouter | `apps/mobile` | **IMPLEMENTED** |
| **Backend REST API** | NestJS 10 with Express & Swagger | `apps/api` | **IMPLEMENTED** |
| **Identity & Hardened MFA**| AES-256-GCM, UUID challenges, step-up | `apps/api/src/auth` | **IMPLEMENTED** |
| **Workspace Multi-Tenancy**| `Workspace`, `WorkspaceMembership`, RBAC | `apps/api/src/workspaces` | **IMPLEMENTED** |
| **Relational Data Access** | PostgreSQL 16 on Neon via Prisma ORM | `apps/api/prisma/schema.prisma` | **IMPLEMENTED** |
| **Background Job Engine** | BullMQ + ioredis with typed processors | `apps/worker` | **IMPLEMENTED** |
| **AI Abstraction Foundation**| Multi-provider LLM interface, catalog | `packages/ai`, `apps/api/src/ai` | **PARTIALLY IMPLEMENTED** |
| **Tool Execution & Approvals**| Human-in-loop approval guard, registry | `apps/api/src/ai/approvals` | **PARTIALLY IMPLEMENTED** |
| **Multi-Step Workflows** | Directed acyclic graph (DAG) runner | `packages/workflow-engine` | **PARTIALLY IMPLEMENTED** |
| **Unified Generation Engine**| Asynchronous job lifecycle across 28 studios | None (ad-hoc worker processors) | **PLANNED** |
| **Credit Ledger & Billing**| Database models for wallets, packages, limits| None (placeholder `/billing` route) | **PLANNED** |
| **Private Object Storage** | S3 / Cloudflare R2 presigned URLs | None (local disk upload currently) | **PLANNED** |
| **Distributed Rate Limiting**| Redis-backed token bucket across nodes | None (in-memory map currently) | **PLANNED** |
| **Microservices Mesh** | Independent network services | Not implemented (single NestJS API) | **NOT FOUND / NOT RECOMMENDED** |

---

## 2. Target Architectural Pattern: The Modular Monolith

### 2.1 The Case for a Modular Monolith over Microservices
For AEO Nexus's current scale (100–1,000 customers, 20–100 concurrent users), premature decomposition into microservices introduces severe penalties:
1. **Operational Complexity:** Managing dozens of deployments, distributed network tracing, service meshes, and cross-service migrations.
2. **Data Consistency Risks:** Multi-tenant workspace operations spanning billing, generation, and assets would require distributed two-phase commits (2PC) or complex saga patterns.
3. **Infrastructure Cost:** Overhead of multiple container runtimes, inter-service network transit fees, and duplicate database connection pools.

**Architectural Decision:** Retain and enforce a **Modular Monolith** within `apps/api`. Distinct domain boundaries are strictly maintained through TypeScript module encapsulation, NestJS dependency injection, and clean DTO contracts. Only long-running, CPU/IO-heavy workloads are decoupled into `apps/worker` via asynchronous queues.

```mermaid
graph TD
    subgraph Clients ["Client Layer"]
        C1["Customer Web (3001)"]
        C2["Agency Web (3002)"]
        C3["Admin / Superadmin (3003/3004)"]
        C4["Public Web (3000)"]
        C5["Mobile App (Flutter)"]
    end

    subgraph Gateway ["Edge & Ingress (Cloudflare)"]
        CF["Cloudflare Edge CDN / WAF / SSL"]
    end

    subgraph CoreBackend ["Modular Monolith (NestJS API - Port 4000)"]
        IAM["1. Identity & Access"]
        WS["2. Workspace & Tenancy"]
        GEN["3. Unified Generation Engine"]
        CRED["4. Credit Ledger & Billing"]
        AIR["5. AI Provider & Model Router"]
        AST["6. Unified Asset & Storage"]
        WF["7. Workflow & Agent Engine"]
        NOTIF["8. Notification & Comms"]
    end

    subgraph AsyncWorker ["Asynchronous Processing (apps/worker)"]
        W1["AI Generation Worker"]
        W2["Media Transcoding Worker"]
        W3["Research & Scraping Worker"]
        W4["Website Building Worker"]
    end

    subgraph DataPlane ["Persistence & Storage Tier"]
        DB[("Neon Serverless PostgreSQL\n(PgBouncer Connection Pooling)")]
        REDIS[("Redis 7 (AOF Persistence)\nQueues, Cache, Locks")]
        R2[("Cloudflare R2\nPrivate Object Storage")]
    end

    Clients --> Gateway
    Gateway --> CoreBackend
    CoreBackend --> DB
    CoreBackend --> REDIS
    CoreBackend --> R2
    REDIS --> AsyncWorker
    AsyncWorker --> DB
    AsyncWorker --> R2
```

---

## 3. The 15 Shared Platform Services

To support all 28 current and future studios without duplicating backend infrastructure, the platform establishes 15 core shared services:

### 3.1 Service Inventory & Responsibilities

| # | Service Name | Module Location | Data Ownership | Primary Responsibility |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Identity & Access Management (IAM)** | `auth/` | `User`, `Session`, `MfaChallenge` | User authentication, session tokens, hardened TOTP MFA, step-up recovery, password hashing. |
| **2** | **Workspace & Tenancy** | `workspaces/`, `business/` | `Workspace`, `WorkspaceMembership`, `BusinessProfile` | Tenant provisioning, RBAC enforcement, workspace telemetry, onboarding context. |
| **3** | **AI Provider & Model Registry** | `ai/providers/` | Static catalog + `AiModelConfig` | Up-to-date registry of supported LLMs, image, video, and audio models, pricing, and limits. |
| **4** | **AI Model Router & Fallback** | `ai/routing/` | None (stateless routing engine) | Dynamic model selection based on cost, latency, capability tags, and automated retry fallback. |
| **5** | **Unified Generation Engine** | `generation/` | `GenerationJob`, `JobStep` | Universal state machine governing multi-modal job validation, queuing, execution, and delivery. |
| **6** | **Credit Reservation & Ledger** | `billing/` | `CreditWallet`, `CreditLedger`, `Subscription` | Atomic double-entry credit accounting, reservation locking, settlement, and Stripe webhooks. |
| **7** | **Usage Metering** | `ai/usage/` | `AiUsageRecord` | Fine-grained telemetry tracking input/output tokens, compute seconds, and internal provider costs. |
| **8** | **Unified Asset & Storage** | `assets/` | `Asset`, `AssetFolder` | Private object storage, signed URL generation, MIME validation, thumbnailing, and tenant isolation. |
| **9** | **Background Job Orchestration**| `jobs/` + `apps/worker` | BullMQ Redis state + `FailedJob` | Asynchronous queue dispatch, priority scheduling, exponential backoff, and dead-letter recovery. |
| **10**| **Agent & Tool Execution** | `ai/tools/`, `ai/approvals/` | `AiAgent`, `AiApprovalRequest` | Sandboxed tool calling, human-in-the-loop permission enforcement, and execution logging. |
| **11**| **Workflow Automation** | `workflow/` | `WorkflowDefinition`, `WorkflowExecution` | DAG pipeline execution connecting research, strategy, content generation, and website publishing. |
| **12**| **Notification Service** | `notifications/`, `email/` | `Notification`, `NotificationPreference` | Multi-channel messaging (in-app toast, real-time web alerts, transactional email via SendGrid). |
| **13**| **Integration & API Platform** | `integrations/`, `catalog/` | `IntegrationKey`, `WebhookSubscription` | Developer API key management, rate limits, outgoing webhooks, and third-party SaaS connectors. |
| **14**| **Administration & Governance** | `admin/` | `AuditLog`, `PlatformOverride` | Superadmin tenant inspection, global system health, quota overrides, and platform security tools. |
| **15**| **Audit Logging & Observability**| `observability/` | Structured JSON logs, traces | Request correlation IDs, security event tracking, performance tracing, and Prometheus metrics. |

---

## 4. Internal and Event-Driven Communication

### 4.1 Synchronous Communication (In-Process)
- Direct TypeScript method invocation across NestJS services via Dependency Injection.
- Zero network hop overhead for core transaction boundaries (e.g., verifying workspace permissions during request execution).
- Strong compile-time interface enforcement via `@aeo-nexus/contracts`.

### 4.2 Asynchronous Event-Driven Communication
- **Job Queues:** BullMQ queues powered by Redis for discrete, decoupled tasks:
  - `generation.text` (LLM completions, agent runs)
  - `generation.media` (High-latency image, audio, and video synthesis)
  - `system.maintenance` (Nightly credit expiration, telemetry rollups, temporary asset cleanup)
- **Application Events:** NestJS `EventEmitter2` for intra-monolith decoupled notifications (e.g., `user.registered` triggers `welcome.email` and `onboarding.workspace_init` without circular dependencies).

---

## 5. Future Microservice Extraction Candidates

While the modular monolith is optimal for the current baseline and immediate growth phases, clear candidate boundaries are designed for seamless extraction if specific scaling bottlenecks arise:

1. **Media Transcoding & Heavy Generation Worker:** If video repurposing and batch image generation require dedicated GPU nodes or independent autoscaling, `apps/worker` can scale horizontally on dedicated compute without altering the API monolith.
2. **Customer Website Edge Renderer:** If generated user websites require global multi-region SSR with sub-50ms latency, the static website hosting engine can be decoupled onto Cloudflare Workers or AWS Lambda@Edge.
3. **Public API & Webhook Ingestion Engine:** If external API traffic spikes dramatically, a lightweight Go or Fastify proxy can ingest incoming webhooks and rate-limit public API keys prior to the core database.
