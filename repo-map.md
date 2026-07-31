# Repository Map

CraftMatch is split across multiple repositories in the same GitHub organization.

| Repository | Responsibility | Local generated docs |
| --- | --- | --- |
| `artisansApp_backend` | Express/TypeScript API, Supabase integration, auth, authorization, jobs, notifications, API docs | `openwiki/` |
| `artisansApp_frontend` | Flutter/web frontend app surface, screens, assets, frontend configuration | `openwiki/` |
| `CraftMatchExpo` | Expo/React Native mobile app, mobile routes, device capabilities, app configuration | `openwiki/` |
| `CraftMatch_Verification_Portal` | Verification/admin portal, verification workflows, portal UI, Supabase usage | `openwiki/` |
| `CraftMatch_Docs` | Product-wide architecture, cross-repo flows, ownership boundaries, documentation health | Not generated |

## Rule of thumb

If the answer is "how is this implemented?", document it in the owning repo.

If the answer is "how do multiple repos work together?", document it here.
