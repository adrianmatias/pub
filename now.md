# now

What is true today; rewritten every round.

## state

- 2026-12-30 (published): two short sourced consulting case notes added under `essays/` (`train-serve-parity-case/` and `llm-contracts-provenance-case/`, each with `og.png`, canonical/og tags, explicit honest boundaries and zero NDA tokens), wired into `index.html`, `README.md`, `llms.txt`, and `sitemap.xml` per mat's `mat` 2026-12-30 push-publish prompt; `pub.cli.check` 0 defects, 13/13 gates green.
- 2026-12-22 (published live at `6207f64`): `verify before writing; write by genre` anchors,
  cleaned essays, idea-first architecture maps (`infog/ini/`, `infog/triad/` with opt-in
  `DATA.ideaFirst` in the shared engine), updated model roles (`gemini/gemini-4-neon`,
  `gemini/gemini-helium`, `deepseek/deepseek-flash:max` main critic when not author), and `wit`
  deprecated everywhere as `sah`.
- 2026-12-22 (harvested up & down):
  - Promoted to `ini` (`ecc0b43`, pushed, 13/13 gates + `--prove` 13/13) and
    `adrianmatias.github.io/principles/` (`77eb775`, pushed, CV untouched): Rule 9 restored to
    engineering, `## writing` (**Verify before writing; write by genre**), 2026-12 roles table,
    `wiki/learnings.md` §2 (`Separate verification from display`), plus the pending plain `MIT`
    revert (and `MITNC` `robots.txt` removal on the user site).
  - Harvested down to `phi` (held uncommitted for director validation): `foundation.md`,
    `AGENTS.md`, `wiki/learnings.md` (159/160 lines), `log/agt.md`. Zero code, test, README or
    paper changes.
  - Added agent-friendly discovery to `pub`: `llms.txt` (`llmstxt.org` index linking essays, map
    `#read` views, raw archive Markdown and external repos), `sitemap.xml` (14 canonical URLs with
    git `lastmod` dates), and invisible `<link rel="alternate">` / `<link rel="sitemap">` hints in
    `index.html` head (zero human-surface change).
  - Audited cross-family by `deepseek:deepseek-flash`: 4 findings (1 blocks, 3 should-fix), all
    4 adjudicated and rejected with reasons in `log/agt.md` (brand glyph `·`, model cutoff vs real
    date 2026-12-22, pre-existing verification practice sentence, external root-site links).
  - User-site consolidation (`adrianmatias.github.io` -> `pub`) held pending director decision on
    apex custom-domain / `/pub/` URL topology.

## next

1. Validate `phi`'s anchor harvest (`AGENTS.md`, `foundation.md`, `wiki/learnings.md`), then align
   remaining sibling repos (`sah`, `job`, `mat`).
2. Decide `adrianmatias.github.io` consolidation path (keep user site as thin apex/redirect vs
   consolidate under root repo) and optionally add `Sitemap: https://taoaieng.io/pub/sitemap.xml`
   to an apex `robots.txt`.
3. Pay down the debt in `ci/ceilings.json` by `mode`, and make `tools/render.py` resolve the
   `archive/github/ragblog.html` repo-relative links against the source map.
4. Watch `wiki/conjectures.md` `c4` on the next freshly drafted piece.
