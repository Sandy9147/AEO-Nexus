# AEO Nexus — Financial & Operational Implementation Gates (Stage 0.5)

**Document Reference:** `docs/stage-0/39-financial-and-operational-implementation-gates.md`  
**Author:** FinOps Consultant & Chief Software Architect  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Mandate:** Zero Unbudgeted Expense, Hard Server-Side Spend Limits, Automated Ledger Reconciliation.

---

## 1. Engineering Cost Controls (Server-Side Enforced)

To prevent financial leakage or accidental cost spikes during generative execution, the following 10 controls are hard-coded into the API and worker pipelines:

```
[Customer Request Initiated]
             |
             +---> [Gate 1: Account Status & Free-Tier Restriction]
             |     - Is account verified? If free tier, reject video/voice requests.
             |
             +---> [Gate 2: Active Concurrency Guard]
             |     - Does user have >= 2 generations running? If yes -> HTTP 429.
             |
             +---> [Gate 3: Monthly Workspace Budget Cap]
             |     - Has workspace reached optional owner-configured $ budget? If yes -> Block.
             |
             +---> [Gate 4: Two-Phase Atomic Credit Reservation]
             |     - Does CreditWallet have >= required credits? (SELECT FOR UPDATE).
             |
             v
[BullMQ Worker Dispatched]
             |
             +---> [Gate 5: Hard Job Timeout Guard]
             |     - Max 120s for text/image; Max 300s for video. Kill job on breach.
             |
             +---> [Gate 6: Autonomous Agent Step Counter]
             |     - Hard limit of 10 ReAct tool loops. Terminate on step 11.
             |
             +---> [Gate 7: Retry Ceiling & DLQ Quarantine]
             |     - Max 2 retries. On 2nd failure -> Move to DLQ & release reserved credits.
             |
             v
[Upstream Provider & Storage Layer]
             |
             +---> [Gate 8: Upstream Hard Spending Caps]
             |     - Hard monthly limits set in OpenAI/Google Cloud/Runway billing consoles.
             |
             +---> [Gate 9: Cloudflare R2 Upload Size Ceiling]
             |     - Max 100 MB per file upload enforced in presigned PUT policy.
             |
             +---> [Gate 10: Automated Daily Billing Reconciliation Job]
                   - Nightly cron audits: SUM(LedgerEntries) == Wallet.balance.
```

---

## 2. Governance Status of Commercial Pricing & Billing Proposals

The following financial parameters were modeled in Stage 0.4 and are established as **Proposals for Discussion**, pending formal sign-off by the Project Owner:

| Commercial Domain | Modeled Stage 0.4 Recommendation | Current Status | Impact if Modified |
| :--- | :--- | :--- | :--- |
| **Credit Accounting Ratio** | 100 Platform Credits = USD $1.00 ($0.01 / credit) | **PROPOSAL** (Recommended) | Affects database integer math and UI balance display. |
| **Subscription Plan Pricing** | Starter: $29/mo, Creator: $49/mo, Pro: $79/mo, Business: $149/mo, Agency: $299/mo | **PROPOSAL** (Recommended) | Modifies Stripe product catalog and ARPU assumptions. |
| **Included Monthly Credits** | Starter: 2,500 credits ($25 face value); Pro: 7,500 credits ($75 face value) | **PROPOSAL** (Recommended) | Determines included usage allowance and customer breakage. |
| **Credit Expiry Policy** | Subscription credits expire monthly; Purchased top-up packs valid for 12 months | **PROPOSAL** (Recommended) | Affects deferred revenue liabilities and gross profit margins. |
| **Top-Up Pack Volume Discounts**| 0% on $10, 4% on $25, 10% on $50, 15% on $100, 20% on $250 | **PROPOSAL** (Recommended) | Incentivizes high-volume creators to purchase larger packs. |
| **International Merchant Entity**| Multi-currency Stripe entity (US/UK/SG) vs. Merchant-of-Record (Paddle) | **PROPOSAL** (Recommended) | Governs cross-border tax compliance and international card settlement. |

---

## 3. Daily Automated Reconciliation & Audit Job

Every night at 03:00 UTC, an automated background job (`BillingReconciliationWorker`) executes across all active `CreditWallet` records:

$$\Delta_{\text{audit}} = \text{CreditWallet.balance} - \sum_{i=1}^{N} \text{CreditLedgerEntry.amount}_i$$

* If $\Delta_{\text{audit}} = 0$: Audit succeeds; state verified.
* If $\Delta_{\text{audit}} \neq 0$:
  1. A critical alert is dispatched via Sentry and BetterStack SMS to on-call engineering.
  2. The affected wallet is temporarily flagged (`auditLocked: true`), pausing further generations until human inspection.
  3. All transactions are logged to an immutable append-only audit table.
