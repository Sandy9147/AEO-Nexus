# AEO Nexus — Architectural Dependency Graphs (Stage 0.3)

**Document Reference:** `docs/stage-0/18-dependency-graphs.md`  
**Author:** AI Systems Architect & Principal Software Architect  
**Status:** Dependency Graph Specification  
**Baseline Commit:** `4d778f9`  

---

## 1. Overall Platform Dependency Graph

The master dependency graph establishes the structural progression from core identity and database persistence up through the shared AI/billing layer to the 28 user-facing studios.

```mermaid
graph TD
    %% Core Infrastructure Tier
    subgraph Tier0 ["Tier 0: Core Foundation & Security"]
        CORE_IAM["CORE-001 Identity"]
        CORE_WS["CORE-002 Tenancy"]
        CORE_RBAC["CORE-003 RBAC"]
        SEC_MFA["SEC-001 Hardened MFA"]
        INFRA_DB[("PostgreSQL / Neon")]
        INFRA_REDIS[("Redis 7 Cache & Locks")]
    end

    %% Shared Service Platform Tier
    subgraph Tier1 ["Tier 1: Shared Services & Engines"]
        BILL_LEDGER["BILL-001 Credit Ledger"]
        BILL_METER["BILL-002 Usage Metering"]
        AST_R2["AST-002 Cloudflare R2 Storage"]
        AST_LIB["AST-001 Asset Library"]
        INFRA_WRK["INFRA-002 BullMQ Workers"]
        AI_ROUTER["AI-001/002/003 AI Provider & Router"]
        GEN_ENG["GEN-001 Unified Generation Engine"]
        KNW_RAG["KNW-001 Knowledge & Vector Search"]
        WF_DAG["WF-001 Workflow DAG Engine"]
    end

    %% Studios Tier
    subgraph Tier2 ["Tier 2: Production Studios (28)"]
        S01["01 AI Chat"]
        S02["02 AI Image"]
        S03["03 AI Video"]
        S04["04 AI Voice"]
        S05["05 AI Writing"]
        S06["06 AI Book"]
        S07["07 Document & PDF"]
        S08["08 AI Design"]
        S09["09 AI Website"]
        S10["10 AI App Builder"]
        S11["11 AI Research"]
        S12["12 SEO & AEO"]
        S13["13 Video Repurposing"]
        S14["14 Marketing"]
        S15["15 Social Media"]
        S16["16 AI Chatbot"]
        S17["17 AI Agents"]
        S18["18 Automation"]
        S19["19 Learning LMS"]
        S20["20 Developer Studio"]
        S21["21 Productivity"]
        S22["22 Business OS"]
        S23["23 Sales CRM"]
        S24["24 Communication"]
        S25["25 E-commerce"]
        S26["26 Data Analytics"]
        S27["27 Personal Creation"]
        S28["28 Integration API"]
    end

    %% Foundation Links
    INFRA_DB --> CORE_IAM & CORE_WS
    CORE_IAM --> CORE_RBAC & SEC_MFA
    CORE_WS --> BILL_LEDGER & AST_LIB & KNW_RAG
    INFRA_REDIS --> INFRA_WRK & BILL_LEDGER

    %% Service Links
    AI_ROUTER --> GEN_ENG
    INFRA_WRK --> GEN_ENG
    BILL_LEDGER --> GEN_ENG
    AST_R2 --> AST_LIB & GEN_ENG
    GEN_ENG --> BILL_METER

    %% Studio Dependencies
    GEN_ENG --> S01 & S02 & S03 & S04 & S05 & S07 & S08 & S09 & S11 & S17
    KNW_RAG --> S01 & S07 & S11 & S12 & S16 & S17
    AST_LIB --> S02 & S03 & S04 & S07 & S08 & S09 & S13 & S25
    WF_DAG --> S11 & S14 & S17 & S18
    CORE_WS --> S21 & S22 & S24 & S26
    S02 --> S08
    S03 & S04 --> S13
    S05 --> S06 & S27
    S09 --> S25
    S11 --> S12
    S17 --> S16 & S18
```

---

## 2. Specialized Cluster Dependency Graphs

### 2.1 Creation & Media Cluster (Studios 1–8, 13, 27)

```mermaid
graph TD
    AI_ADAPT["AI-001 Multi-Modal Adapters\n(Flux, Runway, ElevenLabs)"]
    GEN_STATE["GEN-001 Unified Generation Engine"]
    CREDIT_LOCK["BILL-001 Credit Reservation"]
    R2_BUCKET["AST-002 Cloudflare R2"]
    ASSET_LIB["AST-001 Asset Library"]

    AI_ADAPT & CREDIT_LOCK & R2_BUCKET --> GEN_STATE
    GEN_STATE --> ASSET_LIB

    GEN_STATE --> S01_CHAT["01 AI Chat"]
    GEN_STATE --> S02_IMG["02 AI Image"]
    GEN_STATE --> S03_VID["03 AI Video"]
    GEN_STATE --> S04_VOX["04 AI Voice & Audio"]
    GEN_STATE --> S05_WRITE["05 AI Writing"]
    GEN_STATE --> S07_DOC["07 Document & PDF"]

    S02_IMG --> S08_DESIGN["08 AI Design"]
    S03_VID & S04_VOX --> S13_REPURP["13 Video Repurposing"]
    S05_WRITE --> S06_BOOK["06 AI Book Publishing"]
    S05_WRITE --> S27_CREAT["27 Personal Creation"]
```

