# AEO Nexus — Remaining 21-Studio Implementation Roadmap (Stage 0.5)

**Document Reference:** `docs/stage-0/36-remaining-21-studio-roadmap.md`  
**Author:** Principal Product Architect & AI Systems Architect  
**Date:** 2026-11-30  
**Baseline Commit:** `4d778f9`  
**Scope:** Sequential Rollout Plan for Studios 02, 03, 04, 06, 07, 08, 09, 10, 13, 14, 15, 16, 18, 19, 20, 23, 24, 25, 26, 27, 28.

---

## 1. Studio Phasing & Release Cluster Strategy

Following the 7-Studio Launch MVP, the remaining 21 studios are released across **4 sequential thematic phases**:

```
[Phase 9: Visual & Audio Media Cluster]
 - STUDIO-002: AI Image
 - STUDIO-004: AI Voice & Audio
 - STUDIO-008: AI Design
 - STUDIO-003: AI Video
 - STUDIO-013: Video Repurposing
                  |
                  v
[Phase 10: Building & Document Publishing Cluster]
 - STUDIO-007: AI Document & PDF
 - STUDIO-006: AI Book & Publishing
 - STUDIO-009: AI Website Builder
 - STUDIO-010: AI App & Software Builder
                  |
                  v
[Phase 11: Marketing, Sales, Automation & LMS Cluster]
 - STUDIO-014: Marketing & Advertising
 - STUDIO-015: Social Media Studio
 - STUDIO-016: AI Chatbot (Embeddable)
 - STUDIO-018: Workflow Automation
 - STUDIO-023: Sales & CRM
 - STUDIO-024: Communication Hub
 - STUDIO-019: Learning & LMS
                  |
                  v
[Phase 12: Enterprise, Commerce, Analytics & Developer Cluster]
 - STUDIO-025: E-commerce Studio
 - STUDIO-026: Data & Analytics Studio
 - STUDIO-027: Personal Creation Studio
 - STUDIO-020: Developer Studio & Sandbox
 - STUDIO-028: Integration & API Marketplace
```

---

## 2. Granular Studio Specifications (21 Studios)

### Phase 9: Visual & Audio Media Cluster

#### 1. `STUDIO-002: AI Image`
* **Prerequisites:** `GEN-001` (Worker), `AST-002` (R2 Storage), `BILL-001` (Ledger).
* **Provider:** Fal.ai (`Flux.1 [schnell]` & `[pro]`) + OpenAI DALL-E 3 fallback.
* **Features:** Text-to-image, negative prompting, aspect ratio selector (1:1, 16:9, 9:16), image variations, background removal.
* **Cost Controls:** Standard: 1.2 Credits ($0.012); High-Def Pro: 15.0 Credits ($0.15).
* **Acceptance:** Direct client R2 presigned image delivery in < 4 seconds on Flux Schnell.

#### 2. `STUDIO-004: AI Voice & Audio`
* **Prerequisites:** `GEN-001`, `AST-002`.
* **Provider:** ElevenLabs Flash v2.5 + OpenAI `tts-1` fallback.
* **Features:** Natural voice generation, multi-speaker dialogue, custom voice cloning (Pro tiers), MP3 waveform audio player.
* **Cost Controls:** 25 Credits per 1,000 characters; maximum 5,000 characters per single request.
* **Acceptance:** Audio renders with zero audible clipping; direct presigned streaming playback.

#### 3. `STUDIO-008: AI Design`
* **Prerequisites:** `STUDIO-002`, `AST-002`, Brand Kit.
* **Provider:** Claude 3.5 Haiku (SVG layout) + Flux Schnell (background art).
* **Features:** Social media banners, business cards, vector logos, multi-layer canvas editor with font overlays.
* **Cost Controls:** 5.0 Credits per design generation.
* **Acceptance:** Export to clean SVG, PNG, and PDF formats.

#### 4. `STUDIO-003: AI Video`
* **Prerequisites:** `GEN-001`, `AST-002`, `BILL-001`.
* **Provider:** Runway Gen-3 Alpha Turbo + Luma Dream Machine fallback.
* **Features:** Text-to-video, image-to-video, motion camera controls, 720p/1080p rendering.
* **Cost Controls:** Standard 5s clip: 75 Credits ($0.75); High-Def: 150 Credits ($1.50). Concurrency locked to 2 active renders per account.
* **Acceptance:** Video completes asynchronously; Webhook delivers MP4 to R2 bucket.

#### 5. `STUDIO-013: Video Repurposing`
* **Prerequisites:** `STUDIO-003`, `AST-002`.
* **Provider:** Deepgram Nova-2 / Whisper STT + Claude 3.5 Haiku + FFMPEG worker.
* **Features:** Long-form YouTube/webinar URL ingest, speech transcription, viral moment detection, 9:16 vertical cropping, dynamic animated subtitles.
* **Cost Controls:** 100 Credits per 15 minutes of ingested video.
* **Acceptance:** Automatically exports 3–5 viral short clips ready for TikTok/Reels.

