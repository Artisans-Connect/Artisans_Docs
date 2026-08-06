# Product-Wide Data Flow Architecture

This page documents how data moves across client frontends, the backend gateway, background workers, and persistent data stores in CraftMatch.

## End-to-End Data Pipelines

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    actor Artisan
    actor Admin
    participant Frontend as Flutter App (artisansApp_frontend)
    participant Portal as Verification Portal
    participant API as Express API (artisansApp_backend)
    participant Auth as Supabase Auth
    participant DB as Postgres DB (Supabase)

    Note over Customer, DB: 1. Authentication Pipeline
    Customer->>Auth: Login / Register (Email, Password, Phone)
    Auth-->>Customer: Issue JWT Bearer Token
    Customer->>API: HTTP Request + Bearer Token
    API->>Auth: Validate JWT & Extract Claims (user_id, role)
    API-->>Customer: Authorized Response Payload

    Note over Artisan, DB: 2. Verification Handoff & Role Upgrade
    Artisan->>API: POST /api/verification/handoff
    API-->>Artisan: Signed Handoff Token
    Artisan->>Portal: Open Portal with Token
    Portal->>API: POST /api/verification/me/application + Docs
    API->>DB: Save application (status: pending)
    Admin->>Portal: Review & Approve Application
    Portal->>API: PATCH /api/verification/admin/applications/:id/status (approved)
    API->>DB: Transaction: Update user_profiles (role='artisan') & insert workers table

    Note over Customer, DB: 3. Job Booking & Matching Pipeline
    Customer->>API: POST /api/jobs/create (Idempotency-Key)
    API->>DB: Insert job record (status: open)
    API->>API: Calculate spatial distance (PostGIS / Haversine)
    API->>Artisan: Push Notification: "New Job Request in your zone"
    Artisan->>API: POST /api/jobs/:id/applications (Submit Quote GHS)
    Customer->>API: POST /api/jobs/:id/applications/:appId/accept
    API->>DB: Atomic Lock: Set job.status='in_progress', assign worker_id
```

## Database Schema & Key Data Entities

- **`user_profiles`**: Master user identity table (`id`, `email`, `full_name`, `phone_number`, `role`, `is_verified`, `avatar_url`, `created_at`).
- **`verification_applications`**: Artisan application queue (`id`, `user_id`, `application_number`, `ghana_card_number`, `status`, `reviewer_notes`).
- **`verification_documents`**: Uploaded Ghana Card & certification document paths (`id`, `application_id`, `document_type`, `file_path`).
- **`workers`**: Worker marketplace record (`id`, `user_id`, `skills`, `hourly_rate`, `status`, `current_lat`, `current_lng`, `rating_avg`).
- **`jobs`**: Job posting lifecycle (`id`, `customer_id`, `assigned_worker_id`, `category_id`, `status`, `title`, `description`, `location_lat`, `location_lng`, `agreed_price`).
- **`job_applications`**: Artisan quotes on jobs (`id`, `job_id`, `worker_id`, `quote_amount`, `estimated_duration`, `status`).
- **`notifications`**: In-app notifications history (`id`, `user_id`, `title`, `message`, `is_read`, `action_url`).

