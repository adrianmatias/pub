# objective

Tier 1. Static: it changes when the bet changes, not when the work advances; what is true today
lives in `now.md`.

## claim

pub is Adrian Matias's public shelf: the essays, the infogs and the archive of what he publishes
elsewhere, in one static git repository a stranger reads in a browser or from disk, with no build
step, no tracker and no platform that can bury it.

## target

A piece is **clean** when `uv run python -m pub.cli.check` finds no defect in it: its folder holds
`index.html` and `og.png`, the page's head carries the canonical and preview tags pointing at
`https://taoaieng.io/pub/...`, every relative link resolves on disk, and nothing loads from another
host. The loss is the number of defects over the shelf, zero when the objective is met:

    uv run python -m pub.cli.check     # exits 0 when the shelf is clean

## success scenarios

1. A stranger opens `taoaieng.io/pub/`, follows any piece and reads it to the end with the network
   off: every link resolves and the preview image shows in a link card.
2. A new piece ships as one folder (`index.html` + `og.png`), passes `pub.cli.check` and a
   cross-family review (`skills/review`), and lands in the shelf index and `README.md` the same
   round.
3. Every claim a reader could act on carries its source and date; the prose argues the idea and
   gives the scale of the problem it is about (its dimension, its cardinality, the impact of the
   thesis, the solution and the alternative); the counts of the work live in the repo, one link
   away.

## kill

None: the shelf is where the writing goes home. Reframe if a piece stops opening from disk without
a build step, or a tracker or build service enters the repo: that is a product change, and the bet
is restated first.

## not

pub is not a blog engine, a static-site build system, a newsletter, an analytics dashboard or a
private vault: it publishes finished pieces, and nothing private crosses into it.

## steering order

`objective > foundation > domain > code-standard > gates and behaviour tests > implementation`

| tier | file | answers |
|---|---|---|
| 1 | `objective.md` | why, and what winning is |
| 2 | `foundation.md` | the invariants every decision obeys |
| 3 | `domain.md` | what the things are called and how they relate |
| 4 | `code-standard.md` | how code is shaped, and which gate proves it |
| 5 | `uv run python -m ci gates` | the behaviour that must hold |
| 6 | `pub/` | the implementation, free to change under the tiers above |
