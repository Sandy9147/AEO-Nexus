# AEO Nexus — Official Design System Specification

## 1. Design Philosophy & Direction

The AEO Nexus user interface is designed as an **executive, friendly, and trustworthy business productivity operating system** for everyday business owners and operations teams. 

### Core Principles
- **Clarity over Flash**: No glowing neon effects, futuristic AI graphics, cyberpunk aesthetics, or heavy purple gradients.
- **Warm & Approachable**: Crisp white surfaces, warm neutral canvas (`#FAFBFA`), soft borders, and an authoritative primary teal (`#087F75`).
- **Selective Teal Accent**: Teal is used with purpose for primary buttons, active navigation, links, key state indicators, and focal calls-to-action. White and neutral cards dominate the workspace.
- **Information Density with Breathability**: Clean typography hierarchy using Inter, generous yet structured padding, and clear contrast.

---

## 2. Color Palette & Semantic Tokens

| Token Name | Hex Code | Semantic Role | Usage Guidelines |
| :--- | :---: | :--- | :--- |
| **Primary Teal** | `#087F75` | Brand Primary / Active | Primary CTA buttons, active sidebar items, primary focus rings, key links. |
| **Primary Hover** | `#066A63` | Interactive Hover | Hover state for primary buttons and interactive teal elements. |
| **Main Background** | `#FAFBFA` | Canvas Surface | Platform background behind all page cards and workspaces. |
| **Card Background** | `#FFFFFF` | Surface / Elevation 0 | All data containers, cards, dialogs, drawers, and panels. |
| **Secondary Mint** | `#DCEFE9` | Tint / Accent Badge | Badges, subtle active pills, secondary button borders, selected chip backgrounds. |
| **Light Teal Background** | `#EFF7F5` | Sub-surface / Highlight | Active navigation item background, callout banners, table row hover. |
| **Primary Text** | `#17212B` | High-contrast Typography | Page titles, section headings, card titles, table cell primary values. |
| **Secondary Text** | `#667085` | Medium-contrast Supporting | Supporting labels, helper text, breadcrumbs, timestamp text, table headers. |
| **Borders** | `#E6EBE9` | Soft Structural Boundary | Subtle container borders, input borders, divider rules, table borders. |
| **Accent Blue** | `#3B82F6` | Informational Accent | External links, informational badges, tooltips, secondary stats. |
| **Success** | `#16865D` | Positive Status | Operational health status, active flags, positive metric trends. |
| **Warning** | `#D99A32` | Alert / Warning | In-progress statuses, security reminders, pending approvals. |
| **Danger** | `#D9534F` | Destructive Action | Delete actions, fatal errors, revocation notices, security violations. |

---

## 3. Typography Scale (Inter)

| Element | Size | Weight | Line Height | Tracking | Text Color |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Page Title** | 28px (`text-2xl`–`text-3xl`) | SemiBold (`600`) | 1.25 | `-0.02em` | `#17212B` |
| **Section Heading** | 20px (`text-xl`) | SemiBold (`600`) | 1.3 | `-0.01em` | `#17212B` |
| **Card Heading** | 16px (`text-base`) | Medium (`500`) / SemiBold (`600`) | 1.4 | `0` | `#17212B` |
| **Body Text** | 14px (`text-sm`) | Regular (`400`) | 1.5 | `0` | `#17212B` |
| **Supporting / Meta** | 12px–13px (`text-xs`) | Regular (`400`) / Medium (`500`) | 1.4 | `+0.01em` | `#667085` |
| **Button Text** | 14px (`text-sm`) | Medium (`500`) | 1.0 | `0` | Inherited |

---

## 4. Spacing, Elevation & Corner Radii

### Corner Radii
- **Input / Button**: `8px` (`rounded-lg`)
- **Card / Container**: `12px` (`rounded-xl`)
- **Modal / Dialog**: `16px` (`rounded-2xl`)
- **Badge / Pill**: `9999px` (`rounded-full`)

### Soft Elevation & Shadows
- **Card**: `box-shadow: 0 1px 3px 0 rgba(16, 24, 40, 0.04), 0 1px 2px -1px rgba(16, 24, 40, 0.04)`
- **Card Hover**: `box-shadow: 0 4px 6px -1px rgba(16, 24, 40, 0.06), 0 2px 4px -2px rgba(16, 24, 40, 0.04)`
- **Dropdown / Popover**: `box-shadow: 0 10px 15px -3px rgba(16, 24, 40, 0.08), 0 4px 6px -4px rgba(16, 24, 40, 0.04)`
- **Modal / Drawer**: `box-shadow: 0 20px 25px -5px rgba(16, 24, 40, 0.1), 0 8px 10px -6px rgba(16, 24, 40, 0.05)`

---

## 5. Component Style Guidelines

### 5.1 Buttons
- **Primary**: Background `#087F75`, Text `#FFFFFF`, Hover `#066A63`, Focus ring `#087F75`.
- **Secondary / Soft**: Background `#EFF7F5`, Text `#087F75`, Border `#DCEFE9`, Hover `#DCEFE9`.
- **Outline**: Background `#FFFFFF`, Border `#E6EBE9`, Text `#17212B`, Hover `#FAFBFA`.
- **Ghost**: Background transparent, Text `#667085`, Hover `#EFF7F5`, Hover text `#087F75`.
- **Danger**: Background `#D9534F`, Text `#FFFFFF`, Hover `#C9302C`.

### 5.2 Navigation Sidebar
- Background: Clean `#FFFFFF` with right border `#E6EBE9`.
- Inactive Item: Text `#667085`, icon `#667085`, hover background `#FAFBFA`, hover text `#17212B`.
- Active Item: Background `#EFF7F5`, text `#087F75`, icon `#087F75`, font weight SemiBold (`600`).
- Workspace Selector: Compact dropdown card with soft border `#E6EBE9` and tenant badge.

### 5.3 KPI & Metric Summary Cards
- Background `#FFFFFF`, subtle border `#E6EBE9`, rounded `12px`.
- Metric Number: 28px SemiBold `#17212B`.
- Supporting Label: 13px Regular `#667085`.
- Status Indicator / Icon: Enclosed in a 36px circular badge with `#EFF7F5` background and `#087F75` icon.

### 5.4 Form Elements & Inputs
- Border `#E6EBE9`, Background `#FFFFFF`, Text `#17212B`, Placeholder `#98A2B3`.
- Focus State: Border `#087F75`, Box-shadow `0 0 0 3px rgba(8, 127, 117, 0.15)`.

---

## 6. Prohibited Visual Antipatterns
- ❌ Dark futuristic sci-fi themes or cyber glowing text.
- ❌ High-saturation purple/magenta gradients.
- ❌ Glassmorphism backdrop-blur on every card.
- ❌ Complex decorative geometric patterns that crowd data.
- ❌ Low-contrast gray text on light backgrounds that fails WCAG AA.
