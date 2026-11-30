# AEO Nexus — Storage, Database & Queue Architecture (Stage 0.2)

**Document Reference:** `docs/stage-0/10-storage-database-and-queue-architecture.md`  
**Author:** Cloud Infrastructure Architect & Principal Database Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Cloudflare R2 vs AWS S3 Object Storage, Neon PostgreSQL Connection Pooling, BullMQ / Redis Queue Infrastructure, and Lifecycle Policies.

---

## 1. Private Object Storage Architecture

### 1.1 Provider Evaluation: Cloudflare R2 vs. AWS S3

| Evaluation Criteria | Cloudflare R2 | AWS S3 (Standard) | Architectural Assessment |
| :--- | :--- | :--- | :--- |
| **Storage Cost** | ~$0.015 / GB-month | ~$0.023 / GB-month | R2 is ~35% cheaper on raw storage. |
| **Egress (Download) Fees** | **$0.00 / GB (ZERO egress fees)** | **~$0.09 / GB** | **Decisive factor.** High-resolution image/video delivery on S3 incurs crippling egress charges at scale. |
| **S3 API Compatibility** | Fully compatible S3 API | Native standard | Zero code change to swap AWS S3 SDK for R2 endpoints. |
| **Global CDN Integration** | Native Cloudflare global network | Requires AWS CloudFront configuration | Low-latency edge distribution without complex CDN setup. |
| **Presigned URL Support** | Standard AWS SDK presigned URLs | Native standard | Identical client upload/download workflows. |

**Architectural Decision:** Deploy **Cloudflare R2** as the primary object storage engine for all workspace media, generated assets, knowledge base documents, and website assets. Local filesystem storage remains strictly for local development offline fallbacks.

### 1.2 Storage Prefix Hierarchy & Multi-Tenant Isolation
All buckets enforce a strict tenant prefix pattern to guarantee zero cross-workspace data leakage:
```
r2://aeo-nexus-production/
  workspaces/{workspaceId}/
    assets/{assetId}/{filename}
    thumbnails/{assetId}_thumb.webp
    knowledge/{documentId}/{filename}
    websites/{websiteId}/builds/{buildId}/...
    exports/{exportId}.zip
```

### 1.3 Presigned Upload & Download Workflows
1. **Direct-to-Object Upload:** The client application requests an upload authorization via `POST /api/v1/assets/presign-upload`. The NestJS API verifies tenant permissions, file size limits (e.g. 50MB for images, 500MB for video), and authorized MIME types, then returns a time-limited (15-minute) signed `PUT` URL. The client streams the file directly to R2, entirely bypassing API server memory and bandwidth.
2. **Private Signed Delivery:** All media is stored with private ACLs. When a user views an asset, the API issues a time-limited signed `GET` URL (e.g. valid for 60 minutes) or proxies through a Cloudflare edge worker validating JWT session cookies.

---

## 2. Database Architecture (Neon PostgreSQL + Prisma ORM)

### 2.1 Connection Architecture (Pooled vs. Direct)
The repository leverages Neon Serverless PostgreSQL with dual connection string architecture:

```mermaid
graph TD
    subgraph AppInstances ["API & Worker Nodes"]
        API1["NestJS API (Node 1)"]
        API2["NestJS API (Node 2)"]
        WRK["BullMQ Worker Node"]
    end

    subgraph NeonCloud ["Neon Serverless Infrastructure (AWS us-east-2)"]
        PGB["PgBouncer Connection Pooler\n(Port 5432 - DATABASE_URL)"]
        DIRECT["Direct PostgreSQL Compute Node\n(Port 5432 - DIRECT_URL)"]
        STORAGE[("Neon Multi-Tenant Storage Engine\n(Automated Page Level Scaling)")]
    end

    API1 & API2 & WRK -->|Transactional Queries| PGB
    PGB --> DIRECT
    DIRECT --> STORAGE

    CLI["Prisma CLI / Migrations\n(npm run db:migrate)"] -->|DDL & Schema Locks| DIRECT
```

- **Pooled Endpoint (`DATABASE_URL`):** Utilized by all application runtime instances (`apps/api` and `apps/worker`). PgBouncer multiplexes hundreds of concurrent client connections over a compact pool of physical PostgreSQL connections, preventing connection exhaustion.
- **Direct Endpoint (`DIRECT_URL`):** Utilized exclusively by Prisma CLI migration commands (`prisma migrate dev`, `prisma migrate deploy`). Direct TCP connection is mandatory because PgBouncer transaction-mode pooling blocks advisory locks and session-level DDL locks required during schema updates.

### 2.2 Cold Start Mitigation & Connection Resilience
- **Neon Idle Scaling:** Neon scales compute to zero after 5 minutes of inactivity on free/hobby tiers.
- **Mitigation Strategy:**
  1. In production, maintain minimum compute allocation at `0.25 Compute Units (CU)` (prevents complete scale-to-zero).
  2. Implement a lightweight synthetic heartbeat probe (`GET /health/db`) running every 4 minutes from the background worker.
  3. Configure Prisma client with automated connection retry parameters (`connection_limit=20&pool_timeout=30`).

---

## 3. Queue Architecture (BullMQ + Redis)

### 3.1 Dedicated Queue Topology
To prevent long-running media transcoding or scraping jobs from blocking real-time user-facing AI chat completions, the queue engine separates workloads into four discrete queues:

| Queue Name | Worker Concurrency | Job Types | Timeout SLA |
| :--- | :--- | :--- | :--- |
| `nexus.high-priority` | 10 workers | Real-time chat streaming, synchronous tool execution | 30 seconds |
| `nexus.standard` | 5 workers | Strategy plan generation, document knowledge ingestion | 3 minutes |
| `nexus.media-heavy` | 2 workers | High-resolution image synthesis, video generation, audio TTS | 10 minutes |
| `nexus.maintenance` | 1 worker | Daily credit expiration, temporary file cleanup, telemetry rollups | 30 minutes |

### 3.2 Retry Policies, Dead-Letter Queues (DLQ) & Distributed Locks
1. **Exponential Backoff:** All failed generation jobs retry with exponential backoff (`delay: 2000, attempts: 3, backoff: 'exponential'`).
2. **Dead-Letter Handling:** Jobs that fail after maximum attempts are automatically moved to a `nexus.dead-letter` queue and persisted to the relational database table `FailedJob` for administrative inspection and one-click replay.
3. **Distributed Locking (Redlock):** Critical state changes (such as wallet credit deductions and workspace domain allocations) use Redis distributed locks (`ioredis` mutex) with automated lock expiration (5,000ms TTL) to prevent race conditions across parallel worker instances.
4. **Graceful Shutdown:** Worker processes register `SIGTERM` and `SIGINT` lifecycle hooks, allowing active jobs up to 30 seconds to checkpoint state or complete before terminating process boundaries.
