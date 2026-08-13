# CraftMatch Panel Defense Questions

This document prepares the team for difficult supervisor, examiner, investor, and technical-review questions. Treat it as the board-of-judges view: the goal is not to sound perfect, but to sound deliberate, evidence-based, and aware of trade-offs.

## How to answer under pressure

Use this structure:

1. Answer directly in one sentence.
2. Give the reason behind the decision.
3. Mention the trade-off or limitation.
4. Point to what was built, tested, or deferred.

Avoid saying "we did not have time" as the main explanation. A stronger answer is: "We scoped that out of the MVP because it would require X, and we designed Y so it can be added later."

## Questions About Problem Fit

### 1. What exact problem does CraftMatch solve?

CraftMatch addresses trust, accountability, and coordination problems in informal home service hiring. Customers often struggle to find reliable artisans, compare quotes, confirm identity, track job progress, and resolve disputes. The platform introduces verified onboarding, structured job requests, quote handling, status tracking, and admin review to make the process more accountable.

### 2. Why is this not just another artisan directory?

A directory mainly lists contacts. CraftMatch manages the transaction flow: identity verification, job creation, matching, quote acceptance, job state tracking, dispute handling, and completion review. The system is designed as a managed marketplace rather than a passive contact list.

### 3. Why focus on Kumasi and KNUST surroundings?

The project needs a realistic beachhead market with concentrated demand, identifiable users, and repeat home-service needs. KNUST and nearby communities such as Ayigya, Kotei, Bomso, Kentinkrono, Gaza, and Weweso provide a dense pilot environment before expanding to broader Ghanaian cities.

### 4. What evidence proves people need this?

The strongest defense is the observed market friction: informal referrals, weak accountability, unclear pricing, and difficulty finding verified workers. If asked for formal research evidence, be honest: the MVP is an engineering proof-of-concept and pilot-ready platform; wider user validation, conversion metrics, and retention data are future validation steps.

### 5. Who is the first target user?

The first target users are students, young professionals, landlords, hostel managers, and nearby residents who need fast repairs from verified plumbers, electricians, carpenters, and handyman-type workers.

## Questions About Scope And MVP

### 6. What is truly in the MVP?

The MVP focuses on instant home repair jobs, verified artisan onboarding, job posting, matching, quote handling, job lifecycle tracking, admin verification, and documentation of the architecture. More complex financial, warranty, and multi-trade workflows are intentionally deferred.

### 7. What did you leave out?

The major deferred areas are live regulated payment processing, formal warranty underwriting, phone number masking, multi-artisan project orchestration, milestone-based jobs, trade-specific booking wizards, and customer micro-financing.

### 8. Why were those features excluded?

They introduce legal, operational, financial, and reliability risk. The MVP prioritizes the core marketplace loop first: verified worker, clear job request, quote, acceptance, tracking, completion, and review.

### 9. Is the Expo app part of the launch product?

No. The Flutter frontend is the official launch client in the current documentation. The Expo app is a secondary mobile migration track and should be presented as future-facing or experimental unless the team has separately validated it.

### 10. Is this project over-scoped?

It would be over-scoped if every listed future feature were claimed as production-ready. The defensible position is that the project is scoped around a core managed marketplace MVP, with clear boundaries for what is active, what is simulated, and what is deferred.

## Questions About Architecture

### 11. Why split the project into separate repositories?

The repositories map to clear ownership boundaries: backend API, frontend client, mobile app track, verification portal, and shared documentation. This allows each surface to evolve independently while the shared docs repository explains cross-project architecture.

### 12. What is the downside of separate repositories?

The main downside is coordination cost: API contracts, shared assumptions, and documentation can drift. That is why the project now has shared docs, repo-specific documentation, and planned documentation health checks.

### 13. Why use an Express/TypeScript backend?

Express with TypeScript is lightweight, familiar, and suitable for building a clear REST API gateway. TypeScript improves maintainability by catching contract mistakes earlier, while Express keeps the architecture understandable for an academic MVP.

### 14. Why use Supabase?

Supabase gives the project PostgreSQL, authentication, storage, and realtime-oriented capabilities with less infrastructure overhead. It is a practical fit for a final-year project because it lets the team focus on marketplace logic instead of building identity, file storage, and database hosting from scratch.

