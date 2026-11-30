# AEO Nexus — Phase 7B Implementation Plan: Core Platform Hardening & Credit Ledger

**Document Reference:** `docs/stage-0/34-phase-7b-implementation-plan.md`  
**Author:** Chief Software Architect & Engineering Delivery Lead  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Execution Objective:** Transition from planning to bulletproof infrastructure foundations across 4 agile sprints.

---

## 1. Phase 7B Sprint Schedule & Milestones

Phase 7B is executed over **4 two-week sprints**:

```
+--------------------------------------------------------------------------+
| SPRINT 1: Milestone 7B.1 — Security & Infrastructure Hardening           |
| - Root .env validation & secret cleanup (SEC-01)                         |
| - Redis sliding-window distributed rate limiting (SEC-02)                |
| - Cloudflare R2 presigned upload/download adapter (SEC-03)               |
+--------------------------------------------------------------------------+
                                    |
                                    v
+--------------------------------------------------------------------------+
| SPRINT 2: Milestone 7B.2 — Immutable Credit Ledger                       |
| - CreditWallet, CreditReservation, CreditLedgerEntry Prisma models       |
| - Atomic two-phase reservation & row-level locking (BILL-001)            |
| - Idempotent Stripe webhook subscription reconciliation (BILL-003)       |
+--------------------------------------------------------------------------+
                                    |
                                    v
+--------------------------------------------------------------------------+
| SPRINT 3: Milestone 7B.3 — Unified Generation Engine                     |
| - Universal GenerationJob state machine in apps/worker (GEN-001)         |
| - BullMQ queue processor with two-phase settlement & DLQ quarantine      |
| - Real-time SSE streaming generation endpoint in apps/api                |
+--------------------------------------------------------------------------+
                                    |
                                    v
+--------------------------------------------------------------------------+
| SPRINT 4: Milestone 7B.4 — Customer & Admin Billing Visibility           |
| - Real-time credit balance display in customer header and settings       |
| - Usage breakdown by studio & Stripe checkout/portal integration         |
| - Admin & Superadmin credit adjustment and provider spend telemetry      |
+--------------------------------------------------------------------------+
```

---

## 2. Granular Milestone Technical Specifications

### Milestone 7B.1 — Security & Infrastructure Hardening

#### 1. Root Environment Consistency & Production Secret Validation (`SEC-01`)
* **Files:** `.env.example`, `apps/api/.env.example`, `apps/api/src/config/configuration.ts`.
* **Rules:**
  * Scrub any strings resembling real keys (e.g. `sk_live_...`, `AIzaSy...`).
  * Add Joi schema validation enforcing that `NODE_ENV=production` immediately crashes the process on boot if any required secret contains the word `placeholder`, `secret`, `changeme`, or is under 32 characters in length.

#### 2. Redis-Backed Distributed Rate Limiting (`SEC-02`)
* **Files:** `apps/api/src/common/guards/rate-limiter.guard.ts`, `apps/api/src/redis/redis.service.ts`.
* **Implementation:**
  * Replace the in-memory array with an atomic Redis sliding-window script using `ZADD`, `ZREMRANGEBYSCORE`, `ZCARD`, and `EXPIRE`.
  * Define two distinct tiers:
    * `UnauthenticatedTier`: 5 requests per 60 seconds per IP on `/auth/*`.
    * `AuthenticatedTier`: 120 requests per 60 seconds per `workspaceId:userId`.
  * Return standard headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `Retry-After`.

#### 3. Cloudflare R2 Presigned Object Storage Adapter (`SEC-03`, `AST-002`)
* **Files:** `apps/api/src/assets/storage/r2-storage.adapter.ts`, `apps/api/src/assets/assets.controller.ts`.
* **Implementation:**
  * Use `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner` configured with Cloudflare R2 endpoint (`https://<account_id>.r2.cloudflarestorage.com`).
  * Endpoints:
    * `POST /workspaces/:id/assets/presign-upload`: Accepts filename, MIME type, size; validates file restrictions (max 100 MB); returns signed PUT URL valid for 15 minutes.
    * `GET /workspaces/:id/assets/:assetId/presign-download`: Validates tenant authorization; returns signed GET URL with `Content-Disposition: attachment`.
  * Deprecate local disk multer upload paths entirely.

---

### Milestone 7B.2 — Immutable Credit Ledger Architecture

