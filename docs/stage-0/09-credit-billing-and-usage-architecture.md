# AEO Nexus — Credit, Billing & Usage Metering Architecture (Stage 0.2)

**Document Reference:** `docs/stage-0/09-credit-billing-and-usage-architecture.md`  
**Author:** SaaS Cost Optimization Engineer & Principal Software Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Immutable Double-Entry Credit Ledger, Atomic Reservations, Anti-Overspend Concurrency Controls, Subscription Lifecycle, and Multi-Tenant Quotas.

---

## 1. Credit Ledger Architectural Principles

A multi-modal AI super-platform with 28 studios incurs highly variable per-job provider costs (e.g., $0.0001 for a simple text completion vs $0.05–$0.20 for high-resolution image synthesis or $0.50+ for video generation). 

To ensure financial stability, transparency, and abuse prevention:
1. **Zero Client Trust:** Credit pricing and balance calculations are computed exclusively on the backend within transactional boundaries. The frontend never determines deduction amounts.
2. **Double-Entry Immutable Accounting:** Credits are never updated through raw in-place overwrite mutations (`balance = balance - 10`). Every financial adjustment writes an immutable `CreditLedgerEntry` record linked to a transaction journal.
3. **Atomic Pre-Reservation Lock:** Credits are reserved *prior* to external AI dispatch. If a user has 10 credits remaining and issues two concurrent 10-credit requests, the database lock ensures exactly one succeeds and the other receives an immediate over-budget rejection.
4. **Idempotent Settlements:** Every generation job carries a unique idempotency key (`idempotencyKey`). Replays, retries, or worker reconnections cannot trigger double deductions.
5. **Decoupled Customer Credits from Provider Costs:** The system tracks customer platform credits (e.g. 100 Nexus credits) alongside actual upstream fiat costs incurred (e.g. $0.0345 paid to OpenAI/ElevenLabs).

---

## 2. Relational Credit & Billing Data Model

```mermaid
erDiagram
    Workspace ||--o{ CreditWallet : owns
    CreditWallet ||--o{ CreditReservation : holds
    CreditWallet ||--o{ CreditLedgerEntry : records
    Workspace ||--o{ Subscription : has
    Subscription ||--o{ SubscriptionPlan : adheres_to
    CreditLedgerEntry }o--|| GenerationJob : generated_by

    CreditWallet {
        string id PK
        string workspaceId FK
        bigint availableBalance "Usable credits (atomic)"
        bigint reservedBalance "Locked during active jobs"
        bigint lifetimeEarned
        bigint lifetimeSpent
        datetime updatedAt
    }

    CreditReservation {
        string id PK
        string walletId FK
        string jobId FK
        bigint amount
        string status "ACTIVE | SETTLED | RELEASED"
        datetime expiresAt
        datetime createdAt
    }

    CreditLedgerEntry {
        string id PK
        string walletId FK
        string reservationId FK
        string jobId FK
        string type "DEPOSIT | RESERVATION | SETTLEMENT | REFUND | EXPIRATION | ADJUSTMENT"
        bigint deltaAmount "Positive or negative change"
        bigint resultingBalance
        decimal estimatedCostUsd "Internal upstream cost"
        string description
        string idempotencyKey UK
        datetime createdAt
    }
```

---

## 3. Transaction-Level Life Cycle Scenarios

### Scenario A: Successful Job Execution with Under-Budget Actuals
1. **Pre-check:** User wallet has `availableBalance = 100`, `reservedBalance = 0`.
2. **Reservation:** User requests an image generation with max estimate = 20 credits.
   - Transaction locks `CreditWallet` row (`SELECT ... FOR UPDATE`).
   - `availableBalance` becomes `80`.
   - `reservedBalance` becomes `20`.
   - Creates `CreditReservation` (`amount = 20`, `status = ACTIVE`).
3. **Execution:** Worker runs generation via Replicate/Flux. Upstream cost settles at 15 credits equivalent.
4. **Settlement:**
   - Transaction locks `CreditWallet`.
   - Releases reservation: `reservedBalance` reduced by 20 (back to `0`).
   - Deducts actuals: `availableBalance` credited with unspent delta +5 (final `availableBalance = 85`).
   - Writes `CreditLedgerEntry` (`type = SETTLEMENT`, `deltaAmount = -15`, `resultingBalance = 85`).
   - Marks reservation `SETTLED`.

### Scenario B: Failed Job Execution (Automatic Refund)
1. User requests video generation with max estimate = 50 credits.
2. Wallet locked: `availableBalance = 80 -> 30`, `reservedBalance = 0 -> 50`.
3. Upstream AI provider returns `HTTP 500 Internal Error` or exceeds 10-minute timeout.
4. Worker catches failure, marks job `FAILED`, and triggers refund pipeline.
5. Settlement Transaction:
   - Locks `CreditWallet`.
   - Releases full reservation: `reservedBalance` reduced by 50 (to `0`).
   - Restores balance: `availableBalance` increased by 50 (back to `80`).
   - Writes `CreditLedgerEntry` (`type = REFUND`, `deltaAmount = +50`, `resultingBalance = 80`).
   - Marks reservation `RELEASED`.

### Scenario C: Concurrent Overspend Attack Prevention
1. User has exactly 15 credits remaining.
2. User submits Request 1 (10 credits) and Request 2 (10 credits) simultaneously within the same millisecond.
3. Database row-level lock on `CreditWallet`:
   - Thread 1 acquires lock: checks `15 >= 10` -> succeeds. Deducts 10 (`available = 5, reserved = 10`). Releases lock.
   - Thread 2 acquires lock: checks `5 >= 10` -> fails condition.
   - Thread 2 immediately rolls back and throws `PaymentRequiredException` (`HTTP 402 Insufficient Credit Balance`).
4. Result: Zero balance breach. Overspend is physically impossible.

---

## 4. Subscription Plans, Quotas & Spend Caps

### 4.1 Plan Tiers & Credit Allocations
- **Free / Explorer:** 100 monthly promotional credits, rate-limited to 5 requests/minute, access to fast models (`gemini-1.5-flash`, `gpt-4o-mini`). No video generation.
- **Starter ($29/mo):** 2,500 monthly recurring credits, standard queue priority, access to image generation and document AI.
- **Growth ($79/mo):** 8,000 monthly recurring credits, high priority queue, multi-modal access including video and voice synthesis.
- **Enterprise / Agency (Custom):** Pooled multi-tenant credits across sub-workspaces, custom model routing, dedicated rate limits, invoice-based billing.

### 4.2 Hard Spending Caps & Budget Alerts
To protect users from runaway automated scripts or unintentional multi-modal loops:
- **Daily Workspace Cap:** Maximum credit burn permitted per 24-hour sliding window.
- **Soft Notification Threshold:** Automated email/toast alert dispatched when workspace reaches 80% and 95% of monthly credit allowance.
- **Hard Stop:** Once 100% of allowance is consumed, non-essential generation requests are rejected until the next billing cycle or until a top-up credit package is purchased.
