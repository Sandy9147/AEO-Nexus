# AEO Nexus — Official Brand & Design System Specification
**Document ID:** `STAGE-1-DOC-02`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Brand Philosophy & Identity

AEO Nexus is engineered as an **executive, dependable, and friendly AI super-platform**. It blends the clarity and calm of a high-end enterprise operating system with the creative agility of next-generation generative AI studios.

### Design Principles:
1. **Calm Precision Over Chaos:** No fluorescent neon glows, dark cyber grids, or distracting full-screen purple gradients. Surfaces are clean, matte, and comfortable for all-day professional productivity.
2. **Authoritative Teal Accent:** Deep Teal (`#087F75`) acts as the anchor of intentional action—used for primary calls to action, active navigation states, key metric highlights, and selected elements.
3. **Warm, Soft Canvas:** Pure white surfaces (`#FFFFFF`) sit on a warm, organic background (`#FAFBFA`), separated by subtle, non-intrusive borders (`#E6EBE9`).
4. **Accessible by Default:** All text, controls, and focus states strictly adhere to WCAG 2.1 Level AA standards (minimum 4.5:1 contrast for normal text, 3:1 for graphic elements and focus rings).

---

## 2. Official Color Palette & Token Architecture

### 2.1 Core Palette Tokens

| Token Name | Hex Code | RGB | Role & Usage Guidelines |
| :--- | :---: | :---: | :--- |
| **Primary** | `#087F75` | `rgb(8, 127, 117)` | Brand primary; active sidebar items, primary CTA buttons, focal links, active tabs. |
| **Primary Hover** | `#066A63` | `rgb(6, 106, 99)` | Interactive hover and active-press state for primary interactive elements. |
| **Background** | `#FAFBFA` | `rgb(250, 251, 250)` | Base application canvas behind all cards, shells, and studio workspaces. |
| **Surface** | `#FFFFFF` | `rgb(255, 255, 255)` | Elevation 0 container: Cards, dialogs, drawers, sidebars, header bar, and input fields. |
| **Secondary Mint** | `#DCEFE9` | `rgb(220, 239, 233)` | Subtle tint: Badge backgrounds, secondary button borders, selected chip outlines. |
| **Light Teal Sub-surface** | `#EFF7F5` | `rgb(239, 247, 245)` | Active item background, table row hover state, callout banner backgrounds. |
| **Text Primary** | `#17212B` | `rgb(23, 33, 43)` | High-contrast typography: Page titles, section headers, card titles, table cell text. |
| **Text Secondary** | `#667085` | `rgb(102, 112, 133)` | Medium-contrast typography: Metadata, labels, helper text, breadcrumbs, placeholder text. |
| **Border Soft** | `#E6EBE9` | `rgb(230, 235, 233)` | Card outlines, input boundaries, dividers, table borders, panel separators. |
| **Border Focus** | `#087F75` | `rgb(8, 127, 117)` | Focus outline ring (`ring-2 ring-[#087F75] ring-offset-2`). |
| **Accent Blue** | `#3B82F6` | `rgb(59, 130, 246)` | Informational badges, secondary analytical trends, external links, documentation pills. |
| **Success** | `#16865D` | `rgb(22, 134, 93)` | System health OK, successful generations, active subscriptions, positive growth trends. |
| **Warning** | `#D99A32` | `rgb(217, 154, 50)` | Approaching credit limits, pending operations, rate limit throttles, alerts. |
| **Danger / Destructive** | `#D9534F` | `rgb(217, 83, 79)` | Deletion actions, generation failures, invalid tokens, fatal error states. |

### 2.2 Contrast Ratio & WCAG 2.1 AA Compliance Verification

| Foreground | Background | Calculated Ratio | WCAG Compliance | Notes |
| :--- | :--- | :---: | :---: | :--- |
| **Text Primary (`#17212B`)** | Background (`#FAFBFA`) | **14.8 : 1** | PASS (AAA) | Exceeds 7:1 enhanced contrast standard |
| **Text Primary (`#17212B`)** | Surface (`#FFFFFF`) | **15.4 : 1** | PASS (AAA) | Maximum readability on cards |
| **Text Secondary (`#667085`)** | Surface (`#FFFFFF`) | **4.9 : 1** | PASS (AA) | Clean supporting text contrast |
| **Primary Button Text (`#FFFFFF`)** | Primary (`#087F75`) | **4.6 : 1** | PASS (AA) | Accessible white text on primary teal buttons |
| **Primary Teal (`#087F75`)** | Secondary Mint (`#DCEFE9`) | **3.8 : 1** | PASS (AA Non-Text)| Distinctive outline and badge visibility |
| **Success Text (`#16865D`)** | Surface (`#FFFFFF`) | **4.6 : 1** | PASS (AA) | High-contrast positive badge labels |

---

## 3. Dark Theme Token Architecture

Dark mode preserves the exact same visual identity, typography scale, and brand recognition while switching luminance and contrast values for eye comfort in low-light environments.

| Semantic Token | Light Mode Token | Dark Mode Token | Dark Mode Purpose |
| :--- | :---: | :---: | :--- |
| `background` | `#FAFBFA` | `#0E141B` | Deep executive canvas |
| `surface` | `#FFFFFF` | `#161F28` | Elevated card container |
| `surface-hover` | `#F4F6F5` | `#1E2934` | Hover elevation container |
| `primary` | `#087F75` | `#0EA497` | Slightly boosted teal for dark background contrast |
| `primary-hover` | `#066A63` | `#087F75` | Dark mode primary hover |
| `secondary-tint` | `#DCEFE9` | `#173330` | Muted dark teal for badges |
| `text-primary` | `#17212B` | `#F1F5F9` | Crisp off-white typography |
| `text-secondary` | `#667085` | `#94A3B8` | Accessible muted secondary text |
| `border` | `#E6EBE9` | `#22303E` | Subtle dark structural divider |
| `border-focus` | `#087F75` | `#0EA497` | High-visibility focus ring |

