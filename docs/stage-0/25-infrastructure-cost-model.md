# AEO Nexus — Comprehensive Infrastructure Cost Model Across 5 Scale Stages (Stage 0.4)

**Document Reference:** `docs/stage-0/25-infrastructure-cost-model.md`  
**Author:** Senior Cloud Solutions Architect & FinOps Consultant  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Hosting Architecture:** Hostinger Hybrid Cloud (KVM VPS Compute + Neon Serverless Postgres + Cloudflare R2 Object Storage + Cloudflare Edge CDN)

---

## 1. Scale Stage Definitions & Concurrency Assumptions

To prevent under-provisioning or wasteful over-allocation, the infrastructure is modeled across **5 distinct growth stages**:

| Scale Stage | Total Registered Users | Monthly Active Customers (MAC) | Peak Concurrent Users (CCU) | Daily Generation Operations | Monthly Data Ingest / Storage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Stage 1: Dev & Testing** | Internal Team (5) | N/A | 1 – 3 | ~100 | < 1 GB |
| **Stage 2: Early MVP** | 100 – 500 | 50 – 200 | 5 – 25 | 1,000 – 5,000 | 5 – 20 GB |
| **Stage 3: Growth Launch** | 1,000 – 3,000 | 500 – 1,500 | 50 – 150 | 25,000 – 75,000 | 100 – 300 GB |
| **Stage 4: Scaling SaaS** | 10,000 – 25,000 | 5,000 – 10,000 | 350 – 800 | 250,000 – 600,000 | 1,000 – 3,000 GB |
| **Stage 5: Global Enterprise** | 50,000 – 150,000 | 25,000 – 100,000 | 2,000 – 8,000 | 2,500,000 – 8,000,000 | 10,000 – 40,000 GB |

---

## 2. Comprehensive Cost Breakdown by Stage

### Stage 1: Development & Testing (Local Workstation + Cloud Sandbox)
* **Compute (Hostinger KVM 2 Dev VPS):** $6.99/mo (Runs staging API & web applications).
* **Database (Neon Free Tier):** $0.00/mo (0.5 GB Postgres, shared compute).
* **Redis:** $0.00/mo (Docker container on staging VPS).
* **Object Storage (Cloudflare R2 Free Tier):** $0.00/mo (First 10 GB free).
* **CDN & Edge Security:** $0.00/mo (Cloudflare Free).
* **Email:** $0.00/mo (Resend Free Tier, 3,000 emails/mo).
* **Monitoring:** $0.00/mo (Sentry Developer Free Tier).
* **Fixed Infrastructure Total:** **$6.99 / month** (~942 NPR).

---

### Stage 2: Early MVP (100–500 Users / 50–200 Active)

| Component | Provider & Specification | Low Usage | Base Case | High Usage |
| :--- | :--- | :--- | :--- | :--- |
| **API & Web Compute** | Hostinger KVM 4 VPS (4 vCPU, 16 GB RAM, 200 GB NVMe) | $11.99 | $14.99 | $19.99 |
| **Database Compute** | Neon Launch Plan (Dedicated 0.5 CU minimum, autoscaling to 1.5 CU) | $19.00 | $24.50 | $38.00 |
| **Database Storage** | Neon Storage (10 GB included in Launch, $1.50/GB beyond) | $0.00 | $0.00 | $7.50 |
| **Redis & Queue** | Self-hosted Redis on KVM 4 VPS + Upstash fallback | $0.00 | $3.00 | $7.00 |
| **Object Storage (R2)** | Cloudflare R2 (25 GB average media storage @ $0.015/GB) | $0.23 | $0.38 | $0.75 |
| **R2 Operations** | Class A ($4.50/1M) + Class B ($0.36/1M) | $0.50 | $1.20 | $2.50 |
| **Edge Security & CDN** | Cloudflare Free / Pro Tier ($20/mo WAF) | $0.00 | $20.00 | $20.00 |
| **Transactional Email** | Resend Pro Plan (Up to 50k emails/mo) | $20.00 | $20.00 | $20.00 |
| **Observability** | Sentry Developer ($0) + BetterStack Uptime ($0) | $0.00 | $0.00 | $15.00 |
| **Automated Backups** | Hostinger NVMe Daily Snapshots + Neon Automated PITR | $2.00 | $2.00 | $4.00 |
| **Monthly Fixed Infra** | **Total Monthly Infrastructure Overhead** | **$53.72** | **$86.07** | **$134.74** |
| *In Nepalese Rupee* | *Converted at 1 USD = 134.80 NPR* | *~7,241 NPR* | *~11,602 NPR* | *~18,163 NPR* |