### 2.2 Intelligence, Strategy & SEO Cluster (Studios 11, 12, 14, 26)

```mermaid
graph TD
    CORE_BIZ["CORE-002 Business Profile & Context"]
    SERP_API["SerpAPI / Web Search Provider"]
    KNW_VEC["KNW-001 Vector Knowledge Base"]
    GEN_TEXT["GEN-001 LLM Synthesis Engine"]

    CORE_BIZ & SERP_API & KNW_VEC --> S11_RES["11 AI Research Studio"]
    S11_RES --> S12_AEO["12 SEO & AEO Studio"]
    S11_RES & S12_AEO --> S14_MKT["14 Marketing & Advertising"]
    S11_RES --> S26_DATA["26 Data & Analytics Studio"]
```

### 2.3 Building, Applications & Developer Cluster (Studios 9, 10, 20, 28)

```mermaid
graph TD
    DEV_AUTH["DEV-001 API Key Management"]
    AST_STORE["AST-002 R2 Web Storage"]
    CLOUDFLARE["Cloudflare SSL for SaaS (DNS)"]
    CODE_SANDBOX["Container Execution Sandbox"]
    GEN_CODE["GEN-001 Code Generation Engine"]

    CLOUDFLARE & AST_STORE & GEN_CODE --> S09_WEB["09 AI Website Studio"]
    CODE_SANDBOX & GEN_CODE --> S10_APP["10 AI App Builder Studio"]
    DEV_AUTH --> S20_DEV["20 Developer Studio"]
    DEV_AUTH & INT_HUB["INT-001 OAuth Hub"] --> S28_INT["28 Integration & API Studio"]
```

### 2.4 Autonomous Agents & Automation Cluster (Studios 16, 17, 18)

```mermaid
graph TD
    AGENT_ORCH["AI-004 Agent Orchestrator"]
    TOOL_REG["AI-004 Tool Registry & Approvals"]
    WF_RUNNER["WF-001 DAG Workflow Runner"]
    RAG_CONTEXT["KNW-001 Workspace Knowledge"]

    AGENT_ORCH & TOOL_REG & RAG_CONTEXT --> S17_AGENTS["17 AI Agents Studio"]
    S17_AGENTS --> S16_BOT["16 AI Chatbot Studio\n(Embeddable Widget)"]
    S17_AGENTS & WF_RUNNER --> S18_AUTO["18 Automation Studio\n(Trigger-Action Canvas)"]
```

---

## 3. Critical Path & Independent Parallel Tracks

### 3.1 The Critical Path
Any delay in the Critical Path halts downstream studio enablement:

$$\text{Critical Path} = \text{BILL-001 (Credit Ledger)} \longrightarrow \text{AST-002 (Cloudflare R2)} \longrightarrow \text{GEN-001 (Generation Engine)} \longrightarrow \text{Studio Launch}$$

- **Phase 7B Sprint 1:** `AST-002` (R2 Storage Adapter) + `INFRA-001` (Redis Rate Limiting).
- **Phase 7B Sprint 2:** `BILL-001` (Double-entry Credit Ledger) + `BILL-003` (Stripe Billing Webhooks).
- **Phase 7B Sprint 3:** `GEN-001` (Unified Asynchronous Generation State Machine).
- **Result:** Completing these three milestones unblocks all 28 studios simultaneously.

### 3.2 Independent Parallel Development Tracks
Once Tier 1 shared services are in place, the following studio clusters can be developed completely in parallel by independent engineering squads without blocking one another:

1. **Track A (Content & Media Squad):** `01 AI Chat` $\rightarrow$ `05 AI Writing` $\rightarrow$ `02 AI Image` $\rightarrow$ `08 AI Design`.
2. **Track B (Growth & Strategy Squad):** `11 AI Research` $\rightarrow$ `12 SEO/AEO` $\rightarrow$ `14 Marketing` $\rightarrow$ `26 Analytics`.
3. **Track C (Websites & Commerce Squad):** `09 AI Website` $\rightarrow$ `16 Chatbot` $\rightarrow$ `25 E-commerce`.
4. **Track D (Automation & Developer Squad):** `17 AI Agents` $\rightarrow$ `18 Automation` $\rightarrow$ `20 Developer Studio`.

---

## 4. Circular Dependency Analysis & Invariants

### 4.1 Identified Circular Risks & Prevention Rules

| Potential Circularity | Structural Hazard | Architecture Invariant & Resolution |
| :--- | :--- | :--- |
| **Generation Engine $\longleftrightarrow$ Credit Ledger** | Generation requires credit deduction; Ledger requires generation job status to settle. | **Pre-Reservation Token:** Generation Engine calls `BILL-001.reserve()`, receiving an opaque `reservationId`. The worker executes independently. Upon completion, the worker passes `jobId` and actual token counts to `BILL-001.settle()`. Neither module imports internal entities of the other. |
| **AI Agents $\longleftrightarrow$ Workflow Engine** | Workflows call agents as steps; Agents execute workflows as tools. | **DAG Step Interface:** `WF-001` treats an Agent execution strictly as a generic `ITaskStep`. `AI-004` exposes a tool `trigger_workflow` that pushes to the BullMQ workflow queue without in-process recursion. |
| **Website Studio $\longleftrightarrow$ Assets Module** | Websites produce assets; Assets store website images. | **Unidirectional Ownership:** `AssetsModule` is an agnostic storage provider. `WebsiteModule` references `Asset.id` foreign keys; `AssetsModule` has zero knowledge of `Website` schemas. |
