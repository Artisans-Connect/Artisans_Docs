# CraftMatch: Future TODO, Engineering Backlog & Post-MVP Innovation Roadmap

**Document Purpose:** Central repository and single source of truth for all post-MVP feature backlogs, deferred engineering additions, commercial scaling items, and future architectural enhancements.  
**Target Execution:** Post-Academic Project Commercialization & Scale (Kumasi Metro $\rightarrow$ Greater Ghana).  
**Related Documents:**
- [`CraftMatch_Docs/PRODUCT_FEATURE_MATRIX.md`](PRODUCT_FEATURE_MATRIX.md) — Active MVP vs Deferred Scope Matrix
- [`CraftMatch_Docs/COMPETITIVE_ANALYSIS_AND_PRODUCTION_SCALING.md`](COMPETITIVE_ANALYSIS_AND_PRODUCTION_SCALING.md) — Competitor Benchmarking & GTM Strategy
- [`CraftMatch_Docs/architecture/beyond-mvp-future-architecture.md`](architecture/beyond-mvp-future-architecture.md) — 13-Domain Architectural Deep-Dive
- [`CraftMatch_Docs/BUSINESS_ROADMAP_GHANA.md`](BUSINESS_ROADMAP_GHANA.md) — Commercialization & Compliance Operating Plan

---

