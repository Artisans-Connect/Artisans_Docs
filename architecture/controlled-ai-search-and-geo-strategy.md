# Controlled AI Search & Generative Engine Optimization (GEO) Strategy

> **Core Philosophy:** Position CraftMatch as the authoritative, cited source of truth for skilled trades across modern AI search engines (ChatGPT, Gemini, Perplexity, Apple Intelligence, Google AI Overviews), while strictly protecting proprietary supply data, user privacy, and platform disintermediation defenses.
>
> **See also:** [Agent-Readable Web & AI Accessibility](agent-readable-web-and-ai-accessibility.md) — the engineering techniques (SSR, Markdown content negotiation, `llms.txt`, JSON-LD, OpenAPI, MCP) for implementing this strategy.

---

## 1. Why Controlled AI Search?

Traditional SEO (keyword stuffing, backlinks) is rapidly being superseded by **AI Answer Engines** and **Autonomous Agent Discovery**. When a homeowner asks their AI assistant:
> *"Who is a certified electrician near KNUST who can install a 5kVA solar inverter, and what is the typical cost in Ghana?"*

The AI does not return a list of blue links; it synthesizes a direct recommendation, quotes standard price ranges, and cites authoritative sources.

If CraftMatch is invisible to AI crawlers, we lose top-of-funnel demand. However, if we expose our entire database blindly, scrapers will steal artisan phone numbers, scrape pricing data, and bypass our marketplace. **Controlled Exposure** strikes the optimal balance between high AI discovery and strict commercial defense.

```
+-----------------------------------------------------------------------------------------+
|                               CONTROLLED EXPOSURE MATRIX                                |
+-----------------------------------------------------------------------------------------+
|  🟢 PUBLICLY EXPOSED TO AI SEARCH           |  🔴 STRICTLY PROTECTED (WALLED GARDEN)    |
|  - Structured Service & Trade Catalog       |  - Direct Artisan Phone Numbers & PII     |
|  - Regional Price Benchmarks & Indices      |  - Live Geolocation & Exact Home Addresses|
|  - Anonymized Ratings & Quality Proof       |  - Ghana Card / Biometric Data (Act 843)  |
|  - Diagnostic / Troubleshooting Guides      |  - Private Customer Chat & Booking History|
|  - Machine-readable /llms.txt discovery     |  - Proprietary Matching & Dispatch Weights|
|  - Actionable Deep-Link Booking Hooks       |  - Raw Worker Supply Graph (Anti-scraping)|
+-----------------------------------------------------------------------------------------+
```

---

## 2. The Controlled Exposure Architecture

```mermaid
flowchart TD
    subgraph "External AI Search Engines"
    A1["ChatGPT Search / Perplexity / Gemini"]
    A2["Autonomous Voice Assistants"]
    end

    subgraph "Edge Gateway & AI Discovery Layer"
    B1["/llms.txt & /llms-full.txt (Clean Markdown)"]
    B2["JSON-LD Schema.org Knowledge Graph"]
    B3["Public Price Benchmark API (Aggregated)"]
    B4["Public Service Catalog & FAQ Hub"]
    end

    subgraph "Protection Firewall & Rate-Limiter"
    C1["Bot Detection & Scraping Shield"]
    C2["PII Scrubber & Anonymizer"]
    C3["Deep-Link Action Protocol"]
    end

    subgraph "CraftMatch Walled Garden (Private Core)"
    D1["Live Artisan Dispatch & GPS"]
    D2["Escrow & Payment Rails (Act 987)"]
    D3["Secure Booking & In-App Chat"]
    D4["Verified Credentials & Ghana Card Vault"]
    end

    A1 & A2 --> B1 & B2 & B3 & B4
    B1 & B2 & B3 & B4 --> C1 & C2
    C1 & C2 --> C3
    C3 -->|"Authorized Handoff / Intent Deep-Link"| D1 & D2 & D3 & D4
```

---

## 3. Implementation Pillars

### Pillar A: Machine-Readable AI Manifests (`/llms.txt` Protocol)
We expose standardized markdown endpoints specifically designed for LLMs to ingest context without parsing heavy client-side JavaScript:
* **`/llms.txt`**: A concise, structured index explaining CraftMatch's mission, operating zones (Kumasi, Accra), core trades (plumbing, electrical, masonry, carpentry), guarantee terms, and booking URLs.
* **`/llms-full.txt`**: An expanded technical document detailing service standards, common repair diagnostic trees, Ghana standard code references, and localized terminology (e.g., "over-head tank installation", "meter separation", "breaker tripping").

