# AEO Nexus — Design Implementation Roadmap
**Document ID:** `STAGE-1-DOC-09`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Roadmap  
**Date:** 2026-11-30  

---

## 1. Implementation Strategy & Dependency Graph

To execute the design system and studio roll-out without visual regression or redundant component re-work, implementation follows a strict 11-phase sequence (Phases A through K).

Each phase builds directly upon the primitives created in preceding phases:

```mermaid
graph TD
  PhaseA["Phase A: Tokens & Shared Foundation"] --> PhaseB["Phase B: Global Shell & 22 Shared Components"]
  PhaseB --> PhaseC["Phase C: Public Website & Customer Portal Shell"]
  PhaseB --> PhaseD["Phase D: Agency Portal (Multi-Tenant & White-Label)"]
  PhaseB --> PhaseE["Phase E: Admin & Super Admin Portals"]
  
  PhaseC --> PhaseF["Phase F: Core Intelligence Studios (Chat, Write, Research, SEO)"]
  PhaseF --> PhaseG["Phase G: Media Creation Studios (Image, Video, Voice, Design, PDF)"]
  PhaseG --> PhaseH["Phase H: Visual Builders (Website Studio & App Builder)"]
  PhaseH --> PhaseI["Phase I: Remaining Studios (Book, Repurposing, LMS, Dev, etc.)"]
  
  PhaseA --> PhaseJ["Phase J: Flutter Mobile Brand Alignment & Navigation"]
  PhaseI --> PhaseK["Phase K: Cross-Portal Visual QA, A11y & Performance"]
  PhaseJ --> PhaseK
```

---

## 2. Phase-by-Phase Execution Schedule

### Phase A: Design Tokens & Shared Foundation
- **Objectives:**
  - Standardize `@aeo-nexus/ui/tokens.ts` and Tailwind preset.
  - Eliminate the legacy blue/violet theme in `apps/public-web`, `apps/agency-web`, `apps/admin-web`, `apps/superadmin-web`.
  - Establish CSS custom property theme contracts across all portals.
- **Dependencies:** None.
- **Deliverables:** Unified token package, dark theme CSS variables, zero token drift across apps.

### Phase B: Global Layouts, Navigation & Shared Components
- **Objectives:**
  - Build the 15 missing shared components in `packages/ui` (Tabs, Drawer, Tooltip, DropdownMenu, CommandMenu `Cmd+K`, Breadcrumbs, FileUploader, Pagination, Skeleton).
  - Implement unified `GlobalShell` component with 5-pillar studio navigation drawer and workspace switcher.
- **Dependencies:** Phase A.
- **Deliverables:** Complete `@aeo-nexus/ui` component suite with 100% Storybook / test coverage.

### Phase C: Public Website & Customer Portal Alignment
- **Objectives:**
  - Modernize Public Web (`apps/public-web`) landing page, studio directory, pricing matrix, and auth forms using `@aeo-nexus/ui`.
  - Wire Customer Portal (`apps/customer-web`) to the new global 5-pillar sidebar and command menu.
- **Dependencies:** Phase B.
- **Deliverables:** Seamless visual transition from public marketing site into authenticated customer dashboard.

### Phase D: Agency Portal Implementation
- **Objectives:**
  - Expand `apps/agency-web` with Multi-Client Workspace Switcher, Client Projects Overview, White-Label Brand Settings, and Consolidated Invoicing.
- **Dependencies:** Phase B, Phase C.
- **Deliverables:** Fully functioning agency portal interfaces with client isolation.

### Phase E: Admin & Super Admin Portals
- **Objectives:**
  - Build operations dashboards for `apps/admin-web` (tenants, provider rate limits, support escalation).
  - Build infrastructure and governance dashboards for `apps/superadmin-web` (system kill switches, financial telemetry, audit trail logs).
- **Dependencies:** Phase B.
- **Deliverables:** Enterprise observability and operations UI.

### Phase F: Core Intelligence Studios (Chat, Writing, Research, SEO & AEO)
- **Objectives:**
  - Implement Studio 1 (AI Chat): Multi-model stream, LaTeX math, code highlighting.
  - Implement Studio 5 (AI Writing): Medium-style editor with copilot sidebar.
  - Implement Studio 11 (AI Research): Deep research dossier and citation matrix.
  - Implement Studio 12 (SEO & AEO): Perplexity/AI engine visibility score gauges.
- **Dependencies:** Phase C.
- **Deliverables:** 4 foundational intelligence studio workspaces.

### Phase G: Media Creation Studios (Image, Video, Voice, Design, PDF)
- **Objectives:**
  - Implement Studio 2 (AI Image): Aspect ratio selector, style presets, 4-quadrant gallery.
  - Implement Studio 3 (AI Video): 16:9 viewport with timeline scrubber and camera motion controls.
  - Implement Studio 4 (AI Voice): Speech generator with interactive waveform display.
  - Implement Studio 7 (AI Document & PDF): Side-by-side PDF canvas with citation highlights.
  - Implement Studio 8 (AI Design): Infinite canvas with layer tree and property inspector.
- **Dependencies:** Phase F.
- **Deliverables:** 5 high-fidelity media creation workspaces.

### Phase H: Visual Builders (Website Studio & App Builder)
- **Objectives:**
  - Implement Studio 9 (AI Website): Section block library, responsive viewport toggle, live iframe preview.
  - Implement Studio 10 (AI App & Software Builder): File tree explorer, sandboxed code runner, ER diagram schema visualizer.
- **Dependencies:** Phase G.
- **Deliverables:** 2 full-stack visual builder environments.

### Phase I: Remaining Studios
- **Objectives:**
  - Implement remaining 17 studios (Book, Video Repurposing, Marketing, Social Media, Chatbot, AI Agents, Automation, LMS, Developer, Productivity, Business OS, CRM, Communication, E-commerce, Data & Analytics, Personal Creation, Integration & API).
- **Dependencies:** Phase H.
- **Deliverables:** Complete 28-studio platform coverage.

### Phase J: Flutter Mobile Alignment
- **Objectives:**
  - Update `apps/mobile/lib/src/theme/app_theme.dart` with approved brand tokens (`0xFF087F75`).
  - Implement 5-tab persistent bottom navigation bar and Quick Create floating action button.
  - Implement mobile AI Chat and Media Gallery screens with biometric authentication.
- **Dependencies:** Phase A, Phase B.
- **Deliverables:** Production-ready Flutter iOS/Android application.

### Phase K: Cross-Portal Visual QA, Accessibility & Performance
- **Objectives:**
  - Automated Lighthouse audits on all portals (Target: Performance >90, Accessibility >95).
  - Screen reader traversal testing (VoiceOver / NVDA).
  - Cross-browser visual regression testing (Chrome, Safari, Firefox, Edge).
- **Dependencies:** Phases A through J.
- **Deliverables:** Stage 1 sign-off and enterprise launch readiness report.

---

## 3. Risk Mitigation & Critical Guardrails

1. **Zero Downtime Migration:** Package updates in `@aeo-nexus/ui` must maintain backward-compatible prop signatures so existing customer-web routes continue functioning during incremental rollouts.
2. **Bundle Size Control:** Specialized heavy canvas libraries (e.g. PDF renderers, infinite canvas engines, waveform visualizers) must be dynamically imported via Next.js `dynamic()` with `ssr: false` to keep initial bundle sizes below 150KB gzip.
3. **Strict Separation of Concerns:** UI implementations must connect to API contracts via `@aeo-nexus/contracts` and `@aeo-nexus/api-client`, preventing inline mock regressions.
