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
- **Quote API**: Artisans submit estimated price quote and estimated duration.
- **Customer View**: Customer receives real-time notifications of incoming quotes (`GET /api/jobs/:id/applications`).

### 4. Atomic Job Acceptance
- **API Call**: `POST /api/jobs/:id/applications/:applicationId/accept`
- **Database Lock**:
  - Uses atomic database transaction (`BEGIN...COMMIT`) in Supabase/Postgres.
  - Sets job status to `'in_progress'` and assigns `assigned_worker_id`.
  - Rejects/archives competing applications for the same job with status `'rejected'`.
  - Marks worker's status as `'busy'`.

### 5. Live Tracking & Communication
- **GPS Location Streaming**: Artisan streams location updates via WebSocket or HTTP updates.
- **In-App Messaging**: `POST /api/chat/messages` allows encrypted direct communication between customer and assigned artisan.

### 6. Work Completion & Approval
1. **Worker Submission**: `POST /api/jobs/:id/confirm-work-done`
   - Worker submits photo proof of completed repair and final cost summary.
   - Job status transitions to `'work_done_pending'`.
2. **Customer Approval**: `POST /api/jobs/:id/approve-completion`
   - Customer verifies completed work and approves completion.
   - Job status transitions to `'completed'`.

### 7. Payment & Review
- **Payment Processing**: `POST /api/payments/checkout` (Integrates with Mobile Money / Bank Cards via Paystack/PSP).
- **Review Submission**: `POST /api/reviews`
  - Customer rates artisan (1 to 5 stars) and submits feedback.
  - Updates artisan's average rating and total completed job metrics.

## Owning Repositories
- **Frontend App**: `artisansApp_frontend` ([`lib/features/job_booking`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend), [`lib/features/matching`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend))
- **Backend API**: `artisansApp_backend` ([`src/routes/jobs.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/routes/jobs.ts), [`src/services/jobsService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/jobsService.ts))
