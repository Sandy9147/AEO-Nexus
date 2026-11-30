# AEO Nexus — Technology Stack Audit (Stage 0.1)

**Audit Date:** 2026-11-30  
**Repository:** `Sandy9147/AEO-Nexus`  
**Purpose:** Technical evaluation of all languages, frameworks, runtime engines, libraries, and architectural boundaries in the AEO Nexus codebase.

---

## 1. Core Languages & Runtime Versions

| Technology | Configured Version | Engine / Environment | Assessment & Recommendations |
| :--- | :--- | :--- | :--- |
| **Node.js** | `>=20.0.0` (Active: `v24.x`) | Host / Container Runtime | Modern LTS target. Note: Node 24 strip-only TS loader requires compiling shared packages emitting enums. Addressed via package builds. |
| **TypeScript** | `^5.7.2` | Workspace-wide compiler | Strong typing across packages. All 15 workspace packages pass `tsc --noEmit`. |
| **Dart / Flutter**| `Dart 3.x / Flutter 3.x` | Cross-platform Mobile SDK | Clean static analysis (`flutter analyze` 0 issues). |
| **SQL Engine** | PostgreSQL 16 (Neon) | Serverless Relational DB | Hosted Neon serverless with PgBouncer connection pooling. |

---

## 2. Frontend Frameworks & Libraries

### 2.1 Next.js 14 (App Router)
- **Version:** `^14.2.20` across all 5 web apps (`apps/public-web`, `apps/customer-web`, `apps/agency-web`, `apps/admin-web`, `apps/superadmin-web`).
- **Rendering Architecture:** Server and Client components using App Router.
- **Strengths:**
  - Modern layout streaming, route grouping, and SEO optimization.
  - Native TypeScript support and API route handlers.
- **Weaknesses / Risks:**
  - Fast compiler caching on Windows sandbox environments can occasionally encounter transient file locking during parallel multi-portal builds. Sequential turbo execution resolves this.
  - Web applications (`agency-web`, `admin-web`, `superadmin-web`) currently share skeleton shells and need dedicated view implementations.

### 2.2 Styling & Design Tokens
- **Tailwind CSS:** `^3.4.17`
- **Design Token Preset:** `packages/ui/src/tailwind.preset.js` and `packages/ui/src/tokens.ts`
- **Palette Alignment:** Primary teal (`#087F75`), mint (`#EFF7F5`, `#DCEFE9`), borders (`#E6EBE9`), card surface (`#FFFFFF`), text (`#17212B`, `#667085`).
- **Typography:** Inter typography scale (26–32px page headings, 18–22px section headings, 14–15px body, 12–13px supporting).
- **Icons:** `lucide-react: ^1.73.0` providing lightweight SVG line icons.

### 2.3 Mobile App (Flutter)
- **State Management:** `flutter_riverpod: ^2.5.1`
- **Navigation:** `go_router: ^14.0.0`
- **Secure Keychain Storage:** `flutter_secure_storage: ^9.0.0`
- **Strengths:** Clean, idiomatic separation of providers, routers, and screens. Follows material design guidelines with theme matching the web design tokens.

---

## 3. Backend Architecture & Middleware

### 3.1 NestJS 10 Framework
- **Version:** `@nestjs/core: ^10.4.15`, `@nestjs/common: ^10.4.15`, `@nestjs/platform-express: ^10.4.15`
- **Strengths:**
  - Modular enterprise architecture with dependency injection.
  - Built-in validation pipelines via `class-validator` and `class-transformer`.
  - Comprehensive guard ecosystem (`JwtAuthGuard`, `RateLimiterGuard`, `WorkspaceMembershipGuard`, `PlatformRoleGuard`, `WorkspaceRoleGuard`).
- **Identified Weaknesses:**
  - Heavy reliance on `@typescript-eslint/no-explicit-any` in service methods (128 lint warnings in `apps/api`), which should be systematically replaced with explicit DTOs from `@aeo-nexus/contracts`.

### 3.2 Database Layer (Prisma ORM)
- **Version:** `@prisma/client: 5.22.0`, `prisma: 5.22.0`
- **Datasource:** PostgreSQL with dual connection URLs:
  - `DATABASE_URL`: Pooled connection string via PgBouncer for runtime transactions.
  - `DIRECT_URL`: Direct connection string for migration execution.
- **Schema Validation:** 26 models, 13 enums. Schema validation passes cleanly (`prisma validate`).
- **Strengths:** High developer productivity, type-safe queries, migration tracking table `_prisma_migrations`.
- **Risks:** Serverless cold-starts on Neon when direct connection times out after idle periods; handled via warm-up and connection retry logic.

### 3.3 Asynchronous Queue & Background Worker
- **Queue Technology:** `bullmq: ^5.34.4` powered by `ioredis: ^5.4.2`
- **Worker Package:** `apps/worker`
- **Strengths:** Clean decoupling of heavy long-running tasks (AI completions, research scraping, website generation) from API request/response cycle.
- **Weaknesses:**
  - Redis connection failure stops job processing. Needs explicit dead-letter queues and automated failure alerting.
  - Local development without Docker requires an external or mock Redis instance.

---

## 4. Shared Monorepo Packages

### 4.1 `@aeo-nexus/contracts`
- Single source of truth for all network contracts, request/response DTOs, and domain interfaces.
- Eliminates schema drift between backend NestJS services and frontend client applications.

### 4.2 `@aeo-nexus/api-client`
- Client SDK wrapping standard `fetch` with automatic bearer token attachment, workspace header injection (`x-workspace-id`), and error handling.

### 4.3 `@aeo-nexus/auth`
- Common authentication primitives: `signJwtHmacSha256`, `verifyJwtHmacSha256`, password hashing wrappers, and cryptographic envelope tools.

### 4.4 `@aeo-nexus/permissions`
- RBAC permission engine. Defines `PlatformRole` and `WorkspaceRole` matrices, permission checkers, and hierarchical role boundaries.

### 4.5 `@aeo-nexus/ai`
- Multi-provider AI abstractions: `IAiProviderAdapter`, model capabilities catalog (`MODEL_CATALOG`), chat message roles, token pricing schemas, and streaming chunk protocols.

### 4.6 `@aeo-nexus/workflow-engine`
- Lightweight DAG execution engine for multi-step automated workflows.

---

## 5. Technology Stack Recommendations

1. **Strict Types:** Progressively eliminate `any` types in `apps/api` and `packages/contracts` to enforce zero-warning strict typing.
2. **Redis High Availability:** For production deployment (Hostinger VPS or AWS), deploy Redis with persistence (AOF/RDB) or use managed Redis (e.g., Upstash or AWS ElastiCache).
3. **Storage Provider:** Implement AWS S3 / Cloudflare R2 adapter in `apps/api/src/assets` to transition from local file storage to signed object storage.
4. **AI Multi-Modal SDK:** Upgrade `packages/ai` to include multi-modal adapters for image generation, text-to-speech, and document parsing.
