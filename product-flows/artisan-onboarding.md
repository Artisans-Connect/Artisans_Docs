# Artisan Onboarding Flow

CraftMatch provides an end-to-end artisan onboarding and verification pipeline that bridges the **Flutter Mobile/Web client**, the **Express/TypeScript Backend API**, and the **React Verification Portal**.

## Overview & Lifecycle

```mermaid
sequenceDiagram
    autonumber
    participant A as Artisan (Flutter Client)
    participant B as Backend API (Express)
    participant DB as Supabase DB
    participant VP as Verification Portal (Admin/Reviewer)

    A->>B: POST /api/verification/handoff (Generate Token)
    B-->>A: Handoff Token & Redirect URL
    A->>VP: Navigate with Handoff Token
    VP->>B: POST /api/verification/handoff/exchange
    B-->>VP: Prefilled Artisan Auth Context
    VP->>VP: 1. Identity & Ghana Card Upload
    VP->>VP: 2. Trade Specialty & Experience Level
    VP->>VP: 3. References & Portfolio Upload
    VP->>B: POST /api/verification/me/application
    B->>DB: Store Application (status: pending)
    VP->>B: POST /api/verification/me/application/documents
    B->>DB: Store Ghana Card & Documents
    VP->>B: PATCH /api/verification/applications/:id/status (under_review)
    VP->>VP: Admin Reviews Identity, References & Qualifications
    VP->>B: PATCH /api/verification/admin/applications/:id/status (approved/rejected)
    B->>DB: Update Application Status & Elevate Profile Role to 'artisan'
    B->>A: Push Notification / Realtime Status Sync
```

## Detailed Flow Breakdown

### 1. Entry Point, Role Selection Guards & Handoff Token Generation
- **Client App Triggers**:
  - A new user during sign-up selects their primary role on `RoleSelectionScreen`.
  - An existing client visits their profile and taps **"Become a Worker"**.
- **Role Selection Guarding**:
  - The `RoleSelectionScreen` inspects the user's active profile session.
  - If the user is already registered as a client, the "Client" card is dynamically disabled (`isDisabled = true`), shows a `"Current Role"` status badge, and cannot be re-selected. The "Worker" card is marked as `"Available"`.
  - Pre-existing profile data (full name, phone, location, avatar) is automatically pre-filled into the worker onboarding payload.
- **Direct Dual-Role Promotion (`POST /api/auth/become-worker`)**:
  - When an existing client completes the worker setup wizard, the client app invokes the specialized `becomeWorker` endpoint.
  - This avoids `409 PROFILE_EXISTS` conflicts, provisions the worker profile under the same identity, and seamlessly transitions the client to `WorkerShell`.
- **Portal Verification Handoff**:
  - Alternatively, when opening the external Verification Portal: `POST /api/verification/handoff` generates a cryptographically signed, short-lived 32-byte handoff token.
  - `POST /api/verification/handoff/exchange` exchanges the token for prefilled applicant credentials in `CraftMatch_Verification_Portal`.
  - Upon submitting or viewing existing application status in the portal, a **"Return to App"** action allows the user to return to their mobile/web profile via `window.location.replace` without polluting the browser history.

### 2. Multi-Step Application Form
The Verification Portal captures structured verification data across 4 steps:
1. **Personal Identity**: Full Legal Name, Phone Number, Date of Birth, Ghana Card Number (NIA ID).
2. **Trade Credentials**: Primary Category (Plumbing, Electrical, Carpentry, Masonry, Painting), Years of Experience, Business Name, Service Zone in Kumasi & KNUST surroundings (e.g., Ayigya, Kotei, Gaza, Bomso, Kentinkrono, Weweso).
3. **References & Portfolio**: 2 verifiable reference contacts (Name, Phone, Relationship), photos of prior workmanship.
4. **Document Upload**: Front/Back photos of Ghana Card and Selfie for facial matching.

### 3. Submission & Document Processing
- **Application Payload**: `POST /api/verification/me/application`
- **Document Payload**: `POST /api/verification/me/application/documents`
- **Database Tables**:
  - `verification_applications`: Stores application status (`pending`, `under_review`, `approved`, `rejected`), application number (`CM-APP-XXXXXX`), and reviewer notes.
  - `verification_documents`: Links file storage paths in Supabase Storage (`identity_docs`, `portfolios`).
  - `verification_audit_logs`: Records every status change with admin ID and timestamp.

### 4. Admin / Reviewer Workflow
- Verification officers log into `CraftMatch_Verification_Portal` using authorized reviewer accounts.
- **Queue Search**: `GET /api/verification/admin/applications?status=pending`
- **Detailed Inspection**: `GET /api/verification/admin/applications/:id` fetches candidate profile, uploaded Ghana Card images, trade certifications, and references.
- **Status Decisions**:
  - `under_review`: Reviewer claims application for inspection.
  - `approved`: Reviewer approves credentials; backend updates `user_profiles.role` to `'artisan'` and sets `is_verified = true`.
  - `rejected`: Application denied with clear rejection reason provided to candidate.

### 5. Role Elevation & Availability Activation
- Upon approval, the backend automatically provisions worker records in `workers` table:
  - Default status: `offline`
  - Hourly rate and service categories assigned.
  - Geo-location tracking initialized for matching dispatch.
- FCM notification sent to the artisan's mobile device: *"Congratulations! Your CraftMatch artisan profile has been approved."*

## Owning Repositories
- **Frontend / Client UI**: `artisansApp_frontend` ([`lib/features/artisan_onboarding`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend))
- **Verification UI**: `CraftMatch_Verification_Portal` ([`src/pages/VerificationForm.tsx`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal))
- **Backend Enforcer**: `artisansApp_backend` ([`src/services/verificationService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/verificationService.ts), [`src/routes/verification.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/routes/verification.ts))

