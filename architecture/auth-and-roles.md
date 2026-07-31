# Auth And Roles

This page should describe product-wide authentication and authorization behavior once confirmed across the repos.

Use repo-owned docs for implementation details:

- Backend enforcement belongs in `artisansApp_backend/openwiki/`.
- Frontend role-based UI behavior belongs in the relevant frontend or portal wiki.
- Mobile auth state and secure storage behavior belongs in `CraftMatchExpo/openwiki/`.

## Open questions

- Which roles are authoritative across all clients?
- Which repo owns role transitions?
- Which checks happen in the backend versus client UI?
