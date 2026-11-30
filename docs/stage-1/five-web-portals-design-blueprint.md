# AEO Nexus — Five Web Portals Master Design Blueprint
**Document ID:** `STAGE-1-DOC-05`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Multi-Portal Architectural Overview

AEO Nexus operates across five specialized web applications in a pnpm monorepo structure. Each portal serves a distinct user persona while sharing the unified brand design system, typography, and `@aeo-nexus/ui` components:

```mermaid
graph TD
  User["AEO Nexus User Ecosystem"] --> P_Pub["1. Public Web (Marketing & Auth)"]
  User --> P_Cust["2. Customer Web (End-User Creation & Business OS)"]
  User --> P_Agency["3. Agency Web (Multi-Client Operations & White-Label)"]
  User --> P_Admin["4. Admin Web (Tenant Support & Studio Operations)"]
  User --> P_Super["5. Super Admin Web (Platform Infrastructure & Security)"]

  P_Pub --> Auth["Unified Authentication & Onboarding"]
  Auth --> P_Cust
  Auth --> P_Agency
  Auth --> P_Admin
  Auth --> P_Super
```

---

## 2. Portal 1: Public Website (`apps/public-web`)

### Target Persona
Prospective customers, creators, agency leads, business owners, and software developers evaluating the platform.

### Page Architecture & Layout Plans
1. **Homepage (`/`):**
   - **Hero Section:** Clear high-contrast value proposition (`"The Global All-In-One AI Super-Platform"`), interactive dual-tab showcase (Business OS vs. Generative Studios), prominent primary CTA button (`Start Free Trial`), and secondary CTA (`Explore 28 Studios`).
   - **Interactive Studio Matrix:** Interactive tabbed grid allowing visitors to click through the 5 studio pillars and experience live simulated generations.
   - **Social Proof & Metrics:** Verified client statistics, company logos, and performance badges.
   - **Architecture Diagram & Security:** Highlight Neon serverless resilience, enterprise encryption, and zero secret leakage.
2. **Product & Studio Discovery (`/features`, `/apps`, `/apps/[slug]`):**
   - Filterable catalog of all 28 studios with live video/image previews and sample outputs.
3. **Transparent Pricing (`/pricing`):**
   - Three-tier plan cards (Free / Starter, Professional, Agency / Enterprise) with interactive monthly/annual billing toggle (20% annual discount pill).
   - Clear credit entitlement table and overage pricing breakdown.
4. **Solutions by Industry (`/solutions`, `/solutions/[industry]`):**
   - Targeted landing pages for Real Estate, E-commerce, Legal, Marketing Agencies, and Tech Startups.
5. **Authentication & Onboarding (`/login`, `/register`, `/forgot-password`):**
   - Clean, centered card layout on `#FAFBFA` canvas with brand logo, OAuth buttons (Google, GitHub), email input, and strict password strength indicator.

---

## 3. Portal 2: Customer Portal (`apps/customer-web`)

### Target Persona
Business owners, knowledge workers, creators, marketing teams, and individual subscribers using AEO Nexus daily.

### Page Architecture & Layout Plans
1. **Executive Dashboard (`/dashboard`):**
   - **Header Banner:** Personalized greeting (`"Welcome back, Sarah"`) with friendly workspace illustration, quick action buttons (`+ New Project`, `Explore Studios`).
   - **Telemetry Metric Cards:** 4 high-contrast cards displaying `Active Projects`, `Open Tasks`, `Research Items`, `Websites Published`.
   - **Recent Projects Kanban / List:** Visual cards showing thumbnail, project name, progress bar (e.g. `70%`), and status chip (`In Progress`).
   - **Quick Actions Grid:** Direct access cards: `Create Project`, `Run Research`, `Build a Plan`, `Create Website`.
   - **Recent Activity Ledger:** Chronological feed of team updates, completed AI runs, and new assets.
2. **28-Studio Workspace (`/studios/*`):**
   - Contextual studio canvas matching the 4 foundation archetypes defined in `STAGE-1-DOC-04`.
