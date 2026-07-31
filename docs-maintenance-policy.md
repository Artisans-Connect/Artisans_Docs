# Documentation Maintenance Policy

## Ownership

Repo-specific implementation docs live in the repo that owns the implementation.

Product-wide docs live in `CraftMatch_Docs`.

## Generated docs

Each app repo maintains:

- `openwiki/INSTRUCTIONS.md`
- `.openwikiignore`
- `scripts/openwiki-runner.cjs`
- `docs:wiki:init` and `docs:wiki:update` package scripts
- `.github/workflows/openwiki-update.yml`

Generated wiki updates should arrive as pull requests. Review them like code, especially when generated docs describe auth, data access, payments, verification, or user-visible behavior.

## Shared docs

Update shared docs when a change affects more than one repo, including:

- product flows
- architecture boundaries
- API contracts between apps
- auth and role behavior
- data ownership
- deployment or operational responsibilities

## Scope discipline

Generated docs must not describe the whole platform as if one repo owns it. Cross-repo behavior should be labeled as an integration boundary unless the claim is backed by checked-in source.

Shared docs may summarize product-wide behavior, but should link back to repo-owned generated docs for implementation details.

## Secrets

Never copy secrets, `.env` values, local credentials, generated build output, dependency folders, or ignored files into documentation.
