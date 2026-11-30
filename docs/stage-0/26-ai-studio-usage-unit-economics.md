# AEO Nexus — AI Studio Usage & Unit Economics for All 28 Studios (Stage 0.4)

**Document Reference:** `docs/stage-0/26-ai-studio-usage-unit-economics.md`  
**Author:** AI Infrastructure Cost Engineer & FinOps Consultant  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Core Principles:** Realistic Multi-Turn Context, 10% Failure/Retry Buffer, Storage & Network Overhead, Traceable Upstream Pricing.

---

## 1. Methodology & Unit Economic Formula

For every studio operation, the **Total Cost per Operation ($C_{\text{op}}$)** is calculated using the formula:

$$C_{\text{op}} = \left( C_{\text{AI, Input}} + C_{\text{AI, Output}} + C_{\text{Auxiliary}} \right) \times (1 + R_{\text{retry}}) + C_{\text{storage}}$$

Where:
* $C_{\text{AI, Input}}$: Upstream token, character, or query cost for prompt/context.
* $C_{\text{AI, Output}}$: Upstream generation cost for synthesized text, image, audio, or video.
* $C_{\text{Auxiliary}}$: Auxiliary search API (SerpAPI/Tavily), vector embeddings, or sandboxed execution.
* $R_{\text{retry}}$: Mandatory failure and retry allowance (**standardized at 10%** across all generative modalities to cover transient upstream timeouts, moderation flags, and user regeneration requests).
* $C_{\text{storage}}$: Cloudflare R2 presigned storage and Class A write transaction fee.

---

## 2. 28-Studio Unit Economic Matrix

The following table details the economic profile for a typical single operation across all 28 studios:

| Studio ID & Name | Primary Upstream Provider & Model | Avg Input Workload | Avg Output Workload | Auxiliary Services | Raw Provider Cost | 10% Buffer & Storage | Total Cost / Op (USD) | Total Cost / Op (NPR) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01 AI Chat** | OpenAI `gpt-4o-mini` + Gemini 1.5 Flash | 2,500 tokens (chat history) | 600 tokens | Vector lookup (RAG) | $0.000735 | $0.000080 | **$0.000815** | ~0.11 NPR |
| **02 AI Image** | Fal.ai `Flux.1 [schnell]` / `[dev]` | 1 text prompt (75 tokens) | 1 image (1024x1024) | R2 Storage (2.5 MB) | $0.003500 | $0.000388 | **$0.003888** | ~0.52 NPR |
| **03 AI Video** | Runway Gen-3 Alpha Turbo | 1 prompt + 1 init image | 5-second 720p video | R2 Storage (8 MB) | $0.250000 | $0.025120 | **$0.275120** | ~37.09 NPR |
| **04 AI Voice & Audio** | ElevenLabs Flash v2.5 TTS | 1,200 text characters | 45-second MP3 audio | R2 Storage (1 MB) | $0.090000 | $0.009015 | **$0.099015** | ~13.35 NPR |
| **05 AI Writing** | Anthropic `claude-3-5-haiku` | 3,500 tokens (outline/context) | 1,800 tokens copy | Prompt caching | $0.010000 | $0.001005 | **$0.011005** | ~1.48 NPR |
| **06 Book & Publishing** | Claude 3.5 Sonnet + GPT-4o-mini | 12,000 tokens (chapter brief) | 4,500 tokens prose | Chapter embedding | $0.081000 | $0.008120 | **$0.089120** | ~12.01 NPR |
| **07 Document & PDF** | Gemini 1.5 Flash (Multimodal) | 25,000 tokens (uploaded PDF) | 1,200 tokens extract| Chunk embeddings | $0.002235 | $0.000250 | **$0.002485** | ~0.33 NPR |
| **08 AI Design** | Flux Schnell + Claude 3.5 Haiku | 2,000 tokens layout spec | 1 image + SVG spec | R2 Asset hosting | $0.006500 | $0.000710 | **$0.007210** | ~0.97 NPR |
| **09 AI Website** | Claude 3.5 Sonnet + GPT-4o-mini | 6,500 tokens (site brief) | 3,500 tokens HTML/CSS | Screenshot render | $0.045000 | $0.004550 | **$0.049550** | ~6.68 NPR |
| **10 AI App Builder** | Claude 3.5 Sonnet + E2B Sandbox | 10,000 tokens codebase context | 4,000 tokens React code | 60s E2B Sandbox run | $0.098400 | $0.009900 | **$0.108300** | ~14.60 NPR |
| **11 AI Research** | Gemini 1.5 Flash + SerpAPI | 4,000 tokens search results | 2,000 tokens report | 2x SerpAPI calls | $0.020900 | $0.002100 | **$0.023000** | ~3.10 NPR |
| **12 SEO & AEO** | GPT-4o-mini + SerpAPI | 5,000 tokens competitor pages | 2,500 tokens audit | 1x SerpAPI call | $0.012250 | $0.001250 | **$0.013500** | ~1.82 NPR |
| **13 Video Repurposing** | Whisper STT + Claude 3.5 Haiku | 30-min audio transcription | 10 viral clip shorts | FFMPEG chunking | $0.210000 | $0.021500 | **$0.231500** | ~31.21 NPR |
| **14 Marketing & Ads** | GPT-4o-mini + Flux Schnell | 2,000 tokens audience brief | 5 ad copies + 1 image| Creative variant | $0.005300 | $0.000580 | **$0.005880** | ~0.79 NPR |
| **15 Social Media** | GPT-4o-mini | 1,500 tokens source article | 500 tokens post + tags | Platform formatting | $0.000525 | $0.000055 | **$0.000580** | ~0.08 NPR |
| **16 Chatbot** | GPT-4o-mini | 1,800 tokens visitor context | 350 tokens answer | Vector knowledge RAG | $0.000480 | $0.000050 | **$0.000530** | ~0.07 NPR |
| **17 AI Agents** | Claude 3.5 Haiku + SerpAPI | 12,000 tokens (4-step ReAct) | 3,000 tokens tool actions| 3 tool executions | $0.031600 | $0.003200 | **$0.034800** | ~4.69 NPR |
| **18 Automation** | GPT-4o-mini | 1,200 tokens trigger payload | 400 tokens action payload| BullMQ queue dispatch | $0.000420 | $0.000045 | **$0.000465** | ~0.06 NPR |
| **19 Learning & LMS** | Claude 3.5 Haiku | 5,000 tokens lesson outline | 2,500 tokens quiz + text | Quiz JSON parse | $0.014000 | $0.001410 | **$0.015410** | ~2.08 NPR |
| **20 Developer Studio** | Claude 3.5 Sonnet | 4,000 tokens API schema | 1,500 tokens client code | Test validation | $0.034500 | $0.003500 | **$0.038000** | ~5.12 NPR |
| **21 Productivity** | GPT-4o-mini | 1,500 tokens task notes | 400 tokens breakdown | Database update | $0.000465 | $0.000048 | **$0.000513** | ~0.07 NPR |
| **22 Business OS** | GPT-4o-mini | 2,000 tokens company profile | 600 tokens executive memo| Neon audit log | $0.000660 | $0.000068 | **$0.000728** | ~0.10 NPR |
| **23 Sales & CRM** | GPT-4o-mini | 2,500 tokens lead history | 800 tokens email pitch | CRM field extraction | $0.000855 | $0.000088 | **$0.000943** | ~0.13 NPR |
| **24 Communication** | GPT-4o-mini | 1,200 tokens incoming message | 350 tokens drafted reply | Sentiment tag | $0.000390 | $0.000040 | **$0.000430** | ~0.06 NPR |
| **25 E-commerce** | GPT-4o-mini + Flux Schnell | 2,000 tokens product specs | 800 tokens copy + 1 image| Shopify JSON schema | $0.004280 | $0.000450 | **$0.004730** | ~0.64 NPR |
| **26 Data & Analytics** | Gemini 1.5 Flash | 15,000 tokens CSV/SQL dump | 1,500 tokens analysis | Chart config JSON | $0.001575 | $0.000160 | **$0.001735** | ~0.23 NPR |
| **27 Personal Creation** | GPT-4o-mini + Flux Schnell | 1,500 tokens story brief | 600 tokens poem + 1 art | Personal canvas | $0.004085 | $0.000430 | **$0.000451** | ~0.61 NPR |
| **28 Integration & API** | GPT-4o-mini | 1,500 tokens payload | 500 tokens transformation | Webhook HTTP call | $0.000525 | $0.000055 | **$0.000580** | ~0.08 NPR |

