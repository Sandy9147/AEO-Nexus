# AEO Nexus — Customer Cohorts, Revenue Projections & Break-Even Analysis (Stage 0.4)

**Document Reference:** `docs/stage-0/28-customer-cohorts-revenue-and-break-even.md`  
**Author:** Senior SaaS Financial Analyst & FinOps Consultant  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Currency Standard:** USD ($); Reference conversions in NPR.

---

## 1. Customer Cohort Usage & Unit Margin Profiles

To model real-world platform performance, we evaluate 6 distinct customer cohorts across differing studio usage patterns:

| Customer Cohort | Typical Subscription Tier | Monthly Inflow (Sub + Top-Up) | Primary Studio Usage | Monthly Raw AI Spend | Allocated Fixed Infra | Payment Fee (Stripe) | Net Contribution / User | Net Gross Margin (%) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Casual Personal** | Starter ($29/mo) | **$29.00** | Chat, Writing, Basic Images | $4.25 | $0.12 | $1.14 | **$23.49** | **81.0%** |
| **2. Frequent Creator** | Creator ($49/mo) | **$59.00** ($49 sub + $10 pack)| Images, Voice, 15 Video clips | $16.50 | $0.25 | $2.31 | **$39.94** | **67.7%** |
| **3. Professional** | Professional ($79/mo) | **$89.00** ($79 sub + $10 pack)| Research, SEO, Plans, Writing | $21.20 | $0.45 | $3.38 | **$63.97** | **71.9%** |
| **4. Small Business** | Business ($149/mo) | **$174.00** ($149 sub + $25 pack)| Websites, Marketing, CRM, Docs | $48.50 | $1.20 | $6.40 | **$117.90** | **67.8%** |
| **5. Marketing Agency** | Agency ($299/mo) | **$399.00** ($299 sub + $100 pack)| High-vol Video, Ads, Clients | $124.00 | $3.50 | $14.27 | **$257.23** | **64.5%** |
| **6. Enterprise Org** | Enterprise ($999/mo) | **$1,499.00** ($999 + $500 pack)| Apps, Sandboxes, Bulk API | $420.00 | $12.00 | $52.77 | **$1,014.23** | **67.7%** |

---

## 2. Platform Revenue & Financial Model Across 4 Customer Scale Stages

We model platform financials at 4 representative operational milestones:

```
Stage A: 250 Paying Customers   (Early Traction)
Stage B: 1,000 Paying Customers (Product-Market Fit)
Stage C: 5,000 Paying Customers (Scaling SaaS Engine)
Stage D: 20,000 Paying Customers (Global Super-Platform)
```

### 2.1 Consolidated Monthly Financial Schedule

| Financial Metric | Stage A: 250 Customers | Stage B: 1,000 Customers | Stage C: 5,000 Customers | Stage D: 20,000 Customers |
| :--- | :--- | :--- | :--- | :--- |
| **Cohort Distribution** | 120 Starter, 60 Creator, 45 Pro, 20 Biz, 5 Agency | 450 Starter, 250 Creator, 180 Pro, 90 Biz, 30 Agency | 2,100 Starter, 1,300 Creator, 900 Pro, 550 Biz, 150 Agency | 8,000 Starter, 5,500 Creator, 3,800 Pro, 2,100 Biz, 600 Agency |
| **Monthly Subscription Revenue** | $14,945.00 | $65,580.00 | $333,200.00 | $1,348,000.00 |
| **Top-Up Credit Pack Revenue** | $1,850.00 | $8,800.00 | $46,500.00 | $192,000.00 |
| **Total Gross Inflow (USD)** | **$16,795.00** (~2.26M NPR) | **$74,380.00** (~10.03M NPR) | **$379,700.00** (~51.18M NPR) | **$1,540,000.00** (~207.59M NPR) |
| **Raw AI Provider API Burn** | -$4,420.00 | -$19,650.00 | -$102,400.00 | -$418,000.00 |
| **Fixed Infrastructure Overhead**| -$112.00 (Hostinger KVM) | -$308.73 (Multi-VPS + Neon) | -$1,550.43 (Clustered VPS) | -$6,850.00 (Multi-Region Cloud) |
| **Cloudflare R2 Storage & Ops** | -$4.50 | -$24.50 | -$145.00 | -$680.00 |
| **Payment Fees (Stripe ~3.4%)** | -$615.00 | -$2,750.00 | -$13,950.00 | -$56,200.00 |
| **Transactional Email & Alerts** | -$20.00 | -$50.00 | -$180.00 | -$450.00 |
| **Refunds & Chargeback Buffer** | -$170.00 | -$745.00 | -$3,800.00 | -$15,400.00 |
| **Total Cost of Goods Sold (COGS)**| **-$5,341.50** | **-$23,528.23** | **-$122,025.43** | **-$497,580.00** |
| **Gross Profit (USD)** | **$11,453.50** | **$50,851.77** | **$257,674.57** | **$1,042,420.00** |
| **Gross Margin (%)** | **68.2%** | **68.4%** | **67.9%** | **67.7%** |
| *Gross Profit in NPR Reference* | *~1,543,932 NPR / mo* | *~6,854,818 NPR / mo* | *~34,734,532 NPR / mo* | *~140,518,216 NPR / mo* |

