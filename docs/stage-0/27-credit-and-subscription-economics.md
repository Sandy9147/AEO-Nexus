# AEO Nexus — Credit Ledger & Subscription Economics (Stage 0.4)

**Document Reference:** `docs/stage-0/27-credit-and-subscription-economics.md`  
**Author:** SaaS Financial Analyst & FinOps Consultant  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Accounting Standard:** 100 Internal Platform Credits = USD $1.00 Platform Credit Value ($0.01 / Credit)  
**Target Gross Margin:** 60.0% – 75.0%

---

## 1. The Unified Credit Ledger Financial Architecture

To insulate AEO Nexus from volatile multi-modal API costs and eliminate negative-balance exposure, all AI generation and computational services are governed by an **immutable double-entry credit ledger**.

### 1.1 Credit Lifecycle States & Classification

```
[Customer Inflow]
       |
       +---> [Subscription Credits] (Issued monthly; reset at billing cycle end)
       +---> [Purchased Top-Up Credits] (Non-expiring / 12-month validity)
       +---> [Promotional / Bonus Credits] (Restricted validity; lowest burn priority)
       |
       v
[Available Balance in Wallet]
       |
       |  (1. Atomic Reservation before job execution)
       v
[Reserved Credits (PENDING)]
       |
       +---> (Execution Success) ---> [Consumed Credits (COMMITTED)] ---> Burned to Platform Margin
       |
       +---> (Partial Actual Usage) -> [Settled Actual] + [Remainder (RELEASED)]
       |
       +---> (Job Failure / Timeout) -> [Reversed Credits (RELEASED / REFUNDED)]
```

### 1.2 Two-Phase Atomic Reservation Algorithm

1. **Pre-Execution Estimation:** The API calculates the maximum theoretical cost based on requested model, resolution, duration, and maximum output tokens.
2. **Atomic Wallet Reservation:** A `CreditReservation` row is inserted in Neon Postgres with status `PENDING`, decrementing the wallet's `availableCredits` within a transactional lock (`SELECT FOR UPDATE`).
3. **Worker Dispatch:** The job is placed on the dedicated BullMQ queue only after successful reservation.
4. **Execution & Telemetry Measurement:** The worker invokes the external AI provider and captures actual tokens, execution seconds, and HTTP status codes.
5. **Two-Phase Settlement:**
   * If actual tokens < maximum reserved: The exact burned credits are transitioned to `COMMITTED`, and the excess reserved credits are atomically returned to `availableCredits` (`RELEASED`).
   * If the job fails due to provider error or timeout: 100% of the reserved credits are released back to the customer's available balance (`RELEASED`).

---

## 2. Retail Pricing Formula & Credit Rate Schedule

### 2.1 The Retail Pricing Formula

The retail credit charge is calculated to achieve an aggregate **60% to 75% Gross Margin** over raw provider costs, incorporating auxiliary infrastructure and payment fees:

$$\text{Required Retail Credit Price} = \frac{C_{\text{op}}}{1 - G_{\text{target}}} \times 100 \text{ credits/USD}$$

Where $C_{\text{op}}$ is the fully-loaded cost per operation (including 10% failure buffer and storage), and $G_{\text{target}}$ is the target gross margin (65% baseline).

### 2.2 Operation Credit Tariff Schedule

| Generation Category | Representative Model / Engine | Fully-Loaded Cost ($C_{\text{op}}$) | Target Gross Margin ($G_{\text{target}}$) | Minimum Retail Price | Recommended Platform Credit Charge | Actual Achieved Gross Margin |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Fast Text Generation** (per 1,000 tokens) | `gpt-4o-mini` / `gemini-1.5-flash` | $0.00030 | 70.0% | $0.0010 | **0.1 Credits** ($0.0010) | **70.0%** |
| **Advanced Reasoning** (per 1,000 tokens) | `claude-3-5-sonnet` / `gpt-4o` | $0.00850 | 66.0% | $0.0250 | **2.5 Credits** ($0.0250) | **66.0%** |
| **Standard AI Image** (1024x1024) | `Flux.1 [schnell]` | $0.00389 | 67.5% | $0.0120 | **1.2 Credits** ($0.0120) | **67.6%** |
| **High-Def AI Image** (1024x1024) | `Flux.1 [pro]` / `dall-e-3` | $0.05500 | 63.3% | $0.1500 | **15.0 Credits** ($0.1500) | **63.3%** |
| **AI Voice / Audio** (per 1,000 chars) | `ElevenLabs Flash v2.5` | $0.08250 | 67.0% | $0.2500 | **25.0 Credits** ($0.2500) | **67.0%** |
| **Standard AI Video** (5-second 720p) | `Runway Gen-3 Alpha Turbo` | $0.27512 | 63.3% | $0.7500 | **75.0 Credits** ($0.7500) | **63.3%** |
| **High-Def AI Video** (5-second 1080p) | `Runway Gen-3 Alpha` | $0.55024 | 63.3% | $1.5000 | **150.0 Credits** ($1.5000)| **63.3%** |
| **Grounded AI Research** (Report) | Gemini Flash + 2x SerpAPI | $0.02300 | 67.1% | $0.0700 | **7.0 Credits** ($0.0700) | **67.1%** |
| **Full SEO / AEO Audit** (Site) | GPT-4o-mini + SerpAPI | $0.01350 | 66.2% | $0.0400 | **4.0 Credits** ($0.0400) | **66.2%** |
| **App Sandbox Execution** (Build) | Claude Sonnet + E2B Container | $0.10830 | 63.9% | $0.3000 | **30.0 Credits** ($0.3000) | **63.9%** |

