# CraftMatch Versioning Policy

Status: proposed, 2026-08-21. Owner: engineering leads.
Applies to `artisansApp_frontend`, `artisansApp_backend`, `CraftMatch_Verification_Portal`,
`CraftMatch_Docs`.

## Why this document exists

Between 2026-05-11 and 2026-08-18 the team shipped 394 commits across four repositories.
In that time:

- `artisansApp_frontend/pubspec.yaml` read `version: 1.0.0+1` from the initial commit onward
  and was never changed.
- `artisansApp_backend/package.json` read `"version": "1.0.0"` from the initial commit
  onward and was never changed.
- `CraftMatch_Verification_Portal/package.json` still reads `"version": "0.0.0"`, the Vite
  scaffold default.
- Zero git tags exist in any repository.

The cost was not theoretical. On 2026-08-05, backend commit `ed41eeb` made a configured
`PAYSTACK_SECRET_KEY` effectively required for job creation. The break reached clients that
had not shipped the matching update, and the same day `0d2756d` landed a shim whose message
reads *"add PAYSTACK_SECRET_KEY guard to createJob for backward compatibility with
un-updated frontends."* A published version number and a stated compatibility range would
have surfaced that break before it shipped rather than after.

Separately, the backend's own release-delivery endpoint (`GET /releases/app`, added
2026-07-29 in `4928df6`) reports `latestVersion` to users on the portal download page and
falls back to the literal string `"1.0.0"` whenever `CRAFTMATCH_APP_VERSION` is unset
(`src/routes/releases.ts:79` and `:130`). That variable is documented as optional
(`README.md:99`) and is absent from the local `.env`, which contains no `CRAFTMATCH_*`
release keys at all. The portal renders the value directly — "Latest version
{release.latestVersion}" in `DownloadPage.tsx:215`, plus a per-platform "Version" line at
`:298` — and its own hardcoded default is also `'1.0.0'` (`:43`). So unless the variable is
set in the Render dashboard (not verifiable from the repo — worth checking), **every visitor
to the download page has been told the app is version 1.0.0** regardless of what shipped.
This is the specific mechanism behind the symptom you noticed.

## Scheme

Each repository versions independently under [SemVer 2.0.0](https://semver.org). The three
code repos are tightly coupled in practice — 21 dates saw commits in all three, and on
2026-08-06 the identical subject "init payment and bargaining feature" landed in each — but
lockstep versioning would mean a portal copy fix bumps the mobile app, which is noise. Handle
the coupling with an explicit compatibility matrix instead of a shared number.

### What counts as what

**MAJOR** — reserved. Do not reach 1.0.0 until the Ghana launch-readiness gates clear
(Bank of Ghana-approved PSP agreement, Ghana counsel sign-off, Data Protection Commission
registration). Publishing 1.0.0 signals a production-supported commercial product, which
CraftMatch is not yet permitted to be. Until then all repos live in 0.x, where per SemVer
a MINOR bump may carry breaking changes — which honestly describes where the project is.

After 1.0.0: removing or renaming an API response field, removing a route, tightening
validation on an existing endpoint, a destructive DB migration (`DROP COLUMN`, category-row
deletion of the kind in `1ff2340`), or any change requiring a coordinated client release.

**MINOR** — a new user-visible capability, backward compatible. Wallet, negotiation engine,
smart search, scheduled jobs, trust & safety, the admin broadcaster.

**PATCH** — bug fixes and internal refactors with no API or UX surface change. The ten
consecutive Paystack reference-resolution fixes of 2026-08-09/10 are one patch release,
not ten.

Flutter build number (`+N`) increments on **every** build submitted anywhere — stores reject
duplicates. It is not part of SemVer and never resets.

## Rules

1. **A release is a tag.** `git tag -a v0.9.0 -m "..."` on the release commit, pushed. An
   untagged deploy is not a release and cannot be rolled back to precisely.
2. **The version field and the tag agree.** Bump `pubspec.yaml` / `package.json` in the same
   commit you tag. Enforce in CI.
3. **Set `CRAFTMATCH_APP_VERSION`** in the backend deployment environment as part of every
   frontend release. Leaving it unset is what produced the visible 1.0.0. Consider making the
   endpoint fail loudly rather than silently defaulting.
4. **Initialize the portal's version.** `0.0.0` should become `0.9.0` to match its actual
   maturity.
5. **CHANGELOG entry before merge to main**, under `## [Unreleased]`. Cutting a release is
   then just renaming that heading — cheap, so it actually happens.
6. **Breaking backend changes need a deprecation window.** Ship the new behaviour alongside
   the old, release the client that uses it, then remove the old path in the next MINOR. The
   `0d2756d` shim was the right instinct applied one commit too late.
7. **Maintain a compatibility matrix** in `CraftMatch_Docs` recording which frontend and
   portal versions each backend version supports. This is what actually prevents a repeat of
   the 2026-08-05 skew.
8. **Keep conventional commits.** Roughly 84% of commits already follow `feat:`/`fix:`
   prefixes, which is what made this reconstruction possible — but 44 commits across the
   repos do not (`b0ed13e` is literally "fix"; one merge commit captured the entire git
   comment template). Consistency here lets changelog generation be automated later.

## Suggested next release numbers

| Repo | Current field | Reconstructed latest | Next release |
|---|---|---|---|
| `artisansApp_frontend` | `1.0.0+1` | 0.9.0 | `0.10.0` (structure cleanup + next feature) |
| `artisansApp_backend` | `1.0.0` | 0.11.0 | `0.11.1` (tier-taxonomy fix) |
| `CraftMatch_Verification_Portal` | `0.0.0` | 0.9.0 | `0.9.1` (tier-taxonomy fix) |
| `CraftMatch_Docs` | none | — | date-based, e.g. `2026.08` |

`CraftMatch_Docs` holds a dissertation and strategy documents rather than software; SemVer
does not fit. Use date-based tags at submission milestones so the exact manuscript state at
submission is recoverable.

## Retroactive tagging

Optional but recommended before submission, since it makes release discipline visible to
examiners at effectively no risk — annotated tags do not alter commit history:

```sh
# in each repo, for each row of the reconstructed CHANGELOG
git tag -a v0.9.0 <sha> -m "0.9.0 — Wallet, cashout & payment resilience"
git push origin --tags
```

Anchor SHAs are recorded per entry in each repo's `CHANGELOG.md`. Note the tag date will be
today while the commit date is historical; that is expected and honest, and
`git tag --list -n` shows both.
