# AEO Nexus — Repository Audit (Stage 0.1)

**Audit Date:** 2026-11-30  
**Target Repository:** `Sandy9147/AEO-Nexus`  
**Current Branch:** `master`  
**Latest Commit SHA:** `4d778f9`  
**Audit Scope:** Full Monorepo Architecture, Applications, Shared Packages, Modules, Routes, APIs, Data Models, Migrations, and Verification Test Suites.

---

## 1. Monorepo & Workspace Configuration

The AEO Nexus repository is structured as a pnpm workspace orchestrated by Turborepo (`v2.11.11`).

### Workspace Layout
- **Root Directory:** `C:\Users\sande\Desktop\AEO Nexus`
- **Package Manager:** `pnpm@9.15.4` (engines requirement: `node >=20.0.0`, `pnpm >=9.0.0`)
- **Workspace Globs (`pnpm-workspace.yaml`):**
  - `apps/*`
  - `packages/*`
- **Turborepo Pipeline (`turbo.json`):**
  - `build`: Depends on `^build`, outputs `.next/**`, `!.next/cache/**`, `dist/**`
  - `lint`: Depends on `^build`
  - `typecheck`: Depends on `^build`
  - `dev`: Cache disabled, persistent process
  - `clean`: Cache disabled

### Workspace Packages Summary (16 total: 8 Apps, 8 Shared Packages)

| Package Identifier | Workspace Path | Role / Technology | Typecheck / Build Status |
| :--- | :--- | :--- | :--- |
| `@aeo-nexus/public-web` | `apps/public-web` | Public Marketing & Solutions Web (Next.js 14) | Clean (0 errors) |
| `@aeo-nexus/customer-web` | `apps/customer-web` | Customer Business Operating System (Next.js 14) | Clean (0 errors) |
| `@aeo-nexus/agency-web` | `apps/agency-web` | Multi-Client Agency Portal (Next.js 14) | Clean (0 errors) |
| `@aeo-nexus/admin-web` | `apps/admin-web` | Internal Operations Portal (Next.js 14) | Clean (0 errors) |
| `@aeo-nexus/superadmin-web` | `apps/superadmin-web` | Platform Governance Portal (Next.js 14) | Clean (0 errors) |
| `mobile` | `apps/mobile` | Cross-Platform Client (Flutter 3.x / Dart) | Clean (0 issues) |
| `@aeo-nexus/api` | `apps/api` | Core Backend REST API (NestJS 10 / Express) | Clean (0 errors) |
| `@aeo-nexus/worker` | `apps/worker` | Background Processing Engine (Node.js / BullMQ) | Clean (0 errors) |
| `@aeo-nexus/ui` | `packages/ui` | Shared Design System, Tokens, & Components | Clean (0 errors) |
| `@aeo-nexus/contracts` | `packages/contracts` | DTOs, API Requests/Responses, Interfaces | Clean (0 errors) |
| `@aeo-nexus/api-client` | `packages/api-client` | Strongly-Typed HTTP SDK Client | Clean (0 errors) |
| `@aeo-nexus/auth` | `packages/auth` | JWT Utilities, Cryptography, Password Hashing | Clean (0 errors) |
| `@aeo-nexus/permissions` | `packages/permissions` | RBAC Matrix, Platform & Workspace Roles | Clean (0 errors) |
| `@aeo-nexus/config` | `packages/config` | Environment Schemas & Defaults | Clean (0 errors) |
| `@aeo-nexus/ai` | `packages/ai` | AI Interfaces, Model Catalog, Completion Types | Clean (0 errors) |
| `@aeo-nexus/workflow-engine` | `packages/workflow-engine` | Multi-Step Workflow Engine Core | Clean (0 errors) |

---

## 2. Frontend Applications Audit