#### 1. Prisma Schema Specification (`BILL-001`)
```prisma
enum CreditLedgerEntryType {
  SUBSCRIPTION_GRANT
  TOP_UP_PURCHASE
  PROMOTIONAL_GRANT
  GENERATION_RESERVATION
  GENERATION_SETTLEMENT
  RESERVATION_RELEASE
  ADMIN_ADJUSTMENT
  EXPIRY_BURN
}

enum ReservationStatus {
  PENDING
  COMMITTED
  RELEASED
  REFUNDED
}

model CreditWallet {
  id                String               @id @default(uuid())
  workspaceId       String               @unique
  balance           Int                  @default(0) // Available credits (100 = $1.00)
  reservedBalance   Int                  @default(0) // Locked in PENDING jobs
  currency          String               @default("USD")
  createdAt         DateTime             @default(now())
  updatedAt         DateTime             @updatedAt
  reservations      CreditReservation[]
  ledgerEntries     CreditLedgerEntry[]
  workspace         Workspace            @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
}

model CreditReservation {
  id                String               @id @default(uuid())
  walletId          String
  workspaceId       String
  userId            String
  estimatedCredits  Int
  actualCredits     Int?
  status            ReservationStatus    @default(PENDING)
  operationType     String               // e.g. "STUDIO_03_VIDEO"
  metadata          Json?
  expiresAt         DateTime
  createdAt         DateTime             @default(now())
  updatedAt         DateTime             @updatedAt
  wallet            CreditWallet         @relation(fields: [walletId], references: [id])
}

model CreditLedgerEntry {
  id                String               @id @default(uuid())
  walletId          String
  workspaceId       String
  userId            String?
  amount            Int                  // Positive for credit inflow, negative for burn
  balanceAfter      Int                  // Running balance snapshot
  entryType         CreditLedgerEntryType
  reservationId     String?
  idempotencyKey    String               @unique
  description       String
  createdAt         DateTime             @default(now())
  wallet            CreditWallet         @relation(fields: [walletId], references: [id])
}
```

#### 2. Atomic Two-Phase Reservation Service (`CreditWalletService`)
* **`reserve(workspaceId, userId, amount, opType)`:**
  * Opens database transaction.
  * Executes `SELECT * FROM "CreditWallet" WHERE "workspaceId" = $1 FOR UPDATE`.
  * Verifies `wallet.balance >= amount`. If false, aborts transaction throwing `InsufficientCreditsException` (HTTP 402).
  * Updates wallet: `balance = balance - amount`, `reservedBalance = reservedBalance + amount`.
  * Creates `CreditReservation` row with status `PENDING`.
* **`settle(reservationId, actualAmount)`:**
  * Row-locks wallet.
  * Calculates difference: `remainder = reservation.estimatedCredits - actualAmount`.
  * Deducts `reservation.estimatedCredits` from `reservedBalance`.
  * Adds `remainder` back to `balance` (if positive).
  * Writes `CreditLedgerEntry` recording actual burned credits with running balance snapshot.
  * Updates reservation status to `COMMITTED`.
* **`release(reservationId)`:**
  * Triggered on job failure/timeout.
  * Restores 100% of `estimatedCredits` from `reservedBalance` back to `balance`.
  * Updates reservation status to `RELEASED`.

---

### Milestone 7B.3 — Unified Generation Engine (`GEN-001`)

#### 1. Generation State Machine
```
[SUBMITTED] ---> [RESERVED] ---> [QUEUED] ---> [DISPATCHED] ---> [RUNNING]
                                                                     |
                      +----------------------------------------------+
                      |                                              |
                      v                                              v
                 [COMPLETED]                                     [FAILED]
           (Credits Committed)                              (Credits Released)
```

#### 2. Universal Provider Adapter Contract (`IAiProviderAdapter`)
```typescript
export interface GenerationRequest {
  jobId: string;
  workspaceId: string;
  userId: string;
  modality: 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'CODE';
  model: string;
  prompt: string;
  parameters: Record<string, any>;
}

export interface GenerationResult {
  jobId: string;
  status: 'SUCCESS' | 'FAILURE';
  outputData: any;
  assetUrls?: string[];
  metrics: {
    inputTokens?: number;
    outputTokens?: number;
    durationMs: number;
    rawCostUsd: number;
    creditsBurned: number;
  };
  error?: string;
}

export interface IAiProviderAdapter {
  readonly providerName: string;
  supports(model: string): boolean;
  execute(req: GenerationRequest): Promise<GenerationResult>;
}
```

#### 3. BullMQ Worker Queues & Failure Policies
* **Queue Configuration:** `fast-text` (concurrency 25), `heavy-image` (concurrency 10), `video-render` (concurrency 4), `research-scrape` (concurrency 5).
* **Retry Policy:** `attempts: 2`, `backoff: { type: 'exponential', delay: 3000 }`.
* **Dead-Letter Queue:** On second failure, job enters DLQ; reserved credits are automatically released; Sentry alert triggered.

---

### Milestone 7B.4 — Customer & Admin Billing Visibility

#### 1. Customer UI Components
* **Balance Indicator:** Interactive pill in top navigation header displaying live available credits with pulsing warning dot when balance < 250 credits.
* **Billing Overview Page (`/billing`):**
  * Current Plan card showing monthly renewal date and credit quota.
  * Top-Up Pack purchase modal triggering Stripe Checkout.
  * Studio Consumption Chart (visual bar breakdown of credits spent across Chat, Images, Video, Research).
  * Transaction Ledger Table showing date, studio operation, credits burned, and remaining balance.

#### 2. Admin Operational Controls
* **Workspace Credit Inspector:** View real-time wallet state, active pending reservations, and total historical lifetime burn.
* **Manual Credit Adjustment:** Permit authorized admins to grant promotional credits or issue manual refunds with mandatory audit reason logging.
* **Upstream Provider Spend Monitor:** Visual dashboard tracking raw API expenditure against customer retail credit burn to monitor real-time gross margins.
