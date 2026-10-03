# Repository Map

CraftMatch is split across multiple repositories in the same GitHub organization.

| Repository | Responsibility | Local generated docs |
| --- | --- | --- |
| `artisansApp_backend` | Express/TypeScript API, Supabase integration, auth, authorization, jobs, notifications, API docs | `documentation/` |
| `artisansApp_frontend` | Flutter/web frontend app surface, screens, assets, frontend configuration | `documentation/` |
| `CraftMatch_Verification_Portal` | Verification/admin portal, verification workflows, portal UI, Supabase usage | `documentation/` |
| `CraftMatch_Docs` | Product-wide architecture, cross-repo flows, ownership boundaries, documentation health | Not generated |

## Rule of thumb

If the answer is "how is this implemented?", document it in the owning repo.

If the answer is "how do multiple repos work together?", document it here.
