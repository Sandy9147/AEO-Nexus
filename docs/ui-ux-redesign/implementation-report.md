# AEO Nexus — UI/UX Redesign Implementation Report

## Stage 1: UI Architecture Audit & Staged Implementation Plan

### 1.1 Executive Summary
This report presents the comprehensive audit of the current front-end design architecture across the AEO Nexus monorepo and defines the phased implementation roadmap to transition all applications to the approved, cohesive, executive-grade design system.

---

### 1.2 Monorepo UI Architecture Audit Findings

#### 1. Inconsistent Tokens & Outdated Color Scheme
- **Finding**: `@aeo-nexus/ui/src/tokens.ts` and `tailwind.preset.js` currently define an outdated blue/violet palette:
  - Primary: `#3563F6` (Electric Blue)
  - Secondary: `#6554E8` (Neon Violet)
  - Background: `#F7F9FC`
- **Impact**: All five web apps inherit these tokens via `presets: [require('@aeo-nexus/ui/src/tailwind.preset.js')]`, giving them an inconsistent, generic SaaS aesthetic rather than the approved warm, trustworthy, executive teal brand identity.

#### 2. Hardcoded Hex Values in Reusable Components
- **Finding**: Reusable components in `packages/ui` (`button.tsx`, `card.tsx`, `input.tsx`, `badge.tsx`, `modal.tsx`, `table.tsx`, `notification.tsx`) contain hardcoded `#3563F6` and `#EEF0FF` values in their variant maps rather than semantic Tailwind classes or centralized tokens.
- **Impact**: Changing colors requires updating both token definitions and component class dictionaries.

#### 3. Icon Inconsistency
- **Finding**: `apps/customer-web/src/components/layout/customer-shell.tsx` and various subpages use raw Unicode emojis (`📊`, `🤖`, `⚡`, `🔍`, `📋`, `🛠️`, `📁`, `📚`, `👥`, `🔔`, `⚙️`) in sidebar navigation and action cards.
- **Impact**: Emojis render inconsistently across Windows, macOS, Android, and iOS, degrading the executive, professional feel.
- **Remediation**: Standardize on `lucide-react` for clean, lightweight, consistent SVG line icons across the shared UI package and web applications.

#### 4. Hardcoded Palette in Flutter Theme
- **Finding**: `apps/mobile/lib/src/theme/app_theme.dart` hardcodes the previous blue/violet palette (`Color(0xFF3563F6)`, `Color(0xFF6554E8)`).
- **Remediation**: Update `AeoNexusColors` in Flutter to mirror the primary teal (`0xFF087F75`), mint secondary (`0xFFDCEFE9`), and warm canvas (`0xFFFAFBFA`).

#### 5. Layout & Spacing Inconsistencies
- **Finding**: Customer portal, Agency portal, and Admin portals use differing sidebar widths, container max-widths, and header layouts.
- **Remediation**: Harmonize shell layouts with a standardized 260px desktop sidebar, sticky header with search and user controls, and a responsive fluid grid.

---

### 1.3 Proposed Phased Implementation Plan

```mermaid
flowchart TD
    S1["Stage 1: UI Audit & Planning (Complete)"] --> S2["Stage 2: Shared Design System & Token Hardening"]
    S2 --> S3["Stage 3: Customer Portal Redesign (Match Reference Screenshot)"]
    S3 --> S4["Stage 4: Public Website & Agency Portal Redesign"]
    S4 --> S5["Stage 5: Admin & Superadmin Portals Redesign"]
    S5 --> S6["Stage 6: Flutter Mobile Application Alignment"]
    S6 --> S7["Stage 7: Full Verification, QA & Visual Regression Testing"]
```

#### Stage 2: Shared Design System & Components (`packages/ui`)
- Update `packages/ui/src/tokens.ts` with approved palette:
  - Primary Teal: `#087F75`, Primary Hover: `#066A63`
  - Main Canvas: `#FAFBFA`, Card Surface: `#FFFFFF`
  - Secondary Mint: `#DCEFE9`, Light Teal BG: `#EFF7F5`
  - Primary Text: `#17212B`, Secondary Text: `#667085`, Borders: `#E6EBE9`
  - Statuses: Success `#16865D`, Warning `#D99A32`, Danger `#D9534F`, Accent `#3B82F6`
- Update `packages/ui/src/tailwind.preset.js` with semantic `nexus-*` color mappings, soft shadows, and border radii.
- Install `lucide-react` in `packages/ui` and export clean icon primitives.
- Refactor core components: `Button`, `Card`, `Input`, `Badge`, `Table`, `Modal`, `Notification` to use semantic classes.

#### Stage 3: Customer Portal Redesign (`apps/customer-web`)
- **CustomerShell & Sidebar**:
  - Replace emojis with clean Lucide icons.
  - Active item indicator with `#EFF7F5` background and `#087F75` text/icon.
  - Clean workspace dropdown at the top.
- **Customer Dashboard (`/dashboard`)**:
  - Implement top search & profile bar.
  - Personalized welcome banner with real user & workspace data.
  - 4 KPI summary cards (Active Projects, Open Tasks, Research Items, Published Websites) with circular icon badges and large readable numbers.
  - Recent Projects section with subtle progress bars, status badges, and action menus.
  - Quick Actions grid (Create Project, Run Research, Build a Plan, Create Website) with soft hover states.
  - Platform guidance onboarding progress widget.

#### Stage 4: Public Website & Agency Portal (`apps/public-web` & `apps/agency-web`)
- Public website hero, navigation, features, pricing, and footer aligned to the warm teal brand.
- Agency workspace switcher, client overview, and portfolio tables.

#### Stage 5: Admin & Superadmin Portals (`apps/admin-web` & `apps/superadmin-web`)
- Information-dense data tables, filters, user management, and audit log tables.
- High-visibility warning dialogs for destructive actions.

#### Stage 6: Flutter Mobile App (`apps/mobile`)
- Update `app_theme.dart` colors and Material 3 theme.
- Update login screen and home screen components to match the teal brand.

#### Stage 7: Comprehensive Verification & Deliverables
- Run monorepo typecheck, lint, and production builds.
- Verify zero functional regressions across existing APIs and user flows.
- Document visual changes and provide final sign-off.
