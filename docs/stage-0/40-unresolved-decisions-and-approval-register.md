# AEO Nexus — Unresolved Decisions & Project Owner Approval Register (Stage 0.5)

**Document Reference:** `docs/stage-0/40-unresolved-decisions-and-approval-register.md`  
**Author:** Chief Software Architect & Technical Program Manager  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Purpose:** Formal Register of Architectural, Financial, and Operational Decisions Requiring Project Owner Sign-Off Prior to Commencing Implementation.

---

## 1. Project Owner Decisions & Approval Register

| Decision ID | Domain | Decision Description | Evaluated Options | Architectural & Financial Recommendation | Business & Technical Impact | Approval Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DEC-01** | **Billing** | **Credit System Denomination Ratio** | A: 1 credit = $1.00<br>B: 100 credits = $1.00 ($0.01/credit)<br>C: 1,000 credits = $1.00 | **Option B (100 credits = USD $1.00).** Permits integer token accounting in database without fractional floating-point rounding errors. | Affects Prisma schema integer fields and frontend credit wallet displays. | **PENDING OWNER APPROVAL** |
| **DEC-02** | **Finance** | **Subscription Credit Expiry Policy** | A: Rollover indefinitely<br>B: Expire at monthly billing reset<br>C: 90-day rolling expiration | **Option B (Expire at monthly reset for subscription credits; 12 months for purchased packs).** | Eliminates deferred revenue balance-sheet liabilities; unlocks ~20% breakage revenue. | **PENDING OWNER APPROVAL** |
| **DEC-03** | **Pricing** | **Proposed Subscription Tier Schedule** | A: Flat $49 plan only<br>B: Tiered: $29 (Starter), $49 (Creator), $79 (Pro), $149 (Biz), $299 (Agency)<br>C: Freemium with usage-only payg | **Option B (Tiered model with clear credit allotments).** Gives SMBs and agencies appropriate team seats and quotas. | Anchors customer acquisition, unit economics, and MRR projections. | **PENDING OWNER APPROVAL** |
| **DEC-04** | **Pricing** | **Top-Up Pack Volume Discounts** | A: Zero discount<br>B: Tiered discounts (0% on $10, 4% on $25, 10% on $50, 15% on $100, 20% on $250) | **Option B (Tiered volume discount).** Incentivizes high-volume creators to prepay cash upfront. | Accelerates cash collection and improves cash flow. | **PENDING OWNER APPROVAL** |
| **DEC-05** | **Merchant**| **International Payment Entity Setup** | A: Domestic Nepal Gateway (eSewa/Khalti)<br>B: Multi-currency Stripe Entity (US/UK/Singapore)<br>C: Merchant of Record (Paddle / LemonSqueezy) | **Option B or C.** Domestic Nepal gateways cannot settle recurring international credit cards in USD. MoR (Paddle) handles global sales tax/VAT automatically. | Determines legal entity registration and tax liability. | **PENDING OWNER APPROVAL** |
| **DEC-06** | **AI Models**| **Primary Diffusion Image Engine** | A: Replicate SDXL<br>B: Fal.ai Flux.1 [schnell] & [pro]<br>C: OpenAI DALL-E 3 only | **Option B (Fal.ai Flux.1 Schnell primary, Pro for high-res, DALL-E 3 fallback).** Offers lowest cost ($0.0035/img) and sub-2s generation speed. | Determines generation latency, image quality, and unit margins. | **PENDING OWNER APPROVAL** |
| **DEC-07** | **AI Video** | **Primary Video Generation Engine** | A: Runway Gen-3 Alpha Turbo<br>B: Luma Dream Machine<br>C: Kling AI Standard API | **Option A (Runway Gen-3 Alpha Turbo primary at $0.25/5s; Luma fallback).** Best motion coherence and developer API reliability. | Governs video credit pricing (75 credits / $0.75 retail) and queue throttling. | **PENDING OWNER APPROVAL** |
| **DEC-08** | **Hosting** | **Initial Compute & Database Provider** | A: Pure AWS (EC2 + RDS + S3)<br>B: Hostinger KVM VPS + Neon Serverless Postgres + Cloudflare R2 | **Option B (Hybrid Hostinger + Neon + R2).** Delivers $16,000–$63,000/yr in savings and $0 egress fees. | Minimizes initial burn rate; permits break-even at just 6–11 paying customers. | **PENDING OWNER APPROVAL** |
| **DEC-09** | **Product** | **Launch Scope: Seven-Studio MVP** | A: Launch all 28 studios at once<br>B: Launch with 7 Core Studios (Chat, Writing, Research, SEO, Agents, Productivity, Business OS) | **Option B (7 Core Studios).** Lowers operational risk; focuses on high-margin text/data workflows. | Focuses engineering velocity on shipping within 4–6 weeks. | **PENDING OWNER APPROVAL** |
| **DEC-10** | **Phase 7B**| **Authorization to Commence Phase 7B**| A: Defer implementation<br>B: Formally authorize Phase 7B Sprint 1 implementation | **Option B.** All Stage 0 documentation (0.1 through 0.5) is complete and verified. Repository is ready for execution. | Initiates concrete engineering work on `SEC-01`, `SEC-02`, and `SEC-03`. | **PENDING OWNER APPROVAL** |

---

## 2. Project Owner Sign-Off Protocol

To formally authorize any decision or release Phase 7B for engineering execution:
1. Review the proposed recommendations above.
2. Confirm approval in conversation (e.g. *"Approved: DEC-01 through DEC-10, proceed with Phase 7B"*).
3. The engineering team will transition to Sprint 1 implementation without deviating from approved specifications.