---

## 3. High-Cost Modality Isolation (The Danger Zones)

Notice the massive cost disparity across modalities:

* **Text/Chat/Productivity Operations:** Cost between **$0.0005 and $0.015** per operation.
* **Image Operations:** Cost between **$0.0035 and $0.050** per image.
* **Video Generation Operations:** Cost between **$0.25 and $0.50** per 5-second clip (**over 500x more expensive than text generation**).

### Strategic FinOps Implication:
A single user generating **20 videos** costs the platform **~$5.50 in raw API spend**, whereas that same user generating **5,000 chat responses** costs only **~$4.00**. Video and voice generation must never be bundled as "unlimited" within flat-rate subscription tiers. They must be metered strictly through the unified credit ledger.

---

## 4. Key Cost Optimization Levers by Modality

1. **Prompt & Context Caching (Claude 3.5 & Gemini 1.5):**
   * Pre-compiling system prompts, workspace business profiles, and brand style guides reduces input token cost by **75% to 90%** on cache hits ($0.30/1M vs $3.00/1M on Sonnet).
2. **Two-Stage Cascading (Draft $\rightarrow$ Polish):**
   * Use ultra-low-cost models (`gemini-1.5-flash` or `gpt-4o-mini`) for initial planning, parsing, and outline drafting ($0.075/1M), passing only structured summaries to high-tier reasoning models (`claude-3-5-sonnet` at $3.00/1M).
3. **Flux Schnell vs Pro Routing:**
   * Route real-time UI previews and brainstorming to `Flux Schnell` ($0.0035/image); charge premium credits only when the user explicitly triggers "Export High-Resolution Master" using `Flux Pro` ($0.050/image).
4. **Whisper Batch Processing:**
   * Run transcription jobs asynchronously through Deepgram Nova-2 ($0.0043/min) or batch Whisper ($0.006/min) rather than keeping high-memory streaming sockets open during worker idle time.
