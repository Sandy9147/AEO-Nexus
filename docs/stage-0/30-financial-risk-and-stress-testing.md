# AEO Nexus — Financial Risk Register, Cost Controls & 9 Quantitative Stress Tests (Stage 0.4)

**Document Reference:** `docs/stage-0/30-financial-risk-and-stress-testing.md`  
**Author:** Senior Cloud Solutions Architect & FinOps Consultant  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Target Objective:** Absolute Financial Solvency, Anti-Abuse Defenses, and Systematic Disaster Containment.

---

## 1. The 12 Financial Risk Registers

| Risk ID | Category | Threat Description | Probability | Severity | Root Cause | Target Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **FIN-01** | Abuse | Runaway Multi-Modal Video Generation | **HIGH** | **CRITICAL** | A small group of users triggers hundreds of 1080p video renders on flat subscription tiers. | Strict metering via credit ledger; no unlimited tiers; max 2 concurrent renders per account. |
| **FIN-02** | Algorithmic| Autonomous Agent Execution Loops | **MEDIUM** | **HIGH** | ReAct agent gets stuck in infinite reflection/tool calling loop without terminating. | Hard limit of **10 iterations** per agent run; max timeout of 120s; step-level credit deduction. |
| **FIN-03** | System | Uncontrolled BullMQ Worker Retries | **MEDIUM** | **HIGH** | Poison-pill job fails upstream, throwing unhandled errors and retrying indefinitely. | BullMQ max retry set to **2**; automatic dead-letter queue (DLQ) quarantine with alert. |
| **FIN-04** | Commercial | Provider Price Hikes (e.g. OpenAI/Runway)| **MEDIUM** | **MEDIUM** | Upstream provider raises API rates by 20%–30% with 30-day notice. | Multi-provider abstraction (`AIProviderFactory`); dynamic runtime model routing to cheaper models. |
| **FIN-05** | Vendor | Primary Provider Outage Failover | **HIGH** | **MEDIUM** | Primary low-cost model (`gemini-1.5-flash`) fails, routing all traffic to expensive fallback (`gpt-4o`). | Tiered fallback with strict throttling; temporary disabling of non-essential features during outage. |
| **FIN-06** | Fraud | Free-Tier Farm / Sybil Account Abuse | **HIGH** | **HIGH** | Scripted botnets create 10,000 free accounts to farm free promotional credits. | Cloudflare Turnstile bot detection; phone/SMS verification; promotional credits cannot be used for video. |
| **FIN-07** | Merchant | Payment Chargebacks & Refund Abuse | **MEDIUM** | **MEDIUM** | Fraudulent buyers purchase top-up credits, generate assets, and dispute charges with banks. | Immediate account freeze upon chargeback initiation; Stripe Radar risk threshold set to 75. |
| **FIN-08** | Security | Account & API Key Sharing | **HIGH** | **LOW** | Multiple users share one login across multiple IP addresses simultaneously. | Device/session concurrency limits in NestJS auth; IP sliding-window throttling via Redis (`SEC-02`). |
| **FIN-09** | Storage | Media Asset Bloat & Storage Saturation | **MEDIUM** | **LOW** | Customers upload 4K raw footage and abandon projects, accumulating terabytes of R2 data. | Automated 60-day lifecycle rule for unreferenced scratch assets; hard storage quotas per tier. |
| **FIN-10** | Currency | NPR / USD Foreign Exchange Depreciation | **MEDIUM** | **LOW** | NPR depreciates against USD, eroding local customer purchasing power. | Core pricing anchored in USD; regional Nepalese pricing updated quarterly based on NRB rates. |
| **FIN-11** | Code | Code Sandbox Container Hijacking | **LOW** | **HIGH** | Malicious users attempt to run crypto miners or port scanners in App Builder sandboxes. | Strict ephemeral microVMs (E2B/Firecracker) with egress firewall rules blocking non-HTTP traffic. |
| **FIN-12** | Cash Flow| Subscription Churn with High Credit Burn | **LOW** | **MEDIUM** | Users burn all included monthly credits in week 1 and cancel subscription before billing cycle renews. | Subscription credits expire on cycle end; no refunds on partially consumed monthly subscriptions. |

