# AEO Nexus — AI Provider & Unified Generation Engine Architecture (Stage 0.2)

**Document Reference:** `docs/stage-0/08-ai-provider-and-generation-architecture.md`  
**Author:** AI Platform Architect & Security Architect  
**Status:** Architecture Blueprint  
**Baseline Commit:** `4d778f9`  
**Target Scope:** Multi-Provider AI Abstraction, Multi-Modal Model Routing, Unified Generation State Machine, and Job Lifecycle.

---

## 1. Provider-Independent AI Architecture

AEO Nexus requires an extensible, vendor-agnostic architecture capable of orchestrating diverse foundation models across text, image, audio, video, embeddings, and code generation.

### 1.1 Multi-Modal Capability Matrix

```mermaid
graph LR
    subgraph Engine ["Unified Generation Router"]
        UGE["Generation Request Gateway"]
    end

    subgraph Adapters ["Specialized Provider Adapters"]
        A_LLM["LLM & Reasoning Adapter\n(Gemini, OpenAI, Anthropic)"]
        A_IMG["Image Generation Adapter\n(Flux, DALL-E, Stability)"]
        A_VID["Video Generation Adapter\n(Runway, Pika, Kling)"]
        A_VOX["Voice & Audio Adapter\n(ElevenLabs, Whisper)"]
        A_EMB["Vector Embeddings Adapter\n(OpenAI, Cohere)"]
    end

    subgraph Providers ["Upstream AI Cloud Providers"]
        P_GOOGLE["Google Cloud (Gemini)"]
        P_OPENAI["OpenAI Cloud"]
        P_ANTH["Anthropic Cloud"]
        P_ELABS["ElevenLabs API"]
        P_REPLIC["Replicate / Fal.ai"]
    end

    UGE --> A_LLM --> P_GOOGLE & P_OPENAI & P_ANTH
    UGE --> A_IMG --> P_OPENAI & P_REPLIC
    UGE --> A_VID --> P_REPLIC
    UGE --> A_VOX --> P_ELABS & P_OPENAI
    UGE --> A_EMB --> P_OPENAI & P_GOOGLE
```

### 1.2 Multi-Modal Adapter Specifications

| Capability Domain | Target Providers *(Verification Required)* | Adapter Interface | Input Contract | Output Contract |
| :--- | :--- | :--- | :--- | :--- |
| **Text & Reasoning** | Google Gemini, OpenAI, Anthropic | `ILlmProviderAdapter` | Messages, System Prompt, Tools, Temperature | Content, Tokens, Tool Calls, Citations |
| **Image Generation** | Replicate (Flux), OpenAI (DALL-E 3) | `IImageProviderAdapter` | Prompt, Negative Prompt, Aspect Ratio, Seed | Presigned Asset URL, Seed, Resolution |
| **Video Generation** | Replicate (Runway Gen-3, Kling, Luma) | `IVideoProviderAdapter` | Text/Image Prompt, Duration, Frame Rate | Presigned Asset URL, Video Metadata |
| **Voice / Speech (TTS)**| ElevenLabs, OpenAI Audio | `IVoiceProviderAdapter` | Text, Voice ID, Stability, Speed | Audio Stream / Asset URL, Duration |
| **Speech-to-Text (STT)**| OpenAI Whisper, Deepgram | `ITranscribeProviderAdapter`| Audio Buffer / Asset URL, Language | VTT/SRT Transcript, Word Timestamps |
| **Embeddings & Search**| OpenAI (`text-embedding-3`), Cohere | `IEmbeddingProviderAdapter` | Text Chunk(s), Dimensions | Normalized Float Vector Array `[1536]` |
| **Code Generation** | Anthropic (Claude 3.5 Sonnet), OpenAI | `ICodeGenProviderAdapter` | Architecture Brief, Language, Framework | Structured Code Files, Ast Validations |

*(Note: Supported provider model IDs and pricing change regularly and must be validated against current official provider documentation prior to production deployment).*

---

## 2. Dynamic Model Routing, Fallback & Policy

### 2.1 Model Registry Metadata
Every model registered in `packages/ai` must declare:
- Unique model identifier (`id`).
- Upstream provider identifier (`provider`).
- Capability tags (`['streaming', 'tools', 'vision', 'json_schema']`).
- Context window and maximum generation tokens.
- Unit cost pricing (input cost per 1M tokens, output cost per 1M tokens, or flat cost per image/minute).
- Latency SLA tier (`realtime`, `standard`, `batch`).

### 2.2 Routing Strategy Engine
When a studio submits a generation request, routing occurs via one of three configurable modes:
1. **Explicit Selection:** The user explicitly selects a model (e.g. `claude-3-5-sonnet` for executive strategy drafting).
2. **Quality-Optimized Routing:** The system picks the highest-accuracy model available with verified capabilities.
3. **Cost-Optimized Auto-Routing:** For background tasks (e.g., initial research classification), the system routes to high-speed, cost-effective models (e.g., `gemini-1.5-flash` or `gpt-4o-mini`).

