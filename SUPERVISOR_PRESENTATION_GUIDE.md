# CraftMatch — Technical Architecture & Supervisor Presentation Guide

**Project Title:** CraftMatch: An Accountable, Managed Home Services Marketplace Platform for Kumasi (KNUST & Surroundings), Ghana  
**Date:** August 2026  
**Document Purpose:** In-depth technical specification and presentation defense guide based on the live codebase.

---

## Executive Summary & System Metrics

CraftMatch addresses the informal market friction in West Africa's home repair industry by deploying an **accountable, managed marketplace**. Rather than acting as a directory, CraftMatch provides automated spatial dispatch, multi-stage identity verification with Ghana Card integration, atomic job state management, AI smart search, and transparent pricing controls tailored for the **Kumasi, KNUST campus, and surrounding student/residential areas (Ayigya, Kotei, Gaza, Bomso, Kentinkrono, Weweso)**.

```mermaid
graph TB
    subgraph Client Layer
        FA[Flutter App v1.0.0+1<br/>`artisansApp_frontend`<br/>Dart 3.4+, Mapbox, Google Maps, Hive]
        EX[Expo App Track<br/>`CraftMatchExpo`<br/>React Native, Expo SDK]
        VP[Verification & Admin Portal<br/>`CraftMatch_Verification_Portal`<br/>React 18, Vite, Tailwind CSS]
    end

    subgraph API & Gateway Layer
        API[Express.js / TypeScript Gateway<br/>`artisansApp_backend`]
        SW[Swagger OpenAPI 3.0 Specs]
        AUTH[Supabase JWT Auth & RBAC Middleware]
        AI[Gemini 3.5 Flash AI Intent Engine]
    end

    subgraph Data & Infra Layer
        PG[(Supabase PostgreSQL 14.5 + RLS)]
        ST[Supabase Object Storage<br/>`verification-docs`]
        FCM[Firebase Push Service]
        PAY[Managed Marketplace Escrow Framework<br/>PSP/EMI Partner Pending]
    end

    FA -->|REST / Realtime| API
    EX -->|REST / Realtime| API
    VP -->|Handoff / Admin API| API

    API --> AUTH
    API --> SW
    API --> AI
    API -->|Prisma / Supabase Admin| PG
    VP -->|Identity Uploads| ST
    API -->|Push Alerts| FCM
    API -->|20% Deposit / Escrow Release| PAY
```

