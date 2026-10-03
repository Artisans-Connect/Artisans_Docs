# CraftMatch Ghana: Business Launch Roadmap

**Purpose.** Commercialise the already-built CraftMatch product into a trusted, repeatable home-services marketplace in Ghana. This is an operating plan, not a promise of legal compliance; confirm the legal, tax, insurance, and payment details with qualified Ghanaian advisers before launch.

**Planning horizon:** August 2026–July 2027  
**Recommended beachhead:** Kumasi, beginning with KNUST campus and adjacent surrounding zones (for example, Ayigya–Kotei–Gaza–Bomso–Kentinkrono–Weweso after field interviews validate it).  
**Initial categories:** plumbing, electrical and carpentry/handyman repairs. These are urgent, repeatable, easy to describe, and already represented in the app. Do not add categories until the initial three meet their service-quality gates.

> **Launch-control update (14 August 2026):** Read [GHANA_LAUNCH_READINESS_AUDIT.md](./GHANA_LAUNCH_READINESS_AUDIT.md) before approving spend or public launch. It identifies payment/escrow/wallet functionality, data protection, safety operations, and supply liquidity as hard gates. A controlled Flutter pilot may proceed only under its “Do not launch publicly until” checklist; a public funds-holding or payout launch must wait for written PSP and Ghana-counsel approval.

## Product reality: launch the Flutter product that is built

CraftMatch is **not pre-product**. The **Flutter app in `artisansApp_frontend` is the launch product**. Expo is a separate migration effort and is out of scope for this business-launch roadmap. The Flutter application already contains:

- a customer/worker mobile and web app with authentication, discovery, map-based artisan search, job-posting wizard, direct requests, applications/quotes, booking states, live tracking, chat, ratings, receipts, location, notifications, media storage and cache/offline support;
- an Express/Supabase backend with matching/dispatch, atomic job acceptance, lifecycle handling, worker availability and location, notifications, reviews, chat and smart search; and
- a separate verification and administration portal with multi-step artisan applications, Ghana Card/document uploads, references, review decisions, account controls, a service catalogue, support and release links.

The roadmap therefore uses the Flutter app in the waitlist and pilot immediately. Work does **not** pause while the team conducts research. The build work is a parallel release-hardening track, restricted to the gaps that could break a real customer journey.

| Ready to commercialise now | Must be closed before an open public launch | Can follow after beta |
|---|---|---|
| Onboarding, client job requests, worker quotes/applications, matching, chat, live tracking, verification portal, reviews, receipts, support, admin operations | End-to-end device tests; payment integration; cancellation/replacement/recovery flow; offline/poor-network behaviour; Ghana-specific terms; real-data check of every beta journey | Broader categories/cities, automated guarantees, advanced earnings/payout features, large-scale growth automation |

**Evidence from the current quality checks:** the backend test suite passes (28/28) and the verification portal type-checks and production-builds. Flutter has an established test suite covering the client booking flow, job posting, ratings, worker mapping/navigation, notifications, maps, legal acceptance and errors. The launch gate is a physical-device run of these real Flutter flows against the production-like backend—not completion of the Expo migration.

## 1. The business we are building

CraftMatch should not position itself as a list of artisans. Ghana already has directories and verified-artisan platforms. Its initial promise should be:

> **A verified professional, a clear quote, and accountable completion for your home repair.**

The first operating model is a **managed marketplace**:

1. Customers request a job through a simple mobile-first form or WhatsApp-assisted flow.
2. CraftMatch matches one of a small, verified local pool and actively monitors the booking.
3. The artisan visits, the customer approves a written quote, and payment is processed through a licensed partner.
4. CraftMatch collects proof of completion, a rating, and handles issues quickly.

This is intentionally more hands-on than an open marketplace. Trust, completion, and response time are the scarce assets at launch. Automation comes after the playbook works manually.

### Customer and artisan value proposition

| Customer | Verified artisan |
|---|---|
| Known identity, photo and references | A steady, qualified lead—not a random broadcast |
| Appointment window and job updates | Clear job description, location and payment rules |
| Quote approval before work begins | Help resolving bad customers or scope disputes |
| Completion proof, support and a fair remedy path | Reputation that compounds into more work |

## 2. What comparable marketplaces teach us

### The Uber lesson to copy—and the one to avoid

