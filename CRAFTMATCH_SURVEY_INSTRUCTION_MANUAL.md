# CraftMatch: User Research & Field Survey Execution Manual

**Target Geography:** KNUST Campus, Ayigya, Kotei, Gaza, Bomso, Kentinkrono (Kumasi, Ghana)  
**Target Sample:** 150–200 Students/Residents (Demand) · 30–50 Artisans & Technicians (Supply)  
**Survey Duration:** 5 to 7 Operational Days  
**Primary Platforms:** Tally.so (or Google Forms) for Mobile Web + Hybrid Field-Assisted Tablets  
**Incentives:** GH₵ 100 Mobile Money Raffle + GH₵ 20 Beta Discount Voucher (Students) · Instant GH₵ 10 MoMo Airtime (Artisans)  
**Expected Completion Time:** Under 2.5 Minutes (<150 seconds)  
**Compiled PDF Document:** [`CRAFTMATCH_SURVEY_INSTRUCTION_MANUAL.pdf`](CRAFTMATCH_SURVEY_INSTRUCTION_MANUAL.pdf)

---

## 1. Survey Purpose & Execution Strategy

This manual equips team members and student researchers with the exact steps to launch and manage the CraftMatch survey. The survey serves two vital purposes:

1. **Academic Dissertation Defense:** Provides primary human-subject empirical data for **Chapter 3 (System Analysis & Need Validation)** and **Chapter 4 (Usability & Trust Acceptance)** of the FYP Dissertation, complementing our simulation benchmark results.
2. **Beta Pilot User Acquisition:** Captures verified WhatsApp and MoMo numbers of initial early-adopter students and vetted plumbers/electricians for our upcoming closed Kumasi pilot.

### The Anti-Boredom & High-Completion Design Rules
*   **The 2.5-Minute Ceiling:** Max 7 multiple-choice questions for clients; max 6 questions for artisans. Zero mandatory long essays.
*   **Smart Conditional Branching:** The form asks one initial question (*"Who are you?"*), immediately sending students to the Client flow and technicians to the Artisan flow.
*   **Relatable Real-World Scenarios:** Formulate questions around real daily frustrations (price inflation, ghosting, safety fears) rather than abstract theory.
*   **Upfront Incentive Hook:** Make the reward clear on the very first screen (GH₵ 100 MoMo raffle + GH₵ 20 discount voucher for students; instant GH₵ 10 airtime for artisans).

---

## 2. Step-by-Step Form Setup on Tally.so / Google Forms

