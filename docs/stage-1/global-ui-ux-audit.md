# AEO Nexus — Global UI/UX Repository Audit
**Document ID:** `STAGE-1-DOC-01`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Document  
**Date:** 2026-11-30  

---

## 1. Executive Summary

This document establishes an evidence-based audit of all existing frontend applications, shared packages, styling systems, and user interfaces across the `Sandy9147/AEO-Nexus` repository.

### Key Audit Findings:
1. **Severe Design System Fragmentation:** A major visual and token split exists across the platform. While [`packages/ui`](file:///c:/Users/sande/Desktop/AEO%20Nexus/packages/ui) and [`apps/customer-web`](file:///c:/Users/sande/Desktop/AEO%20Nexus/apps/customer-web) have been migrated to the approved executive brand palette (Primary Teal `#087F75`, Canvas `#FAFBFA`, Secondary Mint `#DCEFE9`), five other frontend applications ([`apps/public-web`](file:///c:/Users/sande/Desktop/AEO%20Nexus/apps/public-web), [`apps/agency-web`](file:///c:/Users/sande/Desktop/AEO%20Nexus/apps/agency-web), [`apps/admin-web`](file:///c:/Users/sande/Desktop/AEO%20Nexus/apps/admin-web), [`apps/superadmin-web`](file:///c:/Users/sande/Desktop/AEO%20Nexus/apps/superadmin-web), and [`apps/mobile`](file:///c:/Users/sande/Desktop/AEO%20Nexus/apps/mobile)) are still utilizing the legacy generic blue/violet palette (`#3563F6` and `#6554E8`).
2. **Customer Portal Route Maturity vs. Other Portals:** Customer Portal contains ~40 active routes covering dashboard, projects, discover, plan, build, assets, agent, and billing. In contrast, Agency Portal, Admin Portal, and Super Admin Portal exist only as minimal scaffolding (`login/page.tsx` and `page.tsx`).
3. **Flutter Mobile Architectural Divergence:** The mobile client maintains isolated styling logic in `app_theme.dart` with hardcoded color values (`0xFF3563F6`), entirely disconnected from monorepo tokens.
4. **Component Duplication:** Reusable UI patterns (cards, badges, modals, table layouts) have been duplicated locally in portal directories rather than sourced exclusively from `@aeo-nexus/ui`.
5. **Studio Representation:** Creation studios (Image, Video, Voice, Book, Design, App Builder, LMS, etc.) have no dedicated UI interfaces, existing only as generic placeholder dashboard cards or uninstantiated routes.

---

## 2. Comprehensive Inventory of Frontend Applications

| Application | Framework / Stack | Path | Route Count | Primary Theme Tokens Found | Status |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Public Web** | Next.js 14 App Router | `apps/public-web` | 15 routes | Legacy Blue (`#3563F6`) / Violet (`#6554E8`) | Partially complete marketing pages |
| **Customer Web** | Next.js 14 App Router | `apps/customer-web` | 42 routes | Approved Teal (`#087F75`) / Mint (`#DCEFE9`) | Advanced functional Business OS & workflow UI |
| **Agency Web** | Next.js 14 App Router | `apps/agency-web` | 2 routes | Legacy Blue (`#3563F6`) | Initial scaffolding only |
| **Admin Web** | Next.js 14 App Router | `apps/admin-web` | 2 routes | Legacy Blue (`#3563F6`) | Initial scaffolding only |
| **Super Admin** | Next.js 14 App Router | `apps/superadmin-web` | 2 routes | Legacy Blue (`#3563F6`) | Initial scaffolding only |
| **Mobile** | Flutter 3.x / Dart | `apps/mobile` | 2 screens | Legacy Blue (`0xFF3563F6`) / Violet (`0xFF6554E8`) | Basic prototype (Auth + Home) |
| **Shared UI** | React 18, Tailwind, CVA | `packages/ui` | 10 components | Approved Teal (`#087F75`) / Mint (`#DCEFE9`) | Core design system library |

---

## 3. Deep-Dive Inspection by Application

### 3.1 Public Website (`apps/public-web`)
- **Active Routes:**
  - `/` (Home landing)
  - `/about`, `/contact`, `/pricing`, `/features`, `/resources`, `/blog`, `/agency`
  - `/apps`, `/apps/[slug]`
  - `/solutions`, `/solutions/[industry]`
  - `/legal/privacy`, `/legal/terms`
  - `/login`, `/register`
- **Design Strengths:** Comprehensive informational sitemap structure; clean grid presentation for feature matrices.
- **Design Weaknesses:**
  - Hardcoded legacy CSS variables in `src/app/globals.css`: `--primary: #3563F6`, `--violet: #6554E8`.
  - Disconnected from the warm, premium executive look of the customer portal.
  - Studio showcase lacks interactive preview or live demonstration widgets.
  - Navbar does not reflect global authentication state or dynamic workspace links.

### 3.2 Customer Portal (`apps/customer-web`)
- **Active Routes:**
  - `/dashboard`: Business OS Executive Command Center.
  - `/projects`, `/projects/new`, `/projects/[projectId]`, `/projects/[projectId]/tasks`, `/projects/[projectId]/settings`
  - `/discover`, `/discover/research`, `/discover/research/new`, `/discover/research/[researchId]`, `/discover/competitors`, `/discover/audience`, `/discover/market-trends`, `/discover/opportunities`, `/discover/reports`, `/discover/aeo-research`
  - `/plan`, `/plan/strategies`, `/plan/strategies/new`, `/plan/strategies/[planId]`, `/plan/goals`, `/plan/milestones`, `/plan/roadmaps`, `/plan/priorities`, `/plan/reviews`, `/plan/reports`
  - `/build`, `/build/websites`, `/build/websites/new`, `/build/websites/[websiteId]`, `/build/websites/[websiteId]/editor`, `/build/websites/[websiteId]/preview`, `/build/websites/[websiteId]/pages`, `/build/websites/[websiteId]/design`, `/build/websites/[websiteId]/assets`, `/build/websites/[websiteId]/settings`
  - `/assets`, `/assets/files`, `/assets/folders`, `/assets/knowledge`, `/assets/knowledge/new`, `/assets/knowledge/[documentId]`
  - `/agent`, `/agent/conversations`, `/agent/conversations/[conversationId]`, `/agent/runs`, `/agent/runs/[runId]`, `/agent/settings`
  - `/workspaces`, `/team`, `/billing`, `/settings`, `/notifications`, `/onboarding`
- **Design Strengths:**
  - Successfully modernized to the executive Teal identity (`#087F75`, `#FAFBFA`, `#DCEFE9`).
  - Unified shell layout (`CustomerShell`) with sticky brand header and contextual sidebar.
  - Friendly illustrations and status chips provide a warm, professional feel.
- **Design Weaknesses:**
  - Visual density is optimized for business management (Business OS), but does not accommodate the specialized workspaces required for generation-heavy studios (e.g. video timelines, audio waveforms, prompt iteration sidebars, canvas zoom/pan).
  - Navigation menu lists flat links without hierarchical grouping for all 28 studios.
  - Studio experiences outside Discover, Plan, Build, and Agent are unrepresented.

### 3.3 Agency Portal (`apps/agency-web`)
- **Active Routes:** `/login`, `/`
- **Status:** Scaffolding baseline.
- **Design Problems:** Missing multi-client workspace switchers, client project roll-ups, white-label branding controls, shared asset distribution, and agency billing dashboards.

### 3.4 Admin Portal (`apps/admin-web`)
- **Active Routes:** `/login`, `/`
- **Status:** Scaffolding baseline.
- **Design Problems:** Missing user administration tables, tenant quota management, AI provider health monitors, rate-limit gauges, and support ticket queues.

### 3.5 Super Admin Portal (`apps/superadmin-web`)
- **Active Routes:** `/login`, `/`
- **Status:** Scaffolding baseline.
- **Design Problems:** Missing platform-wide financial telemetry, credit burn analytics, database replica health charts, audit log streams, and security kill-switch panels.

### 3.6 Flutter Mobile Application (`apps/mobile`)
- **Active Screens:** `login_screen.dart`, `home_screen.dart`
- **Design Strengths:** Clean Material 3 foundational setup with custom Inter font family.
- **Design Problems:**
  - Color scheme is hardcoded to obsolete blue/violet (`AeoNexusColors.primary = Color(0xFF3563F6)`).
  - Home screen only displays placeholder action buttons without bottom navigation, studio discovery carousel, or creation sheet.
  - No offline state handling or mobile-first prompt engineering layouts.

### 3.7 Shared Component Package (`packages/ui`)
- **Available Components:**
  - `Badge` (`badge.tsx`): Supports `default`, `success`, `warning`, `danger`, `outline`.
  - `Button` (`button.tsx`): Supports `default` (Teal), `secondary` (Mint), `outline`, `ghost`, `danger`.
  - `Card` (`card.tsx`): Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter.
  - `Input` (`input.tsx`): Standard text input with focus ring.
  - `Modal` (`modal.tsx`): Accessible dialog container.
  - `Notification` (`notification.tsx`): Toast and alert banners.
  - `Table` (`table.tsx`): Data table wrapper.
- **Design System Gaps:**
  - Missing complex components: Tabs, Drawer/Sheet, Tooltip, DropdownMenu, CommandMenu (`Cmd+K`), Breadcrumbs, FileUploader, Pagination, LoadingSkeleton, Slider/Range, Splitter/Resizer, WaveformViewer, CodeEditor, and TimelineScrubber.

---

## 4. Synthesis of Design Inconsistencies & Technical Debt

```mermaid
graph TD
  A["AEO Nexus Monorepo UI State"] --> B["Design Token Split"]
  A --> C["Route & Screen Imbalance"]
  A --> D["Navigation & Studio Architecture"]

  B --> B1["Customer Web & Shared UI: Approved Teal (#087F75)"]
  B --> B2["Public, Agency, Admin, SuperAdmin, Mobile: Legacy Blue (#3563F6)"]

  C --> C1["Customer Web: 42 Functional Routes (Business OS)"]
  C --> C2["Agency, Admin, SuperAdmin: 2 Scaffolding Routes Each"]
  C --> C3["Flutter Mobile: 2 Screens Only"]

  D --> D1["Flat Navigation Sidebar (Does not scale to 28 studios)"]
  D --> D2["No Category Taxonomy (Creation, Intelligence, Automation, Ops, Dev)"]
  D --> D3["Missing Workspace Canvas Modes (Timeline, Canvas, Code, Chat)"]
```

---

## 5. Architectural Remediation Directives

1. **Unify All 6 Applications to Official Brand Identity:** Standardize all `globals.css` and `app_theme.dart` on Primary Teal `#087F75`, Background `#FAFBFA`, Surface `#FFFFFF`, Secondary Mint `#DCEFE9`, Text `#17212B`, Accent `#3B82F6`, and Success `#16865D`.
2. **Promote Studio Taxonomy into Global Navigation:** Introduce a 5-pillar studio categorization system:
   - Creation Studios
   - Intelligence & Research Studios
   - Business OS & Operations Studios
   - Automation & Agent Studios
   - Developer & Integration Studios
3. **Establish 4 Core Workspace Layout Patterns:**
   - **Conversation Workspace:** (AI Chat, Chatbot, AI Agents)
   - **Generation & Inspector Workspace:** (Image, Voice, Video, Writing, Document, Book)
   - **Visual Builder / Canvas Workspace:** (Website, App Builder, Design, Automation Canvas)
   - **Data & Operations Workspace:** (Business OS, CRM, Analytics, Admin, Super Admin)
4. **Expand `@aeo-nexus/ui` Component Library:** Add the 15 missing primitive and composite components to eliminate local styling duplication across portals.