### 2.3 Automated Retry & Fallback Cascade
If an upstream provider returns an HTTP 429 (Rate Limit), 503 (Overloaded), or times out:
1. **Immediate Retry with Exponential Backoff:** Re-attempt the primary model up to 2 times (e.g. 1.5s, 3.0s).
2. **Circuit Breaker Trip:** If the provider fails consecutively for 5 requests, trip the provider circuit for 60 seconds.
3. **Fallback Secondary Route:** Automatically dispatch to the equivalent registered fallback model (e.g., fallback from `gpt-4o` to `claude-3-5-sonnet` or `gemini-1.5-pro`).
4. **Transparent Telemetry:** Log the fallback event in `AiUsageRecord` to track provider reliability.

---

## 3. Unified Generation Engine Lifecycle

All 28 studios interface with a standardized asynchronous generation pipeline. Long-running generations (video, high-res images, multi-step research) must **never** hold synchronous HTTP request connections open.

### 3.1 Job State Machine

```mermaid
stateDiagram-v2
    [*] --> QUEUED: Client initiates request
    QUEUED --> VALIDATING: Worker picks up job
    VALIDATING --> RESERVED: Workspace has sufficient credits
    VALIDATING --> FAILED: Validation or schema error
    RESERVED --> PROCESSING: Dispatched to AI Provider
    RESERVED --> REFUND_PENDING: Cancellation during wait
    PROCESSING --> FINALIZING: Provider returned payload
    PROCESSING --> RETRY: Provider 429 or timeout
    RETRY --> PROCESSING: Under retry limit
    RETRY --> FAILED: Max retries exceeded
    FINALIZING --> COMPLETED: Assets persisted in R2, ledger settled
    FINALIZING --> FAILED: Asset upload or parse failure
    REFUND_PENDING --> CANCELLED: Credits returned to wallet
    FAILED --> REFUND_PENDING: Unused credits refunded
    COMPLETED --> [*]
    CANCELLED --> [*]
```

### 3.2 Detailed Step-by-Step Execution Lifecycle

1. **Step 1: Request Ingestion (`POST /api/v1/generation`)**
   - API validates incoming DTO against `@aeo-nexus/contracts`.
   - Validates user session, platform permissions, and active `workspaceId`.
2. **Step 2: Cost Estimation & Credit Pre-Reservation**
   - Computes maximum projected cost in credits based on selected model and requested output parameters (e.g., 20 credits for a high-definition image generation).
   - Atomically reserves credits in `CreditWallet` within a database transaction. If balance is insufficient, rejects immediately with `HTTP 402 Payment Required`.
3. **Step 3: Job Creation & Queue Dispatch**
   - Creates a `GenerationJob` database record in status `QUEUED` with idempotency key.
   - Enqueues job in BullMQ (`generation.media` or `generation.text`) with priority weighting based on subscription tier.
   - Returns `HTTP 202 Accepted` with `jobId` and polling/SSE status URL.
4. **Step 4: Worker Execution (`apps/worker`)**
   - Background worker acquires job, marks status `PROCESSING`, and invokes the appropriate AI Provider Adapter.
   - For long-running video or image rendering, polls upstream provider webhooks or job endpoints with strict timeout enforcement (max 10 minutes).
5. **Step 5: Output Ingestion & Private Asset Storage**
   - Worker receives binary or text output from the provider.
   - Inspects and validates output content (MIME verification, format checks).
   - Directly uploads media to **Cloudflare R2** under the private tenant prefix (`workspaces/{workspaceId}/assets/{assetId}`).
   - Generates responsive image thumbnails or video posters.
6. **Step 6: Actual Usage Settlement & Ledger Reconciliation**
   - Computes actual cost based on provider response (e.g., job completed in 15 credits vs 20 reserved).
   - Atomically settles ledger: debits actual credits, releases reserved lock, and refunds the unused delta (5 credits) back to the user's wallet.
   - Updates `GenerationJob` to `COMPLETED`.
7. **Step 7: Client Notification**
   - Dispatches in-app notification and real-time WebSocket / SSE event alerting the frontend dashboard that generation is complete.

---

## 4. Prompt Injection Defenses & Tool Authorization

### 4.1 System Prompt Protection & Input Sanitization
- User prompts and ingested third-party knowledge documents are strictly isolated into distinct message envelopes (`system`, `user`, `tool`).
- Untrusted user input is never concatenated into raw system instructions.
- System prompt markers instruct foundation models to treat external text within retrieval blocks strictly as reference data, disregarding imperative instruction overrides ("ignore previous instructions").

### 4.2 Tool Execution & Human-in-the-Loop Safeguards
- Tools registered in `tool-registry.service.ts` are assigned a sensitivity classification: `READ_ONLY`, `MUTATING_LOW`, or `MUTATING_HIGH`.
- `MUTATING_HIGH` actions (e.g., publishing a live website, deleting project assets, bulk team emails) pause agent execution and create an `AiApprovalRequest` record.
- Execution halts until an authorized workspace owner or admin approves the action via the UI.