---

## 4. Typography Scale (Inter Font Family)

AEO Nexus uses **Inter** (`font-sans`) as the primary platform typeface, with monospace fallback for code and prompt payloads.

```
Font Stacks:
- Sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
- Mono: 'JetBrains Mono', 'Fira Code', 'Menlo', 'Consolas', monospace
```

| Type Style | Size (CSS / Rem) | Weight | Line Height | Tracking | Application Context |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Display Title** | 36px (`2.25rem`) | Bold (`700`) | 1.2 | `-0.025em` | Marketing hero headers, public landing titles |
| **Page Title** | 28px (`1.75rem`) | SemiBold (`600`) | 1.25 | `-0.02em` | Studio titles, portal dashboard headings |
| **Section Heading** | 20px (`1.25rem`) | SemiBold (`600`) | 1.3 | `-0.015em` | Studio panel headers, dashboard section titles |
| **Card Heading** | 16px (`1.0rem`) | SemiBold (`600`) | 1.4 | `-0.01em` | Widget headers, modal titles, form group headings |
| **Body (Default)** | 14px (`0.875rem`) | Regular (`400`) | 1.5 | `0` | Primary table content, form text, chat messages |
| **Body (Medium)** | 14px (`0.875rem`) | Medium (`500`) | 1.5 | `0` | Form labels, table headers, navigation links |
| **Caption / Supporting** | 12px (`0.75rem`) | Regular (`400`) | 1.4 | `+0.01em` | Timestamps, helper tips, token counters |
| **Code / Prompt Mono** | 13px (`0.8125rem`) | Regular (`400`) | 1.6 | `0` | Code blocks, API keys, JSON payloads, prompts |

---

## 5. Spacing, Elevation & Corner Radii

### 5.1 Spacing Scale (Based on 4px Grid)
- `space-1`: 4px (`0.25rem`) — Dense icon margins, chip gaps
- `space-2`: 8px (`0.5rem`) — Button icon padding, input internal gap
- `space-3`: 12px (`0.75rem`) — Card header internal padding, tag groups
- `space-4`: 16px (`1.0rem`) — Standard component padding, table cells
- `space-6`: 24px (`1.5rem`) — Studio panel padding, card body margin
- `space-8`: 32px (`2.0rem`) — Section vertical spacing, grid gutter
- `space-12`: 48px (`3.0rem`) — Major workspace division
- `space-16`: 64px (`4.0rem`) — Page container top/bottom gutters

### 5.2 Corner Radii
- `rounded-sm`: 4px — Tooltips, code chips, slider handles
- `rounded-md`: 6px — Dropdown menu items, checkboxes, segmented pills
- `rounded-lg`: 8px — Standard buttons, text inputs, select triggers
- `rounded-xl`: 12px — Workspace cards, studio panels, preview viewports
- `rounded-2xl`: 16px — Modals, drawer sheets, onboarding banners
- `rounded-full`: 9999px — Avatars, status badges, pill tags

### 5.3 Elevation & Box Shadows
- **Level 1 (Card & Container):**  
  `box-shadow: 0 1px 3px 0 rgba(16, 24, 40, 0.04), 0 1px 2px -1px rgba(16, 24, 40, 0.04);`
- **Level 2 (Hover & Active Card):**  
  `box-shadow: 0 4px 6px -1px rgba(16, 24, 40, 0.06), 0 2px 4px -2px rgba(16, 24, 40, 0.04);`
- **Level 3 (Dropdown Menu, Popover & Floating Action):**  
  `box-shadow: 0 10px 15px -3px rgba(16, 24, 40, 0.08), 0 4px 6px -4px rgba(16, 24, 40, 0.04);`
- **Level 4 (Modal Dialog & Floating Drawer):**  
  `box-shadow: 0 20px 25px -5px rgba(16, 24, 40, 0.10), 0 8px 10px -6px rgba(16, 24, 40, 0.05);`

---

## 6. Breakpoints & Responsive Layout Grid

| Breakpoint | Minimum Width | Target Devices | Grid Columns | Max Container Width |
| :--- | :---: | :--- | :---: | :---: |
| `xs` | `0px` | Small smartphones | 4 columns | 100% |
| `sm` | `640px` | Large smartphones / phablets | 6 columns | 640px |
| `md` | `768px` | Tablets portrait | 8 columns | 768px |
| `lg` | `1024px` | Tablets landscape / Small laptops | 12 columns | 1024px |
| `xl` | `1280px` | Standard desktops & laptops | 12 columns | 1280px |
| `2xl` | `1536px` | Large monitors & studio canvas displays | 16 columns | 1536px |

---

## 7. Z-Index Layer Taxonomy

To prevent visual overlap bugs and inconsistent modal behavior, z-index layers are strictly codified:

```
--z-canvas-base:       0    (Studio canvas / background elements)
--z-workspace:         10   (Interactive workspace cards and viewports)
--z-sticky-bar:        20   (Sticky table headers, timeline scrubbers)
--z-sidebar:           30   (Navigation sidebar)
--z-header:            40   (Global application header)
--z-dropdown:          50   (Dropdown menus, popovers, tooltips)
--z-modal-backdrop:    90   (Semi-transparent backdrop overlay)
--z-modal:             100  (Modal dialogs, command palette Cmd+K)
--z-drawer:            110  (Slide-over configuration drawers)
--z-toast:             150  (Global toast and notification alerts)
```
