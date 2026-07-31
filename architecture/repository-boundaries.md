# Repository Boundaries

Each repository should document its own implementation and describe other repositories only as external integration points.

| Repo | Owns | Does not own |
| --- | --- | --- |
| `artisansApp_backend` | API behavior, database integration, backend auth/authorization, server jobs, notification dispatch | Frontend screens, mobile navigation, portal UI |
| `artisansApp_frontend` | Flutter/web frontend screens, assets, frontend app configuration | Backend internals, mobile app internals, verification portal internals |
| `CraftMatchExpo` | Mobile app routes, mobile UI, Expo configuration, mobile permissions and integrations | Backend internals, web frontend internals, verification portal internals |
| `CraftMatch_Verification_Portal` | Verification/admin portal UI and workflows visible in portal source | Backend internals, customer/mobile frontend internals |
| `CraftMatch_Docs` | Cross-repo architecture, product flows, ownership, documentation maintenance policy | Detailed implementation pages generated from application source |
