# AEO Nexus — Architecture Decision Records (Stage 0.2)

**Document Reference:** `docs/stage-0/14-architecture-decision-records.md`  
**Author:** Principal Software Architect & Lead Cloud Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Explicit Decision Records Governing Monolith Topology, Hosting, Storage, Queuing, Billing, AI Routing, and Data Persistence.

---

## ADR-01: Modular Monolith vs. Microservices Architecture

- **Status:** **APPROVED**
- **Context:** The product vision encompasses 28 distinct functional studios across AI generation, marketing, website building, and business operations. We must choose between a distributed microservices mesh and an in-process modular monolith.
- **Options Considered:**
  1. Distributed Microservices (independent services for auth, billing, AI, websites, etc.).
  2. Modular Monolith in NestJS with decoupled asynchronous worker processes.
- **Decision & Recommendation:** Adopt the **Modular Monolith** pattern within `apps/api`, complemented by `apps/worker` for background asynchronous processing.
- **Advantages:**
  - Zero inter-service network latency for transactional workspace operations.
  - ACID transactions across billing, user permissions, and generation states without distributed sagas.
  - Single deployment pipeline, shared DTO contracts (`@aeo-nexus/contracts`), and low operational overhead.
- **Disadvantages:** Shared memory space and CPU contention if CPU-heavy tasks are accidentally run on the web server thread (mitigated by delegating all generation tasks to `apps/worker`).
- **Risks:** Code coupling over time. Mitigated by strict NestJS module boundaries and private service exports.
- **Revisit Conditions:** When a single domain component (e.g., video rendering or public website SSR) requires independent autoscaling to thousands of concurrent containers.

---

## ADR-02: Hostinger VPS vs. AWS for Initial Commercial Production

- **Status:** **APPROVED**
- **Context:** Determine the production hosting environment for initial commercial rollout (100–1,000 customers).
- **Options Considered:**
  1. Full AWS Native (ECS Fargate, ALB, RDS, ElastiCache, S3, CloudFront).
  2. Hostinger KVM VPS running Docker Compose + Managed Serverless Data Tier (Neon + Cloudflare R2).
  3. PaaS (Vercel + Render + Heroku).
- **Decision & Recommendation:** Adopt the **Pragmatic Hybrid Model**: Hostinger KVM VPS for stateless compute, paired with managed Neon PostgreSQL and Cloudflare R2 / WAF.
- **Advantages:**
  - Fixed hosting overhead of ~$25–$65/month vs ~$350–$800+/month on AWS.
  - Complete compute portability: all applications run in standard Docker containers.
  - No vendor lock-in.
- **Disadvantages:** Single compute node in initial production requires manual vertical scaling if concurrent user count exceeds 500.
- **Risks:** Hostinger hardware disruption. Mitigated by automated container images and off-site database/storage persistence.
- **Revisit Conditions:** When platform annual recurring revenue (ARR) justifies dedicated DevOps engineering, or enterprise customers mandate AWS SOC-2 compliance hosting.

---

## ADR-03: Neon Serverless PostgreSQL vs. Self-Managed PostgreSQL

- **Status:** **APPROVED**
- **Context:** Relational database hosting strategy for multi-tenant data storage.
- **Options Considered:**
  1. Self-managed PostgreSQL running inside a Docker container on the VPS disk.
  2. Neon Serverless PostgreSQL with PgBouncer connection pooling.
  3. AWS RDS PostgreSQL Multi-AZ.
- **Decision & Recommendation:** Utilize **Neon Serverless PostgreSQL** with connection pooling enabled.
- **Advantages:**
  - Automated point-in-time recovery (PITR) backups up to 30 days.
  - Elastic autoscaling compute units (CUs) without manual database resizing.
  - Built-in PgBouncer pooler solves connection exhaustion across API and worker instances.
  - Instant database branching for development and staging environments.
- **Disadvantages:** Serverless cold starts if compute scales to zero during idle periods.
- **Risks:** Network latency between Hostinger compute and Neon AWS region. Mitigated by co-locating VPS in US East region.
- **Revisit Conditions:** If Neon pricing exceeds self-managed managed clusters at massive multi-terabyte storage volumes.

---

## ADR-04: Cloudflare R2 vs. AWS S3 for Asset & Media Storage

- **Status:** **APPROVED**
- **Context:** Selecting an object storage backend to replace local filesystem storage in `apps/api/src/assets`.
- **Options Considered:**
  1. AWS S3 Standard.
  2. Cloudflare R2.
  3. Retaining local host filesystem storage.
- **Decision & Recommendation:** Implement **Cloudflare R2** with direct client presigned URLs.
- **Advantages:**
  - **Zero egress bandwidth fees**, saving thousands of dollars as media asset downloads scale.
  - S3-compatible API: integrates seamlessly using the standard AWS S3 JavaScript SDK.
  - Native integration with Cloudflare edge caching and CDN distribution.
- **Disadvantages:** Lacks some niche AWS IAM bucket policy granularities (not required for our tenant prefix architecture).
- **Risks:** Third-party dependency on Cloudflare infrastructure.
- **Revisit Conditions:** Never for raw media egress; R2's economic advantage in multi-modal media delivery is overwhelming.

---

## ADR-05: BullMQ + Redis vs. Managed Cloud Queues (AWS SQS)

- **Status:** **APPROVED**
- **Context:** Asynchronous background job processing for long-running AI generation, scraping, and strategy pipelines.
- **Options Considered:**
  1. BullMQ with Redis 7.
  2. AWS SQS + SNS.
  3. RabbitMQ.
