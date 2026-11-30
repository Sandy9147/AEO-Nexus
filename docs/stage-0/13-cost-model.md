# AEO Nexus — Comprehensive Cost Model & Financial Architecture (Stage 0.2)

**Document Reference:** `docs/stage-0/13-cost-model.md`  
**Author:** SaaS Cost Optimization Engineer & Cloud Infrastructure Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Infrastructure Tiers, Variable AI Provider Costs, Unit Economics, Spend Caps, and Budget Guardrails.

---

## 1. Cost Architecture Overview

A sustainable SaaS platform requires decoupling **fixed infrastructure overhead** (compute, database, storage) from **variable consumption costs** (AI API tokens, image/video generations, payment transaction fees).

```
Total Monthly Cost = Fixed Hosting + Variable AI APIs + Object Storage + Payment Fees + Operations
```

*(Note: All third-party provider rates are based on published benchmarks as of late 2024 / 2025 and require validation against current official provider pricing prior to commercial launch).*

---

## 2. Infrastructure Cost Breakdown by Scale Tier

### 2.1 Tier 1: Local Development & Staging
- **Hostinger VPS / Local Workstation:** $0 – $15/month.
- **Neon PostgreSQL (Free / Dev Tier):** $0/month (Shared compute up to 0.5 GB storage).
- **Redis:** Local Docker container ($0/month).
- **Cloudflare R2 (Free Tier):** $0/month (First 10 GB storage free, 10M read ops free).
- **Sentry / Uptime Monitoring (Free Tiers):** $0/month.
- **Total Fixed Cost:** **~$0 – $15 / month**.

### 2.2 Tier 2: Initial Commercial Production (100–1,000 Customers / 20–100 Concurrent)
- **Compute Tier (Hostinger KVM 4 VPS):** 4 vCPU, 16 GB RAM, 200 GB NVMe -> **~$18 – $25 / month**.
- **Database Tier (Neon Launch / Scale Plan):** Autoscaling 0.25 to 2 CUs with PITR -> **~$19 – $45 / month**.
- **Object Storage (Cloudflare R2):** 50 GB media storage + $0 egress -> **~$0.75 – $2 / month**.
- **Edge Routing & WAF (Cloudflare Pro):** Enhanced WAF and DDoS shield -> **$20 / month** (or $0 on Free tier).
- **Transactional Email (SendGrid Essentials):** Up to 50,000 emails/month -> **$19.95 / month**.
- **Monitoring (BetterStack + Sentry Developer):** Synthetic probes and error tracking -> **$10 – $25 / month**.
- **Total Fixed Infrastructure Cost:** **~$68 – $137 / month**.

### 2.3 Tier 3: Growing Platform (1,000–5,000 Customers / 100–500 Concurrent)
- **Compute Tier (Dedicated Bare Metal or Clustered VPS):** 8–16 vCPU, 32–64 GB RAM -> **~$80 – $160 / month**.
- **Database Tier (Neon Scale Plan):** Dedicated compute, read replicas in EU/Asia -> **~$120 – $280 / month**.
- **Object Storage (Cloudflare R2):** 500 GB media assets + $0 egress -> **~$7.50 – $15 / month**.
- **Managed Redis (Upstash / Dedicated Node):** High availability with replication -> **~$30 – $60 / month**.
- **Edge Routing (Cloudflare Business):** Advanced bot protection & custom SSL -> **$200 / month**.
- **Total Fixed Infrastructure Cost:** **~$437 – $715 / month**.

---

## 3. Variable AI Generation Unit Economics

Because the platform orchestrates 28 studios, generation costs vary by several orders of magnitude across modalities:

### 3.1 Estimated Provider Unit Costs *(Verification Required)*

| Generation Modality | Representative Model | Unit Measurement | Estimated Upstream Provider Cost | Platform Retail Credit Price | Gross Margin Target |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fast LLM Completion** | Gemini 1.5 Flash / GPT-4o Mini | Per 1,000 Tokens | ~$0.00015 – $0.0003 | 1 Credit (~$0.001) | **70% – 85%** |
| **Advanced LLM Reasoning**| Claude 3.5 Sonnet / GPT-4o | Per 1,000 Tokens | ~$0.005 – $0.015 | 10 Credits (~$0.01) | **65% – 75%** |
| **Standard AI Image** | Flux Schnell / SDXL | Per Image Generation | ~$0.003 – $0.010 | 15 Credits (~$0.015)| **60% – 70%** |
| **High-Def AI Image** | Flux Pro / DALL-E 3 | Per Image Generation | ~$0.040 – $0.080 | 80 Credits (~$0.080)| **60% – 65%** |
| **AI Voice / Audio (TTS)** | ElevenLabs Flash | Per 1,000 Characters | ~$0.015 – $0.030 | 35 Credits (~$0.035)| **60% – 70%** |
| **AI Video Generation** | Runway Gen-3 / Kling / Luma | Per 5-Second Clip | ~$0.20 – $0.50 | 500 Credits (~$0.50)| **55% – 65%** |

*(Gross Margin Principle: The platform targets an aggregate 60%–75% gross margin on raw AI API compute across all studio operations).*

---

## 4. Multi-Tier Workload Projections

### 4.1 Scenario A: Low Usage (Early Beta / 250 Active Customers)
- Monthly Platform Revenue (Mix of Starter $29 & Growth $79): ~$9,500
- Fixed Infrastructure: ~$90
- Variable AI API Burn: ~$2,200
- Stripe Processing Fees (2.9% + $0.30): ~$350
- **Net Operational Margin:** **~$6,860 / month (72% margin)**

### 4.2 Scenario B: Medium Usage (1,000 Customers with Growing Multi-Modal Usage)
- Monthly Platform Revenue: ~$45,000
- Fixed Infrastructure: ~$135
- Variable AI API Burn: ~$12,500
- Stripe Processing Fees: ~$1,600
- Cloudflare R2 Storage (200 GB): ~$3
- **Net Operational Margin:** **~$30,762 / month (68% margin)**

### 4.3 Scenario C: Heavy Media Workloads (High Video & Image Generation)
- If 20% of users consume high volumes of video and high-def image credits:
- The immutable double-entry ledger ensures that every video generation is pre-funded through purchased credit packages.
- **Financial Protection:** Because credits are deducted prior to upstream dispatch, heavy media workloads **increase gross profit dollars** rather than draining platform margins.

---

## 5. Cost Optimization Levers & Hard Spending Guardrails

1. **Prompt & Context Caching:** Enable Anthropic and Google Gemini prompt caching for repetitive system instructions and brand profiles, reducing input token costs by up to 50–75%.
2. **Deterministic Fallbacks for Low-Value Tasks:** Route internal text formatting, translation, and classification to low-cost models (`gemini-1.5-flash` or `gpt-4o-mini`).
3. **Zero-Egress Asset Delivery:** Delivering media over Cloudflare R2 rather than AWS S3 eliminates thousands of dollars in monthly bandwidth charges.
4. **Automated Provider Hard Spending Caps:** Configure upstream API billing accounts (OpenAI, Google Cloud, Anthropic, Replicate) with hard monthly spending thresholds and alerting webhooks to prevent runaway billing spikes.
