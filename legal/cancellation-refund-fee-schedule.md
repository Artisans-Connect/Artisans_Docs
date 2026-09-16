# CraftMatch Cancellation, Refund & Fee Schedule (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Currency:** All amounts in Ghana Cedis (GHS)

---

## 1. Purpose

This document provides a clear, upfront schedule of what happens when a job is cancelled — what fees apply, what refunds are issued, and what compensation artisans receive. This schedule is referenced from the cancellation confirmation dialog within the app.

---

## 2. Client Cancellation Fee Schedule

When a **Client** cancels a booked job, the following applies depending on the job stage at the time of cancellation:

### 2.1 Fee Table

| Cancellation Stage | Job Status | Client Refund | Artisan Compensation | Platform Fee |
|---|---|---|---|---|
| **Before Dispatch** | `searching` / `matching` | Full refund (100% of payment) | None | None |
| **Grace Period** (within 2 minutes of match) | `matched` (< 2 min) | Full refund (100% of payment) | None | None |
| **After Match** (artisan not yet en route) | `matched` (> 2 min) | Full refund minus transit compensation | GH₵ 3.00 per km of estimated distance | None |
| **Artisan En Route** | `on_the_way` | Payment minus transit compensation | GH₵ 3.00 per km of actual travel distance | None |
| **Artisan Arrived On-Site** | `arrived` | Payment minus cancellation fee | **30% of quoted amount** (minimum GH₵ 30, maximum GH₵ 150) | None |
| **Work In Progress** | `in_progress` | Subject to negotiated settlement | Fair value of work completed + materials | 10% of settled amount |
| **Termination Request** (mid-job) | `termination_requested` | Negotiated between parties via in-app mediation | Fair value of work completed | 10% of settled amount |

### 2.2 Grace Period
A **2-minute grace period** applies after an artisan is matched to a job. If the Client cancels within this window, a full refund is issued and the artisan receives no compensation. This protects against accidental bookings.

### 2.3 Transit Compensation Rate
When a Client cancels after an artisan has been dispatched, the artisan is entitled to transit compensation calculated at **GH₵ 3.00 per kilometre** of estimated or actual travel distance. This compensates the artisan for fuel, time, and opportunity cost.

### 2.4 On-Site Cancellation Fee
If the artisan has already arrived at the job site and the Client cancels:
- The cancellation fee is **30% of the total quoted amount**
- Minimum fee: **GH₵ 30.00**
- Maximum fee: **GH₵ 150.00**
- This fee is disbursed to the artisan as compensation for the site visit

---

## 3. Artisan Cancellation Consequences

When an **Artisan** cancels an accepted or in-progress job, no fee is charged to the artisan, but the following operational consequences apply:

### 3.1 Consequence Table

| Cancellation Stage | Job Status | Impact on Artisan |
|---|---|---|
| **Backed Out** (before traveling) | `matched` / `scheduled_confirmed` | Recorded as `worker_backed_out`; counts toward reliability score |
| **Abandoned En Route** | `on_the_way` | Recorded as `worker_abandoned_enroute`; moderate reliability penalty |
| **Abandoned During Work** | `in_progress` | Recorded as `worker_abandoned_active`; severe reliability penalty |
| **Scheduled Job Dropout** | `scheduled_confirmed` | Recorded as `worker_scheduled_dropout`; reliability penalty |

### 3.2 Reliability Score Impact
- Artisan reliability is a component of the **Recommendation Engine** that determines job matching priority
- Recent cancellations reduce the artisan's reliability score
- At **5 or more cancellations** within a 90-day rolling window (`RELIABILITY_CANCEL_CAP = 5`), the reliability component drops to zero, significantly reducing job dispatch priority
- Reliability recovers over time as the artisan completes jobs without cancelling

### 3.3 Suspension Triggers
Chronic cancellation patterns may result in:
- **3 abandoned active jobs** in 30 days → 7-day temporary suspension + mandatory support check-in
- **5 total cancellations** in 30 days → 14-day suspension + review of account standing
- **Repeated pattern** → Escalation under the [Artisan Fair Work Charter](artisan-fair-work-charter.md) with right to appeal

