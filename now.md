# now

What is true today; rewritten every round.

## state

- 2026-12-31 (live and verified): both pending Pages deploys completed once GitHub's Actions incident cleared (`pub` run `52835037165` at content commit `cdba240`, `adrianmatias.github.io` run `52835032865` at content commit `5ba186b`). `https://taoaieng.io/` (umbrella with fees), `/cv/`, `/vendor/`, `/llms.txt`, `/pub/`, `/pub/llms.txt` and both new case notes return HTTP 200.
- 2026-12-31 (GitHub spend): zero billable Actions minutes in December proven via API (all completed runs on public repos; private `probe-runner-tmp-2026` runs cancelled in queue at `0` ms; Actions now disabled on that archived repo). Zero Actions artifacts/caches on private repos. CLI token lacks `user`, `read:packages` and `codespace` scopes, so account-level billing lines (Packages, Codespaces, Copilot/Models, subscription) must be read in the browser at `https://github.com/settings/billing/summary`. `pub` `pages.yml` skips `log/**`, `now.md`, `wiki/**` pushes.
- 2026-12-31 (harvest down from `ini` `ecc0b43`): `ci/` harness byte-identical and 13/13 gates green; roles table and `verify before writing; write by genre` already present. Declined duplicate `foundation.md ## writing` section, em-dash diffs and cookiecutter templates. `pub` `skills/review` holds local additions not yet promoted up to ini.
- 2026-12-22 (published): `verify before writing; write by genre` anchors, idea-first maps (`infog/ini`, `infog/triad` with `DATA.ideaFirst`), `deepseek-flash` main critic when not author, `wit` deprecated as `sah`, agent discovery (`llms.txt`, `sitemap.xml`, head hints), plain `MIT` license.

## next

1. In browser `https://github.com/settings/billing/summary`, read the exact spending line item (Packages, Codespaces, Copilot/Models or subscription) and set a $0 Actions budget at `/settings/billing/budgets` if hard zero overage is wanted.
2. Optionally promote `pub`'s `skills/review` additions (measure pattern complaint, rebuild from validated baseline, in-session cross-family critic) up to `ini` once validated.
3. Delete archived `probe-runner-tmp-2026` in GitHub settings (token lacks `delete_repo` scope).
4. Decide `adrianmatias.github.io` consolidation path (keep user site as apex + `pub` under `/pub/`).
5. Pay down `ci/ceilings.json` debt by `mode`, and watch conjecture `c4` on the next drafted piece.