### 2.1 Customer Web (`apps/customer-web`)
- **Port:** `3001`
- **Framework:** Next.js 14.2.20 (App Router), React 18.3.1, Tailwind CSS 3.4.17
- **Design Alignment:** Successfully refactored to the approved business-friendly green design system (`#087F75`, `#EFF7F5`, Inter typography scale, custom vector illustrations, animated photo project cards).
- **Existing Routes:**
  - `/` (Root landing redirect to dashboard/login)
  - `/login` (User login with JWT + MFA ticket interception)
  - `/register` (Workspace registration)
  - `/forgot-password`, `/reset-password`, `/verify-email`
  - `/workspaces` (Workspace switcher and onboarding trigger)
  - `/dashboard` (Executive Productivity Dashboard with KPI metrics, Quick Actions, Recent Projects, Activity Feed, and Team Feature Banner)
  - `/onboarding`, `/onboarding/business`, `/onboarding/brand`, `/onboarding/goals`, `/onboarding/complete` (Guided business setup wizard)
  - `/projects`, `/projects/new`, `/projects/[projectId]`, `/projects/[projectId]/settings`, `/projects/[projectId]/tasks` (Project and task management)
  - `/discover`, `/discover/research`, `/discover/research/new`, `/discover/research/[researchId]`, `/discover/aeo-research`, `/discover/audience`, `/discover/competitors`, `/discover/market-trends`, `/discover/opportunities`, `/discover/reports` (Research intelligence suite)
  - `/plan`, `/plan/strategies`, `/plan/strategies/new`, `/plan/strategies/[planId]`, `/plan/goals`, `/plan/milestones`, `/plan/priorities`, `/plan/roadmaps`, `/plan/reports`, `/plan/reviews` (Strategic roadmap builder)
  - `/build`, `/build/websites`, `/build/websites/new`, `/build/websites/[websiteId]`, `/build/websites/[websiteId]/editor`, `/build/websites/[websiteId]/pages`, `/build/websites/[websiteId]/design`, `/build/websites/[websiteId]/preview`, `/build/websites/[websiteId]/assets`, `/build/websites/[websiteId]/settings` (Website Builder Studio)
  - `/agent`, `/agent/conversations`, `/agent/conversations/[conversationId]`, `/agent/runs`, `/agent/runs/[runId]`, `/agent/settings` (AI Agent co-pilot studio)
  - `/assets`, `/assets/files`, `/assets/folders`, `/assets/knowledge`, `/assets/knowledge/new`, `/assets/knowledge/[documentId]`, `/assets/[assetId]` (Asset and knowledge hub)
  - `/team` (Team members and workspace role assignment)
  - `/settings` (Workspace preferences and user profile)
  - `/notifications` (Activity alerts and system notifications)
  - `/apps`, `/apps/[slug]` (Tool launcher)
  - `/automate` (Placeholder / Coming Soon)
  - `/billing` (Placeholder / Coming Soon)
  - `/grow` (Placeholder / Coming Soon)
  - `/market` (Placeholder / Coming Soon)
  - `/integrations` (Placeholder / Coming Soon)
- **API Connectivity:** Full REST integration via `@aeo-nexus/api-client` targeting `http://localhost:4000`. Bearer token authentication stored in `localStorage` with active workspace isolation header (`x-workspace-id`).

### 2.2 Public Web (`apps/public-web`)
- **Port:** `3000`
- **Framework:** Next.js 14.2.20 (App Router), React 18.3.1, Tailwind CSS
- **Routes:**
  - `/` (High-converting homepage with value propositions)
  - `/features` (Product features overview)
  - `/solutions`, `/solutions/[industry]` (Industry-specific vertical landing pages)
  - `/pricing` (Subscription tiers and feature matrices)
  - `/agency` (Agency partner program landing)
  - `/apps`, `/apps/[slug]` (Directory of available platform tools)
  - `/about`, `/contact`, `/blog`, `/resources`
  - `/legal/privacy`, `/legal/terms`
  - `/login`, `/register` (Redirects/entry points to customer portal)
- **State:** Functional marketing and informational layout.

### 2.3 Agency Portal (`apps/agency-web`)
- **Port:** `3002`
- **Framework:** Next.js 14.2.20 (App Router)
- **Routes:**
  - `/` (Agency dashboard placeholder)
  - `/login` (Agency operator login)
- **Status:** **PARTIAL / SHELL**. Authentication flow exists, but client switcher, multi-workspace aggregate billing, and client whitelabeling controls require complete implementation.

