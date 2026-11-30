# AEO Nexus — Hostinger vs. AWS Infrastructure Comparison & Migration Triggers (Stage 0.4)

**Document Reference:** `docs/stage-0/29-hostinger-vs-aws-cost-comparison.md`  
**Author:** Senior Cloud Solutions Architect & FinOps Consultant  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Core Strategy:** Maximize Runway via Lean Hybrid Hosting (Hostinger + Neon + Cloudflare R2); Execute Precision Migration to AWS Only When Triggered by Workload & Compliance.

---

## 1. Executive Cost Comparison Across Scale Stages

The table below contrasts the monthly infrastructure cost of the **AEO Nexus Recommended Hybrid Stack** (Hostinger KVM VPS + Neon Postgres + Cloudflare R2 + Cloudflare Edge) against a **Pure AWS Stack** (EC2/ECS + AWS RDS Postgres Multi-AZ + AWS S3 with Egress):

| Scale Stage | Active Customer Base | Recommended Hybrid Stack Cost | Pure AWS Stack Cost | Monthly Cost Delta | Annual Savings via Hybrid Architecture |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Stage 1: Dev / Staging** | Internal Team | **$6.99 / mo** | **~$125.00 / mo** | +$118.01 (17.8x AWS) | **$1,416 / year** |
| **Stage 2: Early MVP** | 50 – 200 MAC | **$86.07 / mo** | **~$485.00 / mo** | +$398.93 (5.6x AWS) | **$4,787 / year** |
| **Stage 3: Growth Launch** | 500 – 1,500 MAC | **$308.73 / mo** | **~$1,650.00 / mo** | +$1,341.27 (5.3x AWS)| **$16,095 / year** |
| **Stage 4: Scaling SaaS** | 5,000 – 10,000 MAC | **$1,550.43 / mo** | **~$6,800.00 / mo** | +$5,249.57 (4.4x AWS)| **$62,994 / year** |
| **Stage 5: Enterprise** | 25,000 – 100,000 MAC| **$9,715.00 / mo** | **~$28,500.00 / mo**| +$18,785.00 (2.9x AWS)| **$225,420 / year** |

---

## 2. Granular Architectural Component Comparison

### 2.1 Compute (Web & API Serving)
* **Hostinger KVM 4 / 8 VPS:** Costs **$14.99 – $34.99 / mo** for 4 to 8 dedicated vCPU and 16 to 32 GB RAM with unmetered NVMe storage and 16–32 TB monthly bandwidth.
* **AWS Equivalent (`t4g.xlarge` / ECS Fargate):** Costs **~$98.11 / mo** for compute alone + **$8.00 / mo** EBS GP3 volume + NAT Gateway fees (**$32.40 / mo**) = **~$138.50 / mo per instance** (4x more expensive).

### 2.2 Relational Database Tier
* **Neon Serverless PostgreSQL:** Scales compute automatically from 0.25 to 8.0 CUs ($0.106/CU-hr), automatically spins down idle branches, provides instant point-in-time recovery (PITR), and costs **$19 – $180 / mo** during early to mid growth.
* **AWS RDS PostgreSQL (Multi-AZ):** A dedicated `db.t4g.large` Multi-AZ cluster costs **~$216.00 / mo** + storage + provisioned IOPS (**~$280.00 / mo total**), whether database traffic is active or idle.

### 2.3 Object Storage & The Bandwidth "Egress Trap"
* **Cloudflare R2:** Costs **$0.015 / GB-mo** storage with **$0.00 Internet Egress Fees**. Serving 20 TB of video and image downloads costs exactly **$0.00** in network transit!
* **AWS S3 Standard:** Costs **$0.023 / GB-mo** storage + **$0.09 / GB internet data transfer**. Serving that same 20 TB of media downloads on AWS S3 incurs a punishing **$1,800.00 / month bandwidth bill**!

---

## 3. Measurable Migration Triggers (When to Shift Workloads to AWS)

