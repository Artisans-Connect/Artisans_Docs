# CraftMatch Unified Documentation Hub

Welcome to the centralized documentation portal for **CraftMatch** — the managed operating system and marketplace for verified skilled trades and informal labor in Ghana and emerging markets.

---

## 🗺️ Quick Navigation by Role

| If You Are... | Recommended Starting Point |
|---|---|
| **Founder / Strategy Lead** | [CraftMatch 2030+ Vision](strategy/STRATEGIC_FUTURE_VISION_AND_SCALING_BLUEPRINT.md) • [Ghana Business Roadmap](strategy/BUSINESS_ROADMAP_GHANA.md) • [Launch Readiness Audit](strategy/GHANA_LAUNCH_READINESS_AUDIT.md) |
| **Backend Engineer** | [System Overview](architecture/system-overview.md) • [Auth & RBAC](architecture/auth-and-roles.md) • [API Contracts](api-contracts/backend-consumers.md) |
| **Mobile / Frontend Engineer** | [Data Flow](architecture/data-flow.md) • [Customer Booking Flow](product-flows/customer-booking.md) • [Artisan Onboarding](product-flows/artisan-onboarding.md) |
| **AI / Search Architect** | [Controlled AI Search & GEO Strategy](architecture/controlled-ai-search-and-geo-strategy.md) • [Agent-Readable Web & AI Accessibility](architecture/agent-readable-web-and-ai-accessibility.md) • [Beyond MVP Future Architecture](architecture/beyond-mvp-future-architecture.md) |
| **QA / Test Engineer** | [Manual Testing Runbook](operations/MANUAL_TESTING_RUNBOOK.md) • [Integration Boundaries](api-contracts/integration-boundaries.md) |
| **Legal / Compliance Officer** | [Legal Implementation Plan](legal/LEGAL_IMPLEMENTATION_PLAN.md) • [Master Terms of Service](legal/terms-of-service.md) • [Privacy Policy](legal/privacy-policy.md) |
| **Product / UX Researcher** | [Product Research & UX Audit](research/PRODUCT_RESEARCH_AND_UX_AUDIT.md) • [Dissertation Manuscript](research/DISSERTATION_MANUSCRIPT.md) |

---

## 📚 Documentation Directory Structure

### 🏢 1. Strategy, Roadmaps & Commercialization (`strategy/`)
* **[CraftMatch 2030+: Strategic Future Vision & Scalable Architectural Blueprint](strategy/STRATEGIC_FUTURE_VISION_AND_SCALING_BLUEPRINT.md)** — Long-term macro vision, multimodal AI diagnostics, embedded B2B supply chain, and continental expansion.
* **[Ghana Business Roadmap & Commercial Strategy](strategy/BUSINESS_ROADMAP_GHANA.md)** — Operating plan, Kumasi/KNUST beachhead strategy, unit economics, and phased execution gates.
* **[Ghana Launch Readiness, Market Entry & Failure-Risk Audit](strategy/GHANA_LAUNCH_READINESS_AUDIT.md)** — Launch-gate audit covering payment escrow readiness, statutory risks, safety protocols, and supply liquidity.
* **[Competitive Analysis, Build Pipeline & Scaling Strategy](strategy/COMPETITIVE_ANALYSIS_AND_PRODUCTION_SCALING.md)** — Regional competitor breakdown, CI/CD delivery pipelines, and production scaling bottlenecks.
* **[Product Feature Matrix & Scope Boundaries](strategy/PRODUCT_FEATURE_MATRIX.md)** — Production-ready vs beta-phase feature demarcations across all subprojects.
* **[Future TODO, Engineering Backlog & Post-MVP Innovation](strategy/FUTURE_TODO_AND_ROADMAP_BACKLOG.md)** — Prioritized post-MVP feature pipeline and technical debt backlog.
* **[Future Tooling & Technology Stack Roadmap](strategy/FUTURE_TOOLING_AND_TECHNOLOGY_STACK.md)** — Comprehensive directory of AI, KYC, payments, search, and infrastructure tools.

---

### 🏛️ 2. Technical Architecture & System Design (`architecture/`)
* **[System Overview & Platform Architecture](architecture/system-overview.md)** — High-level multi-tier architecture (Supabase, Express API, Flutter client, React admin portal).
* **[Product Data Flow Architecture](architecture/data-flow.md)** — State machine transitions, event dispatch loops, and asynchronous event flows.
* **[Authentication & Role-Based Access Control (RBAC)](architecture/auth-and-roles.md)** — JWT lifecycle, permission tiers (`client`, `worker`, `reviewer`, `admin`), and security guardrails.
* **[Controlled AI Search & Generative Engine Optimization (GEO) Strategy](architecture/controlled-ai-search-and-geo-strategy.md)** — `/llms.txt`, Schema.org knowledge graph, and external AI agent discovery with zero-PII data moat protection.
* **[Agent-Readable Web & AI Accessibility (Planned)](architecture/agent-readable-web-and-ai-accessibility.md)** — How AI agents read websites (DOM, accessibility tree, vision, APIs), CSR vs SSR & hydration, Markdown content negotiation, `llms.txt`, JSON-LD, OpenAPI and MCP — with a CraftMatch gap analysis and phased implementation plan.
* **[Admin Automation, Automated Verification & AI Copilot Architecture](architecture/admin-automation-and-ai-verification-copilot.md)** — Automated Ghana Card OCR, facial biometric matching, WhatsApp reference bot, and AI dispute triage.
* **[Architectural Design: Multi-Day & Multi-Session Bookings](architecture/multi-day-bookings-plan.md)** — Staged project architecture, daily check-in protocols, and milestone settlement.
* **[Beyond MVP — Future Architecture & Deferred Implementations](architecture/beyond-mvp-future-architecture.md)** — Trade-specific workflow extensions, anti-disintermediation mechanics, and retainer jobs.
* **[Repository & Subproject Boundaries](architecture/repository-boundaries.md)** — Separation of concerns across frontend, backend, verification portal, and shared contracts.
* **[Statutory Compliance Architecture (Ghana)](architecture/compliance-and-legal-ghana.md)** — Technical architecture enforcing Bank of Ghana Act 987, DPC Act 843, and CSA Act 1038.
* **[Market-Adaptive Pricing Intelligence & Pricing Engine Specification](architecture/pricing-intelligence-and-engine-specification.md)** — Empirical Ghanaian transport research, Kumasi spatial fare models, V1 deterministic rules to V5 adaptive roadmap, mobilization fees, and 0% travel tax commission policy.