### 2.3 Adjustment for Merchant & Processing Fees

To preserve the net contribution margin after financial overhead, retail pricing accounts for:
* **Stripe Merchant Fee:** 2.9% + $0.30 domestic US; up to 4.4% for international cards.
* **Stripe Billing SaaS Fee:** 0.5% – 0.7% of recurring invoice volume.
* **Chargeback / Dispute Reserve:** 0.5% buffer for refund handling and uncollectible fraud.
* **Effective Friction:** An aggregate **4.0% to 5.5%** deduction on gross subscription inflows. Because target gross margins are set at 63%–70%, net gross margin after payment processing remains comfortably above **58% to 65%**.

---

## 3. Subscription Tier Architecture & Quota Allocations

AEO Nexus establishes 7 clear subscription tiers designed to serve creators, professionals, agencies, and enterprises while preventing resource abuse:

| Tier Name | Monthly Price (USD) | Monthly Price (NPR Reference) | Included Monthly Credits | Credit Face Value ($) | Workspaces & Seats | Storage Allowance | Max Video Clips / Mo | Max Images / Mo | Max Agents & Workflows |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Free** | **$0 / mo** | 0 NPR | **100 Credits** (one-time) | $1.00 | 1 Workspace, 1 User | 100 MB | 0 Videos (Text/Img only)| 50 Standard Images | 1 Basic Agent |
| **Starter** | **$29 / mo** | ~3,909 NPR | **2,500 Credits / mo** | $25.00 | 2 Workspaces, 1 User | 5 GB | Up to 15 Video Clips | 1,000 Standard Images | 3 Active Agents |
| **Creator** | **$49 / mo** | ~6,605 NPR | **4,500 Credits / mo** | $45.00 | 3 Workspaces, 2 Seats| 15 GB | Up to 35 Video Clips | 2,500 Standard Images | 5 Active Agents |
| **Professional**| **$79 / mo** | ~10,649 NPR | **7,500 Credits / mo** | $75.00 | 5 Workspaces, 3 Seats| 35 GB | Up to 65 Video Clips | 4,500 Standard Images | 10 Active Agents |
| **Business** | **$149 / mo** | ~20,085 NPR | **15,000 Credits / mo** | $150.00 | 10 Workspaces, 8 Seats| 100 GB | Up to 140 Video Clips | 9,000 Standard Images | Unlimited Agents |
| **Agency** | **$299 / mo** | ~40,305 NPR | **32,000 Credits / mo** | $320.00 | 25 Workspaces, 20 Seats| 300 GB | Up to 320 Video Clips | 20,000 Standard Images| Dedicated Workers |
| **Enterprise** | **Custom** ($999+) | ~134,665+ NPR | **Custom Credit Pool** | Custom | Custom Workspaces/Seats| 1 TB+ | Custom SLA Allocation | Custom Allocation | Custom SLA / SSO |

---

## 4. Top-Up Credit Packs (On-Demand Inflow)

Customers who exhaust their included monthly subscription credits can purchase non-expiring credit packs without upgrading tiers:

| Credit Pack | Retail Price (USD) | Effective Discount | Total Credits Delivered | Effective Credit Cost | Target Audience |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Small Pack** | **$10.00** | 0% | **1,000 Credits** | $0.0100 / credit | Occasional top-up |
| **Medium Pack** | **$25.00** | 4% | **2,600 Credits** | $0.0096 / credit | Mid-month project completion |
| **Large Pack** | **$50.00** | 10% | **5,500 Credits** | $0.0091 / credit | Heavy image & media creation |
| **Mega Pack** | **$100.00** | 15% | **11,800 Credits** | $0.0085 / credit | Video creators & agencies |
| **Studio Pack** | **$250.00** | 20% | **31,250 Credits** | $0.0080 / credit | High-volume agency bulk usage |

---

## 5. Credit Rollover vs. Monthly Expiry Policy

### Recommendation: **Strict Monthly Expiry for Subscription Credits + 12-Month Validity for Purchased Top-Ups**

### Financial & Accounting Reasoning:
1. **Balance Sheet Liability Elimination:** If subscription credits rolled over indefinitely, the company would accumulate an unearned deferred revenue liability on its balance sheet. A sudden surge of accumulated credits redeemed during a single month could result in negative operational cash flow (paying high upstream AI API invoices without new subscription inflow).
2. **Breakage Revenue Benefit:** Historical SaaS benchmarks indicate that **18% to 28%** of monthly subscription credits go unused before cycle expiration ("breakage"). Expiring unused monthly subscription credits improves real-world platform gross margin from **65% to ~74%**.
3. **Customer Fairness:** Customers who purchase explicit **Top-Up Packs** with their own money retain those credits for 12 months, ensuring high trust and satisfaction.
