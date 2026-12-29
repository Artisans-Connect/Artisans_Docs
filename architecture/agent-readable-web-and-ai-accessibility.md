# Agent-Readable Web & AI Accessibility (Future Implementation)

> **Status:** 📌 Planned — reference and design notes for future implementation. Nothing in this document is built yet.
>
> **Companion document:** [Controlled AI Search & GEO Strategy](controlled-ai-search-and-geo-strategy.md) covers *what* CraftMatch exposes to AI systems and *what stays protected*. This document covers *how* AI agents read websites and the engineering techniques (SSR, Markdown content negotiation, `llms.txt`, JSON-LD, OpenAPI, MCP, accessibility) that make our public surfaces machine-readable.

---

## 1. The Shift: From "Looking" to "Reading"

Web development is moving from:

> **AI trying to understand a website by looking at it like a human** → **websites exposing information in ways machines can understand directly.**

Inspecting a page's HTML is one way an agent can understand a site, but it is far from the only way. Take this instruction to an AI agent:

> *"Visit Jumia, find a Samsung 256GB phone, compare prices and tell me which seller is cheapest."*

The agent must understand the site, find products, extract prices and possibly interact with filters. Equivalent CraftMatch prompt:

> *"Find a verified plumber near KNUST, tell me the typical price for fixing a leaking overhead tank, and start a booking."*

---

## 2. How AI Agents Actually "See" Websites

| # | Method | What the agent does | Strengths | Weaknesses |
|---|---|---|---|---|
| 1 | **DOM inspection** | Reads the HTML / DOM tree; identifies buttons, headings, product names, prices, links. | Far more useful than raw pixels. | Fails when content is only produced by client-side JS the agent doesn't execute. |
| 2 | **Accessibility tree** | Reads the browser's structured representation of the UI (roles + labels). Instead of "a blue rectangle" it sees `button: Add to cart`. | Semantic, stable, the same tree screen readers use. | Only as good as our semantic HTML / ARIA. |
| 3 | **Computer vision** | Takes a screenshot and interprets the visual interface. | Works when HTML is opaque (e.g. canvas apps). | Slow, expensive, error-prone. |
| 4 | **APIs & structured data** | Gets data directly via an API or structured data embedded in the page (e.g. products + prices as JSON). | Fast, precise, no navigation needed. | Only exists if we deliberately publish it. |

The fourth approach is the most interesting: **the agent doesn't need to navigate the website at all.**

---

## 3. Rendering Strategy: CSR vs SSR (and Hydration)

What people often refer to as "public SSR" is **Server-Side Rendering** — generating the page on the server before it reaches the browser.

### Approach A — Client-Side Rendering (CSR)

The server initially sends an almost empty page:

```html
<html>
  <body>
    <div id="root"></div>
    <script src="/assets/app.js"></script>
  </body>
</html>
```

Then: the browser downloads JS → React executes → React requests data from the API → the browser builds the listing → the user finally sees content.

**Problem:** a simple AI crawler that only downloads HTML sees an **empty page**. Many crawlers do not execute JavaScript.

### Approach B — Server-Side Rendering (SSR)

The server receives a request for `/products/samsung`, fetches the data, generates HTML containing it, and sends it:

```html
<html>
  <body>
    <h1>Samsung Galaxy</h1>
    <p>256GB Storage</p>
    <p>Price: GHS 4,500</p>
    <button>Add to cart</button>
  </body>
</html>
```

Even a basic crawler can now read the content without executing the app.

| | Client-side rendering | Server-side rendering |
|---|---|---|
| Initial HTML | Empty shell | Contains the content |
| Who does the work | Browser downloads and executes JS | Server fetches data and generates HTML |
| Who can read it | Users and *capable* bots | Browsers **and** basic crawlers |

### Hydration

After SSR delivers HTML, the framework loads its JavaScript and **attaches event handlers to the existing elements**. The user gets a rendered page first, then it becomes interactive.

> SSR doesn't mean JavaScript disappears. It means JavaScript isn't **required just to obtain the initial content.**

Google also recommends SSR or prerendering for JavaScript-heavy sites (see [Google – JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)).

**Related options:** SSG (static generation at build time) and prerendering (generating static HTML snapshots of selected routes) give most of the crawler benefit for content that changes rarely.

---

## 4. The AI-Friendly Techniques

These are different ideas sharing one goal: **make content easier for AI systems to discover and consume.**

### A. `llms.txt` — an index for AI systems

For a site with 200 pages, how does an agent know which pages matter? Publish a guide at `https://example.com/llms.txt`:

