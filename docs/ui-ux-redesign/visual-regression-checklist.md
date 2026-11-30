# AEO Nexus — UI/UX Visual Regression & QA Checklist

## 1. Breakpoint & Responsive Matrix

All applications must be verified at standard device widths:
- **Desktop**: 1440px (full multi-column grid, persistent sidebar).
- **Laptop**: 1280px (adapted container padding, condensed table cells).
- **Tablet**: 768px (collapsible navigation drawer or icon rail, 2-column KPI grid).
- **Mobile**: 390px (off-canvas drawer or bottom navigation, stacked cards, scrollable tables).

---

## 2. Platform Inspection Checklist

### Customer Portal (`customer-web`)
- [ ] **Workspace Switcher**: Functional dropdown, tenant role pill, clean border.
- [ ] **Sidebar Navigation**: Active state highlights in `#EFF7F5` with `#087F75` text and icon.
- [ ] **Dashboard Header**: Greeting with real user name, workspace name, onboarding/quick action buttons.
- [ ] **KPI Summary Grid**: 4 clean white cards (Active Projects, Open Tasks, Research Items, Published Websites) with soft borders and readable values.
- [ ] **Recent Projects Section**: Table or cards showing name, status badge, progress bar, last updated, and actions.
- [ ] **Quick Action Cards**: 4 action cards (Create Project, Run Research, Build a Plan, Create Website) with soft hover effect.
- [ ] **Activity & Platform Guidance**: Realistic activity feed and helpful onboarding checklist.
- [ ] **No Layout Overflow**: Zero horizontal scrollbars at 1440px, 1280px, 768px, and 390px.

### Public Website Gateway (`public-web`)
- [ ] **Navigation Header**: Logo, product links, clean sign-in and sign-up buttons in primary teal.
- [ ] **Hero Section**: Business-focused value proposition, primary CTA, realistic screenshot preview.
- [ ] **Features & Workflow**: Clean 3-4 step workflow cards explaining Discover, Plan, and Build.
- [ ] **Solutions & Pricing**: Transparent pricing tiers with clear feature checkmarks.
- [ ] **Footer**: Professional multi-column footer with legal and resource links.

### Agency Portal (`agency-web`)
- [ ] **Client Overview**: Workspace metrics, client portfolio roster.
- [ ] **Client Switcher**: Seamless tenant context switcher without permission leaks.
- [ ] **Reports & Team Usage**: Information-dense tables with soft borders and readable fonts.

### Admin & Superadmin Portals (`admin-web` & `superadmin-web`)
- [ ] **Data Tables**: Compact, high-contrast rows, pagination, and filter pills.
- [ ] **Destructive Action Dialogs**: Clear warning styling in `#D9534F` with explicit confirmation prompt.
- [ ] **System Health & Logs**: Clean status badges (`#16865D` for healthy, `#D99A32` for warning).

### Flutter Mobile App (`mobile`)
- [ ] **Theme Definition**: Updated `AeoNexusColors` to primary teal (`#087F75`) and warm background (`#FAFBFA`).
- [ ] **Authentication Screen**: Teal CTA button, clean input borders, Inter font family.
- [ ] **Home Dashboard**: Responsive cards with soft borders, high-contrast typography, and accessible tap targets.

---

## 3. Accessibility & Usability (WCAG 2.1 AA)

- [ ] **Contrast Ratio**: Normal text against background must meet at least 4.5:1; large text at least 3:1.
  - `#17212B` on `#FAFBFA`: 14.8:1 (Passes AAA)
  - `#087F75` on `#FFFFFF`: 4.62:1 (Passes AA)
  - `#667085` on `#FFFFFF`: 4.66:1 (Passes AA)
- [ ] **Visible Focus Rings**: All interactive buttons, inputs, and links have visible focus outline in teal (`#087F75`).
- [ ] **Semantic HTML**: Proper `<nav>`, `<main>`, `<header>`, `<h1>`–`<h3>`, and `<table>` markup.
