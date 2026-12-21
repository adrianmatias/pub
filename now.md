# now

What is true today; rewritten every round.

## state

- 2026-12-21: the shelf is published and verified live. `origin/master` is `426c177` (mat pushed),
  GitHub Pages built it at 17:37 UTC, and `https://taoaieng.io/pub/` serves the repo byte for
  byte: the home page links `essays/sah/` (200), the old `essays/wit/` is a plain 404, every page
  and every `og.png` returns 200 with the canonical and preview tags matching its own URL. The
  repo `homepage` field moved from `adrianmatias.github.io/pub/` to `https://taoaieng.io/pub/`.
- Known gaps: the `essays/wit/` URL was live and shared on 17 Dec, so old external links now 404
  (no redirect kept, per the rename instruction); two repo-relative notebook links in
  `archive/github/ragblog.html` 404 since the archive round (cause: the README snapshot was
  flattened; fix belongs in `tools/render.py` against the source map in `archive/README.md`).
- 2026-12-21 (earlier): the writing rule carries both halves: the piece gives the scale of the
  problem it is about, a count of the work stays in the repo or the paper (`objective.md`
  scenario 3, `foundation.md` rule 9 and `## pub`, `domain.md` `scale`/`receipt`, `AGENTS.md`
  `## writing`); the pieces carry the scale again; the validated `sah` essay at `essays/sah/`;
  ini distilled into pub (`ci/` 13 gates, tiers, `wiki/`, eight skills, `pub/` package, `tests/`,
  lock, pre-push on `master`); MIT.

## next

1. mat decides whether old external links to `essays/wit/` get a redirect stub (a folder with an
   `og.png` and a meta refresh to `../sah/`, or nothing at all).
2. Pay down the debt in `ci/ceilings.json` by `mode`, and make `tools/render.py` resolve the
   archive/github snapshots' repo-relative links against the source map.
3. Watch `wiki/conjectures.md` `c1`: a piece drafted under these anchors that fills its prose with
   counts of the work, or leaves the reader without the scale of its problem, refutes the rule.