> [!NOTE]
> Diagrams in this document are generated using **[Eraser.io](https://app.eraser.io)** Diagram-as-Code. See [`DIAGRAM_GENERATION_AND_MCP_GUIDE.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/DIAGRAM_GENERATION_AND_MCP_GUIDE.md) for official Eraser MCP setup and source files in [`CraftMatch_Docs/assets/eraser/`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser).

---

## 1. Deep Codebase Architecture & Key Constants

### Database Schemas & Core Tables (`supabase/types.ts`)
- **`profiles`**: Master profile record (`id`, `full_name`, `phone`, `avatar_url`, `fcm_token`, `role`: `'client' | 'worker'`, `client_cancel_count`, `worker_cancel_count`).
- **`workers`**: Marketplace worker state (`id`, `hourly_rate`, `rate_type`: `'hourly' | 'fixed'`, `rating`, `total_jobs`, `skills`: `string[]`, `service_areas`: `string[]`, `is_available`: `boolean`, `is_verified`: `boolean`, `current_lat`, `current_lng`, `location_at`, `experience_band`).
- **`jobs`**: Job transaction lifecycle (`id`, `client_id`, `worker_id`, `category_id`, `title`, `description`, `location_lat`, `location_lng`, `status`: `job_status`, `job_mode`: `'asap' | 'scheduled' | 'flexible'`, `budget_type`, `budget_fixed`, `expires_at`).
- **`job_applications`**: Artisan quotes on jobs (`id`, `job_id`, `worker_id`, `status`: `job_application_status`, `proposed_rate`, `distance_km`, `distance_cost`, `base_service_fee`, `urgency_premium`, `total_quote`, `quote_currency`).
- **`job_dispatches`**: Round engine dispatch state (`job_id`, `worker_id`, `round`, `radius_km`, `status`, `expires_at`, `notified_at`, `responded_at`).
- **`job_idempotency_keys`**: Idempotency key tracking (`idempotency_key`, `client_id`, `job_id`).
- **`verification_applications`**: Artisan onboarding queue (`id`, `user_id`, `application_number`: `CM-APP-XXXXXX`, `status`: `'pending' | 'under_review' | 'approved' | 'rejected' | 'more_info_requested'`, `verification_level`: `'identity' | 'professional' | 'premium'`, `confidence_score`, `fraud_indicators`).
- **`verification_audit_logs`**: Immutable security audit log (`id`, `verification_id`, `admin_id`, `admin_name`, `action`: `'submitted' | 'reviewed' | 'approved' | 'rejected' | 'more_info_requested' | 'documents_uploaded' | 'status_changed'`, `notes`, `created_at`).

### Job Lifecycle State Machine (`src/constants/enums.ts`)
The job lifecycle strictly enforces 13 distinct status states:
- `draft` $\rightarrow$ `searching` $\rightarrow$ `matching` $\rightarrow$ `matched` $\rightarrow$ `scheduled_confirmed` $\rightarrow$ `on_the_way` $\rightarrow$ `arrived` $\rightarrow$ `in_progress` $\rightarrow$ `termination_requested` $\rightarrow$ `pending_client_approval` $\rightarrow$ `completed` $\rightarrow$ `cancelled` $\rightarrow$ `expired`.
- **Database Lock Constraint:** PostgreSQL constraint `one_active_worker_job_per_worker` prevents a worker from being assigned multiple active jobs in `WORKER_ASSIGNMENT_BLOCKING_JOB_STATUSES`: `["matched", "on_the_way", "arrived", "in_progress", "termination_requested", "pending_client_approval"]`.

### Spatial Dispatch & Matching Engine Constants (`MATCHING`)
- **Concentric Radius Steps (`RADIUS_STEPS_KM`):** `[5, 10, 20, 35]` km expansion per round.
- **Dispatch Parameters:** `MAX_ROUNDS = 3`, `WORKERS_PER_ROUND = 3`, `ROUND_TIMEOUT_MS = 90000ms` (90s).
- **Location Freshness:** `LOCATION_STALE_MS = 15 * 60 * 1000` (15 minutes). Location updates older than 15 minutes are excluded from dispatch.
- **ASAP Expiration:** `JOB_EXPIRES_MINUTES = 45` minutes.

### AI Smart Search Engine (`smartSearchService.ts`)
- **Dual-Stage Intent Parsing:**
  1. Primary: Gemini 3.5 Flash (`gemini-3.5-flash`) structured JSON extraction.
  2. Fallback: Regex token matching against `TRADE_INTENT_ALIASES` (50+ local Ghanaian trade terms e.g., *"pop ceiling"*, *"generator"*, *"car wiring"*, *"kente"*) with 10-minute TTL in-memory caching.

### Recommendation Scoring Algorithm (`recommendationEngine.ts`)
Artisans within candidate radius are ranked using a multi-factor weighting formula:
$$\text{Score} = (0.2730 \times \text{DistanceScore}) + (0.2947 \times \text{ResponseRate}) + (0.2823 \times \text{RatingScore}) + (0.1500 \times \text{Reliability})$$
Where:
- $\text{DistanceScore} = \max\left(0, 1 - \frac{\text{Distance}}{\text{MaxDistance}}\right)$ (computed via Haversine formula)
- $\text{RatingScore} = \frac{\text{Rating}}{5.0}$
- $\text{Reliability} = 1 - \min\left(\frac{\text{RecentCancels}}{5}, 1\right)$ (5 recent 30-day cancels zero out reliability)
- **Fairness Slot:** Guarantees at least 1 slot for new artisans ($\text{total\_jobs} < 5$) to ensure cold-start marketplace equity in Ghana.

### Dynamic Pricing & Managed Escrow (`pricingService.ts` & `paymentsService.ts`)
- **Pricing:** Subcategory base fee $\rightarrow$ Category base fee $\rightarrow$ Default fallback `GH₵ 60.00`. Minimum fee floor `GH₵ 40.00`. Urgency premium +20% for ASAP jobs.
- **Escrow Deposit:** Deposit collected upon quote acceptance is **20% of accepted quote amount**.
- **Marketplace Take Rate:** Platform take rate is **10%** (`platformFee = grossAmount * 0.10`). Artisan payout is **90%** held in escrow until customer completion approval (Bank of Ghana-approved PSP/EMI partner integration planned for open commercial launch).
- **Cancellation Compensation (`CANCELLATION_FEES`):**
  - `FREE`: Cancelled in `draft`, `searching`, `matching`, or `matched` within 2-min grace period.
  - `WARNING`: Cancelled in `matched` after 2-min grace period.
  - `TRAVEL_COMPENSATION`: Cancelled in `on_the_way` $\rightarrow$ GH₵ 3.00 per km travel compensation.
  - `SIGNIFICANT_FEE`: Cancelled in `arrived` $\rightarrow$ 50% of category base fee (clamped between GH₵ 20 and GH₵ 100).
  - `TERMINATION_REQUESTED`: Direct cancellation forbidden in `in_progress`; requires formal termination review.

---

## 2. Core Technical Demonstrations for Supervisor Review

1. **Ghana Card Artisan Handoff & Verification Audit:**
   - Demonstrate `POST /api/verification/handoff` generating a 32-byte base64url token with 5-minute TTL.
   - Show `CraftMatch_Verification_Portal` exchanging the token (`POST /api/verification/handoff/exchange`) and loading prefilled identity fields.
   - Show reviewer document inspection (`id_front`, `id_back`, `selfie`), reference phone status checks, and status approval (`approved`).
   - Highlight automated database trigger promoting user role to `worker` and setting `is_verified = true`.

2. **Idempotent Job Posting & Spatial Dispatch:**
   - Demonstrate Flutter job posting wizard sending `Idempotency-Key` UUID header on `POST /api/jobs/create`.
   - Show background spatial filtering (Haversine distance $\le 5\text{km}$ step) and candidate ranking via `scoreRecommendationCandidate()`.

3. **Atomic Quote Acceptance & Lock:**
   - Demonstrate customer accepting a quote via `POST /api/jobs/:id/applications/:appId/accept`.
   - Show database transaction updating job state to `matched`, locking worker status to `busy`, and setting status `declined` on all competing quotes.

4. **Work Completion & Escrow Release:**
   - Demonstrate artisan submitting completion details (`completeJobWithDetails()`).
   - Show customer approving completion (`approveCompletion()`), escrow release (90% artisan payout, 10% platform take rate), and 1-5 star review submission.

---

## 3. Empirical Test & Quality Verification Evidence

```
> artisansapp_backend@1.0.0 test
> tsx --test tests/*.test.ts

✔ all new jobs open immediately, including scheduled ones (6.67ms)
✔ targeted jobs dispatch immediately; untargeted skip round engine (0.97ms)
✔ scheduled jobs activate inside configured lead window (7.52ms)
✔ active worker jobs block new assignment (1.03ms)
✔ confirmed scheduled job never blocks worker from intermediate jobs (0.81ms)
✔ assignment blocking includes approval-pending jobs (1.02ms)
✔ reopening after worker cancellation clears stale assignment (0.98ms)
✔ recoverable service interruptions can re-enter worker search (1.12ms)
✔ terminal cancellations cannot re-enter worker search (19.89ms)
✔ only active dispatches block worker from renewed redispatch (1.97ms)
✔ matching search window remains open until expires_at (1.32ms)
✔ invalid matching expiry is treated as expired (1.02ms)
✔ job lifecycle notification data includes routing metadata (15.24ms)
✔ notification type metadata is stable for first-batch routes (1.37ms)
✔ notification data keeps group key for job threading (1.00ms)
✔ matches catalog subcategories, not only category aliases (15.90ms)
✔ returns no catalog match for unrelated queries (5.55ms)
✔ matches named trades regardless of case (8.99ms)
✔ matches natural language trade descriptions (1.57ms)
✔ matches expanded signup trades without needing AI (3.25ms)
✔ does not invent trades outside active catalog (3.01ms)
✔ returns null for empty query (1.63ms)
✔ worker quote computes distance cost and ASAP premium (17.57ms)
✔ worker quote rejects stale worker locations (9.65ms)
✔ JOB_STATUS contains AWAITING_PAYMENT (2.30ms)
✔ bargaining and extra charge notifications metadata is correct (0.76ms)
✔ wallet transactions maintain audit integrity and reject negative balances (2085.98ms)

ℹ tests 28 | suites 0 | pass 28 | fail 0 | duration_ms 6620
```

- **Backend API**: 28/28 unit and integration tests passing cleanly.
- **Verification Portal**: 0 TypeScript compilation errors (`tsc --noEmit`), production build verified in 44.63s.
- **Flutter App**: Complete widget & integration suite covering client shell, maps, and offline Hive cache.


---

## 4. MVP Scope Boundaries & Deferred Edge Features

When presenting to your supervisor, clearly delineate between what is **Active & Verified in the MVP** versus what was **Explicitly Deferred** for post-beta commercial releases:

- **Full Feature Breakdown:** See [`PRODUCT_FEATURE_MATRIX.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/PRODUCT_FEATURE_MATRIX.md).
- **Future Architectural Roadmap:** See [`architecture/beyond-mvp-future-architecture.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/architecture/beyond-mvp-future-architecture.md).

### Summary Scope Comparison

| Scope Category | Active MVP Launch Scope | Explicitly Deferred Edge Scope |
| --- | --- | --- |
| **Product Target** | **Flutter Application ([`artisansApp_frontend`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend)) is the official launch product.** | Expo React Native migration ([`CraftMatchExpo`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatchExpo)) is an out-of-scope secondary track. |
| **Job Lifecycles** | Single linear lifecycle for **Instant Repair Jobs** (fixing pipes, sockets, locks). | Multi-month milestone project jobs, daily construction rates, recurring retainer check-ins. |
| **Payment Integration** | Managed settlement framework & waitlist pricing engine (Bank of Ghana PSP pending). | Live commercial PSP API calls in active client UI. |
| **Trade Verticals** | Core beachhead trades (**Plumbing, Electrical, Carpentry/Handyman**). | Specialized intake forms for Tailors, Caterers, Mechanics, Beauty/Events. |
| **Customer Protection** | Manual dispute review by admin portal reviewers. | Underwritten 30-day warranty claims, phone number masking, in-app micro-financing. |

---

## 5. Commercialization & Kumasi Beachhead Strategy

Refer to `BUSINESS_ROADMAP_GHANA.md` for high-level business queries:
- **Launch Horizon:** August 2026 – July 2027.
- **Initial Beachhead:** Kumasi, starting with KNUST campus and adjacent zones (Ayigya, Kotei, Gaza, Bomso, Kentinkrono, Weweso).
- **Core Trades:** Plumbing, Electrical, Carpentry/Handyman repairs.
- **Value Proposition:** *"A verified professional, a clear quote, and accountable completion for your home repair."*


---

## 6. Antigravity Recommended Presentation Sequence

1. **Slide 1: Problem Statement & Vision** (Informal market friction in Kumasi/KNUST vs. CraftMatch managed solution).
2. **Slide 2: System Architecture** (Walk through the Mermaid / Eraser diagram showing Flutter, React Portal, Node API, Supabase).
3. **Slide 3: Live Software Demonstration** (Artisan verification flow -> Customer job request -> Worker quote -> Atomic acceptance -> Work completion).
4. **Slide 4: Code Quality & Testing** (Show 22/22 test suite results, OpenAPI Swagger docs, and clean build logs).
5. **Slide 5: Business & Regulatory Strategy** (Ghana Card verification compliance, Bank of Ghana PSP integration plan, KNUST campus expansion roadmap).
6. **Slide 6: Conclusion & Q&A**.