### 15. Why not build everything as one monolith?

A monolith would simplify local development, but the project has distinct surfaces with different users and release cycles. The chosen split makes the verification portal, client app, and backend API independently understandable.

### 16. What is the biggest architecture risk?

The biggest risk is contract drift between clients and backend. The mitigation is to keep backend API documentation authoritative, make shared docs describe cross-repo contracts, and eventually add automated API contract checks.

### 17. What happens if the backend goes down?

The core marketplace flow depends on the backend. A production version would need uptime monitoring, graceful client errors, retry handling, and operational runbooks. The MVP should acknowledge this and show which client flows handle errors today.

## Questions About Matching

### 18. How does matching work?

The backend ranks available artisans using factors such as distance, response behavior, rating, and reliability. It also uses radius expansion so the search can widen when nearby candidates are not enough.

### 19. Why is distance not the only ranking factor?

The nearest artisan is not always the best artisan. A reliable worker with strong ratings and response history may produce a better customer outcome than a closer but unreliable worker.

### 20. How do you avoid unfairly favoring already-successful artisans?

The recommendation approach includes a fairness idea for newer artisans so they are not permanently blocked by lack of history. The defense should be that marketplace fairness was considered early, even if future tuning requires real-world data.

### 21. How do you prove the scoring weights are correct?

The honest answer is that the weights are initial engineering assumptions, not final scientific truth. They are designed to be measurable and tunable after collecting marketplace data such as acceptance rate, completion rate, cancellations, and customer reviews.

### 22. What data would you collect to improve matching?

Useful data includes response time, quote acceptance rate, completion rate, cancellation frequency, travel distance, customer rating, dispute rate, repeat hiring, and no-show incidents.

## Questions About Verification And Trust

### 23. Why include identity verification?

Home services require trust because workers may enter private spaces. Verification reduces anonymity, supports accountability, and gives administrators a basis for reviewing risky or disputed activity.

### 24. Does verification completely prevent fraud?

No. Verification reduces risk but does not eliminate it. Fraud prevention requires layered controls: identity review, audit logs, behavior monitoring, dispute processes, ratings, and eventually stronger third-party checks.

### 25. Why use a verification portal instead of doing everything in the main app?

Administrative verification has different users, permissions, and workflows from customer/artisan app usage. A separate portal keeps reviewer operations focused and easier to secure.

### 26. How do you prevent fake documents?

The MVP supports document collection and reviewer inspection. Stronger fraud prevention would require Ghana Card validation integrations, liveness checks, duplicate detection, and manual escalation policies.

### 27. What happens if an artisan is wrongly approved?

A production system needs audit logs, suspension workflows, dispute records, and role reversal paths. The team should explain that approval is not the final layer of trust; behavior after approval still matters.

## Questions About Payments And Regulation

### 28. Is Paystack or mobile money fully live?

Be careful here. If the current implementation is not commercially live, say: the MVP models the settlement flow and payment responsibilities, but full regulated PSP processing is deferred until proper partner and compliance setup.

### 29. Why defer live payments?

Payments create regulatory and user-money risk. For Ghana, a production rollout must respect payment provider agreements, Bank of Ghana expectations, settlement handling, refunds, disputes, and reconciliation.

### 30. How would escrow work in production?

The intended model is that the customer pays a deposit or full amount into a managed settlement flow, the platform tracks job completion, and worker payout is released after customer approval or dispute resolution. Production escrow requires a compliant PSP or EMI partner.

### 31. What happens when a customer refuses to pay?

The MVP should handle this as a policy and dispute problem, not only a technical one. Production controls could include deposits, completion evidence, admin dispute review, worker compensation rules, and account restrictions for abuse.

### 32. What happens when a worker does poor work?

The system needs completion approval, reviews, disputes, photo evidence, admin review, and potential penalties. A formal warranty or claims process is deferred because it requires legal and operational backing.

## Questions About Security And Privacy

### 33. What are the most sensitive data types?

Identity documents, phone numbers, location data, authentication tokens, chat messages, job addresses, and payment-related records are the most sensitive.

### 34. How do you protect secrets?