3. **Projects Hub (`/projects`, `/projects/[projectId]`):**
   - Workspace-wide project management with task lists, milestones, linked AI assets, and team collaboration.
4. **My Library & Asset Management (`/assets`, `/assets/files`, `/assets/knowledge`):**
   - Central storage repository for all generated images, videos, audio, PDF documents, and brand guidelines with multi-folder organization.
5. **Credits & Billing (`/billing`):**
   - Real-time credit meter (`2,450 / 5,000 Credits Remaining`), auto-recharge settings, past invoice history, and credit usage breakdown by studio.
6. **Account & Workspace Settings (`/settings`, `/workspaces`, `/team`):**
   - User profile, multi-factor authentication (TOTP QR code & recovery codes), team member invitations, and API keys.

---

## 4. Portal 3: Agency Portal (`apps/agency-web`)

### Target Persona
Digital marketing agencies, creative studios, and consultants managing multiple client accounts, branding, and billing.

### Page Architecture & Layout Plans
1. **Agency Overview Dashboard (`/`):**
   - Multi-client revenue aggregate, active client workspaces, pooled agency credits, and team utilization rates.
2. **Client Workspace Switcher & Hub (`/clients`, `/clients/[clientId]`):**
   - Client card directory displaying client logo, active tier, assigned team members, and direct jump into client workspace.
3. **White-Label Branding Suite (`/branding`):**
   - Agency custom domain setup (e.g. `app.youragency.com`), custom logo uploader, primary brand color picker, and custom notification email templates.
4. **Cross-Client Asset Distribution (`/shared-assets`):**
   - Master template library allowing agencies to propagate landing page templates, ad copy variations, and workflows to multiple client accounts.
5. **Consolidated Billing & Client Invoicing (`/billing`):**
   - Master agency credit pool with allocation sliders per client workspace and automated markup billing reports.

---

## 5. Portal 4: Admin Portal (`apps/admin-web`)

### Target Persona
Internal operations, tier-2 customer support, and system operators managing tenant compliance and operations.

### Page Architecture & Layout Plans
1. **Operations Dashboard (`/`):**
   - Real-time tenant health, error rates, queue backlogs (BullMQ), and active concurrent AI generations.
2. **Tenant & User Administration (`/tenants`, `/users`):**
   - Comprehensive searchable data table with filters for subscription tier, creation date, and status.
   - Action drawer allowing operators to inspect tenant limits, pause accounts, or issue courtesy credit refunds.
3. **AI Provider Health & Rate Limit Monitor (`/providers`):**
   - Live telemetry status for external AI providers (OpenAI, Anthropic, Gemini, DeepSeek, Cloudflare R2, Neon PostgreSQL) displaying latency, error percentages, and quota consumption.
4. **Support Ticket & Escalation Queue (`/support`):**
   - User escalation management with direct access to user session debug traces (with zero secret leakage).
5. **Studio Usage & Operational Reports (`/reports`):**
   - Breakdown of most active studios, peak usage hours, and failure rates per model.

---

## 6. Portal 5: Super Admin Portal (`apps/superadmin-web`)

### Target Persona
Platform founders, Chief Technology Officer, Head of Infrastructure, and Chief Information Security Officer.

### Page Architecture & Layout Plans
1. **Platform Governance Dashboard (`/`):**
   - High-level platform health: Monthly Recurring Revenue (MRR), total gross margin after AI inference costs, total compute load, and system alerts.
2. **System & Feature Flags (`/feature-flags`):**
   - Global kill-switches and canary roll-out toggles for all 28 studios and individual AI provider models.
3. **Roles, RBAC & Permissions (`/roles`):**
   - Fine-grained permission matrix managing platform capabilities across Owner, Admin, Member, and Guest roles.
4. **Financial & Cost Modeling Telemetry (`/finances`):**
   - Live gross margin analytics comparing provider token costs against customer credit burn rates to guarantee SaaS profitability.
5. **Security, MFA & Audit Log Ledger (`/audit`):**
   - Immutable audit trail stream logging all cryptographic key rotations, role promotions, admin impersonation events, and IP anomaly detections.
