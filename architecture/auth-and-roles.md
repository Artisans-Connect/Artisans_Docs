# Authentication & Role-Based Access Control (RBAC)

CraftMatch implements a unified authentication architecture using **Supabase Auth JWT Tokens** verified by express middleware in `artisansApp_backend`.

## System Roles & Permissions

| Role | Authoritative Source | Key Capabilities | Permitted Apps |
| --- | --- | --- | --- |
| `customer` | `user_profiles.role = 'customer'` | Create jobs, search artisans, view quotes, accept quotes, stream artisan locations, approve completion, leave reviews. | `artisansApp_frontend`, `CraftMatchExpo` |
| `unverified_artisan` | `user_profiles.role = 'customer'` & pending application | Submit verification application & Ghana Card documents. Cannot quote or accept jobs. | `artisansApp_frontend`, `CraftMatch_Verification_Portal` |
| `artisan` | `user_profiles.role = 'artisan'` & `is_verified = true` | View open job requests in category/zone, submit quotes, accept assigned jobs, mark work done, manage availability. | `artisansApp_frontend`, `CraftMatchExpo` |
| `verification_reviewer` | `user_profiles.role = 'verification_reviewer'` | View verification queue, inspect Ghana Card documents, phone-check references, set status to `under_review` or `approved`/`rejected`. | `CraftMatch_Verification_Portal` |
| `portal_admin` | `user_profiles.role = 'portal_admin'` | Full administrative access, audit log search, user management, service category configuration, system metrics. | `CraftMatch_Verification_Portal` |

## Authentication Flow & Tokens

1. **Bearer Token Authentication**:
   - Clients send Supabase Access Tokens via HTTP header: `Authorization: Bearer <jwt_token>`
   - Middleware: `authMiddleware` in `artisansApp_backend` validates the JWT against Supabase Auth public keys / `supabaseAdmin.auth.getUser()`.

2. **Handoff Token Exchange**:
   - For seamless transition between `artisansApp_frontend` and `CraftMatch_Verification_Portal`:
   - Endpoint `POST /api/verification/handoff` generates a signed, short-lived handoff token.
   - Endpoint `POST /api/verification/handoff/exchange` validates the handoff token and returns pre-populated applicant credentials in the Verification Portal.

3. **Admin Verification Middleware**:
   - Middleware `requirePortalAdmin` in `artisansApp_backend/src/middleware/admin.ts` enforces that only authenticated users with `portal_admin` or `verification_reviewer` roles can perform administrative operations.

4. **Dual-Role Ambient Switching & Role Promotion Guards**:
   - **Role Hierarchy**: A single user account can possess both client and worker capabilities.
   - **Promotion Route**: Existing clients adding a worker profile invoke `POST /api/auth/become-worker`, which provisions worker records without triggering unique email or profile conflicts.
   - **Selection Guarding**: The frontend `RoleSelectionScreen` prevents clients from selecting or overwriting their existing client role (`isDisabled: true`), displaying visual indicators to streamline the onboarding journey.
   - **Active Mode**: The active viewport (`client` vs `worker`) is persisted in local session and backend profile (`active_mode`), allowing one-tap switching between client hiring and worker job-fulfillment modes.

