# AEO Nexus — Seven-Studio Commercial Launch MVP Plan (Stage 0.5)

**Document Reference:** `docs/stage-0/35-seven-studio-mvp-plan.md`  
**Author:** Principal Product Architect & Engineering Delivery Lead  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Launch Scope:** 7 Curated Studios (`Chat`, `Writing`, `Research`, `SEO & AEO`, `Agents`, `Productivity`, `Business OS`)  
**Target:** High-Value B2B SaaS Launch with Low Operating Risk & Fast Unit Margins.

---

## 1. Executive Strategy & Studio Selection Rationale

The 7-Studio Launch MVP strikes an optimal balance between technical feasibility and compelling customer value:

```
+-------------------------------------------------------------------------+
|                  AEO NEXUS COMMERCIAL LAUNCH MVP                        |
|                                                                         |
|  [01 AI Chat]         [05 AI Writing]         [11 AI Research]         |
|  Real-time streaming   Long-form copy engine   Web search & synthesis   |
|                                                                         |
|  [12 SEO & AEO]       [17 AI Agents]          [21 Productivity]        |
|  Topical authority     Autonomous web tools    Tasks, projects, files   |
|                                                                         |
|                       [22 Business OS]                                  |
|                       Workspaces, team roles, credit wallet             |
+-------------------------------------------------------------------------+
```

### Strategic Advantages:
1. **Low Operational Risk:** Eliminates high-risk video rendering and GPU overhead during initial user acquisition; relies on deterministic, high-margin text, code, and structured JSON generation.
2. **Immediate Problem-Solution Fit:** Solves core growth challenges for SMBs and agencies: market research, search visibility, content generation, and task management.
3. **High Existing Code Reuse:** 5 of the 7 studios are already substantially implemented in the repository, reducing development effort to ~2 sprints.

---

## 2. Granular Studio Specifications & Readiness Baseline

### Studio 1: `01 AI Chat`
* **Current Status:** `PARTIALLY_IMPLEMENTED` (Conversation models exist in API; UI lacks streaming).
* **MVP Scope:** Multi-turn interactive chat; model switching (Gemini 1.5 Flash for fast query, GPT-4o-mini for reasoning); workspace context injection.
* **Missing Work:** Server-Sent Events (SSE) streaming endpoint (`GET /conversations/:id/stream`); auto-scroll chat UI with copy/export buttons.
* **Metering & Cost:** **0.1 Credits / 1,000 tokens** (Cost to platform: ~$0.0003; Gross margin: 70%).
* **Acceptance Criteria:** Sub-400ms time-to-first-token (TTFT) via SSE; conversation history persisted in Neon Postgres.

### Studio 2: `05 AI Writing`
* **Current Status:** `PARTIALLY_IMPLEMENTED` (Copywriting prompt templates exist).
* **MVP Scope:** Long-form article and marketing copy generation; 15 structured templates (Blog Post, Sales Email, Press Release, LinkedIn Thought Leadership); tone-of-voice selector.
* **Missing Work:** TipTap/ProseMirror rich-text editor component; export to Markdown and DOCX.
* **Metering & Cost:** **1.0 Credit / 1,000 tokens** via Claude 3.5 Haiku (Cost to platform: ~$0.0028; Gross margin: 72%).
* **Acceptance Criteria:** Full 1,500-word article generated with headers and formatting in < 15 seconds.

### Studio 3: `11 AI Research`
* **Current Status:** `IMPLEMENTED` (SerpAPI + LLM synthesis engine exists in `ResearchModule`).
* **MVP Scope:** Automated competitive analysis, market trend discovery, and product research with verifiable source citations.
* **Missing Work:** UI report renderer with collapsible sources; PDF export via presigned R2 URL.
* **Metering & Cost:** **7.0 Credits / report** (Cost to platform: ~$0.023; Gross margin: 67%).
* **Acceptance Criteria:** Research query triggers SerpAPI web scrape, parses top 5 pages, and returns structured findings with clickable source links.

