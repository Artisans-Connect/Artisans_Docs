# Customer Booking & Job Lifecycle Flow

The customer booking engine is the core transaction driver of CraftMatch. It coordinates **job posting**, **worker matching/dispatch**, **quote negotiation**, **atomic acceptance**, **live tracking**, **work completion**, **payment settlement**, and **customer ratings**.

## Overview & State Machine

```mermaid
stateDiagram-v2
    [*] --> Draft: Customer starts wizard
    Draft --> Open: Job posted (POST /api/jobs/create)
    Open --> Matched: Worker quotes/applies (POST /api/jobs/:id/applications)
    Matched --> InProgress: Customer accepts quote (POST /api/jobs/:id/applications/:appId/accept)
    InProgress --> WorkDonePending: Worker submits work done (POST /api/jobs/:id/confirm-work-done)
    WorkDonePending --> Completed: Customer approves completion (POST /api/jobs/:id/approve-completion)
    Completed --> Paid: Payment processed (POST /api/payments/checkout)
    
    Open --> Cancelled: Customer/Worker cancels (POST /api/jobs/:id/cancel)
    Matched --> Cancelled: Cancellation requested
    InProgress --> Terminated: Termination requested (POST /api/jobs/:id/request-termination)
    
    Paid --> [*]
    Cancelled --> [*]
    Terminated --> [*]
```

## Detailed Flow Breakdown

### 1. Job Posting & Idempotency
- **Client Form**: Customer selects trade (Plumbing, Electrical, Carpentry), inputs job description, scheduled date/time, location coordinates (latitude/longitude), and estimated budget in GHS.
- **API Call**: `POST /api/jobs/create`
  - Includes `Idempotency-Key` header to prevent duplicate job creation upon network retries.
  - Backend verifies customer authentication, validates payload using Zod schemas, and inserts into `jobs` table with initial status `'open'`.

### 2. Matching Engine & Worker Dispatch
- **Backend Matching**: `GET /api/workers/matching`
  - Filters verified, active artisans (`is_verified = true`, `status = 'available'`) within radius (e.g. 5–35km in Kumasi & KNUST surroundings) matching the requested trade.
  - Generates applications / quotes or dispatches job notifications via FCM / WebSockets.
- **Matching Progress Tracking**: `GET /api/jobs/:id/matching-progress`
  - Returns real-time dispatch progress (e.g., number of notified artisans, active responses).

### 3. Worker Application & Quote Submission
- **Artisan View**: Available artisans view job details, customer location, and scope.
- **Quote Calculation (V1)**: The backend calculates quotes using the formula:
  $$\text{Total Quote} = \text{ServiceCost} + \text{TravelCost} + \text{UrgencyPremium}$$
  Where $\text{TravelCost} = \text{BaseMobilizationFee (GH₵12)} + \max(0, d_D - 2\text{ km}) \times \text{GH₵3.50/km}$ (with Kumasi road correction $\times 1.35$). See **[Pricing Intelligence & Engine Specification](../architecture/pricing-intelligence-and-engine-specification.md)**.
- **Customer View**: Customer receives real-time notifications of incoming quotes (`GET /api/jobs/:id/applications`) with itemized labor and logistics breakdown.

### 4. Atomic Job Acceptance
- **API Call**: `POST /api/jobs/:id/applications/:applicationId/accept`
- **Database Lock**:
  - Uses atomic database transaction (`BEGIN...COMMIT`) in Supabase/Postgres.
  - Sets job status to `'in_progress'` and assigns `assigned_worker_id`.
  - Rejects/archives competing applications for the same job with status `'rejected'`.
  - Marks worker's status as `'busy'`.

### 5. Live Tracking, Communication & On-Site Extra Charges
- **GPS Location Streaming**: Artisan streams location updates via Mapbox / Google Maps.
- **In-App Messaging**: `POST /api/chat/messages` allows encrypted direct communication between customer and assigned artisan.
- **Additive Extra Charges**:
  - If unexpected parts or labour are needed on-site, the artisan proposes an extra charge via `POST /api/jobs/:id/extra-charges`.
  - The customer receives an on-screen alert modal and can review the updated breakdown in `SettlementDetailsCard`.
  - When the customer pays the outstanding balance via `PaymentCheckoutScreen`, the app securely holds the funds and **returns the customer to `LiveTrackingScreen`** with refreshed balances, preserving access to tracking and ongoing service controls instead of jumping prematurely to review screens.

### 6. Work Completion, Review Stepper & Realtime Redirection
1. **Worker Submission**: `POST /api/jobs/:id/complete` / `POST /api/jobs/:id/confirm-work-done`
   - Worker submits photo proof of completed repair, description of work done, and optional warranty notes via `worker_completion_form_screen.dart`.
   - The worker's session transitions to `WorkerJobPhase.pendingApproval`.
   - The worker is returned to their Bookings tab which displays `WorkerPendingApprovalScreen` with Step 4 ("Review") active/checked in the phase stepper.
   - The worker app actively listens to Supabase Realtime and runs background polling to detect client approval.
2. **Customer Approval**: `POST /api/jobs/:id/approve-completion`
   - Customer verifies completed work and approves completion.
   - Job status transitions to `'completed'`, and payout release is initiated.
   - **Worker Auto-Redirection**: As soon as the customer approves, the worker's session detects the `'completed'` status and **automatically redirects the artisan to the Explore screen**, ready to accept new jobs.

### 7. Payment Settlement & Review
- **Payment Processing**: `POST /api/payments/checkout` (Integrates with Mobile Money / Bank Cards via Paystack/PSP).
- **0% Travel Tax Policy**: Platform commission (10%) is levied exclusively on service labor and approved extra labor charges; the artisan receives **100% of the travel compensation without deductions**.
- **Bidirectional Reviews**:
  - Customer rates the artisan (1 to 5 stars) via `POST /api/reviews`.
  - Artisan rates the customer upon job completion (or from booking history) via `POST /api/reviews/client`.

## Owning Repositories
- **Frontend App**: `artisansApp_frontend` ([`lib/features/client`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend), [`lib/features/worker`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend))
- **Backend API**: `artisansApp_backend` ([`src/routes/jobs.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/routes/jobs.ts), [`src/services/jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts), [`src/services/settlementService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/settlementService.ts))
