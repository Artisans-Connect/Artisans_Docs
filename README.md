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

## Maintenance model

Each application repository owns its manually maintained `documentation/README.md` file. This shared docs repository runs a scheduled GitHub Action to confirm every repo still has its documentation file present.

For private organization repositories, add a `DOCS_HEALTH_TOKEN` secret to this repo with read access to the project repositories and issue write access to this docs repo.
