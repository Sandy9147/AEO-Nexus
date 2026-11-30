# AEO Nexus — Responsive & Accessibility Guidelines (WCAG 2.1 AA)
**Document ID:** `STAGE-1-DOC-08`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Accessibility Policy & Compliance Commitment

AEO Nexus is engineered to meet and exceed **Web Content Accessibility Guidelines (WCAG) 2.1 Level AA** across all five web portals and the Flutter mobile application. Accessibility is treated as an intrinsic structural requirement, not an afterthought.

---

## 2. Color Contrast Ratios (WCAG 2.1 Level AA)

All interactive controls, typography, and state indicators conform to strict contrast minimums:

| UI Element | Foreground Token | Background Token | Target Ratio | Actual Ratio | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Primary Headings** | `#17212B` | `#FAFBFA` (Canvas) | 4.5:1 | **14.8:1** | PASS (AAA) |
| **Card Body Text** | `#17212B` | `#FFFFFF` (Surface) | 4.5:1 | **15.4:1** | PASS (AAA) |
| **Supporting / Muted** | `#667085` | `#FFFFFF` (Surface) | 4.5:1 | **4.9:1** | PASS (AA) |
| **Primary Button Text** | `#FFFFFF` | `#087F75` (Teal) | 4.5:1 | **4.6:1** | PASS (AA) |
| **Secondary Button** | `#087F75` | `#DCEFE9` (Mint) | 3.0:1 (Non-text)| **3.8:1** | PASS (AA) |
| **Input Focus Ring** | `#087F75` | `#FFFFFF` | 3.0:1 (Non-text)| **4.6:1** | PASS (AA) |
| **Success Alert Text** | `#16865D` | `#FFFFFF` | 4.5:1 | **4.6:1** | PASS (AA) |

---

## 3. Keyboard Navigation & Focus Management

Every feature on AEO Nexus must be 100% operable via keyboard without requiring a mouse:

### Standard Keyboard Conventions:
- **`Tab` / `Shift + Tab`:** Traverses focusable elements in logical reading order (header -> sidebar -> main canvas -> actions).
- **`Enter` / `Space`:** Activates buttons, toggles checkboxes, expands dropdown triggers.
- **`Arrow Keys` (`Up`/`Down`/`Left`/`Right`):** Navigates radio groups, tabs, select menus, and timeline scrubbers.
- **`Esc`:** Closes modals, drawers, tooltips, and command menus, returning focus to the element that triggered it.
- **`Cmd + K` / `Ctrl + K`:** Opens global command menu from any view.
- **`Cmd + /` / `Ctrl + /`:** Displays keyboard shortcut cheatsheet.

### Visible Focus Indicator:
Focus outlines must never be disabled (`outline: none` without replacement is strictly prohibited). All interactive elements feature a high-contrast focus ring:
```css
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F75] focus-visible:ring-offset-2
```

---

## 4. Screen-Reader Semantics & ARIA Landmarks

1. **Semantic HTML5 Structure:**
   - `<header>`: Main application header and workspace bar.
   - `<nav aria-label="...">`: Primary sidebar navigation, breadcrumbs, and pagination.
   - `<main>`: Core studio workspace canvas and active document editor.
   - `<aside>`: Contextual inspector panels and configuration drawers.
   - `<footer>`: Application footer, render queues, and storage status.
2. **Live Announcements (`aria-live`):**
   - AI generation progress announcements: `<div aria-live="polite">Rendering video: 45% complete</div>`.
   - Error alerts: `<div role="alert" aria-live="assertive">Generation failed: Insufficient credits</div>`.
3. **Modal Focus Trapping:**
   - When a modal opens, focus is programmatically shifted to the modal container or primary input.
   - Background scrolling is locked (`overflow: hidden` on `<body>`).
   - Tabbing wraps within modal elements; dismissing returns focus to the trigger button.

---

## 5. Touch Ergonomics & Mobile Accessibility

1. **Minimum Touch Targets:** All interactive buttons, chips, icons, and list items have a minimum bounding box of **44 x 44 CSS pixels** on touch devices.
2. **Gesture Alternatives:** Every swipe gesture (e.g. swiping a deal card in CRM Kanban or swiping between studio tabs) must have an equivalent single-tap button or menu alternative.
3. **Haptic Feedback:** Native vibration confirmation on mobile generation completion and destructive actions.

---

## 6. Motion & Cognitive Preferences

- **Reduced Motion Support:** Respects user operating system preference (`prefers-reduced-motion: reduce`). All complex spring animations, zooming transitions, and skeleton shimmers are replaced with instant cut transitions or subtle opacity fades:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, ::before, ::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```
- **Plain-English Error Explanations:** System error codes are always accompanied by human-readable explanations and clear next steps (e.g. `"The PDF you uploaded exceeds our 50MB limit. Try compressing it or splitting chapters"`).