Uber’s core marketplace lesson is not the ride-hailing product. It is **local liquidity**: acquire supply before stimulating demand, operate a small geography, and only market hard when a customer can reliably be served. Its surge experiment showed that changing provider earnings increased active supply and reduced unfulfilled requests; the transferable principle is to use targeted, transparent artisan incentives when demand exceeds capacity, not blanket discounts. Uber also illustrates the cost of treating regulation and safety as afterthoughts.

For CraftMatch, this means:

- recruit and validate artisans first;
- launch zone by zone, not “nationwide”; 
- use a service guarantee and rapid human escalation, rather than dynamic pricing;
- never advertise an availability promise that operations cannot meet.

### Ghana-specific market read

HandyConnect and regional platforms compete around trusted local artisans. CraftMatch must win through **reliable execution in a defined area (Kumasi, starting with KNUST campus and surrounding student/residential areas)**, not through generic claims such as “find an artisan.”

This also makes WhatsApp a launch channel, not a side channel: it lowers learning friction, lets the team coach customers and artisans through their first job, and provides a fallback when app connectivity or usability becomes a problem. The app remains the system of record.

## 3. Sequenced roadmap and decision gates

### Phase 0 — Activate the product and close launch-critical gaps (Weeks 1–4)

**Objective:** put the existing app, verification portal and admin workflow into a controlled real-world launch loop while completing commercial, safety, payment and release-critical work.

| Workstream | Deliverable | Exit gate |
|---|---|---|
| In-product discovery | Put the waitlist and pilot-invite form live on the existing web/app entry points; interview the first 20 prospects while observing their actual signup/request behaviour. | At least 20 prospects report a recent relevant job and agree to a follow-up/pilot invite. |
| Supply activation | Use the existing verification portal to map 60 prospects, process 30 applications and recruit 15 conditional candidates per priority trade. | 30 viable prospects, including 10 per initial trade. |
| Incorporation and finance | Incorporate the entity, obtain tax registration/TIN, business bank account, bookkeeping chart, founder agreements and a monthly close process. | Entity and bank account live; every cedi of platform and customer money has an owner and ledger treatment. |
| Privacy and safety | Appoint a data-protection lead; create a Ghana-specific privacy notice, consent/retention schedule, access controls, incident process, worker verification SOP, complaints SOP and safeguarding rules. | Legal/privacy review complete before waitlist collection and ID capture. |
| Payments | Select a Bank of Ghana-approved PSP/EMI or its authorised aggregator; obtain written confirmation of the proposed flow. | Signed integration/merchant agreement. No customer-fund holding or “escrow” claims before this is confirmed. |
| Flutter release hardening | Test the existing Flutter app’s real path on physical Android devices: sign-up → request → quote → acceptance → chat/live tracking → completion → receipt/review, plus denied permissions, bad network, cancellation and recovery. | No blocker on the pilot’s three-category journey; a named owner and due date for each deferred issue. |
| Measurement | Connect the existing product events and admin records to one dashboard: lead source, waitlist segment, verified supply, requests, match rate, quote rate, completion, cancellation, GMV, take rate, refunds/remedies, repeat rate and contribution margin. | Daily pilot dashboard is reviewed by an assigned operations owner. |

**Founder decision at Week 4:** admit the first live cohort if the device-tested journey works, payment and support fallbacks are ready, and supply is available in one zone. If a category fails, remove that category from beta—do not hold back the whole product or start a rebuild.

### Phase 1 — Build the supply and waitlist (Weeks 5–8)

**Objective:** create a credible, opted-in launch cohort without making a false “coming soon” promise.

#### Supply: recruit before customer acquisition

Recruit through trade associations, materials shops, referrals, apprenticeship networks, churches/mosques, and direct neighbourhood outreach. Onboard only artisans who pass the process:

1. Ghana Card/identity and live selfie check; capture only the minimum necessary data.
2. Address, two references, trade evidence/portfolio and skills interview.
3. In-person or video practical assessment for the relevant trade.
4. Code of conduct, pricing/quote rules, safety rules, cancellation policy and service-area agreement.
5. A supervised first job before “Verified” status.

Start with **30 active, verified artisans** (10 per trade) plus a standby cohort. Fewer dependable artisans are better than a large, unreliable directory.

#### Waitlist: an early-access programme that leads into the app, not a vanity list

