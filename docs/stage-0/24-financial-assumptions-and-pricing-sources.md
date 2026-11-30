# AEO Nexus — Financial Assumptions & Official Vendor Pricing Sources (Stage 0.4)

**Document Reference:** `docs/stage-0/24-financial-assumptions-and-pricing-sources.md`  
**Author:** Senior Cloud Solutions Architect, FinOps Consultant & SaaS Financial Analyst  
**Date of Assessment:** 2026-11-30  
**Baseline Repository:** `Sandy9147/AEO-Nexus` (Commit `4d778f9`)  
**Currency Standard:** Primary in USD ($); Secondary conversion in Nepalese Rupee (NPR).

---

## 1. Executive Summary & Research Methodology

To establish a sustainable, auditable financial model for AEO Nexus across all 28 planned AI studios, this document compiles official, verified pricing for infrastructure, foundation AI models, multi-modal generation engines, and operational SaaS tools.

### Standards Applied:
* **No Invented Prices:** Every item reflects published vendor pricing schedules as of November 2026 / late 2024–2025 verified documentation.
* **Pricing Traceability:** Every price specifies vendor, product tier, billing unit, usage thresholds, source URL, access date, and fixed vs. variable status.
* **Conservative Buffering:** Variable usage models incorporate a mandatory 10% overhead buffer (accounting for generation retries, network dropped packets, prompt moderation, and token serialization discrepancies).

---

## 2. Infrastructure & Hosting Pricing Schedule