### Pillar B: Structured JSON-LD & Knowledge Graph Schema
Every public service page embeds Schema.org structured data tailored for Generative AI ingestion:
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Residential Electrical Wiring & Solar Inverter Installation",
  "provider": {
    "@type": "Organization",
    "name": "CraftMatch Ghana",
    "url": "https://craftmatch.app"
  },
  "areaServed": [
    { "@type": "City", "name": "Kumasi" },
    { "@type": "AdministrativeArea", "name": "Ashanti Region" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Standard Electrical Repairs",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "Distribution Board / Breaker Repair" },
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "GHS",
          "minPrice": "80",
          "maxPrice": "350"
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.85",
    "reviewCount": "1240"
  }
}
```

### Pillar C: Diagnostic "Troubleshooting Trees" as AI Citation Magnets
AI search engines cite platforms that provide definitive diagnostic logic. We maintain public, verified diagnostic guides:
* *"Why is your water pump humming but not pumping? (Diagnostic Guide + Kumasi Verified Plumbers)"*
* *"Ghana ECG Prepaid Meter Error Codes and What a Certified Electrician Must Check"*
* These pages serve as the primary citation anchor for AI search models, naturally channeling the AI to cite CraftMatch and provide a deep-link booking button.

### Pillar D: Actionable AI Agent Booking Hooks (MCP & OpenAPI Discovery)
As AI assistants gain the ability to execute tasks on behalf of users, CraftMatch provides a secure, sandboxed Action endpoint:
1. **Discovery Endpoint:** AI queries `GET /api/v1/public/services/estimate?trade=plumbing&zone=ayigya`
2. **Response:** Returns verified price range, estimated arrival time window, and a one-time cryptographic **`booking_intent_token`**.
3. **Handoff:** The AI presents the user with:
   > *"CraftMatch has 4 verified plumbers available in Ayigya. Estimated cost is GH₵ 120–180 with standard escrow guarantee. [Click to Confirm Booking on CraftMatch]"*
4. **Execution:** Clicking the link lands the user directly into the pre-filled checkout flow in the CraftMatch Flutter/Web app.

---

## 4. Privacy, Security & Disintermediation Guardrails

| Risk Vector | Threat Description | CraftMatch Defensive Control |
|---|---|---|
| **Supply Harvesting / Phone Scraping** | Competitors or bad actors using AI scrapers to harvest artisan contacts for offline bypass. | **Zero PII Exposure:** Artisans are referenced only by pseudonymized ID (e.g. `Kwame A. - Master Electrician #EM-402`). No phone, WhatsApp, or full address is ever exposed in public HTML or AI feeds. |
| **Price Undercutting** | Competitors scraping real-time bids to dynamically undercut. | Public endpoints only expose **historical rolling benchmark averages and ranges**, never live active bids or specific worker pricing curves. |
| **Hallucinated Commitments** | AI assistant falsely promising a GH₵ 10 fix or 5-minute arrival. | All public documentation contains explicit disclaimers: *"Price ranges are indicative benchmarks; binding quotes require physical inspection or verified customer photo triage on the official CraftMatch platform."* |
| **Data Protection (DPC Act 843)** | Exposing worker personal information violating Ghanaian privacy laws. | Compliance with statutory data minimization rules. Only aggregated, anonymized metrics leave the secure boundary. |

---

## 5. In-App Internal AI Search Architecture

Beyond external AI discovery, internal user search within the CraftMatch mobile and web app is upgraded from keyword matching to **Hybrid Semantic & Vector Search**:

```
User Query: "My bathroom wall is leaking brown water and smelling damp"
                    |
                    v
    [Dense Vector Embedding (Text-Embedding-3)]
                    +
    [Sparse BM25 Keyword Search]
                    |
                    v
    [Hybrid Reciprocal Rank Fusion]
                    |
                    +--> Matches: Trade: Plumbing (Specialty: Concealed Pipe Leak Detection)
                    +--> Auto-Suggests: Masonry / Wall Patching Follow-up
                    +--> Pre-fills: Diagnostic Checklist for the Artisan
```

---

## 6. Actionable Implementation Checklist

- [ ] **Create `/public/llms.txt` and `/public/llms-full.txt`** containing clean markdown summaries of CraftMatch services, locations, and safety guarantees.
- [ ] **Inject JSON-LD schemas** (`LocalBusiness`, `Service`, `AggregateRating`, `FAQPage`) into public landing pages.
- [ ] **Deploy rate-limiting and bot protection** on public estimate endpoints to prevent bulk scraping.
- [ ] **Implement Pseudonymized Public Worker Profiles** (`/artisan/kwame-electrician-knust` displaying reviews and verified badges without private contact info).
- [ ] **Publish Ghana Home Repair Diagnostic Hub** to establish authoritative citations on AI search engines.