### 2.4 Admin Portal (`apps/admin-web`)
- **Port:** `3003`
- **Framework:** Next.js 14.2.20 (App Router)
- **Routes:**
  - `/` (Platform operations overview)
  - `/login` (Support agent & platform admin login)
- **Status:** **PARTIAL / SHELL**. Basic authentication guard and layout shell exist. Detailed support ticket management, user impersonation, and tenant inspection modules are pending.

### 2.5 Superadmin Portal (`apps/superadmin-web`)
- **Port:** `3004`
- **Framework:** Next.js 14.2.20 (App Router)
- **Routes:**
  - `/` (Global governance dashboard)
  - `/login` (Enforced mandatory MFA administrator login)
- **Status:** **PARTIAL / SHELL**. Integrates with mandatory Phase 7A MFA challenge flows, but global infrastructure metrics, tenant quota overrides, and platform billing ledgers require frontend views.

### 2.6 Mobile Application (`apps/mobile`)
- **Framework:** Flutter 3.x (Dart 3.x)
- **State Management:** Riverpod (`flutter_riverpod: ^2.5.1`)
- **Routing:** `go_router: ^14.0.0`
- **Storage:** `flutter_secure_storage: ^9.0.0` (biometric/secure keychain storage for access tokens)
- **Existing Screens:**
  - `LoginScreen` (`apps/mobile/lib/src/screens/login_screen.dart`): Secure authentication screen.
  - `HomeScreen` (`apps/mobile/lib/src/screens/home_screen.dart`): Mobile dashboard with real-time KPI overview and workspace switching.
- **Verification:** `flutter analyze` completed with **0 issues found**.

---

## 3. Backend & API Module Audit (`apps/api`)

The backend is built with NestJS 10 and Express, exposing REST endpoints with OpenAPI/Swagger documentation at `/docs`.

### 3.1 Module Inventory

| Module Name | File Path | Core Responsibilities |
| :--- | :--- | :--- |
| `AuthModule` | `apps/api/src/auth/` | JWT token issuing, refresh rotation, rate limiting, and Phase 7A.3 hardened MFA lifecycle. |
| `WorkspacesModule` | `apps/api/src/workspaces/` | Multi-tenant workspace provisioning, membership management, telemetry aggregation. |
| `BusinessModule` | `apps/api/src/business/` | Guided onboarding context: Business profile, brand kit, goals, audience definition. |
| `ProjectsModule` | `apps/api/src/projects/` | Workspace projects, tasks, kanban boards, milestone tracking. |
| `DiscoverModule` | `apps/api/src/discover/` | AI-assisted research, competitor tracking, market trend analysis, opportunity scoring. |
| `PlanModule` | `apps/api/src/plan/` | Strategic roadmapping, priority matrix generation, multi-stage growth plans. |
| `WebsiteModule` | `apps/api/src/build/` | Website generator: Themes, pages, sections, component tree generation, preview URLs. |
| `AiModule` | `apps/api/src/ai/` | Unified LLM router, tool execution registry, human approvals, and token usage accounting. |
| `AssetsModule` | `apps/api/src/assets/` | File metadata, upload presigning, folder hierarchies, and private asset isolation. |
| `KnowledgeModule` | `apps/api/src/knowledge/` | Document ingestion, text extraction, knowledge hub indexing for AI context. |
| `NotificationsModule`| `apps/api/src/notifications/`| Internal workspace alerts, unread counts, and activity broadcast. |
| `EmailModule` | `apps/api/src/email/` | Transactional email delivery (SendGrid adapter with development console logger). |
| `HealthModule` | `apps/api/src/health/` | Terminus health checks (`/health/live`, `/health/ready`, `/health/db`). |
| `CatalogModule` | `apps/api/src/catalog/` | Available tool & application registry for workspace launchers. |
| `PrismaModule` | `apps/api/src/prisma/` | Singleton database connection lifecycle via Prisma Client. |

---

## 4. Database Schema & Migration Inventory

- **Database Engine:** PostgreSQL (Hosted on Neon Serverless with connection pooling via PgBouncer).
- **Prisma Schema:** `apps/api/prisma/schema.prisma`
- **Total Models:** 26
- **Total Enums:** 13
- **Migration Status:** 11 migrations recorded, validated, and up to date.