Create a lightweight landing page plus WhatsApp entry point, linked to the existing **Flutter app** and verification portal. Ask only for: name, mobile/WhatsApp number, neighbourhood, whether they are a household/tenant/landlord/business, likely repair category, urgency, how they heard about CraftMatch, and consent to contact them. Do not collect Ghana Card or precise home address at waitlist stage.

**Offer:** “Founding Member early access: priority booking in the pilot zone, a launch credit after the first completed job, and a say in how the service is designed.” Do not promise a cash reward or a lifetime discount.

**Waitlist lifecycle:**

| Moment | Message/action | Goal |
|---|---|---|
| Immediately | Confirm signup, explain limited pilot areas, ask one diagnostic question. | Trust and segmentation |
| 48 hours | Short educational WhatsApp message: how verification, quotes and support work. | Product understanding |
| Weekly | One useful home-care tip or anonymised artisan story; one clear call to reply. | Keep consented leads warm |
| Pilot invitation | Invite only people within coverage and ask for a real job need. | Convert to a first request |
| After first job | 3-question rating, issue capture, referral invitation. | Learn and generate qualified demand |

Use a unique referral code, but reward only after the referred person completes a job. Track the source; do not buy a broad list of contacts or add people to WhatsApp groups without consent.

**Exit gate:** 250 consented waitlist members in the pilot zones, 60%+ reachable by WhatsApp/phone, and 50+ people who indicate a job likely within 60 days. These are planning targets, not proof of product-market fit.

### Phase 2 — Concierge closed beta (Weeks 9–16)

**Objective:** learn the full service loop with real jobs while protecting users.

Invite customers in weekly cohorts of 15–25 **into the existing Flutter app**. Keep each booking human-reviewed. Offer one customer path in the app and one assisted WhatsApp path that staff enter into the same system. Each beta user should complete the real Flutter flow, so the waitlist is also product onboarding and usability research.

**Operating playbook for every job**

1. Confirm scope, photos, location, budget band and desired time.
2. Send the best artisan; commit to an honest arrival window, never a fake instant match.
3. Require a written quote and customer approval before non-emergency work begins.
4. Collect payment through the approved provider according to the confirmed model; issue a receipt.
5. Capture before/after photos, completion confirmation and customer rating.
6. Contact the customer after 24–48 hours; resolve safety, quality, no-show and pricing incidents through a published matrix.

**Beta economics:** initially charge an artisan commission only after completed work (suggested test range: 8–12%), with no platform charge for the first job. Test a transparent customer booking/guarantee fee only once jobs reliably complete. Materials should be separately quoted and receipted; do not use platform money to finance materials in the pilot.

**Pilot service standards**

| Metric | Pilot threshold | Response if missed |
|---|---:|---|
| Artisan contact after match | 90% within 10 minutes | Pause demand for that category/zone; add standby supply |
| Arrival within agreed window | 85%+ | Diagnose location/scheduling; do not advertise tighter windows |
| Customer-approved quote before work | 100% | Freeze artisan from new work until corrected |
| Completed jobs | 80%+ of confirmed jobs | Review cancellation reasons weekly |
| Serious safety incident | 0 | Immediate suspension, customer care, evidence retention and escalation protocol |
| Customer satisfaction | 4.5/5 average with 70%+ response rate | Root-cause reviews, not rating manipulation |
| 30-day repeat/referral | 20%+ | Improve category/service, not paid acquisition first |

**Exit gate:** minimum 75 completed jobs, at least 85% completion, 4.5/5 customer rating, zero unresolved serious incident, and positive contribution margin before founder overhead on repeatable job types. If a metric fails, fix operations before widening the waitlist or geography.

### Phase 3 — Public launch in the beachhead (Months 5–7)

**Objective:** make the Kumasi/KNUST pilot zone repeatable, not merely visible.

Open access gradually by zone and category. Publish what “Verified” means, pricing/quote rules, response standards, an escalation contact, and the exact scope/limits of any workmanship remedy. Make the launch marketing prove the process rather than repeat slogans.

**Marketing mix**

- **Referral loop:** each completed job creates a personal referral link; credit is earned only after the referral completes.
- **Neighbourhood trust:** resident associations, property managers, estate agents, co-working spaces, schools, and facilities managers. These partners provide warm, local demand.
- **Artisan proof:** portrait/video case studies showing identity, trade, work quality and job process—with written consent.
- **Search and social:** location/category intent ads only after a zone has spare capacity; retarget waitlist contacts who opted in.
- **WhatsApp support:** business profile, templates, quick replies, and phone fallback. Never use unmanaged group chats as the customer record.
- **Local activation:** carefully selected community pop-ups or materials-shop partnerships, where bookings go into the same intake process.

