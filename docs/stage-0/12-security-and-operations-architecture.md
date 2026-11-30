# AEO Nexus — Security & Operations Architecture (Stage 0.2)

**Document Reference:** `docs/stage-0/12-security-and-operations-architecture.md`  
**Author:** Security Architect & Cloud Infrastructure Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Security Defense-in-Depth, Remediation Carry-Forward, Observability, Telemetry, and Operational Incident Response.

---

## 1. Security Architecture & Threat Defense

### 1.1 Resolution Status of Outstanding Findings (SEC-01 through SEC-05)

| Finding ID | Security Finding | Remediation Architecture Design | Target Implementation Phase |
| :--- | :--- | :--- | :--- |
| **SEC-01** | Root `.env.example` MFA Documentation | Synchronize `MFA_ENCRYPTION_KEY`, `MFA_RECOVERY_PEPPER`, and `MFA_ENCRYPTION_KEYS` from `apps/api/.env.example` into root `.env.example`. | Immediate (Stage 0.3) |
| **SEC-02** | Distributed Redis-Backed Rate Limiting | Replace in-memory map in `RateLimiterGuard` with Redis token-bucket implementation using `ioredis`. Enforces sliding-window limits across all API replicas. | Immediate (Phase 7B) |
| **SEC-03** | Stateless Private Object Storage | Transition from local disk storage in `AssetsModule` to Cloudflare R2 with time-limited signed URLs (15-min upload, 60-min download). | Immediate (Phase 7B) |
| **SEC-04** | Explicit Typing for API Service Boundaries | Refactor 128 instances of `@typescript-eslint/no-explicit-any` in `apps/api/src` to strict DTO contracts from `@aeo-nexus/contracts`. | Progressive Refactor |
| **SEC-05** | Production Domain Whitelisting | Enforce strict CORS whitelist matching verified production origins (`https://app.aeonexus.com`, `https://agency.aeonexus.com`, `https://admin.aeonexus.com`). | Production Deployment |

---

## 2. Authentication, Session & Access Control Guarantees

```mermaid
graph TD
    subgraph AuthRequest ["Incoming Authentication Flow"]
        REQ["POST /auth/login"]
    end

    subgraph Validation ["Credential & Session Engine"]
        CRED["Verify Email & Password Hash (bcrypt)"]
        MFA_CHK{"Is MFA Required?"}
        GEN_SESS["Issue Session & Refresh Tokens\n(7-Day Sliding Window)"]
        ISSUE_CHALLENGE["Generate Persisted MfaChallenge\n(UUID jti, 5-Min Expiry)"]
    end

    subgraph MfaVerification ["MFA Verification Step"]
        SUBMIT["POST /auth/mfa/login\n(mfaTicket with UUID jti + TOTP code)"]
        ATOMIC_VERIFY["Atomic updateMany (One-Time Consumption)\nconsumedAt == null && invalidatedAt == null"]
        STEP_CHK["Verify TOTP Counter Step > mfaLastUsedStep\n(Monotonic Replay Defense)"]
    end

    REQ --> CRED --> MFA_CHK
    MFA_CHK -->|No| GEN_SESS
    MFA_CHK -->|Yes| ISSUE_CHALLENGE
    ISSUE_CHALLENGE -.-> SUBMIT
    SUBMIT --> ATOMIC_VERIFY --> STEP_CHK --> GEN_SESS
```

1. **Cryptographic Protection of TOTP Secrets:**
   - Secrets are encrypted at rest using AES-256-GCM with versioned envelopes (`v1:<iv>:<tag>:<ciphertext>`).
   - Replay protection enforces monotonic BigInt steps (`mfaLastUsedStep`), strictly rejecting replayed codes within the same or prior 30-second window.
2. **Session Revocation & Sliding Invalidation:**
   - Active sessions are recorded in `Session` table. Changing a user password or invoking logout invalidates all stored sessions immediately.
3. **Step-Up Authentication for High-Risk Actions:**
   - Recovery code regeneration requires both the current password and a fresh, non-replayed TOTP code.

---

## 3. Observability, Logging & Incident Alerting

A staged observability architecture ensures comprehensive system visibility without imposing massive operational costs during early production:

### 3.1 Observability Stack Roadmap

| Staging Tier | Logging Strategy | Metrics & Monitoring | Error & Crash Tracking | Alerting Destination |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 (Initial Production)** | Structured JSON logs via Winston to stdout / Docker logs. | Lightweight health probes (`/health/live`, `/health/ready`, `/health/db`) via UptimeRobot / BetterStack. | **Sentry** (free/developer tier) for frontend and NestJS exceptions. | Slack / Discord webhook & Email alerts. |
| **Tier 2 (Growth - 1,000+ Customers)**| Centralized log aggregation via Grafana Loki or Datadog. | **Prometheus** metrics exporter + **Grafana** dashboard (API latency, BullMQ queue depth). | Sentry Team plan with distributed tracing. | PagerDuty on-call escalation for critical outage events. |

### 3.2 Key Performance Indicators (KPIs) & Health Metrics
1. **API Gateway Telemetry:** HTTP request latency (p50, p95, p99), error rates (4xx, 5xx), active concurrent connections.
2. **AI Provider Health:** Per-provider success rate, fallback frequency, upstream latency, token consumption velocity.
3. **Queue & Worker Health:** Active jobs, queue wait latency, failure rate, dead-letter queue count.
4. **Database Health:** Active connection pool utilization, query latency, compute scaling state.
5. **Security Events:** Failed login bursts (brute-force detection), rate-limit trigger counts, unauthorized tenant boundary access attempts.