Secrets belong in environment variables and GitHub repository secrets, not in source code or documentation. The OpenWiki ignore files also exclude `.env` and generated or local artifacts from documentation scans.

### 35. What are the biggest security risks?

The major risks are broken access control, token leakage, overexposed identity documents, insecure file uploads, location privacy leakage, weak admin permissions, and insufficient audit trails.

### 36. How do you control admin access?

The system should use role-based access control so only authorized reviewers or admins can access verification workflows. The team should be ready to show where roles are checked in backend middleware and portal logic.

### 37. Could a user access another user's job?

The correct answer should be no by design. The team must be ready to demonstrate authorization checks that bind job access to the authenticated client, assigned worker, or permitted admin role.

### 38. What happens if the OpenRouter key leaks?

The key should be revoked immediately, replaced in GitHub Secrets, removed from any local files committed by mistake, and the commit history reviewed. The key must never be printed into docs or logs.

## Questions About AI Usage

### 39. Where is AI used?

AI is used for smart search or intent parsing, helping translate natural-language service requests into structured trade/category information.

### 40. What happens if the AI gives a wrong result?

The system should fall back to deterministic matching, manual category selection, or user correction. AI should assist the flow, not be the only source of truth.

### 41. Why use AI at all?

Informal service descriptions are messy. Users may describe a problem as "socket burning" or "water leaking" rather than selecting the exact trade. AI improves discoverability and lowers friction, while fallback logic keeps the system usable.

### 42. What are the AI risks?

Risks include wrong classification, inconsistent output, cost, latency, privacy exposure, and dependence on an external provider. Mitigations include structured output, fallback rules, caching, and avoiding secret or sensitive data in prompts.

## Questions About Testing And Quality

### 43. What tests do you have?

The backend and verification portal have stronger automated verification than the full multi-client ecosystem. Present exact current test/build results only after running them, and avoid quoting stale numbers unless they are freshly verified.

### 44. What testing is missing?

Likely missing areas include end-to-end tests across all repos, load testing, security testing, real-device mobile testing, full payment sandbox testing, and user acceptance testing with real customers and artisans.

### 45. How would you test the whole system end to end?

Create seeded users, verified workers, test jobs, simulated quotes, acceptance, completion, dispute paths, and notification checks. Then run these against a staging Supabase project and staging backend deployment.

### 46. How do you know it scales?

The MVP architecture can support pilot-scale usage, but scale has not been fully proven until load tests and production metrics exist. The team should discuss likely scaling paths: database indexing, job queueing, caching, rate limiting, and separating long-running background tasks.

### 47. What is your rollback plan?

For production, deployments should be versioned, migrations should be reversible or backward-compatible, and releases should be staged. If the current MVP lacks this, say it is part of production hardening.

## Questions About Documentation Automation

### 48. Why set up shared docs instead of putting everything in the backend repo?

The backend repo cannot honestly describe the whole platform. Shared docs give the platform-level story, while each repo owns implementation-specific docs.

### 49. Why maintain repo-specific docs separately?

Implementation details change closest to the code. Keeping docs near the owning repo reduces drift and makes documentation updates part of normal development.

### 50. How does the automated docs system help?

Each repo has docs maintenance hooks, and the shared docs repo has a health-check workflow. The aim is to make stale or missing documentation visible through GitHub automation instead of relying on memory.

### 51. What can documentation automation not solve?

It cannot decide product strategy, verify user research, prove business traction, or guarantee architectural truth across repos. Human review is still required for cross-repo assumptions and product-level claims.

### 52. Why use OpenWiki/OpenRouter?

OpenWiki can generate and refresh codebase documentation from source, while OpenRouter provides model access through a GitHub secret. The trade-off is that source may be sent to an external AI provider during generation, so secrets and ignored files must be excluded and the team must be comfortable with that data flow.

## Questions About Business And Operations

### 53. How will you onboard artisans?

Start with targeted onboarding around KNUST and nearby communities, focusing on core repair trades. Verification, references, ratings, and early quality monitoring should be used to build trust.

### 54. How will you acquire customers?

Initial acquisition can focus on student hostels, landlords, resident associations, campus communities, WhatsApp groups, and referral loops. The MVP should prove repeat usage before broad paid marketing.

