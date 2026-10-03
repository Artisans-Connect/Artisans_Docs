# CraftMatch Product Feature Matrix & MVP Scope Boundaries

**Document Purpose:** Definitive breakdown of all platform features, distinguishing between **Active MVP Launch Features** (built and tested) and **Explicitly Deferred Edge Features** (deliberately scoped out of the MVP for post-beta commercial releases).

---

## 1. Active MVP Launch Features (Built & Verified)

The current MVP codebase consists of three active subprojects ([`artisansApp_frontend`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend), [`artisansApp_backend`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend), and [`CraftMatch_Verification_Portal`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal)) covering the end-to-end instant repair journey:

| Feature Category | Built MVP Functionality | Technical Ownership |
| --- | --- | --- |
| **Authentication & Auth** | Supabase JWT Bearer Token validation, Role-Based Access Control (`client`, `worker`, `verification_reviewer`, `portal_admin`), 32-byte cryptographic handoff tokens. | `artisansApp_backend/src/middleware/auth.ts`<br/>`artisansApp_backend/src/routes/verification.ts` |
| **Artisan Onboarding & Identity** | Multi-step application wizard, Ghana Card (NIA ID) photo uploads, reference phone check entry, confidence scoring, reviewer queue, automated role promotion (`worker`, `is_verified = true`), client dual-role promotion route (`POST /api/auth/become-worker`), and `RoleSelectionScreen` dynamic guards. | `CraftMatch_Verification_Portal/src/pages/ApplyPage.tsx`<br/>`artisansApp_frontend/lib/features/auth/`<br/>`artisansApp_backend/src/services/verificationService.ts` |
| **Job Creation Wizard** | 5-step client job wizard (Category, Subcategory, Scope & Budget, Location & Schedule, Summary) with `Idempotency-Key` header protection. | `artisansApp_frontend/lib/features/client/presentation/screens/`<br/>`artisansApp_backend/src/services/jobsService.ts` |
| **AI Smart Search** | Gemini 3.5 Flash (`gemini-3.5-flash`) natural language query parsing + local fallback for 50+ Ghanaian trade aliases (*"pop ceiling"*, *"generator"*, *"car wiring"*). | `artisansApp_backend/src/services/smartSearchService.ts` |
| **Spatial Matching & Dispatch** | Haversine distance calculation, 4 concentric radius steps (`[5, 10, 15, 25]` km), 3-round dispatch engine, freshness location check, fairness slot injection for new artisans. | `artisansApp_backend/src/services/matchingService.ts`<br/>`artisansApp_backend/src/services/recommendationEngine.ts` |
| **Quotes & Live Price Bargaining** | Artisan price quote submission, protected in-app bargaining engine (`negotiationEngine.ts`, `NegotiationChatSheet`) for initial quotes, extra charges, and completion adjustments with anti-circumvention phone number protection until match. | `artisansApp_backend/src/services/negotiationEngine.ts`<br/>`artisansApp_frontend/lib/shared/widgets/negotiation_chat_sheet.dart` |
| **Escrow Wallet & Payout Ledger** | Dual-ledger escrow system (`job_escrow_balances`, `escrow_ledger`, `user_wallets`, `wallet_transactions`). 20% booking deposit, 10% platform fee, 90% worker payout, 24-hour auto-release worker payout. | `artisansApp_backend/src/services/settlementService.ts`<br/>`artisansApp_backend/src/services/autoReleaseService.ts`<br/>`artisansApp_backend/src/services/walletService.ts` |
| **Additive Extra Charges & Settlement** | Real-time extra charge proposals (+GH₵ 30) additively calculated on top of base quotes (GH₵ 70 $\rightarrow$ GH₵ 100 gross). Client alert modal (`_showExtraChargeAlertModal`) & settlement card (`SettlementDetailsCard`) with direct `[ Pay Outstanding Balance ]` CTA returning to live tracking upon payment. | `artisansApp_backend/src/services/settlementService.ts`<br/>`artisansApp_frontend/lib/features/client/presentation/widgets/live_tracking/settlement_details_card.dart` |
| **In-App Disputes & Dispute Portal** | Customer and worker evidence submission (`job_disputes` table), photo attachments, and React admin portal resolution interface for split payouts or refund overrides. | `artisansApp_backend/src/services/disputeService.ts`<br/>`CraftMatch_Verification_Portal/src/pages/ApplicationDetailsPage.tsx` |
| **Live Tracking & Messaging** | Real-time GPS location updates (`mapbox_maps_flutter` & `google_maps_flutter`), job-specific encrypted in-app chat with client message deduplication. Cancelled jobs are excluded from the pulsing Home screen banner and kept in Bookings history. | `artisansApp_frontend/lib/features/client/presentation/screens/live_tracking_screen.dart`<br/>`artisansApp_backend/src/services/chatService.ts` |
| **Completion & Reviews** | Worker work-done photo proof submission, worker phase stepper review state (`WorkerPendingApprovalScreen`), customer completion approval, automated worker redirection to Explore screen upon approval, and 1–5 star rating submission. | `artisansApp_frontend/lib/features/worker/`<br/>`artisansApp_backend/src/services/jobsService.ts`<br/>`artisansApp_backend/src/services/reviewsService.ts` |
| **Offline-First Level 4 & Queuing** | SQLite (`drift`, `AppDatabase`) relational caching layer (`ApiCache`, `JobDrafts`, `HiddenBookings`) and `WorkerActionQueue` / `JobPostQueue` paired with `Workmanager` background sync worker (`background_sync_worker.dart`) for spotty 2G/3G network resilience. | `artisansApp_frontend/lib/core/database/`<br/>`artisansApp_frontend/lib/core/offline/`<br/>`artisansApp_frontend/lib/core/cache/` |
| **Notifications** | FCM push notifications with Android high importance channels, APNs priority 10, mobile deep-link route payloads, and Supabase Realtime channel updates. | `artisansApp_backend/src/services/notifyService.ts`<br/>`artisansApp_frontend/lib/services/notification_service.dart` |

