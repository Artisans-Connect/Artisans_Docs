# CraftMatch Docs

This repository is the shared documentation home for the CraftMatch platform.

Repo-specific implementation docs live beside the code that owns them. This repo explains how the separately maintained projects fit together as one product.

## Documentation map

| Area | Source of truth |
| --- | --- |
| Backend API, database, auth, jobs, notifications | `artisansApp_backend/openwiki/` |
| Flutter/web frontend behavior | `artisansApp_frontend/openwiki/` |
| Expo mobile app behavior | `CraftMatchExpo/openwiki/` |
| Verification/admin portal behavior | `CraftMatch_Verification_Portal/openwiki/` |
| Product-wide architecture and flows | This repository |

## Start here

- [Repository map](repo-map.md)
- [Generated wiki index](generated-wiki-index.md)
- [System overview](architecture/system-overview.md)
- [Repository boundaries](architecture/repository-boundaries.md)
- [Documentation maintenance policy](docs-maintenance-policy.md)

## Maintenance model

Each application repository owns its generated OpenWiki documentation and runs a scheduled GitHub Action to refresh it. This shared docs repository runs a weekly health check to confirm every repo still has the expected documentation maintenance setup.

For private organization repositories, add a `DOCS_HEALTH_TOKEN` secret to this repo with read access to the project repositories and issue write access to this docs repo. If the repos are public, the default `GITHUB_TOKEN` may be enough for read checks.
