# AEO Nexus — Testing, Security Verification & Release Strategy (Stage 0.5)

**Document Reference:** `docs/stage-0/37-testing-security-and-release-strategy.md`  
**Author:** Security Architect & Engineering Delivery Lead  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Policy:** Passing Unit Tests Alone Do Not Qualify a Build for Release. All 16 Testing Dimensions & Security Gates Must Pass.

---

## 1. The 16 Testing Dimensions

To guarantee multi-tenant security, zero financial leakage, and high platform availability, the testing pipeline enforces 16 distinct validation dimensions:

| # | Testing Dimension | Specific Verification Scope | Target Tools | Failure Condition |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Unit Testing** | Individual pure functions, DTO validators, formatting helpers, token math. | Jest / Vitest | Any assertion failure. Minimum 85% branch coverage on core logic. |
| **2** | **Integration Testing**| Controller $\rightarrow$ Service $\rightarrow$ Prisma Repository interactions. | Supertest + Neon Branch | Database constraint violation or unhandled service exception. |
| **3** | **API Contract Testing**| OpenAPI/Swagger schema compliance; request and response payload shapes. | Spectral / Dredd | API response deviates from `@aeo-nexus/contracts` DTO schema. |
| **4** | **End-to-End (E2E)** | Full customer journeys in browser from login to generation to asset export. | Playwright | UI element missing, broken navigation, or client runtime error. |
| **5** | **Tenant Isolation** | User in Workspace A attempts to read, edit, or delete assets in Workspace B. | Jest Integration | Any response other than **HTTP 403 Forbidden** or **HTTP 404**. |
| **6** | **RBAC Authorization**| Matrix testing of `OWNER`, `ADMIN`, `MEMBER`, and `GUEST` permission bounds. | Jest Integration | Lower-privileged role successfully accesses administrative endpoints. |
| **7** | **Security Regression**| Verifies all 22 Phase 7A.3 security fixes (`jti` enforcement, MFA step-up). | Custom Security Suite | Token replay succeeds or missing `jti` is accepted. |
| **8** | **Credit Concurrency**| 50 simultaneous parallel API calls against a wallet containing 5 credits. | Autocannon / k6 | Wallet balance drops below zero, or > 5 jobs succeed (Double spend). |
| **9** | **Idempotency** | Duplicate Stripe webhook payloads or retried generation requests sent twice. | Jest Integration | Wallet credited twice for the same `idempotencyKey` / event ID. |
| **10**| **Worker Failure & DLQ**| Simulates upstream provider HTTP 500/504; verifies 2 retries then DLQ move.| BullMQ Test Harness | Job retries infinitely or fails to release reserved credits. |
| **11**| **Storage Presigning** | Tests presigned URL generation, 15-minute expiration, and invalid MIME upload.| `@aws-sdk/s3` + R2 | Client uploads unapproved file type (e.g. `.exe`) or token reuse after expiry.|
| **12**| **Provider Fallback** | Simulates primary Gemini/OpenAI outage; verifies automatic fallback routing. | Mock Service Worker | Request fails completely without falling back to secondary provider. |
| **13**| **API Performance** | 95th percentile latency on metadata endpoints under 200 concurrent users. | k6 Load Tests | P95 latency exceeds **200ms** on cached endpoints. |
| **14**| **Streaming TTFT** | Time-to-first-token on `/conversations/:id/stream` SSE endpoints. | Custom Benchmark | First token delivery latency exceeds **500ms**. |
| **15**| **Disaster Recovery** | Point-in-time recovery (PITR) restoration of database to isolated branch. | Neon CLI Script | Data loss exceeds 1 minute of transactions during simulated crash. |
| **16**| **Billing Reconciliation**| Audits sum of `CreditLedgerEntry` rows against `CreditWallet.balance`. | SQL Audit Worker | Any ledger variance ($\sum \text{Entries} \neq \text{Balance}$). Zero tolerance.|

---

## 2. Three-Tier Release Gates (Dev $\rightarrow$ Staging $\rightarrow$ Production)

```
[Development Environment]
           |
     (Gate 1: Pre-Merge CI)
     - Typecheck (tsc across all 16 packages)
     - Linting (zero ESLint errors)
     - Unit & Integration Test Suites Pass
     - Secret Scanner (Gitleaks clean)
           |
           v
[Staging Environment (Isolated Neon Branch & R2 Staging Bucket)]
           |
     (Gate 2: Pre-Release Staging Gate)
     - Security Regression Suite (22 Phase 7A.3 scenarios pass)
     - Concurrency & Double-Spend Tests Pass
     - End-to-End Playwright Journeys Pass
     - Performance Benchmark (P95 < 200ms)
     - Manual Lead Architect Verification
           |
           v
[Production Environment (Hostinger Cluster + Production Neon + Cloudflare)]
           |
     (Gate 3: Post-Deploy Verification)
     - Synthetic Health Check Ping (BetterStack)
     - Database Migration Status (`prisma migrate status` verified clean)
     - Smoke Test (1 real generation executed and verified on live worker)
     - Zero Sentry Error Spikes during 15-minute observation window
```

---

## 3. Automated Rollback & Containment Triggers

An automated rollback to the previous stable release commit is triggered immediately if any of the following occur within 30 minutes of deployment:
1. Sentry unhandled exception rate exceeds **1.0%** of total API requests.
2. BullMQ job failure rate exceeds **3.0%** on any generation queue.
3. Billing reconciliation job detects any discrepancy between wallet balances and ledger entries.
4. Database connection pool wait times spike above **50ms**.
