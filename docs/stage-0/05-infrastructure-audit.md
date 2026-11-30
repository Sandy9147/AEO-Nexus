# AEO Nexus — Infrastructure & Operational Audit (Stage 0.1)

**Audit Date:** 2026-11-30  
**Target Repository:** `Sandy9147/AEO-Nexus`  
**Purpose:** Evaluate hosting infrastructure, database connectivity, asynchronous processing, containerization, deployment pipelines, and multi-cloud portability.

---

## 1. Hosting & Deployment Portability Assessment

A core architecture objective for AEO Nexus is cloud portability without vendor lock-in. The platform can operate effectively across two primary deployment tiers:

### 1.1 Tier 1: Hostinger VPS / Bare-Metal Linux Host (Cost-Optimized Production)
- **Feasibility:** **EXCELLENT / RECOMMENDED FOR INITIAL PRODUCTION**.
- **Architecture:**
  - Ubuntu 22.04 / 24.04 LTS VPS (4–8 vCPU, 16–32 GB RAM, NVMe storage).
  - Reverse proxy: Nginx or Caddy with automated Let's Encrypt SSL.
  - Process management: Docker Compose or PM2 orchestrating NestJS API (`4000`), Next.js Web applications (`3000-3004`), and BullMQ background worker.
  - Redis: Local Docker Redis container with AOF persistence.
  - Database: External managed Neon Serverless PostgreSQL.
- **Cost Profile:** Approximately $15–$35/month total infrastructure cost during MVP and initial scale.

### 1.2 Tier 2: AWS / Multi-Region Cloud (Enterprise Scaled Production)
- **Feasibility:** **HIGH / SEAMLESS MIGRATION PATH**.
- **Architecture:**
  - Amazon ECS (Fargate) or EKS running containerized API and Web tasks.
  - Amazon ElastiCache for Redis (high availability, automated failover).
  - Amazon S3 + CloudFront for global static media and asset storage.
  - AWS Secrets Manager for zero-downtime key rotation.
  - Amazon Route 53 for DNS and health-check failover.
- **Cost Profile:** $250–$1,200+/month.
- **Migration Verdict:** Do not migrate prematurely to AWS until tenant volume or compliance requirements mandate it. The current codebase is already 100% container-ready and cloud-agnostic.

---

## 2. Database Infrastructure (Neon Serverless PostgreSQL)

- **Provider:** Neon Serverless PostgreSQL (AWS us-east-2 region).
- **Configuration:**
  - `DATABASE_URL`: Connection pooled endpoint via PgBouncer (`ep-empty-hat-bdromxq2-pooler.c-8.us-east-2.aws.neon.tech:5432`) with `sslmode=require&channel_binding=require`.
  - `DIRECT_URL`: Direct unpooled endpoint (`ep-empty-hat-bdromxq2.c-8.us-east-2.aws.neon.tech:5432`) used for schema migrations and DDL statements.
- **Observed Behavior:**
  - Runtime and migration connections tested and verified **PASS** via `node scripts/test-neon-connection.js`.
  - Cold starts: Neon scales compute endpoints to zero when idle to minimize costs. The initial connection after an idle period takes 2–4 seconds to wake up the compute branch.
  - **Operational Recommendation:** In production, configure Neon minimum compute scale to `0.25 CU` (non-zero) or configure a lightweight synthetic health check ping (`GET /health/db` every 4 minutes) to maintain warm pool connections.

---

## 3. Background Jobs, Queues & Redis

- **Queue Framework:** BullMQ (`v5.34.4`) with `ioredis`.
- **Worker Process:** `apps/worker`
- **Active Processors:**
  - `ai-run.processor.ts`: Asynchronous agent completions and tool executions.
  - `discover-research.processor.ts`: Background market research and competitive scoring.
  - `plan-generation.processor.ts`: Multi-stage strategic roadmap generation.
  - `website-generation.processor.ts`: AI website scaffold and page generation.
  - `health.processor.ts`: Worker heartbeat and queue latency monitoring.
- **Identified Bottlenecks:**
  - If Redis is unavailable, the API falls back to synchronous execution or fails queue dispatch.
  - Workers currently lack dead-letter queue (DLQ) retention tables in the relational database.
  - **Operational Recommendation:** Introduce Redis health guard and a persisted `FailedJob` table in Prisma for automated job replay.

---

## 4. Object Storage & Asset Management

- **Current Implementation:** Local disk storage via `apps/api/src/assets`.
- **Production Risks:**
  - Local disk storage will fail when running in ephemeral containers (Docker / ECS / Kubernetes) where instances restart or scale horizontally.
  - Large media files (videos, high-res images) will consume host disk space rapidly.
- **Required Remediation:**
  - Implement an S3-compatible storage driver supporting **Cloudflare R2** (zero egress fees) or **AWS S3**.
  - Direct client uploads via presigned PUT URLs to avoid routing multi-megabyte payloads through the NestJS API server.

---

## 5. Docker & Containerization Audit

- **Root Configuration:** `docker-compose.yml`
- **Services Defined:**
  - `redis`: Redis 7 Alpine on port `6379`.
  - `postgres` (optional local fallback): PostgreSQL 16 Alpine on port `5432`.
- **Recommendations for Production:**
  - Add production multi-stage `Dockerfile` definitions for `apps/api`, `apps/worker`, and Next.js web applications using the Node 20/22 alpine slim image.
  - Leverage Turborepo's `turbo prune` command to generate minimal build contexts for each container.

---

## 6. Monitoring, Logging & Disaster Recovery

- **Health Checks:** Terminus health checks implemented at `apps/api/src/health` (`/health/live`, `/health/ready`, `/health/db`).
- **Audit Logging:** System actions, MFA verifications, and agent approvals recorded in database tables (`Session`, `AiApprovalRequest`, `AiUsageRecord`).
- **Disaster Recovery Strategy:**
  - Database: Neon point-in-time recovery (PITR) allows rolling back to any second in the past 7–30 days.
  - Encryption Keys: MFA encryption keys and peppers must be backed up securely in an external vault (offline passbolt / 1Password / AWS KMS). Loss of keys renders TOTP secrets unrecoverable.
