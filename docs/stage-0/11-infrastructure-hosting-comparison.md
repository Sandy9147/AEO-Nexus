# AEO Nexus — Infrastructure & Hosting Comparison (Stage 0.2)

**Document Reference:** `docs/stage-0/11-infrastructure-hosting-comparison.md`  
**Author:** Cloud Infrastructure Architect & SaaS Cost Optimization Engineer  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Hostinger VPS vs. AWS vs. Hybrid Infrastructure Evaluation, Edge CDN Routing, and Multi-Region Readiness.

---

## 1. Hosting Architecture Comparison

To determine the most technically sound and cost-effective deployment topology, three options are evaluated against our initial operational target:
- **Baseline Workload Assumption:** 100–1,000 active workspaces, 20–100 concurrent active users, 500–5,000 media assets, variable multi-modal AI generation.

### 1.1 Comparative Infrastructure Analysis

| Dimension | Option A: Hostinger VPS (Dedicated VM) | Option B: Full AWS Native (ECS/RDS/ElastiCache) | Option C: Recommended Hybrid (Hostinger + Managed Cloud) |
| :--- | :--- | :--- | :--- |
| **API & Web Compute** | Hostinger KVM VPS (4–8 vCPU, 16–32 GB RAM, NVMe) running Docker Compose. | AWS ECS (Fargate) containers with Application Load Balancer. | Hostinger KVM VPS for API, Web & Worker compute nodes. |
| **Relational Database**| Self-hosted PostgreSQL on VPS disk (high ops burden). | AWS RDS PostgreSQL Multi-AZ ($150–$300/mo). | Managed **Neon Serverless PostgreSQL** (autoscaling, PITR backups). |
| **Queue & Cache (Redis)**| Dockerized Redis container with AOF append-only persistence on VPS. | AWS ElastiCache Redis cluster ($60–$120/mo). | Dockerized Redis container on VPS with automated nightly backup. |
| **Object Storage** | Local VPS disk (risks disk exhaustion, zero redundancy). | AWS S3 Standard + CloudFront ($0.09/GB egress fee). | **Cloudflare R2** (S3-compatible, **$0.00 egress fees**). |
| **Edge CDN & WAF** | Direct server exposure or basic Nginx. | AWS CloudFront + AWS WAF ($40–$100/mo). | **Cloudflare Free/Pro Zone** (Global edge caching, SSL, WAF). |
| **Monthly Fixed Cost** | **$15 – $35 / month** | **$350 – $800+ / month** | **$25 – $65 / month** |
| **Operational Overhead**| High (manual DB maintenance, single point of failure).| Low (fully managed cloud operations). | **Low to Medium** (stateless compute; managed DB/storage). |
| **Scalability Limit** | Up to ~500 concurrent users before VPS CPU bottleneck. | Virtually unlimited horizontal autoscaling. | Up to ~1,000 customers seamlessly before scaling compute. |

---

## 2. Strategic Hosting Recommendation: The Pragmatic Hybrid Model

**Recommendation:** Deploy the **Hybrid Architecture (Option C)** for initial production and the first 1,000 customers.

```mermaid
graph TD
    subgraph GlobalUsers ["Global End-Users"]
        U1["Desktop Users"]
        U2["Mobile Users"]
    end

    subgraph CloudflareEdge ["Edge Layer (Cloudflare)"]
        CF_DNS["Cloudflare DNS & SSL"]
        CF_WAF["Cloudflare WAF & DDoS Shield"]
        CF_CDN["Static Asset Edge Caching"]
        CF_R2["Cloudflare R2 Object Storage\n(Zero Egress Fees)"]
    end

    subgraph HostingerCompute ["Compute Tier (Hostinger VPS - Ubuntu 24.04 LTS)"]
        REV_PROXY["Nginx / Caddy Reverse Proxy"]
        API_APP["NestJS API Container (:4000)"]
        WEB_APPS["Next.js Web Portals (:3000 - :3004)"]
        WORKER_APP["BullMQ Background Worker"]
        LOCAL_REDIS["Redis 7 Container (:6379 - AOF Persistence)"]
    end

    subgraph ManagedData ["Managed Data Tier (Serverless Cloud)"]
        NEON_DB[("Neon Serverless PostgreSQL\n(AWS us-east-2)\nPoint-in-Time Recovery")]
    end

    U1 & U2 --> CF_DNS
    CF_DNS --> CF_WAF --> CF_CDN
    CF_CDN -->|Dynamic API/Web Traffic| REV_PROXY
    CF_CDN -->|Signed Media URLs| CF_R2

    REV_PROXY --> API_APP & WEB_APPS
    API_APP & WORKER_APP --> LOCAL_REDIS
    API_APP & WORKER_APP --> NEON_DB
    API_APP & WORKER_APP --> CF_R2
```

### Why This Model Wins:
1. **Unbeatable Unit Economics:** Fixed hosting costs remain under $60/month while serving hundreds of businesses, preserving capital for AI API compute and customer acquisition.
2. **Stateless Compute Portability:** Because the database (Neon) and storage (Cloudflare R2) live on independent managed cloud infrastructure, the Hostinger compute node is completely stateless. Migrating compute to AWS ECS or a larger dedicated server requires only launching the Docker containers and switching a Cloudflare DNS record.
3. **Enterprise Resilience without Cloud Tax:** Automatic database failover, backups, and zero-egress CDN storage are provided by Neon and Cloudflare without paying AWS's premium management overhead.

---

## 3. Global Platform Readiness & Staged Multi-Region Strategy

### 3.1 Edge Routing & Global Latency Optimization
- **Cloudflare Edge Acceleration:** Static Next.js frontend bundles and client-side assets are cached across 300+ global Cloudflare edge locations, delivering sub-25ms page loads worldwide.
- **Dynamic API Routing:** API requests travel over Cloudflare's optimized Tier-1 backbone directly to the origin VPS.

### 3.2 Global Multi-Tenant Capabilities
1. **Timezone & Localization:** Stored per workspace in `BusinessProfile.timezone`. All system database records adhere to strict UTC timestamps (`DateTime @default(now())`).
2. **Multi-Currency Billing:** Stripe handles currency conversion and local payment methods (SEPA, iDEAL, Cards) with platform credit balances denominated in normalized credits.
3. **Data Residency & Privacy Compliance:** GDPR / CCPA compliant account deletion cascades through all relational models (`User` -> `Session`, `WorkspaceMembership`, `Asset`).

### 3.3 Multi-Region Scaling Roadmap
- **Phase 1 (Current / Initial Production):** Single-region primary compute and database (US East) with global edge CDN caching via Cloudflare.
- **Phase 2 (Growth - 5,000+ Customers):** Multi-region read replicas for Neon PostgreSQL in EU and Asia to provide ultra-low latency dashboard reading, with writes routed to US East.
- **Phase 3 (Enterprise - 25,000+ Customers):** Multi-region container clusters on AWS ECS / EKS with geo-routed ingress.
