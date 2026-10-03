# CraftMatch Future Tooling & Technology Stack Roadmap

> **Overview:** A categorized directory of all planned and future tools, libraries, platforms, and third-party APIs that CraftMatch aims to adopt as the platform scales from beachhead pilot to a continental operating system.

---

## 1. AI, Multimodal Diagnostics & Vernacular Voice

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **Google Gemini 1.5 / 2.0 (Pro/Flash)** | Multimodal visual diagnostics, BOM estimation, and dispute summarization | Free Tier / API | Ultra-long context window and native video/photo reasoning for analyzing repair photos and damage footage. |
| **OpenAI Whisper / Meta SeamlessM4T** | Voice-first vernacular transcription (Twi, Ga, Hausa, Pidgin) | Open Source / API | Allows artisans to dictate quotes and milestone updates hands-free while on job sites. |
| **DeepSeek / Mistral (via Ollama)** | Local self-hosted LLM reasoning & dispute copilot | Free & Open Source | Zero-cost server-side reasoning for automated ticket classification and admin summaries without token fees. |
| **PaddleOCR / Tesseract.js** | Document text extraction & Ghana Card OCR | Free & Open Source | Extracts name, PIN, and dates from ID cards locally before triggering external APIs. |
| **InsightFace / Face-API.js** | Biometric facial liveness & selfie-to-ID matching | Free & Open Source | Neural embedding matching to verify artisan identity with >95% confidence on-premise. |

---

## 2. Identity Verification, KYC & Anti-Fraud

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **JEV / Prembly (Identitypass)** | Automated Ghana Card & NIA database verification | Commercial API | Instant statutory verification against the National Identification Authority database. |
| **Smile ID** | Pan-African biometric KYC & document verification | Commercial API | Comprehensive African identity verification and liveness check across Ghana, Nigeria, Kenya. |
| **`blockhash-js` / `sharp`** | Perceptual Image Hashing (pHash) for fraud detection | Free & Open Source | Scans uploaded IDs and portfolio images to block duplicate accounts and fake stock photos. |
| **FingerprintJS Pro** | Device fingerprinting & sybil account detection | Freemium / API | Prevents fraudulent users or banned artisans from creating duplicate burner accounts. |

---

## 3. Search, Vector Embeddings & Agentic Protocols

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **`pgvector` (PostgreSQL Extension)** | Native vector storage & hybrid semantic search | Free & Open Source | Enables natural language search ("leaking brown water in bathroom") directly inside Supabase/PostgreSQL. |
| **`/llms.txt` Protocol & Schema.org** | Generative Engine Optimization (GEO) | Standard / Free | Makes CraftMatch services readable and citeable by ChatGPT Search, Perplexity, Gemini, and Apple Intelligence. |
| **Model Context Protocol (MCP)** | AI agent tool calling & interoperability | Open Standard | Allows external AI assistants to safely query price estimates and initiate booking intents. |
| **Meilisearch / Qdrant** | Dedicated fast typo-tolerant search & vector engine | Open Source | Sub-50ms search latency across 500+ trade subcategories and localized slang keywords. |

---

## 4. FinTech, Payments & Programmable Escrow

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **Hubtel Payment Gateway** | Mobile Money (MTN, Telecel, AT) & Bank aggregation | Commercial (BoG licensed) | Deepest local telecom integration in Ghana with high-throughput MoMo collections and payouts. |
| **Paystack / Flutterwave** | Card & MoMo payments, split payments, and transfers | Commercial (BoG licensed) | Developer-friendly API for automated platform fee withholding (10%) and instant transfers. |
| **TigerBeetle / Apache Fineract** | Immutable double-entry financial ledger | Open Source | High-integrity financial engine for tracking escrow deposits, milestone releases, micro-pensions, and credit lines. |

---

## 5. Communications & Realtime Infrastructure

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **Meta WhatsApp Cloud API** | Automated reference verification & client booking bot | Freemium (1,000 free chats/mo) | Direct WhatsApp integration so references can verify artisans with 1 tap; customers can book via WhatsApp. |
| **Hubtel SMS / Infobip** | High-reliability SMS notifications & OTPs | Commercial API | Guaranteed SMS delivery across Ghanaian telecom networks during data outages. |
| **Firebase Cloud Messaging (FCM)** | Cross-platform push notifications (Android/iOS/Web) | Free | Low-latency alerts for job dispatches, quotes, arrival updates, and chat messages. |
| **Supabase Realtime / WebSockets** | Live artisan GPS tracking & in-app chat | Included in Stack | Low-latency state sync and location streaming between client and worker apps. |

---

## 6. Offline-First Data Sync & Geospatial Engines

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **PowerSync / WatermelonDB** | Local SQLite offline sync with CRDT conflict resolution | Open Source / Freemium | Allows the mobile app to function completely offline in low-connectivity areas and sync automatically when connected. |
| **PostGIS** | Geospatial queries & concentric dispatch ladders | Free & Open Source | Calculates exact road distance, radial dispatch zones, and trade clusters in Kumasi/Accra. |
| **Mapbox / Google Maps SDK** | Map rendering, routing, and landmark geocoding | Freemium / API | Turn-by-turn navigation for artisans and visual live-tracking maps for clients. |

---

## 7. DevOps, Observability & Analytics

| Tool / Platform | Category / Use Case | Tier | Why We Selected It |
|---|---|---|---|
| **Sentry** | Full-stack crash reporting & error monitoring | Freemium / API | Captures unhandled exceptions across Flutter, React, and Express in real-time. |
| **PostHog** | Product analytics, conversion funnels, and session replay | Freemium (1M events/mo free) | Tracks user drop-off across the booking funnel and verification steps. |
| **Cloudflare Workers & Edge CDN** | Edge caching, DDoS protection, and rate limiting | Freemium | Shields public estimate APIs from competitor scraping bots while caching price benchmarks globally. |
| **Redis / DragonflyDB** | In-memory cache, rate limiting, and job dispatch queues | Free & Open Source | High-speed caching for worker location streams and matching algorithms. |