### 55. What is the revenue model?

The likely model is a platform commission, booking fee, or managed settlement fee. The team should avoid overclaiming revenue until payment processing and commercial terms are validated.

### 56. What prevents users from bypassing the platform?

Bypass risk is real. Mitigations include verified trust, dispute support, completion records, convenience, ratings, and eventually phone masking or policy-based controls. The MVP should not pretend bypass can be completely eliminated.

### 57. What is your competitive advantage?

The advantage is local focus plus managed accountability: verified workers, structured job state, dispatch logic, admin review, and a product designed around Ghanaian informal-service realities rather than a generic global marketplace pattern.

## Questions About Ethics And Social Impact

### 58. Could the rating system harm new artisans?

Yes, if designed poorly. That is why fairness for newer artisans and dispute-aware quality signals matter. Ratings should be one input, not the only source of ranking.

### 59. Could customers abuse workers?

Yes. The platform needs worker protections such as cancellation policies, evidence submission, dispute review, abusive-user tracking, and fair compensation rules.

### 60. Could workers abuse customers?

Yes. The platform needs verification, reviews, job records, dispute review, sanctions, and possibly insurance or warranty partnerships later.

### 61. What data should not be exposed publicly?

Identity documents, precise home locations, private phone numbers, auth tokens, internal risk scores, and payment records should not be exposed publicly or included in generated docs.

## Questions About What We Missed

### 62. What is the biggest thing the team missed?

The biggest likely gap is not code; it is operational proof. A marketplace needs trust operations: reviewer staffing, dispute policy, payout handling, fraud response, customer support, and incident response. The MVP builds technical foundations, but operations must mature before public launch.

### 63. What is the second biggest gap?

End-to-end validation across all repositories. Individual components may build or typecheck, but the complete user journey should be tested in a staging environment with real seeded data.

### 64. What is the biggest documentation gap?

Some product-wide claims can become stale if not tied to current source. The fix is to keep implementation claims in repo-owned docs and use this shared docs repo for cross-repo summaries and presentation-level reasoning.

### 65. What is the biggest technical debt?

The likely technical debt is coordination between multiple clients and the backend API. Without strong contracts, clients can silently drift from backend behavior.

### 66. What is the biggest product risk?

Marketplace liquidity. Even a well-built app fails if customers cannot find available workers quickly or workers do not get enough jobs to remain active.

### 67. What is the biggest regulatory risk?

Payments and handling customer funds. Any claim of escrow, deposit holding, or payout management must be backed by compliant provider relationships before commercial launch.

### 68. What is the biggest trust risk?

False confidence in verification. Identity checks help, but they do not prove skill quality, honesty, punctuality, or workmanship. The platform needs ongoing reputation and dispute controls.

### 69. What is the biggest AI risk?

Over-reliance on AI classification. The user must still be able to correct category choices, and critical marketplace decisions should remain explainable.

### 70. What is the biggest presentation risk?

Overclaiming. The safest presentation posture is to clearly separate built MVP, simulated/architected components, deferred features, and future commercial hardening.

## Rapid-Fire Answers

| Question | Short answer |
| --- | --- |
| Why this project? | Informal home services need trust, accountability, and coordination. |
| Why this architecture? | Separate repos match separate product surfaces; shared docs preserve the whole-system view. |
| Why this MVP scope? | It proves the core marketplace loop before adding regulated or operationally heavy features. |
| Why Supabase? | It gives managed Postgres, auth, storage, and faster MVP delivery. |
| Why Express? | It is simple, testable, and clear for REST API ownership. |
| Why verification? | Workers enter private spaces, so accountability matters. |
| Why not full payments now? | Regulated money movement needs proper provider and compliance setup. |
| Biggest weakness? | Operational proof and end-to-end validation across all repos. |
| Biggest next step? | Run a staging pilot with real seeded users and measure completion, disputes, response times, and repeat usage. |
| What would you change with more time? | Add contract tests, staging E2E tests, production monitoring, and payment sandbox validation. |

## Judge Traps To Prepare For

### Trap 1: "So is this production-ready?"

