# now

What is true today; rewritten every round.

## state

- 2026-12-22 (published live at `6d1d1c0`): `verify before writing; write by genre` anchors,
  cleaned essays (80 inline `FACT`/`THESIS`/`REPORTED` badges and inline SHAs removed), updated
  model roles (`gemini/gemini-4-neon`, `gemini/gemini-helium`, `deepseek/deepseek-flash:max` main
  critic when not author), and `wit` deprecated everywhere as `sah` (zero stray `wit` outside
  append-only `log/` and `archive/`, no redirect stub). Verified live HTTP 200 on
  `https://taoaieng.io/pub/`.
- 2026-12-22 (published live): redesigned the architecture maps
  (`infog/ini/`, `infog/triad/`) from number/quote-first to **idea-first**:
  - Shared map engine (`infog/closing-doors/research/src/{engine.js,style.css}`): added opt-in
    `DATA.ideaFirst` mode putting the verdict (idea) first on `.l0` and phone feed `.fc`, replacing
    150 px KPI boxes with an optional grounded `.sig` evidence bar beneath the idea, moving `take`
    quotes below the mechanism (never quote-first), and suppressing `FACT`/`REP` compliance pills
    while keeping `FORECAST`/`UNVERIFIED`. All four map bundles rebuilt (`ini`, `triad`,
    `closing-doors`, `tsunami-and-printing-press`); `closing-doors` and `tsunami` remain data-first
    (`ideaFirst` unset).
  - `infog/triad/` (12 tiles): idea-first across all tiles; synced live `sah` scale (`129` claims,
    `378` edges, `65` tensions, `2.68e14` walk sets, `9.00e20` walks); removed LOC/test-count
    receipts and commit SHAs; only 3 empirical/scale tiles (`sah-orion`, `phi-proof`, `sah-hash`)
    carry a grounded `.sig` bar beneath the idea.
  - `infog/ini/` (18 tiles): idea-first across all tiles; dropped repo-receipt charts (`ci/` LOC,
    skill line-count budgets, learnings count) while keeping all conceptual SVG diagrams and the 3
    empirical studies (`agentic-ledger-bench`, `ratchet 846->231`, `testing 13.5k->7.0k`); only
    those 3 empirical tiles carry a `.sig` bar.
  - `foundation.md` (`## pub`), `AGENTS.md` (`## writing`, 118/120 lines), and `README.md` refined
    to distinguish idea-first architecture maps from data/label-first market and field maps.
  - Audited by `deepseek:deepseek-flash` (`max`, cross-family): 7 findings (3 should-fix, 4 notes),
    all 7 accepted and fixed.

## next

1. Validate `phi` after harvesting down from `ini`, then align remaining sibling repos (`sah`,
   `job`, `mat`).
2. Pay down the debt in `ci/ceilings.json` by `mode`, and make `tools/render.py` resolve the
   `archive/github/ragblog.html` repo-relative links against the source map.
3. Watch `wiki/conjectures.md` `c4` on the next freshly drafted piece.