---

## 2. Server-Side Cost Controls & Guardrails

Client-side checks can be bypassed by malicious actors. The following 10 controls **must be enforced strictly server-side** in NestJS and BullMQ:

```
[Incoming Request]
       |
       +---> [1. IP & User Rate Limiter (Redis sliding-window)]
       |
       +---> [2. Generation Concurrency Guard (Max 2 active jobs / user)]
       |
       +---> [3. Atomic Credit Reservation (SELECT FOR UPDATE in Postgres)]
       |
       +---> [4. Model Quota Check (Does plan allow requested model?)]
       |
       v
[BullMQ Worker Execution]
       |
       +---> [5. Hard Timeout Watchdog (120s max for text/image; 300s for video)]
       |
       +---> [6. Agent Step-Iteration Counter (Max 10 iterations)]
       |
       +---> [7. Max Retry Cap (Max 2 attempts, then DLQ)]
       |
       v
[Upstream Provider Layer]
       |
       +---> [8. Upstream Monthly Spend Caps configured in OpenAI/Google/Fal.ai]
       |
       +---> [9. Admin Master Kill-Switch (Instantly disable video/audio endpoints)]
       |
       +---> [10. Storage Upload Size Ceiling (100 MB max file upload via presigned URL)]
```

---

## 3. The 9 Quantitative Stress Tests

### Stress Test 1: AI Usage Doubles Without Subscription Inflow Increasing
* **Scenario:** Paying customers who previously consumed only 45% of their included credits increase their activity to 95% utilization across all studios.
* **Financial Impact:** At 1,000 customers, raw API spend increases from **$19,650/mo to $37,800/mo**.
* **Resulting Margin:** Gross profit drops from $50,851/mo to **$32,701/mo**; Gross margin decreases from 68.4% to **50.6%**.
* **Verdict:** **SURVIVED.** The company remains cash-flow positive with over $32k/mo in net margin. Because credit limits are hard caps, users cannot exceed 100% without buying top-up packs.

---

### Stress Test 2: Video Generation Surges to 5x Expected Baseline
* **Scenario:** A viral social media trend causes video studio usage to jump from 15% of compute to 75% of compute volume.
* **Financial Impact:** A standard user can generate a maximum of 33 video clips on a $29 plan (2,500 credits / 75 credits). High video users exhaust their monthly allotment within days.
* **Resulting Margin:** Inflow surges as heavy users purchase **Large ($50) and Mega ($100) Credit Packs**. Revenue increases from $74,380/mo to **$112,500/mo**; raw API costs rise to $39,200/mo.
* **Resulting Margin:** Gross profit rises to **$68,100/mo (60.5% margin)**.
* **Verdict:** **HIGHLY PROFITABLE.** The credit architecture converts video surges into accelerated cash flow.

---

### Stress Test 3: Top 1% of Users Consume 30% of Platform Capacity
* **Scenario:** 10 agency users run continuous batch scraping, document extraction, and bulk copywriting jobs.
* **Financial Impact:** These 10 accounts hit their plan credit ceilings within 72 hours.
* **Mitigation:** The server-side concurrency guard limits them to 3 simultaneous jobs. When their wallet reaches zero, jobs pause with HTTP 402 (`INSUFFICIENT_CREDITS`) until an Agency upgrade or top-up pack is purchased.
* **Verdict:** **SURVIVED & PROTECTED.** Zero financial contagion to other tenants.

---

### Stress Test 4: Upstream Foundation Provider Increases Rates by 25%
* **Scenario:** OpenAI or Anthropic raises token pricing by 25% across the board.
* **Financial Impact:** Monthly API spend at 1,000 customers increases by **$4,912/mo** ($19,650 $\rightarrow$ $24,562).
* **Mitigation:** The platform's 68% baseline gross margin acts as an operational shock absorber. Gross margin slips to **62.3%** (still above the 60% floor). The platform dynamically shifts background summarization to `gemini-1.5-flash` ($0.075/1M) and adjusts the retail credit tariff table for new billing cycles.
* **Verdict:** **SURVIVED.**

