# CraftMatch Ghana Launch Readiness, Market Entry & Failure-Risk Intelligence Audit

**Assessment date:** 14 August 2026  
**Scope:** The Flutter app in `artisansApp_frontend`, the Express/Supabase backend, and the verification portal. Expo is not the launch product and is excluded.  
**Method:** repository documents and implementation review; current primary-source Ghana research; competitor/marketplace comparison. “Verified” means supported by a source or observed in the repository. “Inference” is an evidence-based judgement. “Unknown” needs direct validation.

## Executive verdict

**Launch a paid, public marketplace now? No.**  
**Launch a tightly controlled, non-escrow operational pilot after the gates below? Yes.**

CraftMatch has a credible product foundation: the real Flutter client/worker experience, matching, verification portal, live tracking, chat, completion approval, reviews, receipts, and an Express/Supabase coordination layer are already built. This is a meaningful advantage.

The business is nevertheless **not ready for public money movement**. It currently combines marketplace features with code and copy for deposits “held in escrow”, payout, a wallet top-up endpoint, and worker MoMo payout details marked `is_verified: true` in test mode. In Ghana, payment aggregation, merchant aggregation, mobile payment apps and electronic money sit within Bank of Ghana’s regulated framework. The team cannot self-declare that provider checkout makes the proposed custody/settlement model compliant. [BoG licence categories](https://www.bog.gov.gh/fintech-innovation/licence-categories/) and [current licensing notice](https://www.bog.gov.gh/notice/licensing-and-authorisation-of-payment-service-providers/) are clear reasons to obtain written provider and Ghana-counsel confirmation first.

The second likely launch killer is not code: it is **two-sided liquidity plus trust**. A customer will only use an unfamiliar app for a stranger entering a home if the right artisan arrives, agrees a clear price, can be reached when something goes wrong, and CraftMatch visibly resolves failure. A large app feature set does not create that operating system.

**Recommended initial business:** a managed, Kumasi-only repair pilot centred on KNUST and the adjacent validated zones in the current business roadmap, for properties, landlords and property managers. Start with 20–30 vetted artisans across plumbing, electrical fault repair, and handyman/carpentry. Use the Flutter app as the system of record; use a staffed WhatsApp/phone concierge as support and fallback. Collect no marketplace-held funds until the licensed payment design is approved. Start with quote approval and direct customer-to-artisan payment evidence or a provider-approved merchant collection flow.

## 1. What has actually been built

### Product and users — verified repository facts

| Area | What exists | Launch implication |
|---|---|---|
| Customer app | Flutter Android/iOS/PWA client flow: OTP sign-in, artisan discovery/map, job wizard/direct request, applications/quotes, tracking, chat, completion approval, rating, receipt/history. | The app is sufficient for an invite-only pilot; do not rebuild it first. |
| Worker app | Skills/profile, availability, location, requests/applications, active-job stages, completion evidence/materials, history, earnings and reviews. | Supply-side workflow is unusually complete, but worker training and real-device testing are still required. |
| Marketplace coordination | Express/TypeScript, Supabase Postgres/RLS/Realtime/Storage, FCM, Haversine matching, dispatch rounds, atomic acceptance, notifications, ratings, scheduled jobs, cancellations and negotiations. | Architecture supports controlled dispatch; production observability and runbooks must prove it works under poor connectivity. |
| Verification | Separate portal collects personal details, Ghana Card images, selfies, certificates, portfolios and references; admins review and audit decisions. | This is a trust asset but creates high-risk identity-data processing. It is not proof that a worker is skilled, safe, insured or licensed. |
| Payments | Paystack checkout/verification/webhook code, payments/escrow/ledger/payout/wallet schema and routes, pricing/settlement/negotiation flows. | This is the highest regulatory, accounting and fraud-risk surface. Existing code is **not** evidence that production settlement is safe or permitted. |

### Intended problem and buyer

The product solves the difficulty of finding a dependable artisan, agreeing scope/price, coordinating arrival, and resolving poor work. End users are households/tenants, landlords/property managers and small businesses; artisans are the supply side. The likely payer is the customer; the platform intends to retain a take rate/fees and may charge a booking deposit. This model is inferred from the payment plan and settlement code, not a documented approved pricing policy.

The best initial economic buyer is **not the broad consumer market**. It is a small set of digitally reachable property managers, landlords, serviced-apartment operators, offices, clinics and schools with repeat maintenance jobs. They have a recurring pain, can pay for dependable response/records, and create clustered demand. Individual households are a useful second cohort, but are price-sensitive and already use family, caretakers, local shops, church/community referrals and WhatsApp.

### Critical workflow and trust asks

`Customer request → matching/quote → selection → arrival/tracking → work → completion approval → rating/receipt → support/remedy.`

Trust is required at identity verification, access to a home, location tracking, quote/payment approval, completion evidence, dispute handling and payment/payout. Every one of these must have a human operating owner in the pilot.

### Data and dependencies

Observed data includes name, phone, email, profile/role, addresses/coordinates, job descriptions/photos, chat, worker location, reviews, payment/payout data, Ghana Card/document images/selfies/references, device push tokens and audit records. Dependencies include Supabase Auth/Postgres/Storage/Realtime, Firebase Messaging, Google Maps/Mapbox, Paystack, hosted web/PWA deployment and deep links. The architecture uses cloud and third-party processing, so vendor contracts, processor roles, data locations, retention and incident response require a real privacy assessment.

### Documentation contradictions and gaps

1. Documentation calls the Flutter product “implemented,” yet its manual lifecycle plan itself lists release-blocking states to test. “Built” is not “proven on Ghanaian devices and payment rails.”
2. Payment documentation correctly warns that Paystack/Moolre should not automatically be treated as independent escrow, but code/callback copy says a deposit is “securely placed in escrow.” Remove that claim until written approval and legal design exist.
3. Payment schema uses `numeric(10,2)` while provider APIs use minor units; the plan says never use floating point, but Flutter service APIs use `double`. Financial authoritative amounts must be integer pesewas server-side.
4. `worker_payout_details` allows a client to view payout status via a policy effectively using `true`, and the API marks a worker’s payout detail verified by default in test mode. Both are public-launch blockers.
5. The documentation does not provide a signed provider agreement, payment-flow legal opinion, insurance plan, physical verification SOP, privacy DPIA/retention schedule, incident SLA, accounting policy, production monitoring evidence, or completed device test runs.

## 2. Ghana market reality and beachhead

### What behaviour must change

Customers already source artisans through personal referral, caretakers, building security, materials shops, local WhatsApp/Facebook groups and direct calls. CraftMatch is asking them to: create an account, describe a job, allow a platform to match a stranger, accept a quote/payment path, and contact the platform rather than rely only on personal relationships. The app wins only if it produces a visibly safer/faster/more accountable result, not because search is digital.

Ghana has strong mobile-money potential: World Bank data reports **75.7% of adults 15+ with a mobile-money account in 2024**. Yet mobile access is not equivalent to app adoption: GSMA reports 99% 4G coverage but a 62% mobile-internet usage gap, with 13.1m unique users currently. Therefore build Android-first and retain WhatsApp/phone support; do not assume a PWA-only or self-service flow reaches the market. [World Bank Findex indicator](https://genderdata.worldbank.org/en/indicator/mobileaccount-t-d), [GSMA Ghana report](https://www.gsma.com/newsroom/press-release/new-gsma-report-launches-at-digital-africa-summit-ghana-revealing-digital-transformation-could-add-20-billion-to-the-country/).

Supply is predominantly informal: GSS reported 87.0% informal-sector employment in 2023 Q3, 57.8% self-employment, and 68.5% vulnerable employment. That supports the value of lead quality and reputation, but makes credential, availability, tax, payout and service standardisation harder than a conventional employer model. [GSS productivity statistics](https://statsghana.gov.gh/gssmain/fileUpload/pressrelease/Productivity%20Statistics%20Report_Final_28th%20February%2C%202025.pdf).

### Competitive truth

The market is not empty. HandyConnect markets verified professionals, payment protection/workmanship guarantee and Accra-first density. Yellow Helmet and Nsaboa market verified artisans; Adwumawura promotes direct contact and no platform fee. These are not proof of their traction, but they mean “verified artisan marketplace” is not a differentiator. CraftMatch must show reliable dispatch, proof of work, accountable support and repeatable property maintenance. [HandyConnect](https://www.handyconnect.co/), [Yellow Helmet](https://www.yellowhelmet.app/), [Nsaboa](https://nsaboa.com/about), [Adwumawura](https://www.adwumawura.com/).

### Realistic beachhead

**Recommended:** 5–10 property managers/landlords/hostels/serviced-apartment operators in the KNUST-adjacent cluster named in the business roadmap, plus selected household referrals in those properties. Start with emergency-ish but bounded jobs: leaks, electrical faults, lock/door/carpentry repairs. Explicitly exclude high-voltage, structural, gas, major construction, roof-at-height and work requiring specialist statutory approval until specialist checks/insurance are in place.

**Why not all Kumasi, Accra and Takoradi simultaneously?** Service marketplaces fail when an advertised customer cannot be served. A KNUST-adjacent cluster lets the team test density, arrival reliability, field auditing and referral behaviour before expanding to the rest of Kumasi. Re-run supply/demand research before each added zone or city.

## 3. Launch failure map

| Failure mode | Severity | What triggers it | Evidence / conclusion | Required action |
|---|---:|---|---|---|
| Unlicensed payment/custody activity | Critical | Holding client deposits, wallet top-ups, release/refund decisions, merchant/worker payouts | BoG regulates payment aggregation/merchant aggregation/mobile payment apps. Code implements all of these concepts. Applicability of the exact model needs counsel/provider confirmation. | Freeze public deposits, wallet and payouts; obtain written PSP structure and legal memo. |
| Customer injury, loss or poor work | Critical | Stranger enters premises; defective electrical/plumbing work; theft allegation | Product centrally selects/verifies worker, tracks location and promises trust. | Exclusions, field verification, incident line, insurance advice, evidence/SOP and response clock. |
| Supply does not show / no suitable worker | Critical | Wide coverage, stale location, artisan overbooking | Matching only works with active, reliable supply. | Demand caps, standby roster, daily availability call, zone/category gates. |
| Price/materials dispute | High | Variable scope after visit | Existing extra-charge/negotiation flows acknowledge this is likely. | Mandatory written quote, photo/evidence, customer approval, separate materials receipt, dispute decision table. |
| Identity/privacy breach | Critical | Ghana Card, selfie, location, chat and payment data compromised or over-collected | DPC requires registration and security safeguards for processors/controllers. | Register; DPIA; least access; private storage; retention/delete policy; breach runbook; pentest. |
| Fraudulent payout/account takeover | Critical | Changed MoMo account, fake completion, webhook replay, stolen OTP | Existing code has test-mode verification and payment surfaces. | Verified recipient ownership, cooling-off, step-up auth, webhook raw-body verification, maker-checker approval, daily reconciliation. |
| PWA/deep-link/notification failure | High | Checkout return, weak data, Android device variance, FCM delay | Current workflow depends on hosted checkout, tracking and notifications. | Native Android pilot; pending-state polling; SMS/WhatsApp fallback; no action relies only on a push. |
| Unit economics collapse | High | Low job value plus 1.95% collection fee, GHS 1 MoMo payout, support/verification and acquisition spend | Current Paystack price supports these variable-cost facts. | B2B repeat segment, minimum fee/job, batch/weekly payouts only when safe, channel-level CAC caps. |
| Regulatory/consumer claim breach | High | “Escrow”, “guarantee”, deceptive pricing, automatic marketing | BoG transparency draft/Guidelines require disclosure and recourse for PSPs; consumer claims create legal/reputation exposure. | Plain-language terms and only factual claims; documented remedy, fee and cancellation policy. |
| Unregistered / poor corporate and tax posture | High | Trading without proper entity, annual returns/tax treatment | ORC maintains annual-return obligations; VAT rules changed 1 Jan 2026. | Confirm entity, tax/TIN, invoices, annual returns, platform/worker tax and VAT analysis. |

## 4. Regulatory and legal determination matrix

This is a risk-screen, **not legal advice**. Costs and time are “unknown—obtain quotation/confirmation” where an official current fee/time was not found. Do not use silence as exemption.

| Topic / regulator | Trigger and current assessment | Action before paid public launch | Confidence |
|---|---|---|---:|
| Company / ORC | Operating as a company/business. Annual returns remain required under Companies Act 2019; non-compliance may lead to penalties/strike-off. | Incorporate/confirm existing entity, beneficial ownership, tax account, board authority, annual-return calendar. [ORC notice](https://orc.gov.gh/orc-extends-annual-returns-filing-deadline-to-june-30-2026/) | High |
| GIPC foreign participation | Non-Ghanaian ownership/investment. GIPC lists US$200k joint venture (Ghanaian partner ≥10%), US$500k wholly foreign-owned, US$1m general trading requirements, subject to eligibility. | Ask Ghana counsel whether software marketplace is “trading” and whether ownership/structure triggers registration/capital. [GIPC](https://gipc.gov.gh/minimum-equity-requirements/) | High on published thresholds; medium on applicability |
| Payments / BoG | Any collecting, holding, settling, aggregating funds; wallet; merchant or worker payouts. The current code is exactly in this risk zone. | Ask BoG/selected licensed PSP and counsel to map every flow. Either operate solely as the PSP’s merchant under written terms, or pursue required authorisation. Do not call it escrow. [BoG categories](https://www.bog.gov.gh/fintech-innovation/licence-categories/) | High that this needs determination |
| AML/KYC | If CraftMatch becomes payment intermediary or sends payouts; fraud/financial crime risk increases. | PSP/counsel must specify who performs KYC/AML, monitoring, reporting, limits and record retention. | Medium |
| Data protection / DPC | All app, location, ID, selfie, references and payment processing. DPC says controllers/processors must register, appoint/train a supervisor, publish policy and renew every two years. | Register before collecting pilot personal data; DPIA; processor agreements; rights/access and deletion process. [DPC](https://dataprotection.org.gh/for-organisations/) | High |
| Ghana Card / NIA | If using Ghana Card beyond visual document collection or asserting government verification. NIA says institutional verification access requires technical setup and contract. | Do not market “Ghana Card verified” as NIA-verified unless contracted. Use “ID reviewed by CraftMatch” until then. [NIA](https://nia.gov.gh/service/verification-services/) | High |
| Cybersecurity / CSA | General cyber risk; CII obligations only if designated. | Treat CII designation as unlikely at pilot, but implement security controls; ask counsel/CSA if payment role changes. [CSA](https://www.csa.gov.gh/resources.php) | Medium |
| Tax / GRA | Company revenue, invoices, commission, contractors/workers and possibly VAT. GRA states goods threshold GHS750k and a 20% effective VAT rate for registered taxpayers from Jan 2026; service treatment must be confirmed. | Obtain accountant memo before charging: taxable supply, commission vs gross GMV, withholding, worker tax classification, VAT threshold/rate. [GRA](https://gra.gov.gh/news/portfolio/notice-to-all-vat-registered-taxpayers/) | Medium |
| Consumer/advertising | Pricing, cancellation, remedy, promotions, guarantees and data marketing. | Publish price disclosure, cancellation, complaints and remedy rules; avoid “insured,” “escrow,” “guaranteed,” “licensed,” or “verified” claims not supported by operations. | Medium |
| Employment / safety | If CraftMatch controls hours, price, equipment and discipline like an employer; occupational injury risk. | Have counsel review worker agreement/independence. Require appropriate licences/competence for regulated/high-risk work; seek insurance advice. | Medium |
| Telecom/SMS | Business SIM, OTP/SMS/WhatsApp and phone numbers. NCA business SIM process includes company due diligence and Ghana Card link to listed director. | Obtain business SIM/WhatsApp Business; use consented marketing and transactional messaging. [NCA](https://nca.org.gh/registration-process-2/) | High |

## 5. Technical deployment killers and exact changes

| Priority | Ghana-specific issue | Why it can fail | Required mitigation |
|---:|---|---|---|
| Critical | Funds code goes live before legal/provider approval | Code includes wallet top-up, escrow balances, payout and callback claims. A provider payment success does not itself authorise custody. | Feature-flag all wallet/escrow/payout UI/routes; provider sandbox + legal approval + reconciled pilot first. |
| Critical | Payout data marked verified in test mode | Enables wrong-recipient payout/fraud. | Remove default verification; encrypted/least-privilege details; provider ownership validation; manual maker-checker; 24–48h change hold. |
| Critical | Identity documents in cloud storage | Ghana Card/selfie compromise is irreparable and destroys trust. | Private bucket, signed URLs, admin MFA, role audits, malware scanning, retention/deletion, download watermark/logging, DPIA. |
| High | Network, callback and push unreliability | Mobile data outages and app background limits will break checkout returns, tracking and FCM. | Backend is source of truth; verify server-to-server; idempotency; pending screens with retry/poll; WhatsApp/SMS/call fallback. |
| High | Android diversity/data cost | Low-end devices, storage pressure and high data costs punish heavy maps/media/realtime. | Android first; compressed uploads; optional media; map fallback to landmark/address; avoid continuous tracking outside active job. |
| High | Location accuracy and safety | GPS/address ambiguity can cause no-shows and unsafe contact. | Landmark + digital address + call confirmation; only share exact address after match; clear tracking consent and active-job-only lifecycle. |
| High | Monetary precision/reconciliation | Numeric/double amounts and duplicate events create financial loss. | Integer pesewas in backend ledger; atomic transactions; raw-body webhook HMAC; idempotency per operation; daily provider-to-ledger reconciliation. |
| Medium | SMS/OTP delivery and phone formats | OTP is the account gate; SIM changes/common shared devices raise takeover risk. | Normalise +233; resend/rate limits; support recovery; step-up auth before payout/account changes. |
| Medium | PWA as a primary operating surface | PWA is useful for discovery but weaker than native for background location/push/checkouts. | Native Android as beta primary; PWA read/request companion only until tested. |
| Medium | No production observability evidence | A live marketplace needs to see match failure, payment pending, push failures, crashes and support trends. | Error monitoring, uptime/health check, structured logs, alerting, backup/restore test and on-call owner. |

## 6. What the team is probably getting wrong

### Things probably wrong or unproven

- **“Verification creates trust.”** It only creates a claim. A Ghana Card upload and references do not establish workmanship, integrity, current availability or safe conduct. Field probation and first-job QA do.
- **“Escrow protects everybody.”** It can create a regulated custody, accounting and dispute burden. Until approved, it may increase legal and customer risk rather than reduce it.
- **“More categories mean more demand.”** They dilute supply density and make quality control impossible. Start with three repair categories.
- **“A waitlist equals demand.”** It is only opted-in contact data. A paid, completed job from a target property is evidence.
- **“The matching algorithm is the moat.”** At launch, the moat is reliable supply operations, accountability and repeat B2B distribution.
- **“Customers will self-serve.”** Many will need a WhatsApp/phone guide for their first job. This is normal, not failure.

### Overengineering / stop building now

- Do not launch a cash wallet, top-ups, peer transfers, cash-out, stored-value loyalty points, automatic payouts, nationwide maps, AI matching enhancements, or more categories/cities.
- Do not promise a workmanship guarantee until liability cap, eligibility, inspection/remedy process, insurance and funding are defined.
- Do not spend on a custom USSD code. It is a later channel; Paystack lists GHS500–2,000 monthly plus GHS0.05/session for custom USSD, before the payment fee. [Paystack USSD](https://support.paystack.com/en/articles/4885122)

### Missing but non-negotiable

1. Written payment architecture approval from selected licensed PSP and Ghana counsel.
2. A one-page pricing/fee/cancellation/refund/remedy policy shown before quote/payment.
3. Incident command: one reachable Ghana phone line, escalation clocks, worker suspension and evidence process.
4. Field verification/probation and high-risk-work exclusions.
5. DPC registration, DPIA, data retention schedule and access controls.
6. Pilot ledger reconciliation and a financial close owner.
7. A real customer/worker pilot test log; not only code tests.

## 7. Minimum viable Ghana launch

| Version | Include | Intentionally exclude |
|---|---|---|
| **V0: controlled pilot** | Flutter Android app; three categories; one KNUST-adjacent cluster; verified/probation artisans; quote approval; chat/call; active-job location; completion photo; rating; human support; direct payment evidence or licensed-provider-approved simple merchant collection. | Public escrow, wallet/top-ups, automatic payout, loyalty, guarantees, national coverage, unbounded categories. |
| **V1: repeatable paid pilot** | Provider-approved deposit/settlement design; immutable integer ledger; manual maker-checker payout; reconciliation; dispute queue; receipts; B2B maintenance account; referral credit after completed job. | Cash-out, peer transfers, credit, insurance product, automatic dispute resolution. |
| **V2: scale** | New zones/cities after local liquidity; contract/property portals; scheduled maintenance; delegated payout automation only when controls prove out; analytics/CRM. | Expansion before unit economics and quality remain stable for three months. |

## 8. Economics and capital: scenarios, not forecasts

### Inputs that are known vs assumptions

- **Known:** Paystack lists 1.95% local Ghana card/MoMo/bank collection; GHS1 mobile-money transfer and GHS8 bank transfer; T+1 automatic settlement. [Paystack pricing](https://paystack.com/gh/pricing?localeUpdate=true), [transfers](https://support.paystack.com/en/articles/2132866).
- **Assumptions for planning:** average labour GMV/job GHS350; CraftMatch commission 12%; one MoMo payout/job; payment on full GMV; GHS8 variable support/verification amortisation per job; no paid guarantee. These must be replaced by pilot observations.

| Per completed job, GHS | Conservative: GMV 250 | Base: GMV 350 | Optimistic: GMV 500 |
|---|---:|---:|---:|
| 12% platform revenue | 30.00 | 42.00 | 60.00 |
| Collection fee at 1.95% | (4.88) | (6.83) | (9.75) |
| MoMo payout | (1.00) | (1.00) | (1.00) |
| Variable support/QA | (8.00) | (8.00) | (8.00) |
| Contribution before acquisition/fixed costs | **16.12** | **26.17** | **41.25** |

This is the uncomfortable conclusion: a low-value, one-off household job cannot support expensive paid acquisition or high-touch support. At the base case, a GHS100 CAC requires about four completed jobs to repay before fixed costs. The right solution is not to raise commission blindly; it is to secure repeat maintenance demand, enforce a minimum platform/service fee where the market accepts it, and control payout/support cost.

### Planning budget, GHS (USD shown only as `GHS ÷ current FX`, to avoid false precision)

Obtain written quotes. These are planning ranges for a 90-day Kumasi controlled pilot, not published market prices or regulatory fees.

| Cost | Low | Realistic | High | Notes |
|---|---:|---:|---:|---|
| Legal, incorporation, tax/payment/privacy opinions | 15,000 | 40,000 | 100,000 | Largest uncertainty: payment structure and ownership. |
| DPC/security/privacy work, DPIA, policies, basic test | 10,000 | 30,000 | 80,000 | Excludes serious incident costs. |
| Product release hardening, devices, test data | 10,000 | 30,000 | 70,000 | Existing product reduces this, but do not set it to zero. |
| Artisan recruitment/field verification/training | 15,000 | 45,000 | 100,000 | Includes travel, screening, first-job QA. |
| Pilot research/content/onboarding materials | 8,000 | 25,000 | 70,000 | No mass performance-marketing budget. |
| Insurance/contingency/initial remedy reserve | 20,000 | 60,000 | 150,000 | Requires broker/legal advice. |
| **One-time / pilot subtotal** | **78,000** | **230,000** | **570,000** | Does not include a payment-licence capital requirement. |

| Monthly recurring | Low | Realistic | High | Notes |
|---|---:|---:|---:|---|
| Operations/quality/support (2–4 people/contractors) | 18,000 | 45,000 | 100,000 | Do not treat founders as free forever. |
| Engineering/on-call/hosting/tools | 8,000 | 20,000 | 50,000 | Includes maps, messaging, monitoring contingencies. |
| Acquisition/partner activation | 10,000 | 35,000 | 100,000 | Spend only after each channel proves conversion. |
| Accounting/legal/compliance/admin | 5,000 | 15,000 | 40,000 | |
| Customer remedies/field travel contingency | 5,000 | 20,000 | 60,000 | |
| **Monthly subtotal** | **46,000** | **135,000** | **350,000** | Plus 1.95% collection and GHS1 payout variable costs. |

**Capital conclusion:** do not raise/pay for a full national launch. Secure at least **GHS250k–400k** to run a disciplined 90-day paid pilot with reserve, or do not activate complex payment settlement. A more realistic 6–9 month path to repeatability is **GHS900k–1.8m**, assuming a lean team and no self-licensing. These are planning assumptions, not an investment valuation.

## 9. Go-to-market, trust and partnerships

### Channel sequence

1. **Property managers/landlords/serviced apartments:** direct founder outreach with a free workflow audit and controlled response promise. They provide repeat work and concentrated zones.
2. **Artisan acquisition:** referrals from materials suppliers, trade networks and existing workers; the portal makes intake structured but field verification supplies credibility.
3. **Resident/tenant referrals:** only after 20+ successful local jobs generate proof.
4. **Local WhatsApp and community partnerships:** use opt-in, small groups and a human phone line; never spam lists.
5. **Paid social/search:** only once a zone has spare supply and a known conversion-to-completion rate.

### Essential trust mechanisms

- A real Ghana phone/WhatsApp support line during pilot hours; named escalation contact.
- Clear badge taxonomy: “ID reviewed,” “references checked,” “probation completed,” “top-rated”—not a single vague “verified.”
- Photo/name, before/after evidence, written quote, arrival window, job receipt and transparent cancellation rules.
- First-job QA call to both sides; public reviews only after job completion.
- Immediate worker suspension and customer contact after a safety allegation; no automatic public accusation.
- Institution/property-manager references and testimonials only with permission.

### Ecosystem map

| Stakeholder | Role | Priority |
|---|---|---|
| Bank of Ghana / licensed PSP or EMI | Determines lawful collection/settlement architecture | Required if money movement is activated |
| Ghanaian fintech/payments counsel + accountant | Payment, tax, worker status, invoices | Required |
| Data Protection Commission | Registration and privacy programme | Required |
| National Identification Authority | Institutional verification only if contracted | Strongly recommended for scaled ID assurance; not mandatory for visual review |
| MNOs / WhatsApp Business | OTP, support, customer communication | Strongly recommended |
| Insurance broker/insurer | Liability/remedy design | Strongly recommended |
| Property managers/materials shops/trade groups | Supply/demand distribution and trust | Strongly recommended |
| CSA / security tester | Security practices and testing | Useful; essential if risk changes |

## 10. Comparable lessons that transfer

| Comparable | Lesson | Direct implication |
|---|---|---|
| Uber | Local marketplace liquidity and supply incentives matter more than broad launch. | Grow by zone and time window; verify capacity before acquisition. Do not copy regulatory aggression or surge-price opacity. |
| Jumia | African marketplace expansion can burn capital; Jumia closed food delivery in Ghana and later narrowed operations/offerings in several markets to focus on economics. | Avoid “growth at all costs,” subsidised broad launch and adjacent categories before contribution margin. [Jumia 2022 results](https://s23.q4cdn.com/836376591/files/doc_presentation/2023/02/jmia-post-q4.22-ir-28.02-23.pdf) |
| M-KOPA | Mobile-money success relies on distribution, field operations and customer support—not merely an app. | Invest in local onboarding/operations and repeat partner channels. [GSMA case study](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2022/04/M-KOPA-Applying-the-pay-as-you-go-model-to-smartphones-in-Africa.pdf) |
| Local artisan competitors | “Verified” and “payment protected” are existing messages. | Differentiate by operational proof, not marketing words. |

We do not have enough reliable public evidence to conclude the funding, revenue, customer counts or failure causes of individual Ghanaian artisan competitors. Do not invent these metrics; obtain them through interviews, app-store history, customer calls and partner diligence.

## 11. Top risk register

| Risk | Probability | Impact | Severity | Early warning | Mitigation | Owner |
|---|---|---|---|---|---|---|
| Payment/custody non-compliance | Medium | Existential | Critical | PSP refuses intended flow; counsel cannot sign off | Freeze funds features; use approved model only | CEO + counsel |
| Safety/quality incident | Medium | Existential | Critical | Complaint, missed appointment, unverified reference | Probation, exclusions, response playbook, reserve | Ops lead |
| Low supply liquidity | High | High | Critical | Match rate <80%, late arrivals | Zone caps, standby roster, availability management | Supply lead |
| Data/ID breach | Medium | Existential | Critical | Broad admin access, public URLs, no deletion plan | DPC/DPIA, MFA, private storage, audit | Tech + privacy lead |
| Unit economics fail | High | High | Critical | CAC > 90-day contribution; low repeat | B2B beachhead, min fee, kill bad channels | CEO/finance |
| Payout fraud or accounting loss | Medium | High | High | Detail changes, duplicate events, unreconciled balance | Maker-checker, integer ledger, daily reconciliation | Finance + tech |
| Pricing/materials dispute | High | Medium | High | Extra-charge rate >15% | Quote/proof/approvals and category scope guides | Ops |
| Checkout / push / tracking failure | Medium | High | High | Pending payments, no-show, support contacts | Fallback workflows, device tests, monitoring | Tech |
| Weak adoption/trust | High | High | High | Waitlist but no completed requests | Partner-led first jobs and social proof | Growth/ops |
| Corporate/tax lapse | Medium | High | High | Entity/bank/invoice unclear | Accountant calendar and monthly close | Finance |

## 12. Do not launch publicly until

- [ ] A Ghanaian lawyer and selected BoG-approved PSP provide written confirmation of the exact payment/settlement model; all “escrow” and wallet claims are removed unless supported.
- [ ] Wallet top-up, automated payout and test-mode payout verification are disabled or fully redesigned, tested and approved.
- [ ] Entity, bank account, tax/accounting ownership and DPC registration/privacy programme are in place.
- [ ] Ghana-specific customer terms, worker agreement, pricing/quote/cancellation/refund/remedy/safety policies and plain-language consent are published.
- [ ] 20–30 artisans have completed identity/reference/trade/probation checks; unsafe/high-risk categories excluded.
- [ ] 30 real Flutter Android lifecycle runs pass, including weak network, cancellation, tracking, duplicate action and payment-pending scenarios.
- [ ] A staffed support line, incident protocol, worker suspension process, dispute owner and daily operating dashboard exist.
- [ ] 75 completed managed pilot jobs meet: ≥85% completion, ≥90% arrival within agreed window, ≥4.5/5 customer score, zero unresolved serious incident, and reconciled financial records.

## 13. Dependency graph and 90-day plan

```mermaid
flowchart LR
  A[Confirm corporate ownership & target segment] --> B[Payment/legal determination]
  A --> C[DPC privacy & security controls]
  B --> D[Approved provider configuration]
  C --> E[Safe verification & data operations]
  D --> F[Feature flags + reconciliation]
  E --> G[Artisan probation]
  F --> H[Device-tested Flutter pilot]
  G --> H
  H --> I[Managed paid jobs]
  I --> J{Quality & contribution gates}
  J -->|Pass| K[Limited public zone launch]
  J -->|Fail| H
```

### Days 1–30 — impact × urgency × dependency: highest first

1. **Stop/fence money movement**: feature-flag wallet, payout and escrow claims; map every cedi flow with counsel/PSP. *(Critical)*
2. **Choose the beachhead**: sign 5–10 property/landlord discovery partners; obtain 30 specific historical repair cases and 10 committed pilot requests. *(Critical)*
3. **Privacy/security baseline**: DPC application, DPIA, storage/access audit, delete test, MFA and incident owner. *(Critical)*
4. **Run Flutter field acceptance**: 10 internal multi-device job journeys and fix only blockers. *(Critical)*
5. **Build operations**: artisan rubric, exclusions, support scripts, quote/cancellation/remedy table, daily dashboard. *(Critical)*

### Days 31–60

1. Contract/provider sandbox test: collection, webhook, refund, payout-recipient validation, duplicate events and reconciliation. *(Critical dependency)*
2. Onboard/probation 20–30 artisans; audit first jobs. *(Critical)*
3. Release consented waitlist/partner invite landing page plus WhatsApp support; invite no more customers than supply can serve. *(High)*
4. Conduct 25–40 managed pilot jobs; publish no broad guarantee or paid-media campaign. *(High)*

### Days 61–90

1. Complete 75 managed jobs; review every cancellation, late arrival, dispute, payment exception and retention outcome. *(Critical)*
2. Decide payment V1 only if legal/provider/reconciliation gates pass; otherwise continue quote/direct-payment pilot and do not fake escrow. *(Critical)*
3. Start limited launch only in passing zone/category; test one B2B maintenance package and referral after completed jobs. *(High)*
4. Reforecast economics with actual GMV, contribution, CAC, repeat and support data. *(High)*

## 14. Readiness score and investment decision

| Dimension | Score / 100 | Why |
|---|---:|---|
| Product readiness | 72 | Rich Flutter/core workflows and portal exist; payment and field proof remain. |
| Market readiness | 40 | Clear problem but no evidenced beachhead demand or completed-job data. |
| Regulatory readiness | 20 | Payment/custody, tax, privacy and worker-status determinations unproven. |
| Technical readiness | 55 | Good architecture/tests, but no demonstrated production/security/field reliability. |
| Operational readiness | 25 | Product operations described, not yet proven with staff/SOPs. |
| Financial readiness | 25 | No real pricing, CAC, margin, reserve or reconciled pilot results. |
| Go-to-market readiness | 30 | Waitlist concept exists; targeted distribution/partner commitments do not. |
| Trust/adoption readiness | 35 | Verification/tracking are promising, but claims, support and remedy are not operationally proven. |
| **Overall launch readiness** | **40 / 100** | **Eligible for controlled pre-paid/non-custodial pilot after blockers; not eligible for public paid launch.** |

### Direct answers

1. **Launch in Ghana?** Yes, because the problem, mobile-money base and informal supply make a managed trust marketplace plausible.
2. **Launch now?** Only as a carefully fenced operational pilot; no public payment custody/wallet/payout launch.
3. **Biggest killer?** Treating the payment/escrow model as a feature rather than a regulated operating system.
4. **Biggest misunderstanding?** Assuming a technically complete app creates marketplace trust and liquidity.
5. **Biggest product change?** Replace vague “verified/escrow” promises with auditable worker status, quote approval, support and provider-approved payment states.
6. **Biggest model change?** Begin B2B/property maintenance-led, not mass consumer acquisition.
7. **Biggest regulatory concern?** Holding/splitting/releasing customer funds and wallet/payout functionality.
8. **Biggest technical concern?** Financial integrity and identity-data security, then poor-network workflow recovery.
9. **Biggest adoption concern?** Customers will default to known referrals unless CraftMatch resolves a real job better than their network.
10. **Highest-leverage partner?** A licensed PSP willing to document the lawful marketplace flow, paired with property managers for demand.
11. **Stop building?** Wallet/top-ups, broad expansion, loyalty and advanced automation.
12. **Build immediately?** Payment feature flags/controls, support/dispute operations, verification/probation workflow, data protection and field-test instrumentation.
13. **Minimum capital?** GHS250k–400k for a disciplined 90-day pilot with reserve, conditional on no self-licensing requirement.
14. **Realistic capital?** GHS900k–1.8m for 6–9 months to prove repeatability.
15. **People?** Minimum: founder/GM, supply-quality lead, customer-ops/support lead, fractional senior engineer, fractional finance/legal. Realistic pilot: add field verifier and growth/partner lead (5–7 people/contractors).
16. **Responsible launch timing?** 8–12 weeks to a controlled Kumasi pilot if payment/legal and privacy gates progress; 4–6 months to limited public launch after quality/economics proof. Delays are likely if the PSP model requires different licensing/architecture.
17. **What would justify investment?** Signed payment structure, DPC/privacy evidence, 75 high-quality completed jobs, repeat B2B demand, controlled incident record and contribution margin trending positive.
18. **What makes us walk away?** PSP/counsel cannot support viable flow; no repeat B2B demand after disciplined pilot; serious safety/data incident; or margin cannot cover support/CAC without unacceptable fees.

## Sources and evidence limits

Primary sources used include the [Bank of Ghana](https://www.bog.gov.gh/), [Data Protection Commission](https://dataprotection.org.gh/), [GRA](https://gra.gov.gh/), [ORC](https://orc.gov.gh/), [NCA](https://nca.org.gh/), [NIA](https://nia.gov.gh/), [Ghana Statistical Service](https://statsghana.gov.gh/) and [World Bank](https://www.worldbank.org/). Company claims are treated as positioning, not independently verified traction. Exact licensing, tax, insurance, registration and legal fees/times were not sufficiently evidenced in public sources and must be confirmed in writing before budget approval.
