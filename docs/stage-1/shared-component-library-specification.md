# AEO Nexus — Shared Component Library Specification (`@aeo-nexus/ui`)
**Document ID:** `STAGE-1-DOC-07`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Component Architecture & Principles

All shared components are consolidated within [`packages/ui`](file:///c:/Users/sande/Desktop/AEO%20Nexus/packages/ui) to eliminate styling duplication across portals. Components are built with **React 18**, **Tailwind CSS**, and **Class Variance Authority (CVA)**, ensuring type-safe variants, accessible keyboard interactions, and strict brand token conformity.

---

## 2. Component Specifications (1 through 22)

### 1. Button (`button.tsx`)
- **Variants:** `default` (Primary Teal `#087F75`), `secondary` (Mint `#DCEFE9`), `outline` (Border `#E6EBE9`), `ghost` (Transparent), `danger` (Red `#D9534F`).
- **Sizes:** `sm` (h-8, px-3, text-xs), `md` (h-10, px-4, text-sm), `lg` (h-12, px-6, text-base), `icon` (h-10, w-10).
- **States:** Default, Hover (`#066A63`), Active/Press, Disabled (`opacity-50 cursor-not-allowed`), Loading (Animated spinner with `aria-busy="true"`).
- **Accessibility:** Native `<button>` with visible focus ring (`focus-visible:ring-2 focus-visible:ring-[#087F75] focus-visible:ring-offset-2`).

### 2. Input (`input.tsx`)
- **Types:** Text, Email, Password (with toggle reveal), Number, Search, URL.
- **Variants:** Default, Error (Border red with helper error text), Success (Border green).
- **States:** Default border `#E6EBE9`, Focus ring `#087F75`, Disabled background `#FAFBFA`.
- **Accessibility:** `aria-invalid`, `aria-describedby` linked to validation error ID.

### 3. Select (`select.tsx`)
- **Variants:** Single select, Multi-select chip picker.
- **States:** Closed, Open dropdown, Selected option, Focused, Disabled.
- **Keyboard Navigation:** `ArrowDown` / `ArrowUp` to navigate options, `Enter` / `Space` to select, `Esc` to close.
- **Accessibility:** ARIA `role="listbox"`, `aria-expanded`, `aria-activedescendant`.

### 4. Dropdown Menu (`dropdown-menu.tsx`)
- **Structure:** Trigger, DropdownContent, DropdownItem, DropdownSeparator, DropdownLabel.
- **States:** Default, Item hover (`bg-[#EFF7F5] text-[#087F75]`), Disabled item.
- **Accessibility:** Auto-positioning (Radix/Floating-UI), focus lock, `Esc` key dismissal.

### 5. Card (`card.tsx`)
- **Structure:** Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter.
- **Variants:** `default` (Flat with `#E6EBE9` border), `elevated` (Subtle Level 1 shadow), `interactive` (Hover lift with Level 2 shadow).
- **Tokens:** Surface background `#FFFFFF`, Title text `#17212B`, Border `#E6EBE9`.

### 6. Navigation (`navigation.tsx`)
- **Structure:** NavList, NavItem, NavLink, NavBadge.
- **States:** Default text `#667085`, Active text `#087F75` with left indicator bar and `#EFF7F5` background.
- **Accessibility:** `<nav aria-label="...">`, `aria-current="page"`.

### 7. Sidebar (`sidebar.tsx`)
- **Structure:** SidebarContainer, SidebarHeader (Workspace selector), SidebarNav (Grouped pillars), SidebarFooter (User & Quotas).
- **Variants:** Expanded (`w-64`), Collapsed icon-only (`w-18`), Mobile overlay drawer.
- **Accessibility:** Collapsible with keyboard toggle (`Cmd+\`), `aria-expanded`.

### 8. Header (`header.tsx`)
- **Structure:** HeaderContainer, BrandLogo, WorkspaceTrigger, GlobalSearchTrigger, HeaderActions (CreditsPill, NotificationBell, UserAvatarDropdown).
- **Tokens:** Height `h-16`, Surface `#FFFFFF`, Border bottom `#E6EBE9`, Z-index `z-40`.

### 9. Tabs (`tabs.tsx`)
- **Structure:** TabsRoot, TabsList, TabsTrigger, TabsContent.
- **Variants:** `underline` (Primary Teal underline on active tab), `pills` (Segmented Mint pill background).
- **Keyboard Navigation:** `ArrowLeft` / `ArrowRight` cycles active tabs.
- **Accessibility:** `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`.

### 10. Table (`table.tsx`)
- **Structure:** Table, TableHeader, TableRow, TableHead, TableBody, TableCell.
- **Features:** Zebra hover effect (`hover:bg-[#EFF7F5]`), column sorting indicators, sticky header.
- **Tokens:** Header background `#FAFBFA`, Text `#17212B`, Border `#E6EBE9`.

### 11. Modal / Dialog (`modal.tsx`)
- **Structure:** ModalBackdrop, ModalContainer, ModalHeader, ModalTitle, ModalBody, ModalFooter.
- **Variants:** Sizes `sm` (400px), `md` (560px), `lg` (720px), `xl` (960px), `full`.
- **Accessibility:** Trap focus inside modal, body scroll lock, dismiss on `Esc` and backdrop click, `aria-modal="true"`.

### 12. Drawer / Sheet (`drawer.tsx`)
- **Variants:** Side (Right slide-over, Left slide-over), Bottom (Mobile action sheet).
- **Tokens:** Surface `#FFFFFF`, Box shadow Level 4, Overlay backdrop blur.
- **Accessibility:** Focus trap, `aria-modal="true"`.

### 13. Tooltip (`tooltip.tsx`)
- **Appearance:** Dark contrast pill (`bg-[#17212B] text-white text-xs px-2.5 py-1 rounded-sm`).
- **Trigger:** Hover and focus with configurable delay (300ms default).
- **Accessibility:** `role="tooltip"`, `aria-describedby`.

### 14. Badge / Pill (`badge.tsx`)
- **Variants:** `default` (Teal), `secondary` (Mint `#DCEFE9`), `outline` (Border), `success` (Green `#16865D`), `warning` (Yellow `#D99A32`), `danger` (Red `#D9534F`), `info` (Blue `#3B82F6`).
- **Sizes:** `sm` (px-2, py-0.5, text-xs), `md` (px-3, py-1, text-sm).

### 15. Notification / Toast (`notification.tsx`)
- **Variants:** `info`, `success`, `warning`, `error`.
- **Features:** Auto-dismiss timer (4000ms), manual close button, action button, stacked queue.
- **Accessibility:** `role="status"` (info/success) or `role="alert"` (warning/error), `aria-live="polite"`.

### 16. Breadcrumbs (`breadcrumbs.tsx`)
- **Structure:** BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator (Chevron `/` or `>`).
- **Accessibility:** `<nav aria-label="Breadcrumbs">`, `aria-current="page"` on current terminal crumb.

### 17. Pagination (`pagination.tsx`)
- **Structure:** PreviousButton, PageNumberList, NextButton, RowsPerPageSelect.
- **States:** Active page pill (`bg-[#087F75] text-white`), Disabled previous/next buttons.
- **Accessibility:** `aria-label="Pagination"`, `aria-current="page"`.

### 18. File Uploader (`file-uploader.tsx`)
- **Features:** Drag-and-drop target zone, file type validation, size limit check, multiple file queue with per-file upload progress bar.
- **Tokens:** Dashed border `#E6EBE9`, drag-over active state (`border-[#087F75] bg-[#EFF7F5]`).

### 19. Search Bar (`search-bar.tsx`)
- **Features:** Embedded search icon, clear button (`X`), keyboard shortcut badge (`Cmd+K`).
- **Variants:** Header compact search, in-page full width filter.

### 20. Empty State (`empty-state.tsx`)
- **Structure:** Illustration / Icon, Title, Description, Primary Action CTA button, Secondary documentation link.
- **Variants:** No projects, No search results, No notifications, No favorites.

### 21. Loading Skeleton (`loading-skeleton.tsx`)
- **Variants:** SkeletonText, SkeletonAvatar, SkeletonCard, SkeletonTableRows, SkeletonCanvas.
- **Animation:** Gentle horizontal pulse shimmer (`animate-pulse bg-[#E6EBE9]/60`).

### 22. Command Menu (`command-menu.tsx`)
- **Features:** Accessible spotlight modal (`Cmd+K`), fast fuzzy search, group headers (Studios, Actions, Recent, Navigation).
- **Accessibility:** Full keyboard traversal with `ArrowUp` / `ArrowDown` and instant execution on `Enter`.
