# Verification Review & Admin Workflow Flow

The **Verification Portal** ([`CraftMatch_Verification_Portal`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal)) serves as the administrative governance surface where platform reviewers audit, verify, and approve artisan applicants before granting them active marketplace privileges.

## Workflow Overview

```mermaid
flowchart TD
    A[Artisan Submits Application] -->|Status: pending| B[Verification Portal Queue]
    B --> C{Admin Claims Application}
    C -->|Assign Reviewer| D[Status: under_review]
    D --> E[Review Identity & Ghana Card]
    D --> F[Verify Trade Credentials & Portfolio]
    D --> G[Conduct Reference Phone Checks]
    
    E & F & G --> H{Review Decision}
    H -->|Approve| I[PATCH /admin/applications/:id/status -> approved]
    H -->|Reject| J[PATCH /admin/applications/:id/status -> rejected]
    
    I --> K[Promote User Role to 'artisan']
    I --> L[Create Worker Profile & Enable Dispatch]
    I --> M[Audit Log Entry Created]
    
    J --> N[Send Rejection Feedback]
    J --> M
```

## Key Capabilities & Endpoints

### 1. Application Queue & Filtering
- **Admin Endpoint**: `GET /api/verification/admin/applications`
- **Supported Query Parameters**:
  - `status`: Filter by `pending`, `under_review`, `approved`, `rejected`.
  - `limit` / `offset`: Pagination for bulk reviewer queues.
- **Search by Applicant**: `GET /api/verification/applications/search?application_number=CM-APP-12345` or `phone_number=+233...`

### 2. Comprehensive Application Bundle Review
- **Endpoint**: `GET /api/verification/admin/applications/:id`
- **Data Inspected**:
  - **Identity Verification**: Ghana Card National ID (NIA) photos, full legal name, selfie match.
  - **Trade Info**: Selected trade (Plumbing, Electrical, Carpentry), years of experience, target operating zone (KNUST Campus, Ayigya, Kotei, Gaza, Bomso, Kentinkrono, etc.).
  - **References**: 2 reference contacts with phone verification status.
  - **Uploaded Assets**: Workmanship photo gallery stored in Supabase storage buckets.

### 3. Review Decision & Status Update
- **Endpoint**: `PATCH /api/verification/admin/applications/:id/status` (Protected by `requirePortalAdmin` middleware).
- **Request Body**:
  ```json
  {
    "status": "approved",
    "reviewer_notes": "Ghana Card verified, 2 references confirmed by phone.",
    "rejection_reason": null
  }
  ```
- **Automated Side Effects on Approval**:
  1. `user_profiles.role` updated from `'customer'` / `'unverified_artisan'` to `'artisan'`.
  2. `user_profiles.is_verified` flag set to `true`.
  3. `workers` record initialized with trade skills and availability state `'offline'`.
  4. Real-time push notification and email sent to applicant.

### 4. Audit Logging & Compliance
- **Endpoint**: `GET /api/verification/admin/audit-logs`
- Stores an immutable audit trail of every status transition:
  - `application_id`: Target application.
  - `actor_id`: ID of the admin/reviewer making the decision.
  - `action`: State transition (e.g. `PENDING_TO_UNDER_REVIEW`, `UNDER_REVIEW_TO_APPROVED`).
  - `notes`: Justification provided by reviewer.
  - `created_at`: Timestamp of action.

## Owning Repositories
- **Verification UI**: `CraftMatch_Verification_Portal` ([`src/pages/AdminDashboard.tsx`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal))
- **Backend API**: `artisansApp_backend` ([`src/routes/verification.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/routes/verification.ts), [`src/middleware/admin.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/middleware/admin.ts))
