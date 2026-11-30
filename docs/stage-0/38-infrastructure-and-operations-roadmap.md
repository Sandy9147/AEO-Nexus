# AEO Nexus — Infrastructure & Operations Scaling Roadmap (Stage 0.5)

**Document Reference:** `docs/stage-0/38-infrastructure-and-operations-roadmap.md`  
**Author:** Senior Cloud Solutions Architect & DevOps Lead  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Operational Philosophy:** Lean Cloud Portability, Zero Vendor Lock-In, Metric-Driven Infrastructure Scaling.

---

## 1. Multi-Stage Operational Evolution

The infrastructure scales across **4 operational phases**, expanding compute and database tiers strictly in response to measured application telemetry:

```
[Phase A: Early MVP Architecture] (~$86 / mo)
Single Hostinger KVM 4 VPS (API + Portals) + Neon Serverless DB + Cloudflare R2
                        |
                        | (Trigger: Sustained CPU > 65% or Queue Lag > 2.5s)
                        v
[Phase B: Decoupled Worker Architecture] (~$308 / mo)
1x Hostinger KVM 4 (API/Web) + 1x Hostinger KVM 4 (BullMQ Workers) + Upstash Redis
                        |
                        | (Trigger: CCU > 350 or Data > 500 GB)
                        v
[Phase C: Clustered High-Availability Architecture] (~$1,550 / mo)
Load-Balanced API Nodes + Dedicated Worker Cluster + Neon Scale Pool + Cloudflare Biz
                        |
                        | (Trigger: Enterprise SLA / Multi-Region Latency)
                        v
[Phase D: Global Multi-Region Enterprise Infrastructure] (~$9,715 / mo)
Multi-Region Kubernetes (EKS/GKE) + Global Neon Read Replicas + Cloudflare Enterprise
```

---

## 2. Granular Scaling Metrics & Workload Isolation Triggers

| Infrastructure Tier | Baseline Specification | Operational Metric Trigger | Target Scaling Action | Impact & Cost Adjustment |
| :--- | :--- | :--- | :--- | :--- |
| **Worker Engine (`apps/worker`)** | Shared VPS process with API | Background queue latency > **2.5 seconds** for > 5% of jobs; or Worker CPU > **65%**. | Deploy dedicated Hostinger KVM 4 VPS dedicated strictly to BullMQ workers. | +$19.99/mo; isolates long-running video/image jobs from client API. |
| **Database Compute (Neon)** | 0.5 – 1.5 CUs autoscaling | Average connection wait time > **15ms**; or sustained compute > **2.5 CUs**. | Transition from Launch Plan ($19) to Scale Plan ($69/mo + $0.106/CU-hr). | +$50–$150/mo; unlocks dedicated compute pool and zero-downtime scaling. |
| **Database Storage (Neon)** | Included 10 GB storage | Total relational storage exceeds **40 GB**. | Configure automatic Neon storage expansion ($1.50/GB-month). | Marginal usage cost; zero downtime or provisioning required. |
| **Redis Cache & Queues** | Self-hosted Redis on host | Redis memory consumption > **75%** of allocated host RAM; or Redis drops packets. | Migrate to **Upstash Managed Redis Enterprise** or dedicated Redis node. | +$28–$65/mo; guarantees 99.99% queue availability and replication. |
| **Browser Scraping (`STUDIO-011`)**| In-process Puppeteer instances| Scraping job causes API memory spikes > **1.5 GB**, triggering Out-of-Memory (OOM). | Offload scraping to dedicated **Browserless.io** cluster or isolated container pool. | +$50/mo; completely eliminates host zombie Chrome process leaks. |
| **Code Sandboxes (`STUDIO-010`)**| Cloud API (`E2B`) | Code execution runtime charges exceed **$1,500 / month**. | Deploy self-hosted **Firecracker microVM** cluster on dedicated bare-metal server. | +$180/mo fixed server cost; yields ~80% savings on heavy sandbox builds. |
| **API Serving Layer** | Single Hostinger VPS node | API CPU > **75%** for 10 continuous minutes; or active WebSocket connections > **1,500**. | Spin up secondary Hostinger VPS node; configure Cloudflare Load Balancing. | +$35/mo; achieves active-active high availability with instant failover. |

---

## 3. Storage Lifecycle Policies & Asset Retention (Cloudflare R2)

To prevent media asset storage costs from compounding indefinitely:
1. **Scratch & Preview Assets:** Intermediate image drafts, unedited audio clips, and temporary PDF text chunks are tagged with `lifecycle: ephemeral` and automatically deleted after **30 days**.
2. **Published Customer Assets:** Final generated logos, videos, and published websites have permanent retention as long as the customer maintains an active subscription.
3. **Churned Account Archive:** When a workspace is deleted or abandoned for > 90 days, assets are compressed into a cold archive bucket (`storage: cold`) with customer notification before deletion.

---

## 4. Disaster Recovery & Business Continuity (BC/DR)

* **Recovery Point Objective (RPO):** **< 1 minute** (Achieved via Neon continuous write-ahead log [WAL] archiving and point-in-time recovery).
* **Recovery Time Objective (RTO):** **< 15 minutes** (Achieved via pre-scripted Docker Compose / Terraform deployment recipes).
* **Daily Offsite Backups:** Daily automated database dump (`pg_dump`) executed at 02:00 UTC, encrypted via AES-256, and stored in an isolated secondary Cloudflare R2 bucket in a separate geographic region.
* **Monthly Recovery Drill:** Every 30 days, an automated test script restores the latest production backup into an isolated staging Neon branch and runs integration smoke tests.