### Studio 4: `12 SEO & AEO (Answer Engine Optimization)`
* **Current Status:** `IMPLEMENTED` (Topical clustering, schema generator, audit engine).
* **MVP Scope:** Keyword difficulty and topical authority clustering; Schema.org JSON-LD generator; AI search engine citation optimization (ChatGPT, Perplexity, Gemini).
* **Missing Work:** Visual topical map chart; direct export to `05 AI Writing` for content generation.
* **Metering & Cost:** **4.0 Credits / audit** (Cost to platform: ~$0.0135; Gross margin: 66%).
* **Acceptance Criteria:** Site audit scores visibility for traditional search (Google) and Answer Engines (AEO).

### Studio 5: `17 AI Agents`
* **Current Status:** `IMPLEMENTED` (ReAct orchestrator exists in `workflow-engine`).
* **MVP Scope:** Multi-step autonomous research and task execution agents with tool invocation (Web Search, Math, Scraper).
* **Missing Work:** Step-by-step visual execution timeline in Customer portal; hard 10-iteration limit guard.
* **Metering & Cost:** **2.0 Credits / step** (Cost to platform: ~$0.006/step; Gross margin: 70%).
* **Acceptance Criteria:** Agent autonomous loop executes tools, records intermediate thoughts, and halts with final answer within 60 seconds.

### Studio 6: `21 Productivity`
* **Current Status:** `IMPLEMENTED` (Projects, Tasks, Team Members, Statuses).
* **MVP Scope:** Interactive Kanban and List views; task assignment; milestone tracking; activity timeline.
* **Missing Work:** None (Already integrated in Customer portal UI).
* **Metering & Cost:** **Zero AI credit cost** for standard CRUD task management; metered only when user clicks "AI Break Down Task" (0.5 Credits).
* **Acceptance Criteria:** Seamless project and task creation with immediate reactive UI updates.

### Studio 7: `22 Business OS`
* **Current Status:** `IMPLEMENTED` (Multi-tenant workspaces, team invitations, RBAC roles, audit logs).
* **MVP Scope:** Organization profile; global brand kit (colors, typography, mission, tone); team seat management.
* **Missing Work:** None (Provides the foundational platform substrate).
* **Metering & Cost:** Included with all subscription tiers.
* **Acceptance Criteria:** Changes to workspace brand voice automatically inject into all generative prompts across Chat, Writing, and Research.

---

## 3. End-to-End Cross-Studio User Journey

The 7-studio MVP demonstrates clear platform value by connecting studios into a frictionless business growth pipeline:

```
[11 AI Research]  ---> Generates Market Analysis & Competitor Gaps
       |
       v
[12 SEO & AEO]    ---> Identifies High-Value Keywords & Topical Clusters
       |
       v
[05 AI Writing]   ---> Crafts Optimized Pillar Articles & Sales Copy
       |
       v
[21 Productivity] ---> Creates Actionable Tasks & Assigns Team Reviewers
       |
       v
[22 Business OS]  ---> Records Completed Deliverable in Workspace Knowledge Hub
```

---

## 4. Launch Readiness & Verification Checklist

Before opening the MVP to public beta registration, the following criteria must be satisfied:

1. **Credit Metering:** Every operation across all 7 studios successfully debits the user's `CreditWallet` with zero negative balance leaks.
2. **Tenant Isolation:** Rigorous automated tests verify that User A in Workspace 1 cannot access, inspect, or modify tasks, conversations, or research reports belonging to Workspace 2.
3. **Response Performance:** 95th percentile API response time < 200ms for metadata queries; < 500ms time-to-first-token for AI Chat streaming.
4. **Mobile Responsive:** All 7 studios function seamlessly on mobile viewports (iOS Safari & Android Chrome).
5. **Billing Integration:** Stripe Checkout successfully provisions plans and deposits subscription credits via webhooks.
