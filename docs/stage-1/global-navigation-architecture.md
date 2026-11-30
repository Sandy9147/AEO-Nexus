# AEO Nexus — Global Navigation Architecture & Information Hierarchy
**Document ID:** `STAGE-1-DOC-03`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Global Navigation Philosophy

The central user experience challenge of AEO Nexus is scalability: housing **28 distinct AI studios**, multi-tenant workspaces, asset libraries, team controls, and billing across five web portals without creating overwhelming cognitive clutter.

The navigation model establishes:
1. **Persistent Global Shell:** Always accessible brand bar, active workspace selector, global search (`Cmd+K`), notification bell, and user profile avatar.
2. **Contextual Primary Navigation (Sidebar):** Grouped into 5 intuitive functional pillars rather than a flat, overwhelming list of 28 links.
3. **Studio Canvas Header:** Secondary sub-navigation within individual studios (e.g. Prompt Editor, Timeline, History, Settings).
4. **Zero-Context-Loss Inter-Studio Handoff:** Creating an asset in one studio (e.g. an image in AI Image Studio or copy in AI Writing Studio) allows 1-click piping into downstream studios (Website Studio, Social Media Studio, Video Studio) through the global action bus.

---

## 2. 5-Pillar Studio Taxonomy

To make 28 studios easily discoverable and manageable, studios are classified into 5 logical domains:

```mermaid
graph TD
  Shell["AEO Nexus Global Platform"] --> P1["1. Creation Studios"]
  Shell --> P2["2. Intelligence & Research"]
  Shell --> P3["3. Operations & Business OS"]
  Shell --> P4["4. Agents & Automation"]
  Shell --> P5["5. Developer & Integration"]

  P1 --> S_Chat["AI Chat"]
  P1 --> S_Img["AI Image"]
  P1 --> S_Vid["AI Video"]
  P1 --> S_Voice["AI Voice & Audio"]
  P1 --> S_Write["AI Writing"]
  P1 --> S_Book["AI Book & Publishing"]
  P1 --> S_Doc["AI Document & PDF"]
  P1 --> S_Design["AI Design"]
  P1 --> S_Web["AI Website"]
  P1 --> S_App["AI App & Software"]
  P1 --> S_Repurp["Video Repurposing"]
  P1 --> S_Pers["Personal Creation"]

  P2 --> S_Res["AI Research"]
  P2 --> S_SEO["SEO & AEO Studio"]
  P2 --> S_Data["Data & Analytics"]
  P2 --> S_Learn["Learning & LMS"]

  P3 --> S_BOS["Business OS"]
  P3 --> S_CRM["Sales & CRM"]
  P3 --> S_Mkt["Marketing & Ads"]
  P3 --> S_Soc["Social Media"]
  P3 --> S_Prod["Productivity"]
  P3 --> S_Comm["Communication"]
  P3 --> S_Ecom["E-commerce"]

  P4 --> S_Bot["Chatbot Studio"]
  P4 --> S_Agent["AI Agents"]
  P4 --> S_Auto["Automation Engine"]

  P5 --> S_Dev["Developer Studio"]
  P5 --> S_API["Integration & API"]
```

---

## 3. Structural Shell Layout Specification

### 3.1 Layout Wireframe Blueprint