**Recommended Tool:** [Tally.so](https://tally.so) (Free, clean mobile UI, supports seamless conditional logic, fast on low-bandwidth Ghanaian mobile data).

### Form Configuration Settings
*   **Form Title:** *Fixing Home Repairs in Kumasi & KNUST — CraftMatch Quick Survey (2 Mins)*
*   **Welcome Cover Text:**  
    > *"Ever had a leaking pipe, electrical fault, or broken lock in your hostel/apartment and struggled to find a dependable repairer? Help us fix informal repair services in Kumasi! Takes under 2 minutes. Enter your number at the end for a chance to win GH₵ 100 Mobile Money + GH₵ 20 off your first repair!"*
*   **Branching Logic:**
    *   If **"Student / Resident / Tenant / Landlord"** $\rightarrow$ Jump to **Section 3 (Customer Flow)**.
    *   If **"Artisan / Technician / Repairer"** $\rightarrow$ Jump to **Section 4 (Artisan Flow)**.

---

## 3. Demand-Side Questionnaire (Students, Residents, Landlords)

*Target: 150–200 Responses · Time to complete: ~90 seconds*

### Question 1 (Search Channel Friction)
**When something breaks in your room/apartment (leaking tap, socket fault, lock issue), what is your usual move?**
- [ ] Ask the hostel porter / caretaker / security guard
- [ ] Walk around the neighborhood to find a roadside artisan workshop
- [ ] Ask friends on WhatsApp / class group
- [ ] I already have a personal technician's direct phone number
- [ ] Other

### Question 2 (Discovery Latency & Ghosting)
**From the moment you discover a fault, how long does it usually take for someone to actually arrive and fix it?**
- [ ] ⚡ Quick (Under 1 hour)
- [ ] ⏱️ Moderate (2 to 4 hours)
- [ ] ⏳ Slow (Same day or next day)
- [ ] 😤 Painful (Takes days / they promise and never show up)

### Question 3 (Pricing Opacity & Scope Creep)
**Have you ever agreed on a repair price (e.g. GH₵ 50), but once the artisan starts, they say "Bossu, the issue is bigger, add GH₵ 80"?**
- [ ] Never — they always stick to the agreed quote
- [ ] Once or twice
- [ ] Almost every single time!
- [ ] I don't even negotiate; they charge whatever they want

### Question 4 (Trust & Personal Safety Baseline)
**How comfortable do you feel allowing an unvetted, random artisan into your private living space / hostel room?**
- [ ] 1 = Very Uncomfortable / Unsafe
- [ ] 2 = Somewhat Unsafe
- [ ] 3 = Neutral (as long as someone else is around)
- [ ] 4 = Mostly Comfortable
- [ ] 5 = Completely Comfortable

### Question 5 (Escrow & Identity Vetting Validation)
**If an app matched a Ghana Card-verified artisan in 2 minutes and held a 20% refundable deposit in escrow until you approve the job, would you use it?**
- [ ] 🔥 Definitely Yes — I need this urgently!
- [ ] 🤔 Maybe — depending on how easy it is to use
- [ ] ❌ No — I prefer finding artisans myself on the street

### Question 6 (Additive Extra Charge Flow)
**If an unexpected spare part is needed on-site (+GH₵ 30 valve), which payment method do you prefer?**
- [ ] 📱 1-Tap in-app confirmation added directly to my digital receipt
- [ ] 💵 Negotiating cash on the spot directly with the artisan

### Question 7 (Geographic Clustering)
**Which neighborhood in Kumasi do you currently reside in?**
- [ ] KNUST Main Campus (Halls of Residence)
- [ ] Ayigya (Hostels / Residential)
- [ ] Kotei
- [ ] Gaza / Brunei Area
- [ ] Bomso / Oforikrom
- [ ] Kentinkrono / Weweso
- [ ] Other Kumasi Zone

### Incentive Capture (Optional)
**Want a chance to win GH₵ 100 Mobile Money + GH₵ 20 off your first CraftMatch repair?**  
Enter WhatsApp/Phone Number: `[_______________________________]`  
*(Used strictly for raffle draw & early beta invite. No spam.)*

---

## 4. Supply-Side Questionnaire (Artisans & Technicians)

*Target: 30–50 Artisans · Mode: Hybrid Field-Assisted with Twi Oral Script*

### Question 1 (Primary Trade)
**What is your primary skill or trade?**
- [ ] Plumbing / Pipe Fitting
- [ ] Electrical Faults / House Wiring
- [ ] Carpentry / Locks / Furniture
- [ ] Masonry / Tiling / Plastering
- [ ] AC & Refrigerator Repair
- [ ] Painting / POP Ceiling
- [ ] Other Technical Trade

### Question 2 (Capacity & Frequency)
**How many repair jobs do you typically complete in a regular week?**
- [ ] 1 to 3 jobs (Slow weeks)
- [ ] 4 to 7 jobs (Steady flow)
- [ ] 8 to 14 jobs (Very busy)
- [ ] 15+ jobs

### Question 3 (Client Non-Payment History)
**Have you ever finished a repair job and the customer delayed payment for weeks or refused to pay your balance?**
- [ ] Yes, multiple times — it's a major frustration for my business
- [ ] Yes, but only once or twice
- [ ] No, my clients always pay immediately

### Question 4 (Ghana Card Verification Perception)
**If CraftMatch sends verified repair jobs directly to your phone and guarantees your money in escrow, would you get verified with your Ghana Card and 2 references?**
- [ ] Yes, definitely! I want more serious clients.
- [ ] Maybe — I want to see how the app works first.
- [ ] No — I prefer working with cash only.

### Question 5 (Payout Preference)
**How do you prefer receiving your earnings once a job is approved?**
- [ ] Instant MTN Mobile Money (MoMo)
- [ ] Instant Telecel Cash / AT Money
- [ ] Direct Bank Transfer
- [ ] Cash in hand on site

### Question 6 (Platform Take-Rate Tolerance)
**Would you agree to a small 10% platform fee on jobs that CraftMatch brings directly to you (e.g. You keep GH₵ 90 out of a GH₵ 100 job)?**
- [ ] Yes — that is very fair if payment is guaranteed
- [ ] Depends on the size and cost of the job
- [ ] No — I want 100% with zero fees

### Artisan Contact & Instant Airtime Capture
**Artisan Name & Mobile Money Number (for instant GH₵ 10 airtime & verified beta listing):**  
Name: `[___________________________]` Trade: `[_________________________]`  
MoMo Number: `[________________________]` Network: `[MTN / Telecel / AT]`

---

## 5. Field Execution SOP & Twi Script for Team Members

### A. Online Student Distribution Playbook (Days 1 to 4)
1. **Hostel WhatsApp Broadcasts:** Share the Tally link across KNUST hostel WhatsApp groups (Unity, Africa, Katanga, Independence, Queens, Republic, Evandy, Gaza, Ayigya hostels).
2. **Class Rep Networks:** Request departmental course representatives (Engineering, Science, Built Environment, Business) to post in class announcements.
3. **Copy-Paste WhatsApp Broadcast Message:**
   ```text
   ⚡ KNUST / Ayigya Residents: Ever had broken pipes, electrical faults, or lock issues in your room and struggled to get a good repairer? 🚰💡

   Help our final year project build CraftMatch to connect students with verified local artisans in 2 mins!

   Takes only 90 seconds to fill. Stand a chance to win GH₵ 100 Mobile Money + GH₵ 20 off your first repair voucher! 🎁👇
   👉 [INSERT YOUR TALLY LINK HERE]
   ```

### B. Field Walk Playbook for Artisans in Ayigya & Suame (Days 3 & 5)
Equip 2 team members with fully charged smartphones with the Tally form open. Target roadside workshops along Ayigya commercial strip, Bomso, and Kotei.

> **Twi Oral Interview Script (Relatable & Respectful):**  
> *"Agoo, Agya/Master! Me din de [Your Name]. Yɛyɛ engineering students wɔ KNUST. Yɛre-develop mobile app bi a ɛbɛboa ma artisans nya adwuma ntɛm fi campus hostels ne fiefoɔ hɔ, a obiara rentumi nwie adwuma na wamfa sika amma wo. Yɛpɛ sɛ yɛbisa wo nsɛm kakra bi a ɛrennye 2 minutes. Yɛwie pɛ yɛbɛma wo GH₵ 10 airtime wɔ wo MoMo so ntɛm ara."*

---

## 6. Data Cleaning, Fraud Detection & Analysis

| Verification Step | Risk Detected | Action to Take |
|---|---|---|
| **Duplicate Phone Numbers** | Users submitting multiple entries to game the GH₵ 100 raffle. | Deduplicate in Excel/CSV by unique phone number; keep only the first valid entry. |
| **Speeders (<45 Seconds)** | Users clicking random radio buttons without reading. | Filter out records where completion time is under 45 seconds. |
| **Straight-Liners** | Answering "Option A" across every single question. | Flag as invalid response and discard from statistical tables. |

### How to Map Results Directly into the Dissertation
*   **Chapter 1 (Problem Statement):** Cite % of students experiencing pricing inflation and service delays.
*   **Chapter 3 (System Analysis):** Insert charts on baseline search channels and trust deficits as empirical proof for the 20% escrow model.
*   **Chapter 4 (Usability Testing):** Present Likert scale acceptance data for Ghana Card verification and 1-tap extra charges.
*   **Appendix C (Research Instrument):** Attach this finalized questionnaire catalog as formal academic documentation.