---

## 2. Explicitly Deferred Edge Features (Scoped Out of MVP)

To ensure high reliability and operational focus for the **Kumasi (KNUST campus & surrounding communities e.g., Ayigya, Kotei, Gaza, Bomso, Kentinkrono, Weweso)** pilot, the following edge features were **deliberately excluded** from the MVP launch scope:

| Feature / Scope Area | Why It Was Deferred | What Exists in MVP Instead | Planned Future Phase |
| --- | --- | --- | --- |
| **Commercial Payment Gateway (Paystack Integration)** | Financial settlement design is in closed partner review; official PSP/EMI merchant agreement is pending Bank of Ghana approval. | Manual managed settlement and waitlist pricing engine; no live credit card or Mobile Money PSP API calls in active client UI. | **Phase 1 Public Launch** |
| **Project & Retainer Job Lifecycles** | Multi-month milestone jobs (e.g. house construction, monthly office cleaning) require complex milestone billing, check-ins, and multi-stage contracts. | Single linear lifecycle optimized exclusively for **Instant Home Repair Jobs** (fixing pipes, wiring sockets, repairing locks). | **Phase 2 Expansion** |
| **Milestone-Based Escrow Release** | Partial payments for multi-week projects add unneeded friction during initial density validation in Kumasi and KNUST surroundings. | Single completion call where funds/receipts are processed once upon final customer sign-off. | **Phase 2 Expansion** |
| **Trade-Specific Booking Wizards** | Tailors, mechanics, and caterers require custom measurement, vehicle, or menu intake forms. | Uniform 5-step job creation wizard focusing on core beachhead trades (**Plumbing, Electrical, Carpentry/Handyman**). | **Phase 4 Expansion** |
| **Multi-Trade Project Orchestration** | Coordinating multiple artisans (e.g. plumber + electrician + tiler) on a single job adds complex dependency management. | One assigned artisan per job posting. | **Phase 4 Expansion** |
| **Phone Number Masking & Invoicing** | Dedicated VOIP/SMS masking infrastructure is cost-prohibitive for the initial beta cohort. | In-app messaging and direct phone contact for verified users. | **Phase 3 Expansion** |
| **Workmanship Warranty & Claims System** | Formally backed 30-day warranty policies require legal underwriting and dedicated claims adjusters. | Managed dispute review by admin portal reviewers. | **Phase 3 Expansion** |
| **Material Procurement & Parts Tracking** | Itemized material receipts and inventory management add friction for single-visit repair jobs. | Total quoted price inclusive of labour and estimated materials. | **Phase 3 Expansion** |
| **Machine-Learned Price Prediction** | Reliable prediction needs enough completed transactional history to avoid training on guesses, disputes, or early-market noise. | Category defaults, artisan quotes, negotiation records, extra charges, completion amounts, and settlement history can become future model training data. | **Phase 3 Expansion** |
| **Client Micro-Financing** | Partnering with Ghanaian fintechs for consumer repair loans requires regulatory credit approval. | Direct cash or mobile money payment between parties. | **Phase 5 Future** |
| **Expo Mobile App Migration (`CraftMatchExpo`)** | React Native/Expo migration is an ongoing secondary track. | **Flutter application ([`artisansApp_frontend`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend)) is the official launch product**. | **Post-Beta Release** |

---

## 3. Summary Matrix

```mermaid
quadrantChart
    title CraftMatch Feature Prioritization Matrix
    x-axis Low Technical Effort --> High Technical Effort
    y-axis Low Immediate Value --> High Immediate Value
    quadrant-1 Core MVP Launch Scope
    quadrant-2 Deferred High-Value Features
    quadrant-3 Out of Scope / Low Priority
    quadrant-4 Complex Specialized Features
    "Ghana Card Identity Verification": [0.3, 0.9]
    "Instant Job Creation Wizard": [0.25, 0.85]
    "Haversine Spatial Matching": [0.4, 0.8]
    "Gemini AI Smart Search": [0.35, 0.75]
    "Atomic Job Acceptance": [0.3, 0.7]
    "Paystack PSP Integration": [0.7, 0.85]
    "Milestone Project Lifecycles": [0.8, 0.75]
    "ML Price Prediction": [0.55, 0.7]
    "Trade-Specific Workflows": [0.75, 0.6]
    "Phone Number Masking": [0.6, 0.4]
    "Multi-Trade Orchestration": [0.85, 0.35]
    "Client Micro-Financing": [0.95, 0.3]
```
