# CraftMatch Manual Testing Runbook & Field Verification Procedures

**Document Purpose:** Consolidated manual end-to-end testing runbook for verifying physical mobile devices and web portal workflows against the staging/production backend.

---

## 1. Primary Device Journey Test Scenarios

### Test Flow 1: Complete Happy Path Job Booking
1. **Client Job Creation:**
   - Client logs into `artisansApp_frontend` (Mobile).
   - Selects "Plumbing" $\rightarrow$ "Pipe Repair".
   - Inputs landmark location: "KNUST Campus, Unity Hall".
   - Submits job request with budget estimate `GH₵ 70.00`.
2. **Worker Discovery & Quote:**
   - Nearby artisan receives FCM push notification (`worker_job_request`).
   - Artisan reviews location and submits a quote for `GH₵ 75.00`.
3. **Protected Bargaining:**
   - Client opens `NegotiationChatSheet`. Phone numbers remain hidden.
   - Client counter-offers `GH₵ 70.00`; artisan accepts.
4. **20% Escrow Deposit:**
   - Client accepts quote; 20% booking deposit (`GH₵ 14.00`) is locked in escrow.
   - Status updates to `matched`; artisan phone number is revealed.
5. **Live Navigation & Work In-Progress:**
   - Artisan clicks "Start Travel" (`on_the_way`); client tracks real-time GPS pin.
   - Artisan arrives (`arrived`) $\rightarrow$ Starts work (`in_progress`).
6. **Additive Extra Charge & Live Tracking Retention:**
   - Artisan discovers a broken valve requiring parts; submits extra charge `+GH₵ 30.00`.
   - Client reviews updated charges on `SettlementDetailsCard` and clicks **[ Pay Outstanding Balance ]**.
   - Upon payment confirmation, the app **returns the client to `LiveTrackingScreen`** with extra charges held securely and live tracking controls active (not prematurely jumping to ratings).
7. **Completion Review Stepper & Realtime Redirection:**
   - Artisan submits completion photos and summary via `worker_completion_form_screen.dart`.
   - Artisan is redirected to their Bookings tab showing `WorkerPendingApprovalScreen` with Step 4 ("Review") active.
   - Client reviews work and taps "Approve Completion".
   - Artisan's app immediately detects approval via Realtime and **automatically redirects the artisan to the Explore screen**, ready for the next job.
   - Client proceeds to submit a 5-star review.

---

## 2. Edge Case & Failure Recovery Scenarios

### Test Flow 2: Worker Cancellation & Reopen
- If an assigned artisan cancels while `on_the_way`, the job clears the stale assignment and re-enters the matching pool (`searching`) without requiring the client to repost.
- Verify that the cancelled job does NOT display on the Client Home screen with the pulsing "JOB IN PROGRESS" banner, but remains accessible in the Bookings history tab.

### Test Flow 3: 24-hour Auto-Release Payout
- If a client becomes unresponsive after an artisan submits work completion proof, the `autoReleaseService` cron worker automatically commits the payout after 48 hours, protecting artisan earnings.

### Test Flow 4: Dispute Escalation & Arbitration
- If work is defective, client files a dispute before approving completion. Funds in `job_escrow_balances` remain frozen (`status: 'disputed'`) until an administrator arbitrates via `CraftMatch_Verification_Portal`.

### Test Flow 5: Client "Become a Worker" Role Guard
1. Log in as an existing client account.
2. Navigate to Profile $\rightarrow$ tap **"Become a Worker"**.
3. Verify that `RoleSelectionScreen` displays the "Client" card as **disabled** with a `"Current Role"` badge (unclickable), while the "Worker" card is marked `"Available"`.
4. Proceed through the worker profile wizard: verify that existing name, phone number, and location are pre-filled.
5. Complete onboarding: verify seamless transition into `WorkerShell` without `409 PROFILE_EXISTS` redirect loops.

### Test Flow 6: Web / PWA Back-Navigation History Replacement
1. On Flutter Web or PWA, initiate a payment or tap to open the external Verification Portal / password reset link.
2. Complete the payment or action in the portal.
3. Observe the automated countdown or tap the return button to navigate back to the client app.
4. Press the browser's native **"Back"** button.
5. **Expected Result:** The browser navigates back to the app's previous screen or home; it must NOT navigate back into the completed payment gateway or verification portal form.

### Test Flow 7: Ghana Card L.I. 2523 Compliance & Biometric Verification
1. Open `CraftMatch_Verification_Portal` via handoff or direct URL `/apply`.
2. Progress to Step 2 ("Identity & Biometric Verification").
3. Verify that physical ID front/back photo upload controls are replaced by:
   - A statutory L.I. 2523 notice explaining that physical card copies are not archived.
   - A Ghana Card PIN input formatted as `GHA-XXXXXXXXX-X`.
   - A live portrait verification selfie capture for facial biometric matching.
4. Attempt entering invalid PIN formats (e.g. `12345`) and observe strict client-side validation errors.
5. Enter valid PIN format `GHA-712345678-9`, capture a selfie, and proceed through steps.
6. Verify successful submission without requiring storage uploads of physical Ghana Card photocopies.
7. Open `/admin/applications` and verify the Ghana Card PIN displays alongside the biometric selfie and confidence score.