Do not migrate to AWS based on vanity metrics or arbitrary user counts. Move specific subsystems only when the following measurable operational thresholds are crossed:

```
[Hostinger Hybrid Baseline]
           |
           +---> Metric: Sustained Worker CPU > 75% or Queue Lag > 5s?
           |     YES ---> Move apps/worker to AWS ECS Fargate or Hetzner High-Compute Cluster
           |
           +---> Metric: Customer demands SOC2 Type II, HIPAA, or dedicated AWS VPC Peering?
           |     YES ---> Deploy Enterprise Single-Tenant VPC on AWS
           |
           +---> Metric: Neon DB connection pool wait > 15ms at peak?
           |     YES ---> Upgrade to Neon Enterprise Dedicated Compute with Multi-Region Read Replicas
           |
           +---> Storage Egress: Never move media assets to AWS S3.
                 Keep Cloudflare R2 for all media distribution to preserve zero egress.
```

### Detailed Subsystem Migration Matrix:

| Subsystem | Baseline Location | Migration Trigger Metric | Target Destination | Migration Effort & Risk |
| :--- | :--- | :--- | :--- | :--- |
| **User Web Portals** | Hostinger KVM VPS | Global page load TTFB > 250ms for EU/Asia visitors. | Cloudflare Pages / Vercel Edge | **LOW** (Zero database dependency; simple SSR deployment). |
| **Core API (`apps/api`)** | Hostinger KVM VPS | Single node memory saturation > 80% with > 3,000 req/sec. | AWS ECS Fargate or Hetzner Clustered Nodes | **MEDIUM** (Requires containerized CI/CD pipeline and Application Load Balancer). |
| **Worker Engine (`apps/worker`)**| Hostinger KVM VPS | Heavy video/audio jobs stall fast text jobs for > 3 seconds. | AWS ECS Fargate Autoscaling Worker Pool | **LOW** (Decoupled BullMQ architecture allows drop-in worker scaling). |
| **Code Sandboxes (`STUDIO-010`)**| E2B Managed Cloud | Monthly sandbox charges exceed **$1,500 / month**. | Self-hosted Firecracker microVM cluster on AWS Bare Metal | **HIGH** (Requires Linux kernel virtualization engineering and security hardening). |
| **Relational Database** | Neon Postgres | Data volume exceeds **1.5 TB** or enterprise customer requires dedicated AWS GovCloud/VPC. | AWS Aurora PostgreSQL (Multi-AZ) | **HIGH** (Requires zero-downtime logical replication migration window). |

---

## 4. Financial Evaluation: GPU Self-Hosting vs. Pay-Per-Generation Cloud APIs

A frequent architectural trap in AI startups is attempting to buy or rent dedicated GPU servers (e.g., Nvidia A100/H100 clusters) to self-host models before achieving massive steady-state volume.

### Financial Comparison:
* **Dedicated 8x Nvidia H100 Cloud Node (Lambda Labs / RunPod):**
  * Rental Rate: **~$24.00 / hour = ~$17,520 / month** ($210,240 / year).
  * Infrastructure Engineering Team: At least 1 Senior MLOps Engineer to maintain vLLM/TGI drivers, model weights, uptime, and fallback failovers (~$150,000 / year).
  * **Total Self-Hosted Cost:** **~$30,000+ / month fixed**, regardless of customer usage!
* **Pay-Per-Generation Cloud APIs (OpenAI, Gemini, Fal.ai, Runway, ElevenLabs):**
  * Fixed Cost: **$0.00 / month**.
  * At 1,000 active customers: Total API spend across all studios is **~$19,650 / month**.
  * **No idle waste:** If usage drops at night, costs drop to $0. If a model improves (e.g. Flux $\rightarrow$ Flux 2), upgrade requires updating an API string rather than rebuilding a GPU cluster.

### Conclusion:
**AEO Nexus must strictly utilize external multi-modal APIs at this stage.** Dedicated GPU self-hosting is financially unjustified until the platform sustains over **250,000 image/video generations per month** with an 85%+ continuous GPU utilization duty cycle.