---

### Phase 10: Building & Document Publishing Cluster

#### 6. `STUDIO-007: AI Document & PDF`
* **Prerequisites:** `AST-002`, `KNW-001` (Knowledge Hub), `pgvector`.
* **Provider:** Gemini 1.5 Flash (1M token context window).
* **Features:** Multi-page PDF upload, OCR extraction, conversational document Q&A, citation page jumping.
* **Cost Controls:** 2.0 Credits per document upload; 0.2 Credits per Q&A query.
* **Acceptance:** Accurate answers generated with direct page number citations.

#### 7. `STUDIO-006: AI Book & Publishing`
* **Prerequisites:** `STUDIO-005` (Writing), `STUDIO-007`.
* **Provider:** Claude 3.5 Sonnet (chapter generation) + GPT-4o-mini (outlining).
* **Features:** Multi-chapter book builder, character & plot memory, EPUB/PDF book export with formatted table of contents.
* **Cost Controls:** 25 Credits per chapter (3,000 words).
* **Acceptance:** Exports valid EPUB compliant with Amazon KDP standards.

#### 8. `STUDIO-009: AI Website Builder`
* **Prerequisites:** `AST-002`, `STUDIO-008` (Design).
* **Provider:** Claude 3.5 Sonnet (HTML/Tailwind generator) + Cloudflare Pages.
* **Features:** Prompt-to-website, responsive visual section editor, custom domain mapping (CNAME), instant SSL.
* **Cost Controls:** 35 Credits per full page generation.
* **Acceptance:** Site deploys live to custom subdomain with sub-1 second loading speed.

#### 9. `STUDIO-010: AI App & Software Builder`
* **Prerequisites:** `GEN-001`, E2B MicroVM Sandboxes.
* **Provider:** Claude 3.5 Sonnet + E2B Cloud Sandbox.
* **Features:** Natural language full-stack React/Node.js app generation, live interactive sandboxed preview, GitHub export.
* **Cost Controls:** 30 Credits per generation build; max 5 concurrent sandbox minutes.
* **Acceptance:** Interactive web application renders live in sandboxed iframe with zero host security exposure.

---

### Phase 11: Marketing, Sales, Automation & LMS Cluster

#### 10. `STUDIO-014: Marketing & Advertising`
* Multi-channel ad campaign generator (Meta, Google Ads, TikTok), audience persona builder, automated A/B testing matrix. (Cost: 5 Credits / campaign).

#### 11. `STUDIO-015: Social Media Studio`
* Multi-platform post scheduler (X/Twitter, LinkedIn, Instagram, Facebook), thread generator, automated hashtag optimizer. (Cost: 1 Credit / post).

#### 12. `STUDIO-016: AI Chatbot (Embeddable)`
* No-code embeddable customer support widget (`<script>` embed), knowledge base grounding, live lead capture. (Cost: 0.5 Credits / conversation).

#### 13. `STUDIO-018: Workflow Automation`
* Visual node-based trigger/action builder (Webhook $\rightarrow$ AI Filter $\rightarrow$ Email / Slack / Neon), scheduled cron jobs. (Cost: 0.5 Credits / run).

#### 14. `STUDIO-023: Sales & CRM`
* Pipeline management, AI lead scoring, automated meeting note synthesis, personalized sales email sequences. (Cost: 1 Credit / deal pitch).

#### 15. `STUDIO-024: Communication Hub`
* Omnichannel unified inbox, email drafting, automated sentiment analysis, smart template shortcuts. (Cost: 0.5 Credits / draft).

#### 16. `STUDIO-019: Learning & LMS`
* Course curriculum generator, interactive quiz builder, lesson audio narration, student completion certificates. (Cost: 15 Credits / module).

---

### Phase 12: Enterprise, Commerce, Analytics & Developer Cluster

#### 17. `STUDIO-025: E-commerce Studio`
* Product catalog management, SEO product descriptions, automated image background cleanup, Shopify/WooCommerce sync. (Cost: 2 Credits / product).

#### 18. `STUDIO-026: Data & Analytics Studio`
* Natural language database querying (Text-to-SQL), automated business KPI charts, cohort retention reports. (Cost: 2 Credits / query).

#### 19. `STUDIO-027: Personal Creation Studio`
* Personal creative writing, journal reflection, custom storybooks, family greeting cards. (Cost: 1 Credit / generation).

#### 20. `STUDIO-020: Developer Studio`
* Public REST API keys, interactive Swagger/Postman testing sandbox, webhook tester, SDK generation. (Cost: Included in Pro/Agency).

#### 21. `STUDIO-028: Integration & API Marketplace`
* Third-party plugin directory, Zapier/Make integrations, partner app ecosystem with revenue sharing. (Cost: Metered per external call).
