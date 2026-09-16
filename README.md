# CraftMatch Docs

This repository is the shared documentation home for the CraftMatch platform.

Repo-specific implementation docs live beside the code that owns them. This repo explains how the separately maintained projects fit together as one product.

## Documentation map

| Area | Source of truth |
| --- | --- |
| Backend API, database, auth, jobs, notifications | `artisansApp_backend/documentation/` |
| Flutter/web frontend behavior | `artisansApp_frontend/documentation/` |
| Verification/admin portal behavior | `CraftMatch_Verification_Portal/documentation/` |
| Product-wide architecture and flows | This repository |

## Start here

- [Final Year Project Dissertation Manuscript (Full 5 Chapters)](DISSERTATION_MANUSCRIPT.md)
- [3-Minute Showstopper Defense Presentation & CS Speech Script](THREE_MINUTE_DEFENSE_PITCH.md)
- [Competitive Analysis, Build & Delivery Pipeline, and Production Scaling Strategy](COMPETITIVE_ANALYSIS_AND_PRODUCTION_SCALING.md)
- [Ghana Launch Readiness, Market Entry & Failure-Risk Audit](GHANA_LAUNCH_READINESS_AUDIT.md)
- [Ghana Business Roadmap & Commercial Strategy](BUSINESS_ROADMAP_GHANA.md)
- [Supervisor Presentation & Project Defense Guide](SUPERVISOR_PRESENTATION_GUIDE.md)
- [Panel Defense Questions & Missed Items](PANEL_DEFENSE_QUESTIONS.md)
- [Supervisor UX & Research Brief Checklist](SUPERVISOR_RESEARCH_BRIEF_CHECKLIST.md)
- [Product Feature Matrix & MVP Scope Boundaries](PRODUCT_FEATURE_MATRIX.md)
- [Future TODO, Engineering Backlog & Post-MVP Innovation Roadmap](FUTURE_TODO_AND_ROADMAP_BACKLOG.md)
- [Manual Testing Runbook & Field Verification Procedures](MANUAL_TESTING_RUNBOOK.md)
- [User Research & Field Survey Execution Manual (PDF Available)](CRAFTMATCH_SURVEY_INSTRUCTION_MANUAL.md)
- [Beyond MVP — Future Architecture & Deferred Implementations](architecture/beyond-mvp-future-architecture.md)
- [Architectural Design: Multi-Day & Multi-Session Bookings](architecture/multi-day-bookings-plan.md)
- [Diagram Generation & MCP Server Integration Guide](DIAGRAM_GENERATION_AND_MCP_GUIDE.md)
- [System Overview & Platform Architecture](architecture/system-overview.md)
- [Product Data Flow Architecture](architecture/data-flow.md)
- [Authentication & Role-Based Access (RBAC)](architecture/auth-and-roles.md)
- [Artisan Onboarding Flow](product-flows/artisan-onboarding.md)
- [Customer Booking & Job Lifecycle Flow](product-flows/customer-booking.md)
- [Verification Review & Admin Workflow Flow](product-flows/verification-review.md)
- [Notifications & Realtime Messaging Flow](product-flows/notifications.md)
- [Repository Map](repo-map.md)
- [Generated Wiki Index](generated-wiki-index.md)
- [Documentation Maintenance Policy](docs-maintenance-policy.md)

## Legal, Policy & Statutory Compliance Suite (Ghana 2026)

- **[📋 Legal Implementation Plan — Full 18-Document Registry & Policy Surfacing Strategy](legal/LEGAL_IMPLEMENTATION_PLAN.md)** ← Master reference for the entire legal suite

### Complete 18-Document Legal Suite
- [Master Terms of Service](legal/terms-of-service.md) (Tripartite marketplace, Act 987 payment protection, Labour Act 651, dispute resolution)
- [Privacy & Personal Data Protection Policy](legal/privacy-policy.md) (Data Protection Act 843, L.I. 2523 Ghana Card zero-scan protocol, DPC compliance)
- [Artisan Fair Work Charter & Worker Rights](legal/artisan-fair-work-charter.md) (Labour Act 651, fair earnings, occupational safety, anti-harassment, appeal rights)
- [Client & Consumer Protection Standard](legal/client-consumer-protection.md) (Pricing transparency, workmanship standards, 24h inspection, dispute remedy)
- [Statutory Compliance & Business Firm Obligations Matrix](legal/statutory-compliance-ghana-2026.md) (BoG Act 987, DPC Act 843, CSA Act 1038, GRA Tax, ORC Act 992)
- [Independent Contractor Agreement](legal/independent-contractor-agreement.md) (Labour Act 651, GRA TIN/SSNIT self-assessment, non-employment status, due process)
- [Payment Protection & Settlement Terms](legal/payment-protection-settlement-terms.md) (Act 987 PSP compliance, 10% platform fee, full-amount protected booking, MoMo payout)
- [Cancellation, Refund & Fee Schedule](legal/cancellation-refund-fee-schedule.md) (Stage-based fees, GH₵ 3/km transit compensation, force majeure)
- [Property Access, Liability & Indemnity Waiver](legal/property-access-liability-waiver.md) (Mutual indemnity, theft protocol, evidence requirements, insurance)
- [Location Tracking & Geolocation Consent](legal/location-tracking-consent.md) (Job-phase tracking, 15-min stale threshold, Act 843 minimization)
- [Biometric & Identity Verification Consent](legal/biometric-identity-consent.md) (Act 843 sensitive data, facial liveness, L.I. 2523 zero-scan protocol)
- [Community Guidelines & Acceptable Use Policy](legal/community-guidelines.md) (12 report categories, off-platform payment ban, enforcement ladder)
- [Review & Rating Fairness Policy](legal/review-rating-fairness-policy.md) (Verified 2-way ratings, artisan response right, objective removal rules)
- [Safety & Emergency Response Protocol](legal/safety-emergency-protocol.md) (112 national emergency call, instant freeze, Act 1038 evidence preservation)
- [Communication, Notification & Marketing Consent](legal/communication-notification-consent.md) (Transactional vs promotional channels, Act 843 Sec 41, NCA rules)
- [Account Deletion & Data Portability Procedure](legal/account-deletion-data-portability.md) (Act 843 Sec 33-34, 14-day cooling window, GRA 6-year tax retention)
- [Verification Portal Reviewer Code of Conduct](legal/verification-portal-reviewer-code-of-conduct.md) (Internal NDA, zero-screenshot rule, Act 843 Sec 43 criminal liability)
- [Third-Party Services & Open-Source Attributions](legal/third-party-attributions.md) (Paystack, Smile ID, Supabase, Google Maps, Gemini AI, open-source licenses)

## Maintenance model

Each application repository owns its manually maintained `documentation/README.md` file. This shared docs repository runs a scheduled GitHub Action to confirm every repo still has its documentation file present.

For private organization repositories, add a `DOCS_HEALTH_TOKEN` secret to this repo with read access to the project repositories and issue write access to this docs repo.