---

### 🔬 3. Foundational Research & Field Audits (`research/`)
* **[Final Year Project Dissertation Manuscript (Chapters 1–5)](research/DISSERTATION_MANUSCRIPT.md)** — Full academic manuscript covering foundational market research, problem statement, software engineering methodology, and empirical evaluation.
* **[Product UX Research Brief & Gap Implementation Audit](research/PRODUCT_RESEARCH_AND_UX_AUDIT.md)** — Comprehensive gap analysis mapping informal economy research friction (dual-role UX, trust asymmetry, network drops) directly to backend and frontend codebase implementations.
* **[Field Research & Survey Instruction Manual (PDF)](research/CRAFTMATCH_SURVEY_INSTRUCTION_MANUAL.pdf)** — Field survey methodology, artisan interview questionnaires, and sampling instruments.

---

### 🔄 4. End-to-End Product Lifecycles & User Flows (`product-flows/`)
* **[Customer Booking & Job Lifecycle Flow](product-flows/customer-booking.md)** — Step-by-step state engine from quote request to GPS tracking, completion review, and escrow release.
* **[Artisan Onboarding & Verification Flow](product-flows/artisan-onboarding.md)** — Multi-step worker signup, trade skill selection, Ghana Card submission, and reference verification.
* **[Verification Review & Admin Workflow](product-flows/verification-review.md)** — Admin review portal SOPs, approval/rejection ladders, and fraud prevention.
* **[Notifications & Realtime Messaging](product-flows/notifications.md)** — WebSocket channels, push notification payload schemas, and offline recovery fallbacks.

---

### 🔌 5. API Contracts & Service Boundaries (`api-contracts/`)
* **[Backend API Consumers & Endpoints](api-contracts/backend-consumers.md)** — API route specifications, request/response payloads, and authentication headers.
* **[Integration Boundaries & Shared Schemas](api-contracts/integration-boundaries.md)** — Schema synchronization rules between `artisansApp_backend`, `artisansApp_frontend`, and `CraftMatch_Verification_Portal`.

---

### ⚖️ 6. Legal, Policy & Statutory Compliance Suite (`legal/`)
* **[📋 Legal Implementation Plan & Policy Registry](legal/LEGAL_IMPLEMENTATION_PLAN.md)** — Master guide to the 18-document legal and compliance framework.
* **[Master Terms of Service](legal/terms-of-service.md)** — Tripartite marketplace agreement, Act 987 payment protection, and dispute resolution.
* **[Privacy & Personal Data Protection Policy](legal/privacy-policy.md)** — Ghana Data Protection Act 843 compliance and zero-scan identity consent.
* **[Artisan Fair Work Charter & Worker Rights](legal/artisan-fair-work-charter.md)** — Fair pay standards, non-discrimination, safe working conditions, and appeals.
* **[Client & Consumer Protection Standard](legal/client-consumer-protection.md)** — Transparent pricing, quality standards, and 24-hour inspection windows.
* **[Payment Protection & Settlement Terms](legal/payment-protection-settlement-terms.md)** — Escrow rules, 10% platform fee, and Mobile Money settlement.
* **[Independent Contractor Agreement](legal/independent-contractor-agreement.md)** — Statutory self-employed tax and contractor status.
* **[Cancellation, Refund & Fee Schedule](legal/cancellation-refund-fee-schedule.md)** — Stage-gated cancellation fees and transit compensation.
* *[View all 18 Legal Documents in the legal/ folder](legal/)*.

---

### 🛠️ 7. Engineering Operations, Testing & Tooling (`operations/`)
* **[Manual Testing Runbook & Field Verification](operations/MANUAL_TESTING_RUNBOOK.md)** — Physical device testing checklist across real Android/iOS devices and low-connectivity scenarios.
* **[Diagram Generation & MCP Server Guide](operations/DIAGRAM_GENERATION_AND_MCP_GUIDE.md)** — Automated visual architecture diagram generation via Eraser and Kroki MCP tools.
* **[Documentation Maintenance Policy](operations/docs-maintenance-policy.md)** — Rules for keeping documentation synchronized with code changes.
* **[Versioning & Release Policy](operations/VERSIONING.md)** — Semantic versioning and changelog protocols.
* **[Repository Architecture Map](operations/repo-map.md)** — File tree and subproject dependencies.