## Quick Navigation Index
1. [Domain 1: Offline-First Level 4 & Resilience](#1-offline-first-level-4--network-resilience)
2. [Domain 2: Payments, Real-Money Settlement & BoG Compliance](#2-payments-real-money-settlement--bog-compliance)
3. [Domain 3: Anti-Disintermediation & The "CraftMatch Guarantee"](#3-anti-disintermediation--the-craftmatch-guarantee)
4. [Domain 4: Conversational & Low-Friction Booking Channels](#4-conversational--low-friction-booking-channels)
5. [Domain 5: Automated Biometric KYC & Physical Onboarding Hubs](#5-automated-biometric-kyc--physical-onboarding-hubs)
6. [Domain 6: Multi-Phase Project & Retainer Contracts](#6-multi-phase-project--retainer-contracts)
7. [Domain 7: Machine Learning & Dynamic Spatial Dispatch](#7-machine-learning--dynamic-spatial-dispatch)
8. [Domain 8: Trade Toolkits, Safety Equipment & Micro-Financing](#8-trade-toolkits-safety-equipment--micro-financing)
9. [Domain 9: Artisan UX Modernization & Multi-Modal Workflow Tools](#9-artisan-ux-modernization--multi-modal-workflow-tools)

---

## 1. Offline-First Level 4 & Network Resilience

### 1.1 Worker Action Offline Mutation Queue [COMPLETED]
*   **Status:** Implemented in `artisansApp_frontend` via `WorkerActionQueue` and `OfflineSyncEngine` (`background_sync_worker.dart`).
*   **Details:**
    - [x] Implement `WorkerActionQueue` using SQLite/Drift and Flutter `workmanager`.
    - [x] Queue worker status transitions (`on_the_way`, `arrived`, `startJob`, `cancelJob`), availability toggles (`toggleAvailability`), and client job postings offline.
    - [x] Background sync queue with exponential backoff on reconnection (`Workmanager`) and reactive instant foreground sync via `Connectivity()`.

### 1.2 Chunked Background Photo Upload with Resumable Transfers
*   **Problem:** Completion photo proof and ID uploads fail when uploading multi-megabyte images over degraded 2G/3G networks in peri-urban Kumasi.
*   **TODO:**
    - [ ] Implement client-side image compression (compress to $<300\text{ KB}$ WebP before upload).
    - [ ] Implement chunked, resumable S3/Supabase Storage uploads with persistent retry tokens.

### 1.3 Local SQLite / Drift Multi-Table Sync Engine [COMPLETED]
*   **Status:** Implemented in `artisansApp_frontend` via `AppDatabase` (Drift).
*   **Details:**
    - [x] Migrate local persistent caching from Hive to SQLite / Drift (`AppDatabase`).
    - [x] Provide local relational query capabilities for `ApiCacheTable`, `WorkerActionsTable`, `JobPostsTable`, `JobDraftsTable`, and `HiddenBookingsTable`.

### 1.4 Multi-Channel Notification Fallback (SMS & Automated IVR Voice)
*   **Problem:** Ghanaian artisans frequently disable mobile data to save prepaid bundle balances, missing FCM push notifications during the 90-second dispatch window.
*   **TODO:**
    - [ ] Integrate SMS gateway (Hubtel / Arkesel / Twilio) to trigger an automated SMS alert: *"New GH₵ 75 Plumbing job in Ayigya. Tap link or reply 1 to accept."*
    - [ ] Add automated 10-second IVR robocall for urgent/emergency night dispatches.

---

## 2. Payments, Real-Money Settlement & BoG Compliance

### 2.1 Live Mobile Money (MoMo) STK Push Integration
*   **Problem:** Current payment is simulated via internal wallet ledgers (`job_escrow_balances`). Production requires direct mobile network operator billing.
*   **TODO:**
    - [ ] Integrate authorized Bank of Ghana-licensed PSP (Paystack / Hubtel / Moolre).
    - [ ] Implement 1-tap MTN Mobile Money & Telecel Cash STK push prompt for the 20% booking deposit.
    - [ ] Webhook listener with HMAC SHA-512 signature verification for payment status callbacks.

### 2.2 Automated Instant Worker MoMo Payout Disbursement
*   **Problem:** Workers need immediate liquidity and cannot wait days for bank clearing.
*   **TODO:**
    - [ ] Implement automated PSP transfer API (`POST /transfer`) triggering immediate disbursement to the artisan's registered MoMo wallet upon client sign-off.
    - [ ] Automated retry and alert queue for failed network disbursements.

### 2.3 Regulatory Compliance & Escrow Ring-Fencing
*   **Problem:** Bank of Ghana regulations prohibit non-banks from directly holding public funds without an Electronic Money Issuer (EMI) or Payment Service Provider (PSP) license.
*   **TODO:**
    - [ ] Formalize merchant escrow agreement with partner PSP.
    - [ ] Ensure all customer funds sit in the PSP's segregated trust accounts rather than CraftMatch corporate accounts.
    - [ ] Add automated Ghana Revenue Authority (GRA) withholding tax calculation modules for registered commercial contractors.

---

## 3. Anti-Disintermediation & The "CraftMatch Guarantee"

### 3.1 The "CraftMatch Guarantee" (30-Day Free Rework Warranty & Insurance)
*   **Problem:** After Job 1, clients and artisans may exchange personal phone numbers to bypass the 10% platform fee on future jobs.
*   **TODO:**
    - [ ] Launch the **"CraftMatch Guarantee"**: platform-backed 30-day free rework insurance and up to GH₵ 500 property damage coverage valid *only* on platform-booked jobs.
    - [ ] Display prominent trust badges on client receipts: *"This repair is insured by CraftMatch until [Date]"*.

### 3.2 In-App Rebooking Credits & Client Loyalty Program
*   **Problem:** Price-sensitive clients need positive financial incentives to keep bookings on-platform.
*   **TODO:**
    - [ ] Implement a 5% cashback loyalty credit into `user_wallets` applied automatically toward future booking deposits.
    - [ ] Direct re-booking 1-tap shortcut on past artisan profiles with discounted platform fee (e.g. 5% instead of 10% for repeat hires).

### 3.3 Automated Maintenance Lifecycle Scheduling
*   **Problem:** Home maintenance is recurring, but clients only think of artisans when an emergency occurs.
*   **TODO:**
    - [ ] Implement automated push/SMS reminders: *"Your AC was serviced 6 months ago. Tap here to book routine maintenance with [Artisan Name]."*
    - [ ] Periodic water filter, roof gutter, and generator maintenance subscription prompts.

---

## 4. Conversational & Low-Friction Booking Channels

### 4.1 WhatsApp Business Conversational Booking Bot
*   **Problem:** Many university students, busy property managers, and elderly homeowners prefer requesting an artisan over WhatsApp rather than downloading a 25MB app.
*   **TODO:**
    - [ ] Connect WhatsApp Business API webhook to `POST /api/jobs/create`.
    - [ ] Allow clients to text: *"I have a burst pipe at Kotei near the clinic"* $\rightarrow$ AI parses intent, landmark, and trade category $\rightarrow$ Returns matching quote links directly in WhatsApp.

### 4.2 USSD Quick-Booking Code for Feature Phones (`*920*...#`)
*   **Problem:** Non-smartphone owners and low-literacy users cannot use native mobile apps.
*   **TODO:**
    - [ ] Build USSD session gateway allowing basic keypad job posting and quote approvals.
    - [ ] Menu flow: `1. Plumbing -> 2. Ayigya -> 3. Standard Repair -> Confirm MoMo Deposit`.

### 4.3 App Clips & Dynamic Feature Modules
*   **Problem:** Storage-constrained Android devices reject large APK installs.
*   **TODO:**
    - [ ] Implement Android Instant Apps / Dynamic Feature Splits to deliver a lightweight (<8MB) booking-only shell that streams the full app only when needed.

---

## 5. Automated Biometric KYC & Physical Onboarding Hubs

### 5.1 Automated Identity & Liveness Verification API (Smile ID / VerifyMe)
*   **Problem:** Administrators manually inspecting Ghana Card uploads in the React portal will become a bottleneck when onboarding thousands of artisans.
*   **TODO:**
    - [ ] Integrate Smile ID / VerifyMe API for automated Ghana Card NIA database validation, OCR text extraction, and selfie 3D liveness matching.
    - [ ] Retain the React verification portal for flagged anomalies and manual edge-case disputes.

### 5.2 Physical "CraftMatch Artisan Hubs" & Tool Audits (Kumasi Pilot)
*   **Problem:** Digital identity cards prove identity, but do not prove trade competence or tool ownership.
*   **TODO:**
    - [ ] Partner with local vocational technical institutes (e.g. Kumasi Technical University / NVTI centers).
    - [ ] Establish walk-in onboarding hubs near Suame Magazine, Ayigya, and Asafo for physical tool inspections, badge issuance, and customer service etiquette training.

---

## 6. Multi-Phase Project & Retainer Contracts

### 6.1 Multi-Milestone Project Contracts
*   **Problem:** Construction, tiling, painting, and major renovations take weeks/months and cannot use single-visit instant completion flows.
*   **TODO:**
    - [ ] Build milestone contract data model (`job_milestones`: `title`, `amount`, `status`, `evidence_photos`, `approved_at`).
    - [ ] Escrow funds locked per milestone; funds release incrementally as each phase is inspected and approved.

### 6.2 Recurring Retainer & Facility Management Subscriptions
*   **Problem:** Hostels, private schools, clinics, and estate managers require ongoing retainer technicians rather than one-off emergency calls.
*   **TODO:**
    - [ ] Implement recurring billing engine (`job_retainers`) supporting monthly/weekly scheduled maintenance visits with designated primary and backup artisans.

### 6.3 Extended & Multi-Session Bookings
*   **Problem:** Current jobs are binary single-visit engagements. Real-world tasks (like carpentry installation or masonry) take multiple days/visits. Enforcing the `one_active_worker_job_per_worker` database constraint blocks artisans from taking other jobs during off-days of an extended project.
*   **TODO:**
    - [ ] Implement a **Pause & Resume** status lifecycle workflow (`paused` status) to allow workers to check out at the end of the day, freeing them up for other tasks.
    - [ ] Implement **Parent/Child Job Hierarchies** to link multiple single-day scheduled jobs (building on the existing single-day scheduling feature) under a parent project.
    - [ ] Create a `job_sessions` table to track daily check-in/check-out times, and support incremental daily escrow releases.
    - [ ] Expand the Flutter client-booking wizard to support duration selection (e.g. 5 consecutive days or specific multi-visit dates).

---

## 7. Machine Learning & Dynamic Spatial Dispatch

### 7.1 Contextual Multi-Armed Bandit Dynamic Weighting
*   **Problem:** Current ranking weights ($0.2730, 0.2947, 0.2823, 0.1500$) are static across all times and regions.
*   **TODO:**
    - [ ] Train a contextual bandit model that dynamically adjusts weights based on real-time neighborhood supply density (e.g. boosting proximity weights during rush hours or heavy rain).

### 7.2 Voice-to-Text Multi-Lingual Job Description Engine (Twi / Akan NLP)
*   **Problem:** Informal clients and artisans often express technical repair nuances more comfortably in spoken Twi than written English.
*   **TODO:**
    - [ ] Integrate local African speech-to-text models (e.g. Ghanaian Twi voice transcription) to transcribe audio voice notes into structured English job descriptions.

---

## 8. Trade Toolkits, Safety Equipment & Micro-Financing

### 8.1 Artisan Tool Financing & Equipment Partnerships
*   **Problem:** Skilled informal artisans often lack specialized diagnostic tools (e.g. pipe pressure testers, multimeters, power drills) due to upfront capital constraints.
*   **TODO:**
    - [ ] Partner with micro-finance institutions and hardware tool distributors in Kumasi.
    - [ ] Provide high-rated artisans with tool lease-to-own programs funded by automated daily micro-deductions from their platform earnings.

### 8.2 Standardized Branded Safety Gear (Uniforms & Protective PPE)
*   **Problem:** Domestic households feel uneasy when un-uniformed technicians enter private residences.
*   **TODO:**
    - [ ] Issue verified artisans with official CraftMatch high-visibility vests, photo ID lanyards, and shoe covers.

---

## 9. Artisan UX Modernization & Multi-Modal Workflow Tools

### 9.1 Modality-Aware Job Discovery & Radar Categorization
*   **Problem:** The worker explore board currently presents all nearby job leads in a single flat list without modality separation, making it difficult for artisans to prioritize urgent on-site calls versus bulk workshop drop-offs.
*   **TODO:**
    - [ ] Introduce tabbed radar filters on `WorkerRequestsScreen`: *Urgent & Nearby (ASAP)*, *Workshop Drop-offs (Stackable)*, and *Scheduled Bookings*.
    - [ ] Map visualization for nearby jobs with route distance markers and modality badge styling.

### 9.2 Structured Diagnostic Report & Scoped Pause Flow
*   **Problem:** When diagnosing a faulty appliance or plumbing fault, artisans currently communicate extra scopes via basic chat text or generic extra charges. There is no formal diagnostic breakdown or time-clock pause mechanism.
*   **TODO:**
    - [ ] Implement a **Pause for Diagnostics** action in `WorkerActiveInProgressScreen` that stops billable duration timers while investigation occurs.
    - [ ] Diagnostic report builder: photographic evidence capture (before opening unit, internal component damage), replacement parts bill of materials, and automated formal quotation submission for client in-app sign-off.

### 9.3 Workshop Operating Hours & Schedule Availability Calendar
*   **Problem:** Artisans have only a binary online/offline toggle. For workshop drop-offs and forward-scheduled visits, clients need to know workshop opening hours, pickup availability windows, and blocked rest days.
*   **TODO:**
    - [ ] Create an artisan operating schedule manager (e.g., Monday–Saturday 08:00–17:00).
    - [ ] Calendar view for booking slot management, preventing double-bookings on scheduled visit days while allowing concurrent workshop repairs.

### 9.4 Smart Pipeline & Workshop Queue Revenue Forecaster
*   **Problem:** Artisans managing multiple concurrent workshop repairs lack visibility into pending receivables vs. completed items awaiting customer pickup.
*   **TODO:**
    - [ ] Real-time queue metrics on the worker dashboard: *Items Under Repair*, *Awaiting Client Pickup*, and *Total Escrow in Pipeline*.
    - [ ] Dynamic workload warnings when workshop capacity exceeds optimal turnaround thresholds.

---

## Prioritized Implementation Roadmap

```mermaid
gantt
    title CraftMatch Post-MVP Production Backlog Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Core Financial & Alert Rails
    Live MoMo STK Push & Instant MoMo Payouts       :active, 2026-09-01, 30d
    Multi-Channel SMS/IVR Fallback Alerts          :2026-09-15, 30d
    section Phase 2: Retention & Conversational
    The "CraftMatch Guarantee" 30-Day Warranty     :2026-10-01, 30d
    WhatsApp Business Conversational Bot           :2026-10-15, 45d
    section Phase 3: Scaling & Automated KYC
    Smile ID Automated Ghana Card Biometric KYC     :2026-11-01, 30d
    Physical Kumasi Artisan Hubs (Suame/Ayigya)    :2026-11-15, 45d
    section Phase 4: Enterprise & Projects
    Milestone Project & Retainer Contracts         :2026-12-01, 60d
    Contextual ML Dynamic Dispatch Tuning          :2027-01-15, 60d
```