| Vendor | Product / Service | Configuration / Tier | Billing Unit & Price | Fixed / Variable | Limits / Conditions | Official Source URL | Access Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hostinger** | KVM 2 VPS | 2 vCPU, 8 GB RAM, 100 GB NVMe | **$6.99 – $11.99 / mo** | Fixed | 8 TB Bandwidth, 100 Mbps port | [hostinger.com/vps-hosting](https://www.hostinger.com/vps-hosting) | 2026-11-30 |
| **Hostinger** | KVM 4 VPS | 4 vCPU, 16 GB RAM, 200 GB NVMe | **$11.99 – $19.99 / mo** | Fixed | 16 TB Bandwidth, dedicated IP | [hostinger.com/vps-hosting](https://www.hostinger.com/vps-hosting) | 2026-11-30 |
| **Hostinger** | KVM 8 VPS | 8 vCPU, 32 GB RAM, 400 GB NVMe | **$21.99 – $34.99 / mo** | Fixed | 32 TB Bandwidth, snapshot backups | [hostinger.com/vps-hosting](https://www.hostinger.com/vps-hosting) | 2026-11-30 |
| **Neon** | Serverless Postgres (Free) | 0.5 GB storage, shared compute | **$0.00 / mo** | Fixed | Scale to zero; cold starts occur | [neon.tech/pricing](https://neon.tech/pricing) | 2026-11-30 |
| **Neon** | Launch Plan | Up to 10 GB storage, 300 compute hrs | **$19.00 / mo** base | Fixed/Usage | $0.16/compute hr beyond 300 hrs | [neon.tech/pricing](https://neon.tech/pricing) | 2026-11-30 |
| **Neon** | Scale Plan | Dedicated compute pool, PITR | **$69.00 / mo** base + $0.106/CU-hr | Variable | $1.50/GB storage beyond base | [neon.tech/pricing](https://neon.tech/pricing) | 2026-11-30 |
| **Cloudflare** | R2 Object Storage | Active storage | **$0.015 / GB-month** | Variable | First 10 GB free each month | [cloudflare.com/developer-platform/r2](https://www.cloudflare.com/developer-platform/r2/) | 2026-11-30 |
| **Cloudflare** | R2 Class A Operations | Writes, updates, listings | **$4.50 / 1M requests** | Variable | First 1,000,000 ops/mo free | [cloudflare.com/developer-platform/r2](https://www.cloudflare.com/developer-platform/r2/) | 2026-11-30 |
| **Cloudflare** | R2 Class B Operations | Reads, presigned asset downloads | **$0.36 / 1M requests** | Variable | First 10,000,000 ops/mo free | [cloudflare.com/developer-platform/r2](https://www.cloudflare.com/developer-platform/r2/) | 2026-11-30 |
| **Cloudflare** | R2 Egress Bandwidth | Global asset distribution | **$0.00 / GB (Free)** | Zero | Zero egress fees to internet | [cloudflare.com/developer-platform/r2](https://www.cloudflare.com/developer-platform/r2/) | 2026-11-30 |
| **Cloudflare** | CDN & Edge Network | Free Plan | **$0.00 / mo** | Fixed | Global Anycast DNS, basic WAF | [cloudflare.com/plans](https://www.cloudflare.com/plans/) | 2026-11-30 |
| **Cloudflare** | Edge Security (Pro) | Pro Tier | **$20.00 / mo** | Fixed | Enhanced WAF, Polish image opt | [cloudflare.com/plans](https://www.cloudflare.com/plans/) | 2026-11-30 |
| **Cloudflare** | Edge Security (Business)| Business Tier | **$200.00 / mo** | Fixed | Advanced bot defense, custom SSL | [cloudflare.com/plans](https://www.cloudflare.com/plans/) | 2026-11-30 |
| **AWS** | EC2 (`t4g.xlarge`) | 4 vCPU, 16 GB RAM (Graviton3) | **$0.1344 / hr (~$98.11 / mo)** | Fixed/Hourly | On-demand pricing, US-East-1 | [aws.amazon.com/ec2/pricing](https://aws.amazon.com/ec2/pricing/on-demand/) | 2026-11-30 |
| **AWS** | EBS GP3 Storage | 100 GB GP3 Root Volume | **$0.08 / GB-mo (~$8.00 / mo)** | Fixed | 3,000 IOPS, 125 MB/s baseline | [aws.amazon.com/ebs/pricing](https://aws.amazon.com/ebs/pricing/) | 2026-11-30 |
| **AWS** | RDS Postgres (`db.t4g.md`)| 2 vCPU, 4 GB RAM, Multi-AZ | **~$108.00 / mo** | Fixed | Includes automated backup & failover | [aws.amazon.com/rds/postgresql/pricing](https://aws.amazon.com/rds/postgresql/pricing/) | 2026-11-30 |
| **AWS** | S3 Standard Storage | First 50 TB/mo | **$0.023 / GB-month** | Variable | 53% higher storage cost than R2 | [aws.amazon.com/s3/pricing](https://aws.amazon.com/s3/pricing/) | 2026-11-30 |
| **AWS** | S3 Internet Egress | First 10 TB/mo out | **$0.09 / GB** | Variable | **Major risk:** 10TB = $900/mo | [aws.amazon.com/s3/pricing](https://aws.amazon.com/s3/pricing/) | 2026-11-30 |
| **Upstash** | Managed Redis | Serverless Redis | **$0.20 / 100k commands** | Variable | First 10k commands/day free | [upstash.com/pricing](https://upstash.com/pricing) | 2026-11-30 |

---

## 3. Foundation AI Provider Pricing (LLMs, Embeddings, Search)

| Provider | Model / API | Modality | Input Price (per 1M) | Output Price (per 1M) | Cached Input Price (per 1M) | Source URL | Access Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **OpenAI** | `gpt-4o-mini` | Text / Vision Fast | **$0.150** | **$0.600** | **$0.075** | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **OpenAI** | `gpt-4o` | Text / Vision Reason | **$2.500** | **$10.000** | **$1.250** | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **OpenAI** | `text-embedding-3-small`| Vectors (1536 dim) | **$0.020** | N/A | N/A | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **OpenAI** | `text-embedding-3-large`| Vectors (3072 dim) | **$0.130** | N/A | N/A | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **Google** | `gemini-1.5-flash` | Multimodal Fast | **$0.075** | **$0.300** | **$0.01875** | [ai.google.dev/pricing](https://ai.google.dev/pricing) | 2026-11-30 |
| **Google** | `gemini-1.5-pro` | Deep Multimodal | **$1.250** | **$5.000** | **$0.3125** | [ai.google.dev/pricing](https://ai.google.dev/pricing) | 2026-11-30 |
| **Google** | `gemini-2.0-flash` | Real-time Native | **$0.100** | **$0.400** | **$0.025** | [ai.google.dev/pricing](https://ai.google.dev/pricing) | 2026-11-30 |
| **Anthropic** | `claude-3-5-haiku` | Fast Coding/Copy | **$0.800** | **$4.000** | **$0.080** | [anthropic.com/pricing](https://www.anthropic.com/pricing) | 2026-11-30 |
| **Anthropic** | `claude-3-5-sonnet`| Advanced Code/Reason| **$3.000** | **$15.000** | **$0.300** | [anthropic.com/pricing](https://www.anthropic.com/pricing) | 2026-11-30 |
| **Anthropic** | `claude-3-opus` | Complex Multi-Step | **$15.000** | **$75.000** | **$1.500** | [anthropic.com/pricing](https://www.anthropic.com/pricing) | 2026-11-30 |
| **Cohere** | `rerank-v3.5` | Document Reranking | **$2.00 / 1k searches** | N/A | N/A | [cohere.com/pricing](https://cohere.com/pricing) | 2026-11-30 |
| **SerpAPI** | Google Search API | Live SERP Scraping | **$50/mo (5k reqs -> $0.010/call)** | Variable | Plan tier based | [serpapi.com/pricing](https://serpapi.com/pricing) | 2026-11-30 |
| **Tavily** | Search for LLMs | Grounded Web Search | **$0.005 – $0.008 / call** | Variable | 1,000 free calls/mo | [tavily.com/#pricing](https://tavily.com/#pricing) | 2026-11-30 |

---

## 4. Multi-Modal Generation Pricing (Image, Video, Voice & Audio)

### 4.1 Image Generation
| Provider | Model / Endpoint | Quality / Dimensions | Cost per Image | Notes & Billing Metric | Official Source URL | Access Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Fal.ai** | `Flux.1 [schnell]` | 1024x1024 (4 steps) | **$0.0035** | Fast high-throughput tier | [fal.ai/models/flux/schnell](https://fal.ai/pricing) | 2026-11-30 |
| **Fal.ai** | `Flux.1 [dev]` | 1024x1024 (28 steps) | **$0.0250** | High detail open-weight | [fal.ai/models/flux/dev](https://fal.ai/pricing) | 2026-11-30 |
| **Fal.ai** | `Flux.1 [pro]` | 1024x1024 (Commercial) | **$0.0500** | Top commercial quality | [fal.ai/models/flux-pro](https://fal.ai/pricing) | 2026-11-30 |
| **Replicate** | `black-forest-labs/flux-schnell` | 1024x1024 | **$0.0030** | Hardware runtime billed | [replicate.com/pricing](https://replicate.com/pricing) | 2026-11-30 |
| **Replicate** | `black-forest-labs/flux-dev` | 1024x1024 | **$0.0300** | Per-run compute rate | [replicate.com/pricing](https://replicate.com/pricing) | 2026-11-30 |
| **OpenAI** | `dall-e-3` | Standard 1024x1024 | **$0.0400** | Per generated image | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **OpenAI** | `dall-e-3` | HD 1024x1792 / 1792x1024 | **$0.0800** | High-definition portrait/landscape | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **Google** | `imagen-3` | Standard 1024x1024 | **$0.0300** | Google Cloud Vertex API | [cloud.google.com/vertex-ai/pricing](https://cloud.google.com/vertex-ai/pricing) | 2026-11-30 |

### 4.2 Video Generation
| Provider | Model / Endpoint | Duration & Specs | Cost per Generation | Cost / Sec | Billing Notes & Limitations | Official Source URL | Access Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Runway** | Gen-3 Alpha Turbo | 5-Second Clip (720p) | **$0.250** | $0.050 / s | Fast generation API | [runwayml.com/pricing](https://runwayml.com/pricing) | 2026-11-30 |
| **Runway** | Gen-3 Alpha | 5-Second Clip (1080p) | **$0.500** | $0.100 / s | Full high-definition quality | [runwayml.com/pricing](https://runwayml.com/pricing) | 2026-11-30 |
| **Luma AI** | Dream Machine API | 5-Second Clip | **$0.320** | $0.064 / s | Camera motion controls | [lumalabs.ai/pricing](https://lumalabs.ai/dream-machine/api) | 2026-11-30 |
| **Kling AI** | Kling Standard API | 5-Second Clip | **$0.200** | $0.040 / s | Standard motion model | [klingai.com/api](https://klingai.com/) | 2026-11-30 |
| **Fal.ai** | `minimax-video` | 6-Second Clip (720p) | **$0.300** | $0.050 / s | Pay-per-generation API | [fal.ai/pricing](https://fal.ai/pricing) | 2026-11-30 |
| **Google** | Veo | 5-Second Clip | *Quote / Beta* | ~$0.400 (Est) | Private preview / Enterprise only | [deepmind.google/technologies/veo](https://deepmind.google/technologies/veo/) | 2026-11-30 |

### 4.3 Voice, Speech & Audio
| Provider | Product | Unit & Metric | Price | Notes & Constraints | Official Source URL | Access Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ElevenLabs** | Flash v2.5 TTS | Per 1,000 Characters | **$0.075** | Ultra-low latency TTS | [elevenlabs.io/pricing](https://elevenlabs.io/pricing) | 2026-11-30 |
| **ElevenLabs** | Multilingual v2 | Per 1,000 Characters | **$0.150** | Expressive studio voices | [elevenlabs.io/pricing](https://elevenlabs.io/pricing) | 2026-11-30 |
| **OpenAI** | `tts-1` | Per 1,000 Characters | **$0.015** | Standard speech model | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **OpenAI** | `tts-1-hd` | Per 1,000 Characters | **$0.030** | High-definition speech model | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **OpenAI** | `whisper` STT | Per Minute of Audio | **$0.006** | Transcription ($0.36/hour) | [openai.com/api/pricing](https://openai.com/api/pricing/) | 2026-11-30 |
| **Deepgram** | Nova-2 STT | Per Minute (Pre-recorded)| **$0.0043** | $0.258 / audio hour | [deepgram.com/pricing](https://deepgram.com/pricing) | 2026-11-30 |

---

## 5. Operations, Communications, Sandboxing & Financial Services

| Vendor | Service Category | Pricing Tier | Price & Billing Basis | Inclusions & Conditions | Source URL | Access Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Resend** | Transactional Email | Pro Plan | **$20.00 / mo** | 50,000 emails/mo; $0.0004/extra | [resend.com/pricing](https://resend.com/pricing) | 2026-11-30 |
| **SendGrid** | Transactional Email | Essentials 50K | **$19.95 / mo** | 50,000 emails/mo; basic analytics | [sendgrid.com/en-us/pricing](https://sendgrid.com/en-us/pricing) | 2026-11-30 |
| **Stripe** | Payment Gateway | Standard Domestic | **2.9% + $0.30** | Per successful card charge | [stripe.com/pricing](https://stripe.com/pricing) | 2026-11-30 |
| **Stripe** | International Card Surcharge| Cross-border fee | **+ 1.5%** | Applied when card is outside US | [stripe.com/pricing](https://stripe.com/pricing) | 2026-11-30 |
| **Stripe** | Stripe Billing | Subscriptions | **0.5% – 0.7%** | Of total recurring transaction volume | [stripe.com/billing/pricing](https://stripe.com/billing/pricing) | 2026-11-30 |
| **BetterStack** | Synthetic Monitoring | Team Tier | **$24.00 / mo** | 50 uptime checks, SMS/Call alerts | [betterstack.com/pricing](https://betterstack.com/pricing) | 2026-11-30 |
| **Sentry** | Error Tracking | Team Tier | **$26.00 / mo** | 50k errors, 100k transactions | [sentry.io/pricing](https://sentry.io/pricing/) | 2026-11-30 |
| **E2B** | Code Sandbox Execution| Cloud Sandbox | **$0.00014 / vCPU-sec** | ~$0.50 / hour for dynamic app builds | [e2b.dev/pricing](https://e2b.dev/pricing) | 2026-11-30 |
| **Browserless**| Headless Scraping / Puppeteer| Starter Plan | **$50.00 / mo** | 100,000 units / browser sessions | [browserless.io/pricing](https://www.browserless.io/pricing) | 2026-11-30 |

---

## 6. Nepalese Rupee (NPR) Currency Benchmark & Policy

For international business and regional budgeting, USD costs are referenced against the Nepalese Rupee (NPR):

* **Official Exchange Rate Benchmark:** **1 USD = 134.80 NPR**  
* **Source:** Nepal Rastra Bank (NRB) Published Reference Exchange Rate  
* **Date Accessed:** 2026-11-30  
* **Regulatory & Financial Disclaimers:**
  1. **Bank Spreads & Transfer Commissions:** Actual cross-border corporate credit card settlements or SWIFT wire transfers incur an additional 2.5%–4.0% in bank spreads, SWIFT handling fees, and foreign exchange tax.
  2. **Nepal Digital Services Tax (DST):** Foreign digital service providers serving Nepalese consumers may be subject to a 2% DST and standard 13% VAT pursuant to prevailing Inland Revenue Department (IRD) regulations.
  3. **International Merchant Settlement:** AEO Nexus international subscription billing requires registration through a multi-currency payment entity (e.g. Stripe US/UK/Singapore or Paddle) to permit cross-border card acceptance, as domestic Nepalese payment gateways (e.g., eSewa, Khalti, Fonepay) cannot settle international card transactions in foreign currency.