---

### Stage 3: Growth Launch (1,000–3,000 Users / 500–1,500 Active)

At Stage 3, background job processing and API serving are separated onto distinct compute instances to guarantee sub-100ms API response times.

| Component | Provider & Specification | Low Usage | Base Case | High Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Web & API Compute** | Hostinger KVM 4 VPS (4 vCPU, 16 GB RAM) — User-facing apps | $14.99 | $19.99 | $19.99 |
| **Worker Node Compute** | Hostinger KVM 4 VPS (4 vCPU, 16 GB RAM) — BullMQ job execution | $14.99 | $19.99 | $19.99 |
| **Database (Compute)** | Neon Scale Plan (Autoscaling 1.0 to 3.0 CUs) | $69.00 | $98.00 | $145.00 |
| **Database (Storage)** | Neon 50 GB active data storage | $0.00 | $15.00 | $45.00 |
| **Managed Redis** | Upstash Dedicated / High-Throughput Redis Cluster | $15.00 | $28.00 | $45.00 |
| **Object Storage (R2)** | Cloudflare R2 (250 GB media assets @ $0.015/GB) | $3.60 | $5.25 | $9.00 |
| **R2 Class A & B Ops** | 2M writes + 15M reads | $4.50 | $7.50 | $14.00 |
| **Edge Security & CDN** | Cloudflare Pro Plan (Managed WAF + Polish Image Opt) | $20.00 | $20.00 | $20.00 |
| **Transactional Email** | SendGrid / Resend (Up to 100k emails/mo) | $20.00 | $35.00 | $60.00 |
| **Monitoring & Sentry** | Sentry Team ($26) + BetterStack Uptime & On-Call ($24) | $50.00 | $50.00 | $50.00 |
| **Automated Backups** | Offsite R2 Database pg_dump dumps + Hostinger snapshots | $6.00 | $10.00 | $16.00 |
| **Monthly Fixed Infra** | **Total Monthly Infrastructure Overhead** | **$218.08** | **$308.73** | **$443.98** |
| *In Nepalese Rupee* | *Converted at 1 USD = 134.80 NPR* | *~29,397 NPR* | *~41,617 NPR* | *~59,848 NPR* |

---

### Stage 4: Scaling SaaS (10,000–25,000 Users / 5,000–10,000 Active)

At Stage 4, browser automation (Puppeteer/Playwright scraping) and code sandbox execution are split into dedicated worker pools.

| Component | Provider & Specification | Low Usage | Base Case | High Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Web Portals Pool** | 2x Hostinger KVM 8 VPS (Load balanced Next.js portals) | $59.98 | $69.98 | $79.98 |
| **Core API Cluster** | 2x Hostinger KVM 8 VPS (NestJS modular API clustering) | $59.98 | $69.98 | $79.98 |
| **Worker Cluster** | 2x Hostinger KVM 8 VPS (Dedicated BullMQ generation workers)| $59.98 | $69.98 | $79.98 |
| **Headless Browser Pool**| 1x Hostinger KVM 8 VPS (Isolated Puppeteer/Scraping pool) | $29.99 | $34.99 | $39.99 |
| **Database (Compute)** | Neon Scale Pool (Autoscaling 2.0 to 8.0 CUs with Read Replicas)| $180.00 | $295.00 | $480.00 |
| **Database (Storage)** | Neon 500 GB active relational data & vector embeddings | $60.00 | $95.00 | $150.00 |
| **Managed Redis** | Upstash Enterprise / Clustered High-Memory Redis | $65.00 | $110.00 | $180.00 |
| **Object Storage (R2)** | Cloudflare R2 (2.5 TB active video, audio, image assets) | $37.35 | $52.50 | $90.00 |
| **R2 Class A & B Ops** | 15M writes + 100M presigned reads | $25.00 | $48.00 | $85.00 |
| **Edge Security & CDN** | Cloudflare Business Tier (Custom SSL, Bot Management) | $200.00 | $200.00 | $200.00 |
| **Transactional Email** | High-volume dedicated IP delivery (350k emails/mo) | $120.00 | $180.00 | $250.00 |
| **Monitoring & APM** | Sentry Business + BetterStack Infrastructure Pro | $110.00 | $145.00 | $190.00 |
| **Code Sandboxes (E2B)** | Isolated container environments for App & Software Builder | $65.00 | $125.00 | $240.00 |
| **Disaster Recovery** | Cross-region S3/R2 backups + snapshot sync | $25.00 | $45.00 | $80.00 |
| **Monthly Fixed Infra** | **Total Monthly Infrastructure Overhead** | **$1,077.28**| **$1,550.43**| **$2,224.93**|
| *In Nepalese Rupee* | *Converted at 1 USD = 134.80 NPR* | *~145,217 NPR*| *~208,998 NPR*| *~299,920 NPR*|