**Budget rule:** spend no more than the expected first-job contribution margin on an acquisition channel until it proves a 90-day payback. Separate incentives for demand, supply, and referrals so their economics remain visible.

**Exit gate:** 200 completed jobs/month for two consecutive months, 85%+ completion, 25%+ 60-day repeat/referral, at least 1.5 jobs per active artisan per week, and an incident rate the team can resolve inside its published standard.

### Phase 4 — Expand deliberately (Months 8–12)

Expand one variable at a time:

1. A neighbouring Kumasi zone, **or**
2. A fourth category in the proven zones, **or**
3. A B2B/property-manager package.

Do not enter a new city (e.g., Accra or Takoradi) or nationwide coverage until the Kumasi/KNUST unit works for three consecutive months. Treat each new city as a new marketplace launch with its own supply mapping, pricing research, safety assessment and local partnerships.

## 4. Pricing, payments and unit economics

### Recommended initial payment & pricing design

Use a licensed PSP/EMI or authorised payment partner for MoMo/card/bank collection. CraftMatch should receive its marketplace commission under a documented split/settlement arrangement. Do **not** present the service as escrow, wallet, stored value, or money transfer unless the regulated partner and legal advice specifically support it.

For detailed pricing algorithms, spatial distance models, and V1–V5 roadmap, refer to **[Pricing Intelligence & Engine Specification](../architecture/pricing-intelligence-and-engine-specification.md)**.

For an early repair job:

| Item | Treatment |
|---|---|
| Diagnostic / call-out fee | Clearly shown before booking; resolved from category/subcategory base fee. |
| Labour | Artisan quote approved in-app/WhatsApp record before work. |
| Travel / Distance logistics | Mobilization fee (GH₵12 for first 2 km) + per-km rate (GH₵3.50/km) with road correction. |
| Materials | Itemised separately; customer receives receipts where possible. |
| Platform commission | **10% deducted from completed artisan labour payment only (0% commission on travel logistics or materials to prevent taxing artisan out-of-pocket costs).** |
| Customer protection fee | Introduce only after the remedy policy, payout logic and operations are tested. |
| Refund/remedy | Determined by a written policy, not an improvised negotiation. |

### Weekly business dashboard

Track by **zone, category and acquisition source**:

`Waitlist → reachable → request → matched → quote approved → completed → rated → repeat/referred`

Then calculate:

- **Match rate:** matched requests / valid requests
- **Completion rate:** completed jobs / confirmed bookings
- **GMV:** customer-paid labour + materials where CraftMatch processes them
- **Take rate:** CraftMatch revenue / GMV
- **Contribution margin:** revenue minus payment fees, refunds/remedies, incentives, support and variable verification costs
- **CAC:** channel spend / first completed customers from that channel
- **Payback:** CAC / contribution margin from that customer over 90 days

Never confuse waitlist size, app downloads, or gross job value with revenue or traction.

## 5. Risk register and launch controls

| Risk | Control before public launch |
|---|---|
| Bad workmanship, theft or personal-safety concern | Identity/reference checks, first-job supervision, code of conduct, incident line, documented suspension process, appropriate insurance advice. |
| Quote changes or materials disputes | Customer approval before work, photos, itemised materials, timestamps and clear remedy policy. |
| Supply shortage/no-shows | Bounded launch zones, standby roster, availability verification and controlled demand release. |
| Fraud or off-platform leakage | Do not punish honest customer/artisan contact; instead, create value through protection, receipts, future leads and fast support. Monitor abnormal patterns. |
| Mishandled Ghana Card, location or customer data | Data minimisation, role-based access, secure storage, retention/deletion schedule, breach process and staff training. |
| Payment/regulatory breach | Partner with a Bank of Ghana-approved provider; obtain written legal/partner confirmation of payment and settlement design. |
| Reputation damage from premature marketing | Make marketing claims match the actual pilot; pause acquisition if quality falls. |

## 6. Ghana compliance checklist

Complete and maintain this with professional advice:

