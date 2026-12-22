# conjectures

Deutsch's move (`foundation.md` section lenses): knowledge grows by conjecture and refutation, not
by accumulating notes. Each row is a hard-to-vary claim that could be wrong and names what would
show it wrong. State, criticise, test, then promote or destroy; a conjecture that never moves is a
belief pub pays for.

## open

| id | conjecture | refuted if | status |
|---|---|---|---|
| c2 | **one self-contained file per piece outlives a hosted blog** | a piece needs a build step, a server or a third-party script to be readable from disk | open (2026-12-21) |
| c3 | **the shelf check catches a broken piece before a reader does** (`pub/core/piece.py`) | a piece ships with a defect `Piece.defects()` names and `uv run python -m pub.cli.check` still exited 0 | open (2026-12-21) |
| c4 | **conditioning provenance to verification (verify before writing) and letting genre govern concreteness yields natural essays and sharp infographics without number-budget rules** (`foundation.md` `## pub`, `log/mat.md` 2026-12-22) | a piece drafted under these anchors fabricates or overclaims an experimental figure, puts inline audit stamps or CI receipts into essay prose, or strips quantitative anchors out of an infographic's visual tiles | open (2026-12-22) |

## promoted

| id | conjecture | evidence |
|---|---|---|

## destroyed

| id | conjecture | what killed it |
|---|---|---|
| c1 | **the prose carries the idea and the scale of its problem; the counts of the work stay in the repo** (`foundation.md` rule 9; `log/mat.md` 2026-12-21) | two calibration rounds on 2026-12-21 (`f051879`, `426c177`) tried to steer writing with numeric-token ratios and a `scale` vs `receipt` delete test; the rule felt parametric, leaked `"scale here / receipts in the repo"` onto a public map, and regressed `infog/ini` and `infog/triad` by stripping their scannable KPI tiles (`log/mat.md` 2026-12-22) |

## rule

A conjecture not on this page is a vibe. Every strategic, product or architecture claim gets an id
and a falsifier in the same edit that states it. Keep the id when a row moves between sections; a
kept dream (`skills/dream`) arrives here linked from both pages. Never edit a row silently.