---

### Stage 5: Global Enterprise Platform (50,000–150,000 Users / 25,000–100,000 Active)

At Stage 5, enterprise customers require multi-region low latency, dedicated customer VPC isolation, and compliance certifications (SOC2/ISO27001).

| Component | Specification & Architecture Tier | Base Case (USD) | Base Case (NPR) |
| :--- | :--- | :--- | :--- |
| **Edge Network & Anycast Routing**| Cloudflare Enterprise with Advanced DDoS & Bot Mitigation | $1,500.00 | ~202,200 NPR |
| **Web & API Compute Clusters** | 6x Clustered Cloud Compute Nodes across US, EU & Asia-Pacific | $750.00 | ~101,100 NPR |
| **Asynchronous Worker Pools** | 8x Clustered BullMQ High-Memory Workers | $980.00 | ~132,104 NPR |
| **Headless Scraping & Research Pool**| Isolated browser containers with residential proxy rotation | $650.00 | ~87,620 NPR |
| **Database Tier (Neon Enterprise)**| Dedicated compute nodes, read-replicas in 3 global regions | $1,850.00 | ~249,380 NPR |
| **High-Performance Vector Store** | pgvector indexed tables + hybrid dedicated vector cluster | $450.00 | ~60,660 NPR |
| **High-Throughput Redis Fabric** | Dedicated multi-node Redis cluster with automatic failover | $350.00 | ~47,180 NPR |
| **Object Storage (Cloudflare R2)**| 35 TB media assets, user documents, generated videos | $525.00 | ~70,770 NPR |
| **Class A & B Storage Requests** | 120M Class A + 800M Class B operations | $350.00 | ~47,180 NPR |
| **Code Sandboxes & Compilation**| Dedicated E2B / Firecracker microVM cluster for App Studio | $850.00 | ~114,580 NPR |
| **Enterprise Transactional Email**| Multiple dedicated IP pools, Mailgun / Postmark Enterprise | $450.00 | ~60,660 NPR |
| **Observability, APM & SOC Logs** | Datadog / Sentry Enterprise + cold-storage audit retention | $850.00 | ~114,580 NPR |
| **Disaster Recovery & Compliance**| Immutable write-once-read-many (WORM) storage, active failover| $450.00 | ~60,660 NPR |
| **Total Monthly Infrastructure** | **Stage 5 Total Infrastructure Baseline** | **$9,715.00** | **~1,309,582 NPR** |

---

## 3. Workload Isolation Triggers & Architecture Thresholds

Do not operate all workloads on a monolithic compute node beyond the Early MVP stage. The following table defines strict, verifiable metrics that trigger infrastructure decoupling:

| Workload Domain | Initial Deployment | Isolation Metric Trigger | Target Isolated Infrastructure |
| :--- | :--- | :--- | :--- |
| **Background Job Processing (`apps/worker`)** | Shared VPS with API | Queue latency exceeds **2.5 seconds** for > 5% of jobs, or Worker CPU > 65% continuously. | Dedicated KVM VPS instance running only Node.js BullMQ worker processes. |
| **Headless Web Scraping & Research (`STUDIO-011`)**| In-process Puppeteer | Memory spikes > 1.5 GB per scrape, or zombie Chrome processes crash host API. | Dedicated headless browser pool (`browserless.io` or isolated Docker node with memory cgroups). |
| **Code Sandbox Execution (`STUDIO-010`)** | Not implemented locally | Execution of untrusted customer Python/Node.js code. **Zero trust requirement.** | MicroVM sandboxing via **E2B** or **Firecracker** with strict network isolation. |
| **Video Transcoding & FFMPEG (`STUDIO-013`)** | Cloud API only | Queue wait time > 30s or local CPU pegs at 100% during H.264 clip chunking. | Dedicated GPU or high-vCPU spot worker pool processing media queues. |
| **Database Autoscaling (`Neon Postgres`)** | 0.25 – 1.0 CU | Average connection pool wait > 10ms or IOPS ceiling reached. | Transition from Launch Plan to dedicated Scale Plan with read replicas in US/EU. |
