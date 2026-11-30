# AEO Nexus — Multi-Modal Generation Capability Matrix (Stage 0.3)

**Document Reference:** `docs/stage-0/20-generation-capability-matrix.md`  
**Author:** AI Systems Architect & Lead Machine Learning Engineer  
**Status:** Multi-Modal Capability Specification  
**Baseline Commit:** `4d778f9`  

---

## 1. Multi-Modal Studio Capability Cross-Reference

This matrix identifies which of the 17 core generative and cognitive capabilities are required by each of the 28 studios, establishing a clear map of reusable engine components across the platform.

### Capability Legend:
- **TXT:** Text Generation / LLM Reasoning
- **IMG-G:** Image Generation
- **IMG-E:** Image Editing / Inpainting
- **VID-G:** Video Generation
- **VID-E:** Video Editing / Clipping
- **STT:** Speech-to-Text / Transcription
- **TTS:** Text-to-Speech
- **VOX:** Voice Cloning / Synthesis
- **EMB:** Vector Embeddings
- **VEC:** Vector Similarity Search (RAG)
- **RER:** Semantic Reranking
- **WEB:** Real-Time Web Search
- **COD:** Code Generation / AST
- **BRW:** Headless Browser Execution
- **DOC:** Document Parsing (PDF/DOCX)
- **OCR:** Optical Character Recognition
- **INT:** External API / OAuth Integration

---

## 2. The 28-Studio Multi-Modal Matrix

| # | Studio Name | TXT | IMG-G | IMG-E | VID-G | VID-E | STT | TTS | VOX | EMB | VEC | RER | WEB | COD | BRW | DOC | OCR | INT |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **01** | **AI Chat** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ✅ | ✅ | ➖ | ➖ | ✅ | ➖ | ➖ |
| **02** | **AI Image** | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **03** | **AI Video** | ➖ | ✅ | ➖ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **04** | **AI Voice & Audio** | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **05** | **AI Writing** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **06** | **AI Book & Publishing**| ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **07** | **Document & PDF** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ✅ | ➖ | ➖ | ➖ | ✅ | ✅ | ➖ |
| **08** | **AI Design** | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **09** | **AI Website** | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ | ✅ |
| **10** | **AI App Builder** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ |
| **11** | **AI Research** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ✅ | ✅ | ➖ | ✅ | ✅ | ➖ | ➖ |
| **12** | **SEO & AEO** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ✅ | ➖ | ✅ | ➖ | ➖ | ✅ |
| **13** | **Video Repurposing** | ✅ | ➖ | ➖ | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **14** | **Marketing & Ads** | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |
| **15** | **Social Media** | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |
| **16** | **AI Chatbot** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ |
| **17** | **AI Agents** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ➖ | ✅ |
| **18** | **Automation** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |
| **19** | **Learning & LMS** | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **20** | **Developer Studio** | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ | ✅ |
| **21** | **Productivity** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **22** | **Business OS** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **23** | **Sales & CRM** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |
| **24** | **Communication** | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |
| **25** | **E-commerce** | ✅ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |
| **26** | **Data & Analytics** | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **27** | **Personal Creation**| ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| **28** | **Integration & API** | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ |

---

## 3. Highly-Reused Capabilities & Component Architecture

1. **Text Generation (21 Studios):** Reused across 75% of studios. Standardized via `ILlmProviderAdapter` in `packages/ai` with unified streaming, temperature controls, and token accounting.
2. **Image Generation (8 Studios):** Shared by Image, Video, Book, Design, Website, Marketing, Social, and E-commerce. Standardized via `IImageProviderAdapter` with unified presigned Cloudflare R2 output storage.
3. **Vector Embeddings & RAG (7 Studios):** Shared by Chat, Writing, Documents, Research, SEO/AEO, Chatbot, and Agents. Centralized in `KNW-001` via a shared `DocumentChunk` pgvector index.
4. **Code Generation & Scaffolding (4 Studios):** Shared by Websites, App Builder, Agents, and Developer Studio. Powered by high-capability reasoning models (Claude 3.5 Sonnet / GPT-4o) with strict AST validation.
5. **Real-Time Web Search & SERP Analysis (4 Studios):** Shared by Chat, Research, SEO/AEO, and Agents. Centralized via a single SerpAPI/Tavily provider adapter with automated URL caching.
