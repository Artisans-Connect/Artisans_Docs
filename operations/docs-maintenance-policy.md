# Documentation Maintenance Policy

## Ownership

Repo-specific implementation docs live in the repo that owns the implementation.

Product-wide docs live in `CraftMatch_Docs`.

## Documentation files

Each app repo maintains:

- `documentation/README.md`

Documentation updates should be maintained manually during development. Review them like code, especially when docs describe auth, data access, payments, verification, or user-visible behavior.

## Shared docs

Update shared docs when a change affects more than one repo, including:

- product flows
- architecture boundaries
- API contracts between apps
- auth and role behavior
- data ownership
- deployment or operational responsibilities

## Scope discipline

Repo-owned docs must not describe the whole platform as if one repo owns it. Cross-repo behavior should be labeled as an integration boundary unless the claim is backed by checked-in source.

Shared docs may summarize product-wide behavior, but should link back to repo-owned documentation for implementation details.

## Secrets

Never copy secrets, `.env` values, local credentials, generated build output, dependency folders, or ignored files into documentation.