Best answer: "It is MVP and pilot-ready, not fully commercial-production-ready. The core marketplace flow is implemented, but public launch still needs payment compliance, stronger monitoring, staged deployment, operational policies, and real-user validation."

Why this works: it shows maturity. Do not claim production readiness unless the team can prove monitoring, incident response, security review, payment compliance, and load testing.

### Trap 2: "You claim escrow. Are you legally allowed to hold money?"

Best answer: "The project models escrow-style settlement logic, but real-money custody would require a compliant PSP or EMI partner. We intentionally separated the marketplace settlement design from full commercial payment operation."

Why this works: it avoids a regulatory overclaim.

### Trap 3: "How do you know artisans will accept this?"

Best answer: "The MVP is designed to test that. Our hypothesis is that verified artisans will accept the platform if it brings reliable demand, transparent job details, and fair payout handling. The next validation step is a pilot measuring artisan activation, response rate, job completion, and repeat usage."

Why this works: it turns uncertainty into a measurable plan.

### Trap 4: "What if customers and artisans bypass the platform after meeting?"

Best answer: "That is a known marketplace risk. We reduce it by offering value beyond discovery: verification, job records, dispute support, structured quotes, ratings, and future payment protection. The goal is to make staying on-platform more useful than bypassing it."

### Trap 5: "Why should we trust your AI classification?"

Best answer: "AI is assistive, not authoritative. It improves service discovery from natural language, but users can still correct categories and the backend should rely on structured state for critical decisions."

### Trap 6: "Your docs say many things. How do we know they match the code?"

Best answer: "Repo-specific implementation docs live with each codebase, and the shared docs are for cross-repo architecture. We also added automation to check documentation presence and maintenance so docs drift becomes visible."

### Trap 7: "What happens if one repository changes and breaks another?"

Best answer: "That is one of the main risks of a multi-repo architecture. The mitigation path is OpenAPI-backed contracts, shared docs, and eventually CI checks that validate frontend/mobile consumers against backend API changes."

### Trap 8: "Why did you build two client app tracks?"

Best answer: "The Flutter app is the official MVP client. The Expo app should be presented as a secondary mobile migration or experimentation track, not as the launch-critical client."

### Trap 9: "How do you handle fraud or unsafe workers?"

Best answer: "Verification is the first layer, not the only layer. The platform also needs audit logs, reviews, dispute evidence, suspension flows, and future stronger identity validation."

### Trap 10: "What is your biggest weakness?"

Best answer: "The biggest weakness is real-world operational validation. The software proves the designed flow, but marketplace liquidity, support workflows, fraud rates, and payment operations must be validated in a controlled pilot."

## Evidence Checklist For Presentation Day

Bring evidence, not only claims.

| Claim | Evidence to show |
| --- | --- |
| The backend is real and structured | API routes, service files, Swagger/OpenAPI docs, build/test output |
| Verification is not just a UI mockup | Verification portal screens, backend verification service, application/audit tables |
| Matching has reasoning behind it | Matching service, radius expansion, scoring formula, fairness explanation |
| The MVP scope is controlled | Product feature matrix showing active vs deferred features |
| Payments are handled responsibly | Explanation that commercial PSP integration is deferred until compliance is ready |
| Docs will not be forgotten | Per-repo docs maintenance setup and shared docs health workflow |
| Multi-repo split is intentional | Repository map and boundary document |
| The team knows its limits | This missed-items and defense document |

## Do Not Say These Unless You Can Prove Them

- "It is fully production-ready."
- "Escrow is live and compliant."
- "Fraud is prevented."
- "AI always finds the right artisan."
- "The app can scale to all of Ghana today."
- "The Expo app is the official launch client."
- "All docs are automatically correct."
- "There are no security risks."

Use safer language:

- "Pilot-ready"
- "Designed for"
- "Modeled in the MVP"
- "Deferred for production hardening"
- "Validated at component level"
- "Requires real-world pilot data"
- "Mitigated, not eliminated"

## Final Defense Position

CraftMatch should be defended as a serious MVP for a managed Ghanaian home-services marketplace. The strongest argument is not that every future feature is finished. The strongest argument is that the team identified the real trust and coordination problem, built the core technical loop, separated responsibilities across repos, documented scope boundaries, and created a path for automated documentation and future production hardening.