```
+----------------------------------------------------------------------------------------------------+
|  [Logo] AEO Nexus  |  [Workspace: Acme Marketing v]  |  [Q Search studios, tasks, assets... Cmd+K] | [Credits: 2,450] [Bell] [Avatar v] |
+--------------------+-------------------------------------------------------------------------------+------------------------------------+
| SIDEBAR (w-64)     | STUDIO HEADER (h-14)                                                                                               |
|                    | [Studio Icon] AI Video Studio  |  [Timeline]  [Assets]  [Settings]  |  [History v]  |  [Primary Action: Export Video]     |
| [Dashboard]        +--------------------------------------------------------------------------------------------------------------------+
|                    | MAIN WORKSPACE CANVAS (Responsive flex/grid)                                                                       |
| CREATION (12)      | +-----------------------------------------------+----------------------------------------------------------------+ |
| - AI Chat          | | LEFT CONFIGURATION / PROMPT PANEL (w-80)      | RIGHT INTERACTIVE PREVIEW & TIMELINE CANVAS                    | |
| - AI Image         | | - Prompt input textarea                       | - High-res preview viewport                                    | |
| - AI Video *       | | - Model selector (Sora, Runway, Pika)         | - Multi-track playback scrubber                                | |
| - AI Voice         | | - Resolution / Aspect Ratio / FPS             | - Asset bin & audio overlay controls                           | |
| - AI Writing       | | - Style presets (Cinematic, 3D, Anime)        | - Generation status badge: [Rendered 1080p]                    | |
| - AI Website       | | - Negative prompt & motion slider             |                                                                | |
| - ...              | | - [Button: Generate Video (12 Credits)]       |                                                                | |
|                    | +-----------------------------------------------+----------------------------------------------------------------+ |
| INTELLIGENCE (4)   +--------------------------------------------------------------------------------------------------------------------+
| - AI Research      | BOTTOM FOOTER / DRAWER (Optional collapsible)                                                                      |
| - SEO & AEO        | [Recent Generations Drawer: 8 items] | [Render Queue: 1 in progress] | [Storage Quota: 4.2 GB / 20 GB]                   |
| - Analytics        +--------------------------------------------------------------------------------------------------------------------+
+--------------------+--------------------------------------------------------------------------------------------------------------------+
```

---

## 4. Global Command Menu (`Cmd+K` / `Ctrl+K`)

Pressing `Cmd+K` opens a high-priority, accessible spotlight modal accessible from anywhere across the platform:

1. **Instant Studio Jump:** Type `image` -> Instant jump to AI Image Studio; `crm` -> Sales & CRM.
2. **Global Project Search:** Searches across all 28 studios for projects, prompt sessions, videos, and websites.
3. **Fast Quick Actions:**
   - `New AI Chat Session`
   - `Generate Image from Prompt`
   - `Conduct Competitor AEO Research`
   - `Create New Website Project`
   - `Switch Workspace`
   - `Upgrade Plan / Add Credits`
4. **Recent History:** Displays the last 5 accessed studios and documents.

---

## 5. Multi-Tenant Workspace & Client Isolation

### Workspace Selector Dropdown:
- Located at top-left next to brand logo.
- Displays current active workspace avatar, title, and tier badge (`Acme Marketing [Pro]`).
- On click:
  - Lists all member workspaces.
  - Agency portal users see Client Workspace Switcher grouped by Client Account.
  - Quick action: `+ Create New Workspace` / `Workspace Settings`.
- Switching workspaces immediately reloads scoped studio projects, assets, and credit pools with zero state contamination.

---

## 6. Global Action Bus & Cross-Studio Workflows

Assets flow seamlessly across studios via the **Global Asset Hand-off Protocol**:

| Source Studio | Generated Output | 1-Click Target Hand-off | Destination Action |
| :--- | :--- | :--- | :--- |
| **AI Writing** | Blog Post / Copy | **AI Website Studio** | Inserts text directly into landing page section block |
| **AI Image** | High-res Product Visual | **Marketing & Ads Studio** | Creates ad creative banner with custom copy overlay |
| **AI Video** | 16:9 Landscape Video | **Video Repurposing** | Auto-slices into 9:16 vertical reels with captions |
| **AI Voice** | Voiceover Track | **AI Video Studio** | Aligns voiceover to video timeline as audio track |
| **AI Research** | Market Research Brief | **AI Agents / Strategy** | Fuels agent context for automated outreach campaigns |
| **SEO & AEO** | Keyword Clustering | **AI Writing Studio** | Pre-populates outline generator with high-intent keywords |

---

## 7. Responsive Navigation States

- **Desktop (>=1280px):** Full-width expanded sidebar (256px / `w-64`), full studio canvas, dual-panel inputs.
- **Laptop / Tablet Landscape (1024px–1279px):** Slim collapsed icon-only sidebar (72px / `w-18`) with flyout tooltips on hover.
- **Tablet Portrait (768px–1023px):** Collapsible drawer sidebar triggered by hamburger button; workspace canvas stacks panels vertically.
- **Mobile (<768px):** Bottom navigation bar (5 quick destinations: Home, Studios, Assets, Alerts, Profile), slide-up studio picker sheet, full-screen studio workspaces.
