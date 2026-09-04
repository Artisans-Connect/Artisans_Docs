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
6. **Additive Extra Charge (Optional):**
   - Artisan discovers a broken valve requiring parts; submits extra charge `+GH₵ 30.00`.
   - Client confirms via 1-tap modal (`_showExtraChargeAlertModal`).
7. **Completion & Escrow Release:**
   - Artisan uploads completion photo proof via `worker_completion_form_screen.dart`.
   - Client approves completion; 90% gross payout is released to artisan wallet, 10% platform fee deducted.
   - Client submits a 5-star review.

---

## 2. Edge Case & Failure Recovery Scenarios

### Test Flow 2: Worker Cancellation & Reopen
- If an assigned artisan cancels while `on_the_way`, the job clears the stale assignment and re-enters the matching pool (`searching`) without requiring the client to repost.

### Test Flow 3: 24-hour Auto-Release Payout
- If a client becomes unresponsive after an artisan submits work completion proof, the `autoReleaseService` cron worker automatically commits the payout after 48 hours, protecting artisan earnings.

### Test Flow 4: Dispute Escalation & Arbitration
- If work is defective, client files a dispute before approving completion. Funds in `job_escrow_balances` remain frozen (`status: 'disputed'`) until an administrator arbitrates via `CraftMatch_Verification_Portal`.