---

### Stress Test 5: Primary AI Provider Outage Forces Failover to 3x Costlier Model
* **Scenario:** Google Gemini suffers a 48-hour global outage. All fast text, multimodal parsing, and research traffic fail over to `gpt-4o` and `claude-3-5-sonnet`.
* **Financial Impact:** Daily API burn increases from **~$650/day to ~$1,950/day** for 2 days (+$2,600 net expense).
* **Mitigation:** Fallback routes first to `gpt-4o-mini` ($0.15/1M) rather than full `gpt-4o`. Expensive deep-reasoning features are throttled to 1 concurrent request per user during provider degradation.
* **Verdict:** **SURVIVED.** The financial impact is limited to ~$350 total additional spend over the 48-hour event.

---

### Stress Test 6: Infinite Worker Crash-Looping Bug
* **Scenario:** A faulty code change causes 5,000 video generation jobs to crash, fail to write completion state, and restart continuously.
* **Financial Impact:** Unmitigated, 5,000 looping Runway jobs would burn **$1,250 every 10 minutes** ($7,500/hour)!
* **Mitigation:**
  1. BullMQ queue option `attempts: 2` terminates retries immediately after the second failure.
  2. Failed jobs are moved to the Dead-Letter Queue (`DLQ`), and reserved credits are refunded.
  3. Sentry alert triggers within 60 seconds if DLQ error rate exceeds 2%.
  4. Max theoretical exposure is capped at **2 retries $\times$ $0.25 = $0.50 per job**, preventing systemic loss.
* **Verdict:** **CONTAINED & MITIGATED.**

---

### Stress Test 7: Media Storage & Bandwidth Surge 10x
* **Scenario:** Active user media assets surge from 250 GB to 2.5 TB, and media asset reads surge to 150 million requests.
* **Financial Impact on AWS S3:** Would cost **$57.50 storage + $1,350.00 egress = $1,407.50 / month**.
* **Financial Impact on Cloudflare R2:** Costs **$37.35 storage + $54.00 Class B reads + $0.00 egress = $91.35 / month**.
* **Verdict:** **PROVED ARCHITECTURAL SUPERIORITY.** Cloudflare R2 saves **$1,316.15/month (93.5% savings)** under high media volume.

---

### Stress Test 8: Customer Growth Outpaces Infrastructure Provisioning
* **Scenario:** Registrations surge 10x in 7 days following an influencer review; concurrent users spike from 50 to 800.
* **Financial & Technical Impact:** Monolithic Hostinger VPS CPU pegs at 100%; response times degrade.
* **Mitigation:**
  1. Neon Postgres autoscales dynamically from 0.5 CU to 4.0 CUs with zero downtime.
  2. Cloudflare Edge WAF caches all static assets and Next.js ISR pages, deflecting 85% of traffic from the origin server.
  3. Spin up a secondary Hostinger KVM 8 VPS in 15 minutes, placing it behind the Cloudflare Load Balancer.
  4. Total emergency infrastructure cost increase is only **~$35/month**.
* **Verdict:** **SURVIVED WITH HIGH RESILIENCE.**

---

### Stress Test 9: Rapid Subscription Churn with High Residual Credit Usage
* **Scenario:** 20% of subscribers cancel at the end of Month 1, but continue logging in during their final paid 10 days to burn every remaining credit.
* **Financial Impact:** Churn reduces future MRR, while current API costs run at full allocation.
* **Mitigation:** Because monthly subscription fees are collected **upfront on day 1**, the customer has already paid for the credits they are burning. Net margin on churned users remains positive (~64%). Credits expire on day 30, preventing post-cancellation liability.
* **Verdict:** **SOLVENT & PROTECTED.**