### Complete List of Prisma Models:
1. `User`: Identity credentials, platform role, email verification, and hardened MFA envelope.
2. `Session`: Active user session tokens, user-agent, IP, and revocation timestamps.
3. `MfaChallenge`: Persisted lifecycle state for TOTP login and admin setup challenges with atomic consumption.
4. `Workspace`: Tenant root entity, slug, subscription tier, and active operational state.
5. `WorkspaceMembership`: User-to-workspace mapping with specific workspace RBAC roles.
6. `BusinessProfile`: Structured business context, industry, company size, and operating description.
7. `BrandProfile`: Colors, logo assets, brand voice, typography, and visual guidelines.
8. `TargetAudience`: Customer personas, demographics, pain points, and buyer behaviors.
9. `BusinessGoal`: Operational targets, timeline, priority, and progress tracking.
10. `Project`: Tenant projects grouping tasks, milestones, and strategic deliverables.
11. `ProjectTask`: Discrete actionable work items with priority, status, and assignee.
12. `AssetFolder`: Hierarchical folder structure for workspace assets.
13. `Asset`: File metadata, S3/R2 storage key, MIME type, file size, and access policies.
14. `KnowledgeDocument`: Structured reference documents ingested for retrieval-augmented generation.
15. `AiAgent`: Configured AI agents with system instructions, provider settings, and tool access.
16. `AiConversation`: Conversational session threads between users and AI agents.
17. `AiMessage`: Chat messages, role metadata, token usage metrics, and tool execution logs.
18. `AiApprovalRequest`: Guarded human-in-the-loop approvals for sensitive agent actions.
19. `AiUsageRecord`: Token accounting per model, provider, workspace, and estimated cost.
20. `ResearchProject`: Competitive and market intelligence analysis projects.
21. `ResearchFinding`: Key data points, sources, citations, and analytical observations.
22. `OpportunityScore`: Quantitative opportunity rankings based on market gaps and AEO metrics.
23. `StrategicPlan`: Multi-quarter business roadmaps, milestones, and tactical execution plans.
24. `PlanMilestone`: Time-bound strategic achievements with status and linked tasks.
25. `Website`: AI-generated websites with custom domain mappings, status, and theme association.
26. `WebsitePage`: Individual web pages, SEO/AEO metadata, routes, and structured section layouts.

---

## 5. Automated Test Suites Inventory

Located under `apps/api/scripts/`:

1. `test-phase2-auth-suite.ts`: Basic user registration, JWT authentication, and workspace isolation.
2. `test-phase3-suite.ts`: Business onboarding, brand profiles, and goal setting.
3. `test-phase4-suite.ts`: Projects, tasks, asset folders, and knowledge base.
4. `test-phase5-suite.ts`: AI completions, mock provider, conversation persistence.
5. `test-phase6a-suite.ts`: Discover and research engine endpoints.
6. `test-phase6b-suite.ts`: Strategic plan orchestration and roadmaps.
7. `test-phase6c-suite.ts`: Website builder models, page generation, section schemas.
8. `test-phase7a-security-suite.ts`: Initial MFA setup and verification checks.
9. `test-phase7a1-mfa-hardening-suite.ts`: AES-256-GCM TOTP secret encryption, time-step replay prevention, and keyed recovery hashing.
10. `test-phase7a2-mfa-operational-suite.ts`: Independent production keys, startup enforcement, and challenge token issuance.
11. `test-phase7a2-http-integration-suite.ts`: HTTP endpoint tests for MFA challenges and login.
12. `test-phase7a3-remediation-suite.ts`: **22/22 Scenarios Passed** (Mandatory UUID `jti`, atomic conditional single-use consumption, step-up password + fresh TOTP recovery regeneration, JSON key rotation with historical zero-downtime decryption, rejection of production placeholders, and complete HTTP admin enrollment).
13. `verify-migration-env.js`: Environment guard preventing destructive migrations against production.
14. `verify-security-and-isolation.ts`: Multi-tenant workspace data leakage prevention tests.