- [ ] Incorporate and keep annual returns/financial statements current with the Office of the Registrar of Companies.
- [ ] Register for applicable tax obligations and obtain tailored advice on VAT, income tax, withholding and artisan treatment. Ghana’s VAT rules changed from 1 January 2026; do not rely on an old threshold or rate.
- [ ] Register CraftMatch as a data controller/processor with the Data Protection Commission; appoint/train the privacy supervisor and renew registration as required.
- [ ] Replace the generic US-style template terms and privacy policy in the repository with Ghana-specific, operational documents covering: roles, quote/contract formation, payments, cancellation, disputes, safety, liability/remedy, data processing, marketing consent, and contact details.
- [ ] Execute artisan marketplace agreements and customer terms; verify whether artisans are independent providers under the intended arrangement and get employment/tax advice.
- [ ] Use only an approved PSP/EMI/authorised arrangement for collection, settlement or payment aggregation; retain the partner’s written approval of the flow.
- [ ] Obtain advice on public liability/professional indemnity and any trade-specific licences or standards for electricians and other regulated work.
- [ ] Create a complaints register, incident process and quarterly compliance review.

## 7. People and weekly operating rhythm

At pilot stage, assign named people even if one founder wears several hats:

| Responsibility | Weekly accountability |
|---|---|
| General manager/founder | Pilot P&L, gates, partnerships, risk decisions |
| Supply & quality lead | Recruitment funnel, verification, artisan scorecards, audits |
| Customer operations lead | Request intake, matching, support, incident recovery |
| Growth lead | Waitlist, lifecycle messaging, channel measurement, referrals |
| Product/data lead | Funnel, reliability fixes, consent/data quality, release decisions |

**Monday:** dashboard and incident review; set capacity for the week.  
**Wednesday:** sample 5 active jobs; contact both sides.  
**Friday:** quality review by artisan/category; approve, coach or suspend; decide whether the next waitlist cohort is invited.

## 8. First 30 days: immediate action list

1. Name the beachhead customer segment and draw a provisional three-zone map.
2. Prepare the 40-interview script and recruit interviewees; do not lead with the app.
3. Set up one waitlist landing page, consent wording, CRM sheet and WhatsApp Business account.
4. Design the artisan verification checklist and run it with five real candidates.
5. Speak with two licensed payment providers/aggregators and a Ghanaian lawyer/accountant; map money flow on one page.
6. Rewrite the privacy notice, terms, artisan agreement, quote approval, cancellation, safety and remedy policies before public collection or marketing.
7. Run 10 fully manual “dry-run” bookings with friendly testers, including cancellation and dispute scenarios.
8. Set the dashboard and a weekly decision meeting; only then start waitlist acquisition.

## Research basis and sources

- [Ghana Data Protection Commission — guidance for organisations](https://dataprotection.org.gh/for-organisations/) says organisations processing personal data must register, renew every two years, appoint/train a supervisor and publish a privacy policy.
- [Bank of Ghana — licence categories](https://www.bog.gov.gh/fintech-innovation/licence-categories/) defines payment aggregation and the activities permitted for payment-service providers; [its current approved-provider notice](https://www.bog.gov.gh/news/list-of-approved-electronic-money-issuers-and-payment-service-providers/) is the appropriate starting point for partner due diligence.
- [Ghana Revenue Authority VAT notice](https://gra.gov.gh/news/portfolio/notice-to-all-vat-registered-taxpayers/) documents the VAT changes effective 1 January 2026. Obtain advice for CraftMatch’s particular services.
- [Office of the Registrar of Companies notice](https://orc.gov.gh/final-reminder-no-extension-beyond-30th-june-2026/) confirms ongoing annual-return and financial-statement compliance expectations.
- [HandyConnect](https://www.handyconnect.co/) illustrates the local competitive emphasis on payment protection, verified professionals, a workmanship guarantee and Accra-first density; [Yellow Helmet](https://www.yellowhelmet.app/), [Nsaboa](https://nsaboa.com/about), and [Adwumawura](https://www.adwumawura.com/) illustrate the existing verified-artisan and direct-contact alternatives.
- [Uber’s marketplace-optimisation research](https://arxiv.org/abs/2407.19078) and the historical account of its supply response to price incentives in [Time](https://time.com/3633469/uber-surge-pricing/) inform the liquidity-first lesson; CraftMatch should apply it through service capacity and transparent incentives rather than surge pricing.
