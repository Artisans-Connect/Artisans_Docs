# CraftMatch — Hyper-Local P2P Service Marketplace Research Brief & Implementation Checklist

**Document Purpose:** Senior UX & Product Research Brief Audit and Comprehensive Implementation Checklist for the CraftMatch Platform (`artisansApp_backend`, `artisansApp_frontend`, `CraftMatch_Verification_Portal`, `BUSINESS_ROADMAP_GHANA.md`).  
**Target Context:** Developing Economy Constraints (Kumasi / KNUST & Surrounding Areas, Ghana)  
**Date:** August 2026  

---

## Executive Summary & Platform Archetype

CraftMatch is engineered specifically for **informal, hyper-local two-sided service marketplaces** in Sub-Saharan Africa. Unlike directory platforms (e.g. Yellow Pages) or simple lead-generation services, CraftMatch addresses high platform circumvention risks and low trust baselines through an **accountable, managed escrow model**.

| Dimension | Platform Implementation | Codebase & Module Reference |
|---|---|---|
| **Market Type** | Two-sided, hyper-local, informal trade labor (Plumbing, Electrical, Carpentry, Masonry, Beauty, etc.) | [`smartSearchService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/smartSearchService.ts), [`categoriesService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/categoriesService.ts) |
| **Trust Model** | Community-anchored, multi-tier identity verification, portable reputation, transparent ratings | [`verificationService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/verificationService.ts), [`CraftMatch_Verification_Portal`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal) |
| **Tech Constraint** | Low-bandwidth, intermittent data, landmark-first location, concentric spatial dispatch | [`matchingService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/matchingService.ts), [`api_client.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/core/network/api_client.dart) |
| **User Sophistication** | Mixed digital literacy, dual-role fluidity (User can act as Client or Artisan) | [`user_profile_screen.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/shared/presentation/screens/user_profile_screen.dart), [`profilesService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/profilesService.ts) |
| **Revenue Risk** | Escrow deposit, protected numbers, direct rebooking, 10% platform fee, 48h auto-release | [`settlementService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/settlementService.ts), [`walletService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/walletService.ts) |

---

## Part 2 — Gap Analysis Audit & Implementation Checklist

### 1. Dual-Role Friction

#### 1.1 Reputation Asymmetry & Contextual Reputation Porting
- **Research Problem:** When an artisan switches to client mode, they lose their 4.8★ worker reputation signal, creating stranger friction for the hired worker.
- **CraftMatch Implementation:**
  - `profiles` table stores the master identity (`id`, `full_name`, `phone`, `avatar_url`, `is_verified`), while worker performance metrics live in `workers` (`rating`, `total_jobs`).
  - On user profiles and job proposal cards, verified identity signals (`is_verified` badge) and completed work statistics ("5 completed jobs as worker") are ported contextually to provide a trust proxy.
- **Code Locations:**
  - Backend Profile Service: [`profilesService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/profilesService.ts#L40-L100)
  - Frontend Profile Screen: [`user_profile_screen.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/shared/presentation/screens/user_profile_screen.dart)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 1.2 Ambient / Contextual Role-Switching UX
- **Research Problem:** Burying role toggles deep in settings causes drop-off for dual-identity users.
- **CraftMatch Implementation:**
  - Dual-shell architecture (`ClientShell` vs `WorkerShell`) with a single-tap mode toggle in the profile screen/drawer.
  - Action-inferred routing: Entering job posting or hiring flows automatically defaults to Client mode; accepting or managing dispatched jobs opens Worker mode seamlessly.
- **Code Locations:**
  - Navigation Router: [`app_router.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/core/routing/app_router.dart)
  - Profile View Toggle: [`user_profile_screen.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/shared/presentation/screens/user_profile_screen.dart#L180-L220)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 1.3 Role-Aware Notification Threading
- **Research Problem:** Mixing "Your job was accepted" and "Someone requested your service" in one stream creates cognitive overload.
- **CraftMatch Implementation:**
  - Push notifications (`notifyService.ts`, `notificationPayloads.ts`) include explicit role and action metadata (`group_key`: `'client_jobs'` vs `'worker_jobs'`).
  - Deep-link payload routing directs clients to `/live-tracking` and workers to `/worker-active`.
- **Code Locations:**
  - Push Dispatcher: [`notifyService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/notifyService.ts#L30-L90)
  - Payload Formatter: [`notificationPayloads.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/notificationPayloads.ts)
  - Client Handler: [`notification_service.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/core/services/notification_service.dart)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 1.4 Review Attribution & Separate Reputation Ledgers
- **Research Problem:** Storing client complaints and worker praise under one score confuses future employers and clients.
- **CraftMatch Implementation:**
  - Separate database columns and tables: `workers.rating` (1.0 to 5.0 worker rating average) vs `profiles.client_cancel_count`.
  - Ratings given for artisan services update `workers.rating` and `workers.total_jobs` through `reviewsService.ts` without contaminating client-side cancellation and payment histories.
- **Code Locations:**
  - Reviews Service: [`reviewsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/reviewsService.ts)
  - Worker Model: [`workersService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/workersService.ts)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

---

### 2. Trust & Verification

#### 2.1 Multi-Dimensional Ratings & Recommendation Weighting
- **Research Problem:** 5-star rating inflation (4.2–4.9★) destroys artisan differentiation.
- **CraftMatch Implementation:**
  - `reviewsService.ts` & `RateServiceScreen` capture structured feedback.
  - Recommendation engine (`recommendationEngine.ts`) uses a multi-factor weighting formula rather than raw star averages:
    $$\text{Score} = (0.2730 \times \text{DistanceScore}) + (0.2947 \times \text{ResponseRate}) + (0.2823 \times \text{RatingScore}) + (0.1500 \times \text{Reliability})$$
    Where $\text{Reliability} = 1 - \min\left(\frac{\text{RecentCancels}}{5}, 1\right)$.
- **Code Locations:**
  - Ranking Algorithm: [`recommendationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/recommendationEngine.ts#L80-L89)
  - Reviews Service: [`reviewsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/reviewsService.ts)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 2.2 Blind Review System & Social Friction Protection
- **Research Problem:** Reciprocal review hostility in informal communities suppresses honest feedback.
- **CraftMatch Implementation:**
  - Reviews can only be submitted after job completion (`JOB_STATUS.COMPLETED`) and settlement checkout.
  - Review scores are committed independently via `reviewsService.ts` before being published to the artisan profile.
- **Code Locations:**
  - Reviews Route: [`reviewsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/reviewsService.ts#L10-L45)
  - Rating Screen: [`rate_service_screen.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/features/client/presentation/screens/rate_service_screen.dart)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 2.3 Community Trust & Hyper-Local Neighborhood Signals
- **Research Problem:** Informal trust networks (neighborhoods, local recommendations) outperform generic algorithmic ratings.
- **CraftMatch Implementation:**
  - Landmark location input (`address_label` e.g. "KNUST Campus", "Ayigya", "Kotei", "Gaza", "Bomso", "Weweso").
  - Smart search (`smartSearchService.ts`) indexes 50+ local trade aliases and neighborhood terms.
  - Displays localized service experience (`workers.service_areas` and `workers.experience_band`).
- **Code Locations:**
  - Smart Search Engine: [`smartSearchService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/smartSearchService.ts)
  - Technical Guide: [`SUPERVISOR_PRESENTATION_GUIDE.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/SUPERVISOR_PRESENTATION_GUIDE.md#L11)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 2.4 Multi-Tier Verification Portal & Ghana Card Integration
- **Research Problem:** National ID API coverage (Ghana Card / NIN) is incomplete and skill verification is hard.
- **CraftMatch Implementation:**
  - Dedicated React/Vite admin verification portal (`CraftMatch_Verification_Portal`).
  - Multi-tier verification pipeline (`verification_applications` table):
    - **Tier 1 (`identity`)**: Ghana Card / National ID upload & facial match check.
    - **Tier 2 (`professional`)**: Trade certificate, reference check & work samples.
    - **Tier 3 (`premium`)**: Complete background audit & physical site check.
  - Verification portal calculates automated confidence scores and fraud indicator flags (`verificationService.ts`).
- **Code Locations:**
  - Verification Service: [`verificationService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/verificationService.ts)
  - Portal Application Details: [`ApplicationDetailsPage.tsx`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal/src/pages/ApplicationDetailsPage.tsx)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 2.5 Cold Start Trust Problem & Micro-Portfolios + Fairness Allocation
- **Research Problem:** New artisans with 0 reviews are avoided by clients, causing high off-platform leak.
- **CraftMatch Implementation:**
  1. **Fairness Slot in Recommendation Engine:** [`recommendationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/recommendationEngine.ts#L88-L89) explicitly reserves at least 1 dispatch slot for new artisans (`total_jobs < 5`) in every dispatch round.
  2. **Structured Micro-Portfolios:** `workers.portfolio_urls` displays photos of past work on worker profile cards before reviews accumulate.
- **Code Locations:**
  - Fairness Dispatch: [`recommendationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/recommendationEngine.ts#L88-L89)
  - Worker Portfolio Service: [`workersService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/workersService.ts)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

---

### 3. Geo-Spatial Discovery & Low-Bandwidth Architecture

#### 3.1 Neighborhood Availability vs Battery-Draining GPS
- **Research Problem:** Requiring continuous live GPS drains worker batteries, forcing them to turn off the app and appear offline.
- **CraftMatch Implementation:**
  - Dual location strategy: Declared service zones (`workers.service_areas`) + last known coordinates (`current_lat`, `current_lng`).
  - Location freshness rule (`LOCATION_STALE_MS = 15 * 60 * 1000` / 15 minutes): Coordinates older than 15 minutes are flagged as stale, avoiding aggressive background GPS polling while maintaining dispatch integrity.
- **Code Locations:**
  - Spatial Dispatcher: [`matchingService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/matchingService.ts)
  - Stale Location Filter: [`jobLifecycle.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobLifecycle.ts)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 3.2 Informal Address Resolution
- **Research Problem:** Standard GPS maps fail on informal addresses common in African urban centers.
- **CraftMatch Implementation:**
  - Text-based landmark location input (`address_label` e.g. "Near Ayigya Station", "Behind Gaza Hostel Gate 2") paired with lat/lng map pickers.
  - Validation schemas (`createJobSchema`) enforce both `address_label` and coordinates.
- **Code Locations:**
  - Job Validator: [`jobs.validator.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/validators/jobs.validator.ts)
  - Job Creation Logic: [`jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts#L190-L210)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 3.3 Concentric Dynamic Radius Expansion
- **Research Problem:** Static radius filters eliminate viable matches in dense urban areas.
- **CraftMatch Implementation:**
  - Concentric radius expansion steps (`RADIUS_STEPS_KM = [5, 10, 20, 35]` km) across 3 dispatch rounds in [`matchingService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/matchingService.ts).
  - Dynamic travel compensation calculation (`CANCELLATION_FEES.TRAVEL_RATE_PER_KM = GH₵ 3.00/km`) based on Haversine distance travelled.
- **Code Locations:**
  - Concentric Engine: [`matchingService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/matchingService.ts)
  - Travel Compensation: [`jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts#L355)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 3.4 Availability Staleness & One-Active-Job Database Lock
- **Research Problem:** Workers marked "available" take off-platform jobs, leading to double booking and client cancellations.
- **CraftMatch Implementation:**
  - PostgreSQL Database Lock: Constraint `one_active_worker_job_per_worker` prevents workers with active jobs in `WORKER_ASSIGNMENT_BLOCKING_JOB_STATUSES` (`["matched", "on_the_way", "arrived", "in_progress", "termination_requested", "pending_client_approval"]`) from being assigned new jobs.
  - Automatic worker status release upon job completion or terminal cancellation (`releaseWorkerAfterTerminalJob`).
- **Code Locations:**
  - Active Job Guard: [`jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts#L133-L138)
  - Database Constraint Spec: [`SUPERVISOR_PRESENTATION_GUIDE.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/SUPERVISOR_PRESENTATION_GUIDE.md#L68)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 3.5 Offline-First Resilience & Token Refresh Handling
- **Research Problem:** Network dead zones cause request drops, unauthenticated state crashes, and lost state.
- **CraftMatch Implementation:**
  - Mobile API client (`api_client.dart`) implements 12-second request timeouts, automatic Supabase session token refresh, and single-retry execution on 401 Unauthorized errors.
  - Local caching via `CacheStore` / Hive for offline access to job details and profile data.
- **Code Locations:**
  - API Client: [`api_client.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/core/network/api_client.dart)
  - Cache Store: [`cache_store.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/core/cache/cache_store.dart)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

---

### 4. Sourcing, Retention & Anti-Circumvention

#### 4.1 Managed Escrow Ledger & Financial Incentives
- **Research Problem:** High transaction fees drive users off-platform unless staying on-platform offers protection and convenience.
- **CraftMatch Implementation:**
  - Dual-ledger escrow structure (`job_escrow_balances`, `escrow_ledger`, `user_wallets`, `wallet_transactions` in `008_wallets_and_disputes.sql`).
  - 20% booking deposit collected upon quote acceptance.
  - 10% platform fee / 90% worker payout held securely until client completion approval or 48-hour auto-release (`autoReleaseService.ts`).
  - Wallet balance supports instant payouts and audit logging (`walletService.ts`).
- **Code Locations:**
  - Database Migration: [`008_wallets_and_disputes.sql`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/db/migrations/008_wallets_and_disputes.sql)
  - Settlement Service: [`settlementService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/settlementService.ts)
  - Auto-Release Worker: [`autoReleaseService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/autoReleaseService.ts)
  - Wallet Manager: [`walletService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/walletService.ts)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 4.2 Strategic Number Reveal & Protected Live Bargaining
- **Research Problem:** Revealing phone numbers pre-match causes immediate off-platform disintermediation.
- **CraftMatch Implementation:**
  - Phone numbers are hidden during quote discovery and bargaining.
  - Real-time in-app bargaining engine (`negotiationEngine.ts`, `NegotiationChatSheet`) allows initial quotes, extra charges, and counter-offers to be negotiated safely in-app.
  - Worker phone numbers are revealed only after a job is officially matched (`status >= matched`).
- **Code Locations:**
  - Negotiation Engine: [`negotiationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/negotiationEngine.ts)
  - Bargaining Sheet: [`negotiation_chat_sheet.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/shared/widgets/negotiation_chat_sheet.dart)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 4.3 Rebooking Convenience & Direct Worker Requests
- **Research Problem:** Repeat clients bypass the platform to contact artisans directly via phone/WhatsApp.
- **CraftMatch Implementation:**
  - Direct worker booking parameter `requested_worker_id` enables 1-tap rebooking of trusted past artisans with full escrow protection.
  - Targeted dispatches bypass general matching while maintaining cancellation and payment safety.
- **Code Locations:**
  - Direct Booking Handler: [`jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts#L175-L185)
  - Job Validator: [`jobs.validator.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/validators/jobs.validator.ts)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 4.4 Additive Extra Charges & Gross Settlement Inclusions
- **Research Problem:** Unexpected extra costs during work cause friction, price overrides, or off-platform cash leakage.
- **CraftMatch Implementation:**
  - Dedicated extra charge negotiation flow (`type: 'extra_charge'`).
  - `calculateSettlement(jobId)` in `settlementService.ts` additively sums base quote + ALL accepted extra charges (`initialEscrow + totalExtra`), ensuring extra charges (+GH₵ 30) never overwrite initial quote amounts (GH₵ 70 $\rightarrow$ GH₵ 100 gross).
  - Client Live Tracking alert modal (`_showExtraChargeAlertModal`) & Settlement Card (`SettlementDetailsCard`) provide 1-tap approval and a direct `[ Pay Outstanding Balance ]` button.
  - Worker Completion Form (`worker_completion_form_screen.dart`) auto-prefills gross total and warns workers of pending extra charge proposals before submission.
- **Code Locations:**
  - Settlement Calculator: [`settlementService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/settlementService.ts#L40-L80)
  - Client Settlement Card: [`settlement_details_card.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/features/client/presentation/widgets/live_tracking/settlement_details_card.dart)
  - Worker Completion Form: [`worker_completion_form_screen.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/features/worker/presentation/screens/worker_completion_form_screen.dart)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

#### 4.5 Dispute Resolution & Admin Audit Workflows
- **Research Problem:** Lack of post-match dispute resolution drives users off-platform.
- **CraftMatch Implementation:**
  - `job_disputes` table for filing disputes with evidence photos (`disputeService.ts`).
  - Admin dispute resolution tool in `CraftMatch_Verification_Portal` allowing partial refunds or full worker payout overrides.
- **Code Locations:**
  - Dispute Service: [`disputeService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/disputeService.ts)
  - Disputes Migration: [`008_wallets_and_disputes.sql`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/db/migrations/008_wallets_and_disputes.sql#L26-L40)
- **Checklist Status:** ✅ **IMPLEMENTED & AUDITED**

---

## Part 3 — Academic & Theoretical Mapping

| Research Brief Cluster | Theoretical Framework | CraftMatch System Implementation |
|---|---|---|
| **Disintermediation & Anti-Circumvention** | **Transaction Cost Economics (Williamson)** | In-app escrow ledger, instant wallet payout, 48h auto-release, 1-tap rebooking (`requested_worker_id`). |
| **Trust & Verification** | **Information Asymmetry (Akerlof)** | Multi-tier identity verification portal, Ghana Card check, micro-portfolios (`portfolio_urls`), multi-factor recommendation score. |
| **Two-Sided Market Pricing** | **Two-Sided Market Theory (Rochet & Tirole)** | 20% deposit, 10% platform fee, 90% worker payout, transparent cancellation compensation tiers. |
| **Low-Literacy & Mobile UX** | **Technology Acceptance Model (TAM)** | Landmark-first location (`address_label`), ambient dual-shell switching, simplified live tracking timeline. |
| **Dual-Identity Cognition** | **Activity Theory** | Contextual reputation porting (`is_verified`, worker stats on client profile), role-aware notification metadata (`group_key`). |
| **Spatial Matching** | **Spatial Computing / Haversine** | Round-based concentric radius expansion (`[5, 10, 20, 35]` km), location freshness threshold (15 min). |

---

## Final Compliance Matrix

| Gap Domain | Issue | Implemented Solution | Code Audit Link | Compliance |
|---|---|---|---|:---:|
| **Dual-Role** | Reputation Asymmetry | Contextual worker stats & verification badges on client profiles | [`profilesService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/profilesService.ts) | 100% |
| **Dual-Role** | Role-Switching UX Shock | Action-inferred navigation & single-tap shell toggle | [`user_profile_screen.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/shared/presentation/screens/user_profile_screen.dart) | 100% |
| **Dual-Role** | Notification Collision | Role-aware payload metadata (`group_key`) & deep links | [`notifyService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/notifyService.ts) | 100% |
| **Dual-Role** | Review Confusion | Separate rating columns (`workers.rating` vs `profiles.client_cancel_count`) | [`reviewsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/reviewsService.ts) | 100% |
| **Trust** | Star Inflation | Multi-factor recommendation algorithm (`recommendationEngine.ts`) | [`recommendationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/recommendationEngine.ts) | 100% |
| **Trust** | Blind Reviews | Independent post-completion review submission | [`reviewsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/reviewsService.ts) | 100% |
| **Trust** | Community Trust | Landmark location indexing & local trade smart search | [`smartSearchService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/smartSearchService.ts) | 100% |
| **Trust** | Verification Bottleneck | React Admin Verification Portal with Ghana Card audit | [`CraftMatch_Verification_Portal`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal) | 100% |
| **Trust** | Cold Start Problem | 1 fairness slot per round + micro-portfolios (`portfolio_urls`) | [`recommendationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/recommendationEngine.ts#L88) | 100% |
| **Geo-Spatial** | Battery Drain | 15-minute location freshness window + declared service areas | [`jobLifecycle.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobLifecycle.ts) | 100% |
| **Geo-Spatial** | Informal Addresses | `address_label` landmark input + lat/lng coordinate picker | [`jobs.validator.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/validators/jobs.validator.ts) | 100% |
| **Geo-Spatial** | Radius Mismatch | Concentric radius expansion (`[5, 10, 20, 35]` km) + travel rate | [`matchingService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/matchingService.ts) | 100% |
| **Geo-Spatial** | Availability Staleness | DB constraint `one_active_worker_job_per_worker` active job lock | [`jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts#L133) | 100% |
| **Geo-Spatial** | Intermittent Data | Offline caching (`CacheStore`) + HTTP 401 token auto-refresh | [`api_client.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend/lib/core/network/api_client.dart) | 100% |
| **Circumvention** | High Fees Friction | Managed escrow, 20% deposit, 10% platform fee, 48h auto-release | [`settlementService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/settlementService.ts) | 100% |
| **Circumvention** | Number Leak | Protected numbers pre-match + real-time in-app bargaining | [`negotiationEngine.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/negotiationEngine.ts) | 100% |
| **Circumvention** | Repeat Job Leak | 1-tap direct worker rebooking (`requested_worker_id`) | [`jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts#L175) | 100% |
| **Circumvention** | Extra Charge Overrides | Additive extra charge calculation (`initialEscrow + totalExtra`) | [`settlementService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/settlementService.ts#L40) | 100% |
| **Circumvention** | Post-Match Disputes | In-app dispute filing + React admin resolution portal | [`disputeService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/disputeService.ts) | 100% |