```markdown
# My E-commerce Website

## Products
- /products
- /products/samsung
- /products/iphone

## Policies
- /shipping-policy
- /return-policy
- /privacy-policy
```

The agent uses it as a starting point instead of crawling the entire structure.

> [!IMPORTANT]
> `llms.txt` is a **proposed convention, not an enforced web standard**. Creating one doesn't guarantee AI systems will read it. Treat it as cheap, low-risk discoverability — not a guarantee.

### B. Markdown for agents (content negotiation)

Most sites serve HTML. The same content as Markdown is far easier for language models because it contains less interface noise:

```markdown
# Samsung Galaxy
Storage: 256GB
Price: GHS 4,500
```

With **content negotiation**, the *same URL* returns HTML to browsers and Markdown when a client sends an appropriate `Accept` header (e.g. `Accept: text/markdown`). Same URL, different representations, depending on what the client requests. See [Vercel – Markdown and Agent Discovery](https://vercel.com/docs/agent-resources/markdown-access).

Implementation notes:
- Respond with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept` so caches/CDNs store both variants correctly.
- Optionally also expose an explicit `.md` URL (e.g. `/services/plumbing.md`) for clients that can't set headers.

### C. Structured data (JSON-LD / Schema.org)

Instead of making an AI guess what each value means, describe it explicitly:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Samsung Galaxy",
  "description": "256GB smartphone",
  "offers": {
    "@type": "Offer",
    "price": "4500",
    "priceCurrency": "GHS"
  }
}
</script>
```

Software that understands Schema.org now knows: this is a product, its name, its price, and that the price is an offer. This isn't exclusively for AI — search engines have supported it for years. See [Google – Generate structured data with JavaScript](https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript). CraftMatch's planned `Service` / `LocalBusiness` schema is shown in the [GEO strategy, Pillar B](controlled-ai-search-and-geo-strategy.md#pillar-b-structured-json-ld--knowledge-graph-schema).

---

## 5. The Big Picture: Layers of AI Accessibility

```mermaid
flowchart TD
    W["Your website / backend"] --> F["Frameworks: React, Next.js, Flutter, Express"]
    F --> H["HTML / SSR — readable page content"]
    F --> M["Markdown — clean content for agents"]
    F --> J["JSON / APIs — structured data access"]
    F --> T["MCP / Tools — actions agents can perform"]
    H --> A["AI agents: Discover · Understand · Retrieve · Interact"]
    M --> A
    J --> A
    T --> A
```

| Technology | What it solves |
|---|---|
| **SSR / SSG** | Makes initial content available in HTML |
| **Markdown** | Makes content easier to consume |
| **`llms.txt`** | Helps agents discover useful resources |
| **JSON-LD** | Explains what information represents |
| **REST APIs / OpenAPI** | Provides direct data access |
| **MCP** | Gives agents standardized access to tools and actions |
| **Accessibility (semantic HTML / ARIA)** | Makes interfaces understandable and operable |

> [!NOTE]
> **Reading a website is not the same as interacting with it.** An agent might read the full catalogue yet still be unable to purchase or book. Interaction needs deliberately exposed actions — APIs, browser automation, or MCP tools.

---

## 6. Two Interfaces, One Backend

Websites are gradually gaining two interfaces:

- **Human interface** — visual experience, navigation, interaction.
- **Agent interface** — discoverability, structured information, machine-executable actions.

They don't need to be separate applications; they can be **different representations and access methods over the same backend.**

Example (FairPrice-style price comparison): a human opens the site, searches "cooking oil" and compares visually. An AI shopping agent instead asks the API: *find cooking oil, filter by location Kumasi, sort by price per litre, return merchant, price and availability.* No screenshots, no clicking through 15 pages — just structured information.

The CraftMatch equivalent: *"plumbing, zone Ayigya, return verified-artisan count, benchmark price range, ETA window and a booking deep-link"* — exactly the flow described in [GEO Pillar D](controlled-ai-search-and-geo-strategy.md#pillar-d-actionable-ai-agent-booking-hooks-mcp--openapi-discovery).

---

## 7. Where CraftMatch Stands Today (Gap Analysis)

| Surface | Stack | Current agent-readability | Key gap |
|---|---|---|---|
| `artisansApp_frontend` (web build) | Flutter Web | 🔴 **Very low.** Flutter Web renders mostly to a canvas; the initial HTML is a shell and the DOM carries little semantic content. Agents fall back to computer vision. | No crawlable HTML, no JSON-LD, accessibility tree only if Flutter semantics are enabled. |
| `CraftMatch_Verification_Portal` | Vite + React (SPA / CSR) | 🟠 **Low for public pages.** Landing / For-Business / Apply pages ship an empty `#root` to non-JS crawlers. | Public marketing routes need prerendering or SSR; admin routes should stay CSR and non-indexed. |
| `artisansApp_backend` | Express + OpenAPI (Swagger UI / Scalar) | 🟢 **Best positioned.** An OpenAPI spec already exists. | No dedicated *public, PII-free* read API; no Markdown/`llms.txt` endpoints; no MCP server. |

> [!WARNING]
> Every item below must respect the [Controlled Exposure Matrix](controlled-ai-search-and-geo-strategy.md): **no artisan phone numbers, exact locations, Ghana Card data, live bids or dispatch weights** ever appear in HTML, Markdown, JSON-LD, public APIs or MCP tools (DPC Act 843).

---

## 8. Proposed Implementation Plan for CraftMatch

Ordered by value-to-effort, mirroring the recommended learning priority (SSR/SSG → Accessibility → JSON-LD → OpenAPI → Markdown negotiation → `llms.txt` → MCP).

### Phase 1 — Make public content exist in HTML
- **Public web surface:** serve public, crawlable pages (home, trades/services catalogue, zones, pricing benchmarks, FAQ, legal) as **SSR/SSG HTML** — either via a small Next.js public site or by prerendering the portal's public routes at build time. Keep the Flutter app for the logged-in product experience.
- **Flutter Web:** enable semantics (`SemanticsBinding.instance.ensureSemantics()` / `Semantics` widgets) so the accessibility tree is meaningful where Flutter pages are public.
- Add `robots.txt` + `sitemap.xml`; mark admin/reviewer routes `noindex`.

### Phase 2 — Accessibility as the machine-readable UI
- Semantic HTML (`<button>`, `<nav>`, `<main>`, headings in order), real `<label>`s, ARIA only where native semantics are insufficient.
- Stable, role/label-based targeting benefits both screen readers and browser agents (see [Playwright – Locators](https://playwright.dev/docs/locators): `getByRole`, `getByLabel`).

### Phase 3 — Structured meaning (JSON-LD)
- Inject `Organization`, `LocalBusiness`, `Service` (+ `OfferCatalog` with `PriceSpecification` ranges), `FAQPage`, `BreadcrumbList` into the SSR'd HTML (not only via client JS).
- Validate with Google's Rich Results Test / Schema Markup Validator.

### Phase 4 — Public, documented read API
- New namespace `GET /api/v1/public/*` in `artisansApp_backend` (catalogue, zones, benchmark ranges, aggregate ratings) — PII-free, cached, rate-limited (`express-rate-limit`), documented in the existing OpenAPI spec.

### Phase 5 — Markdown content negotiation
- Public routes return Markdown when `Accept: text/markdown` is sent (plus optional `.md` URLs), with `Vary: Accept`.
- Generate Markdown from the same source data as the HTML to avoid drift.

### Phase 6 — `llms.txt` / `llms-full.txt`
- `/llms.txt`: concise index (mission, operating zones, trades, guarantees, links to Markdown pages and the public OpenAPI spec).
- `/llms-full.txt`: expanded service standards, diagnostic guides and terminology.

### Phase 7 — MCP server (agent actions)
- Expose a read-mostly MCP server over the public API: `search_services`, `get_price_benchmark`, `check_zone_availability`, `create_booking_intent` (returns a deep-link / `booking_intent_token` — **the human confirms and pays in-app**; agents never complete payment or access PII).
- Authenticate, rate-limit and audit-log every tool call.

### Verification experiment
Before rolling out broadly, build the reference experiment on one slice (e.g. "Plumbing in Kumasi"): SSR page + JSON-LD + `/llms.txt` + Markdown representation + documented API + MCP tool. Then test with AI agents (plain HTTP fetch, browser agent, MCP client) and record how many steps/tokens each needs versus the current Flutter/CSR pages.

Quick manual checks:
```bash
curl -s https://<host>/services/plumbing | grep -i "<h1"           # content present without JS?
curl -s -H "Accept: text/markdown" https://<host>/services/plumbing  # Markdown variant?
curl -s https://<host>/llms.txt                                      # discovery index?
```

---

### Implementation aid: `agent-ready-web` skill

When this work starts, have the AI coding agent load the **`agent-ready-web`** skill (Agent-Ready Web Architecture Playbook, installed as a user-level skill at `~/.gemini/config/skills/agent-ready-web/SKILL.md`). It's a step-by-step blueprint for this exact work and matches the phases above:

| Skill layer | What it gives us | CraftMatch phase |
|---|---|---|
| **Core principle: Permission Separation** | Read/Catalog (public) → Quote/Draft (public, validated, expiring) → Charge/Submit (human-in-the-loop only). | Applies to every phase; matches the `booking_intent_token` deep-link handoff. |
| **Layer 1: Static & Crawler Discovery** | `llms.txt`, `robots.txt`, `openapi.json`, `.well-known/mcp.json`, `<link rel="alternate">` to `llms.txt`, JSON-LD, a `<noscript>` semantic summary, and an **SPA rewrite guard** so `/mcp`, `/api`, `llms.txt` etc. aren't swallowed by the `index.html` fallback in `vercel.json`. | Phases 1, 3, 6 (directly relevant to the Vite portal and Flutter web on Vercel). |
| **Layer 2: Business API, Draft Orders & URL Pre-Fill** | One enriched catalog endpoint, expiring server-validated drafts returning a `review_url`, and stateless query pre-fill links. | Phase 4 (public API) + booking intents (Phase 7). |
| **Layer 3: Public Stateless MCP Server** | Streamable HTTP JSON-RPC `/mcp` with 3–4 focused tools (catalog, quote, create draft, status with PII gated behind a signed token). | Phase 7. |
| **Layer 4: Progressive WebMCP** | `navigator.modelContext` in-page tools for AI browsers (no-op elsewhere). | Optional, after Phase 7. |
| **Layer 5: Built-in AI Assistant** | Grounded in-app assistant, structured-output tips for Gemini, server-side validation, rate and cost limits. | Ties into the in-app AI search in the [GEO strategy §5](controlled-ai-search-and-geo-strategy.md#5-in-app-internal-ai-search-architecture). |
| **Verification Checklist** | Unit tests, build-output checks, live smoke tests of every discovery endpoint, and a post-deploy `npx is-agentic <domain> --json` audit. | Verification experiment below. |

> [!TIP]
> Prompt the agent with something like: *"Use the agent-ready-web skill to implement Phase 1 and Phase 6 of `architecture/agent-readable-web-and-ai-accessibility.md` for CraftMatch_Verification_Portal."* The Vercel plugin's `is-agentic` skill can then score the deployed domain.

> [!IMPORTANT]
> The skill is written for generic e-commerce ("products", "stock", "orders"). Map those to CraftMatch terms (trades/services, zone availability, benchmark price ranges, booking intents). **Never** expose artisan PII, live bids or dispatch data through any layer.

---

## 9. Implementation Checklist

- [ ] Decide public-site approach: Next.js public site vs prerendered Vite routes (ADR required).
- [ ] SSR/SSG public pages: home, trades catalogue, zones, pricing benchmarks, FAQ, legal.
- [ ] `robots.txt`, `sitemap.xml`, `noindex` on admin/reviewer routes.
- [ ] Enable Flutter Web semantics on any public Flutter screens.
- [ ] Accessibility pass (semantic HTML, labels, ARIA) on public pages.
- [ ] Server-rendered JSON-LD (`Organization`, `LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`).
- [ ] `GET /api/v1/public/*` PII-free API, cached + rate-limited, in OpenAPI spec.
- [ ] Markdown content negotiation (`Accept: text/markdown`, `Vary: Accept`) + optional `.md` URLs.
- [ ] `/llms.txt` and `/llms-full.txt`, plus `<link rel="alternate">` and a `<noscript>` summary in `index.html`.
- [ ] `openapi.json` and `.well-known/mcp.json` discovery files; SPA rewrite guard in `vercel.json`.
- [ ] MCP server with read tools + `create_booking_intent` (human-in-the-loop payment).
- [ ] Run the agent-readability experiment and record results; run `npx is-agentic <domain> --json` after deploy.
- [ ] Update [GEO strategy checklist](controlled-ai-search-and-geo-strategy.md#6-actionable-implementation-checklist) and the [Product Feature Matrix](../strategy/PRODUCT_FEATURE_MATRIX.md) as items ship.

---

## 10. Resources

- [Vercel – Markdown and Agent Discovery](https://vercel.com/docs/agent-resources/markdown-access) — content negotiation for agents.
- [Google – JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — why SSR / prerendering matters.
- [Google – Generate structured data with JavaScript](https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript) — JSON-LD guidance.
- [Playwright – Locators](https://playwright.dev/docs/locators) — how browser agents identify and interact with elements.
- [US CMS Design System – llms.txt](https://design.cms.gov/using-ai/llms-txt/) — a real-world organization publishing an AI documentation index.
- [Model Context Protocol](https://modelcontextprotocol.io) — standard for exposing tools/actions to agents.
- **`agent-ready-web` skill** (`~/.gemini/config/skills/agent-ready-web/SKILL.md`) — the step-by-step implementation playbook for this document.