- **Decision & Recommendation:** Maintain **BullMQ with Redis 7** (with append-only file persistence enabled).
- **Advantages:**
  - High throughput, low latency (sub-millisecond job enqueue).
  - Native support for job progress reporting, priority queues, parent-child job workflows, and delayed retries.
  - Zero cloud vendor lock-in. Runs identically in local development and production.
- **Disadvantages:** Requires maintaining Redis state and memory monitoring.
- **Risks:** Memory exhaustion during massive job spikes. Mitigated by Redis eviction policies and job completion pruning.
- **Revisit Conditions:** If background queue volume exceeds 500,000 jobs per day across multiple independent geographic worker pools.

---

## ADR-06: External AI Cloud APIs vs. Self-Hosted GPU Inference

- **Status:** **APPROVED**
- **Context:** Sourcing multi-modal AI intelligence across text, image, video, and audio generation.
- **Options Considered:**
  1. Consuming managed external AI APIs (Google Gemini, OpenAI, Anthropic, Replicate, ElevenLabs).
  2. Renting dedicated cloud GPUs (e.g., RunPod, Lambda Labs) to self-host open-source models (Llama 3, Stable Diffusion, Whisper).
- **Decision & Recommendation:** Standardize on **External AI Cloud APIs** via specialized provider adapters.
- **Advantages:**
  - Zero upfront capital expenditure on expensive GPU clusters ($500–$2,000+/mo per GPU).
  - Access to state-of-the-art flagship reasoning models (Claude 3.5 Sonnet, GPT-4o, Gemini 1.5 Pro) that cannot be self-hosted economically.
  - Elastic autoscaling handled entirely by cloud provider infrastructure.
- **Disadvantages:** Variable operational cost per request; subject to upstream provider rate limits and policy changes.
- **Risks:** Upstream provider outages. Mitigated by automated multi-provider fallback routing.
- **Revisit Conditions:** When high-volume routine tasks (e.g., embedding generation or transcription) reach cost thresholds where a dedicated self-hosted open-source inference endpoint delivers measurable net savings.

---

## ADR-07: Centralized Immutable Double-Entry Credit Ledger

- **Status:** **APPROVED**
- **Context:** Preventing financial leakage, overspend attacks, and billing reconciliation errors across 28 studios.
- **Options Considered:**
  1. Direct in-place integer balance mutations on the `Workspace` or `User` table.
  2. Immutable double-entry transaction ledger with pre-execution reservation locks.
- **Decision & Recommendation:** Implement an **Immutable Double-Entry Credit Ledger** (`CreditWallet`, `CreditReservation`, `CreditLedgerEntry`).
- **Advantages:**
  - Eliminates concurrent overspending via row-level locks and atomic reservations.
  - Provides a complete, auditable financial journal for every credit addition, reservation, settlement, and refund.
  - Idempotent execution protects against network retries and duplicate deductions.
- **Disadvantages:** Additional database writes per generation job.
- **Risks:** Table growth over millions of transactions. Mitigated by quarterly partition archiving.
- **Revisit Conditions:** None; double-entry accounting is the non-negotiable enterprise standard for SaaS financial systems.

---

## ADR-08: Unified Multi-Modal Generation Engine & State Machine

- **Status:** **APPROVED**
- **Context:** Standardizing generation lifecycle across all 28 studios.
- **Options Considered:**
  1. Custom ad-hoc endpoints and workers implemented independently per studio.
  2. A single unified generation state machine (`QUEUED` -> `VALIDATING` -> `RESERVED` -> `PROCESSING` -> `FINALIZING` -> `COMPLETED`).
- **Decision & Recommendation:** Mandate a **Unified Generation Engine** across all studio endpoints.
- **Advantages:**
  - Standardized error handling, credit reservation, progress polling, and asset delivery.
  - Any new studio (e.g. AI Video, AI Voice, AI Book Publishing) reuses the existing queue, ledger, and storage infrastructure with zero boilerplate.
  - Centralized audit logging and prompt injection safeguards.
- **Disadvantages:** Requires strict adherence to common DTO contracts across diverse modalities.
- **Risks:** Schema rigidity. Mitigated by flexible polymorphic payload envelopes (`options: Record<string, unknown>`).
- **Revisit Conditions:** None; unified engine architecture ensures clean scalability across the complete 28-studio vision.

---

## ADR-09: Single-Region Primary with Edge CDN vs. Multi-Region Active-Active Database

- **Status:** **APPROVED**
- **Context:** Determining geographic database distribution for global users.
- **Options Considered:**
  1. Single-region primary database in US East with global Cloudflare edge caching.
  2. Multi-region active-active distributed database (e.g. CockroachDB, Spanner, AWS Aurora Global).
- **Decision & Recommendation:** Deploy a **Single-Region Primary Database in US East** paired with global edge caching and routing via Cloudflare.
- **Advantages:**
  - Eliminates multi-master conflict resolution, replication lag, and distributed transaction locks.
  - Minimizes database hosting costs by 70–85%.
  - Static frontend assets and cached media load in <25ms globally via Cloudflare edge.
- **Disadvantages:** Transatlantic API mutation latency of ~80–120ms for European and Asian users (completely acceptable for human-facing business SaaS workflows).
- **Risks:** Regional AWS US East outage. Mitigated by Neon's automated availability zone failover and PITR backups.
- **Revisit Conditions:** When global user density in Europe or Asia exceeds 10,000 active enterprises requiring local data residency compliance.