---

## 4. Client Refund Timelines

### 4.1 Processing Times by Payment Method

| Payment Method | Refund Processing Time |
|---|---|
| MTN MoMo | 1–3 business days |
| Telecel Cash | 1–3 business days |
| AT Money | 1–3 business days |
| Visa / Mastercard | 5–10 business days |
| Bank Transfer | 3–7 business days |

### 4.2 Partial Refunds
When a cancellation involves a fee or transit compensation deduction, the Client receives a **partial refund** equal to the payment minus the applicable fee. The refund breakdown is displayed in the cancellation confirmation screen.

### 4.3 Failed Refund Processing
If a refund fails due to payment network issues, CraftMatch automatically retries within 24 hours. If the retry fails, the Client is contacted by support to arrange an alternative refund method.

---

## 5. Force Majeure & Emergency Cancellations

### 5.1 Qualifying Events
The following qualify as force majeure events where **no cancellation fees** apply to either party:
- Natural disasters: flooding, severe storms, earthquakes
- Government-imposed curfews, lockdowns, or states of emergency
- Medical emergencies (verified by medical documentation upon request)
- Infrastructure failure: major road closures, prolonged power outages affecting the job site
- Civil unrest or security threats in the job area

### 5.2 How to Report
Either party can flag a force majeure cancellation by:
1. Selecting "Emergency / Force Majeure" as the cancellation reason in the cancel dialog
2. Providing a brief description
3. CraftMatch support reviews and verifies within 24 hours

### 5.3 Outcome
Verified force majeure cancellations result in:
- Full deposit refund to the Client
- No reliability penalty for the Artisan
- No cancellation record on either party's account

---

## 6. Dispute-Related Payment Holds

### 6.1 Hold Duration
When a dispute is filed before settlement:
- All funds are held by the PSP until the dispute is resolved
- CraftMatch mediators aim to resolve within **48 hours**
- Maximum hold duration: **14 calendar days** for complex cases requiring evidence review

### 6.2 Expired Holds
If CraftMatch fails to resolve a dispute within 14 days, the default action is:
- Release **100% of the payout** to the Artisan if the Client has not provided sufficient evidence
- Issue a **full refund** to the Client if the Artisan has not responded to the dispute

---

## 7. No-Show Policy

### 7.1 Artisan No-Show
If an Artisan fails to arrive at the job site without notice within a reasonable time after the estimated arrival window:
- The Client may cancel with a **full refund**
- The incident is recorded as `worker_abandoned_enroute`
- The Client is offered automatic re-matching with another available artisan

### 7.2 Client No-Show (Access Denied)
If an Artisan arrives at the job site and the Client is unreachable or refuses access without prior cancellation:
- The Artisan is entitled to **transit compensation** (GH₵ 3.00 per km)
- The incident is recorded on the Client's account
- Repeated client no-shows may result in account restrictions

---

## 8. Summary: Quick Reference

| Scenario | Client Pays | Artisan Receives |
|---|---|---|
| Cancel before dispatch | Nothing (full refund) | Nothing |
| Cancel within 2-min grace period | Nothing (full refund) | Nothing |
| Cancel after match, before artisan moves | Transit compensation (GH₵ 3/km) | Transit compensation |
| Cancel while artisan en route | Transit compensation (GH₵ 3/km) | Transit compensation |
| Cancel after artisan arrives | 30% of quote (GH₵ 30–150) | Cancellation fee |
| Cancel during active work | Negotiated settlement | Fair work value |
| Force majeure | Nothing (full refund) | Nothing (no penalty) |
| Artisan no-show | Nothing (full refund) | Nothing + reliability penalty |

---

## 9. Changes to This Schedule

CraftMatch may update this Cancellation, Refund & Fee Schedule by providing at least **30 days' notice** via in-app notification and email. Fee rate changes take effect only for jobs booked after the change date.

---

## 10. Contact

For cancellation disputes or refund inquiries:
- **Email:** support@craftmatch.com
- **Phone:** +233 025 724 3106
- **In-App:** Settings → Help Center → Cancellations & Refunds