---

## 3. Break-Even Analysis

### 3.1 Break-Even Formulas

$$\text{Contribution Margin per User } (CM_u) = \text{ARPU} - \text{Variable Cost per User } (VC_u)$$

$$\text{Break-Even Paying Customers } (N_{\text{be}}) = \frac{\text{Fixed Monthly Overhead}}{\text{Weighted Average } CM_u}$$

### 3.2 Break-Even Calculation Across ARPU Scenarios

Assuming a baseline Early MVP fixed operational overhead of **$250.00 / month** (Hostinger KVM VPS, Neon Launch Plan, Cloudflare Pro, Sentry, Resend):

| Pricing Tier / Plan | Monthly Price | Average Variable Cost (AI + Stripe) | Contribution Margin / Customer | Break-Even Customer Count | Break-Even MRR |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Starter Only ($29)** | $29.00 | $5.39 | **$23.61** | **11 Customers** | **$319.00** |
| **Creator Only ($49)** | $49.00 | $15.81 | **$33.19** | **8 Customers** | **$392.00** |
| **Professional Only ($79)**| $79.00 | $22.58 | **$56.42** | **5 Customers** | **$395.00** |
| **Blended Platform Mix** | **$67.18** (Weighted) | **$21.36** (Weighted) | **$45.82** (Weighted) | **6 Customers** | **$403.08** |

### Strategic Takeaway:
Because fixed infrastructure costs on the Hostinger/Neon hybrid architecture are exceptionally lean (~$86–$250/mo), **AEO Nexus reaches operational cash break-even with just 6 to 11 active paying customers**.

---

## 4. Heavy-User Impact & Margin Shielding

A common failure mode in generative AI SaaS products is a tiny fraction of heavy users consuming hundreds of dollars in raw video and image generation while paying a flat $29/mo fee.

### The AEO Nexus Defense:
1. **No Unlimited Video or Audio:** All video, audio, and image jobs debit credits directly from the user's wallet.
2. **Quota Cap on Included Credits:** A $29 Starter plan includes 2,500 credits. 1 video clip burns 75 credits. The maximum theoretical video clips possible without purchasing top-up packs is **33 clips** ($8.25 raw cost to AEO Nexus).
3. **Guaranteed Minimum Margin:** Even if a user spends 100% of their credits on the most expensive video generation, the platform raw cost is capped at **$8.25**, leaving **$20.75 in gross profit (71.5% margin)** on that user!
4. **Top-Up Revenue Multiplier:** When heavy users want more videos, they **must buy credit packs** ($10, $50, $100), which directly inject high-margin cash inflow.

---

## 5. Sensitivity Analysis Across 7 Stress Vectors

We test the resiliency of the financial model at the 1,000-customer milestone ($74,380 monthly revenue, $50,851 gross profit baseline):

| Stress Scenario | Specific Disturbance | Direct Cost Impact | Adjusted Monthly Gross Profit | Adjusted Gross Margin | Viability Verdict & Strategic Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. AI Prices +25%** | Upstream provider rates rise 25% | API spend increases by $4,912/mo | $45,939 | **61.8%** | **PASS.** Margins remain above 60% floor. Adjust credit tariff table. |
| **2. AI Usage 2x** | Users burn 2x more tokens/images | Customers exhaust credits mid-month; top-ups rise | $62,100 | **66.5%** | **HIGHLY PROFITABLE.** Top-up credit pack sales accelerate. |
| **3. Video Spikes 5x** | Demand shifts heavily toward video | Credits burn 10x faster; video quotas hit | $58,400 | **64.2%** | **PASS.** Heavy users fund their own compute via credit packs. |
| **4. Heavy User Conc.** | Top 1% of users consume 30% of jobs | Quota caps force top-up purchases | $52,100 | **67.0%** | **PASS.** No unmetered exposure exists on any tier. |
| **5. Price Drop -15%** | Competitive pressure forces 15% discount| Revenue falls by $11,157/mo | $39,694 | **62.8%** | **PASS.** Platform remains strongly cash-flow positive. |
| **6. Stripe Fees +1.5%** | 100% international card surcharge | Fees increase by $1,115/mo | $49,736 | **66.9%** | **PASS.** Absorbed easily by healthy gross margin. |
| **7. Infra Scales 3x** | Server/DB costs triple unexpectedly | Fixed infra increases by $617/mo | $50,234 | **67.5%** | **NEGLIGIBLE.** Fixed infra is < 1% of gross revenue at scale. |
