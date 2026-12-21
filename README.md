# pub

**The public shelf.** What Adrian Matias makes to be read by strangers (infographics, essays, and
the archive of what he already published elsewhere) in one repo that is also the website
[taoaieng.io/pub](https://taoaieng.io/pub/).

3-char, like the rest of the house (`pat`, `oof`, `opo`, `dsp`): `pub` is the outward half. The
vaults stay private and breathe in; `pub` breathes out.

## why

Things published on borrowed platforms rot: a blog host changes its feed, a video platform buries an
upload, a link on a CV goes 404. A plain git repo of static files outlives all of them. Every piece
here is a single self-contained file (no build step, no tracker, no external font or script), so it
opens from disk in twenty years exactly as it opens today.

## layout

```
index.html                  the home page (taoaieng.io/pub): start-here guide, essays, maps, archive, links
essays/<slug>/index.html    one essay or playbook per folder, self-contained (inline CSS/SVG + og.png)
infog/<slug>/index.html     one infographic per folder, self-contained (data, charts and sources inline)
archive/                    what was published elsewhere, pulled and kept
  blog/                     delightfulobservaciones.blogspot.com (every post as markdown + its images)
  youtube/                  not the tao (index of every video, linked, not re-hosted)
  github/                   READMEs of the repos the CV links to, snapshotted
  README.md                 the source map: every public link, its status, what was kept
tools/                      blog.py + yt.py pull the archive; render.py turns its markdown into static HTML
pub/                        the shelf's own check: core/piece.py (what a piece must carry), cli/check.py
tests/                      the behaviour suite for pub/
ci/                         the harness: 13 witness-proven gates, `uv run python -m ci gates`
wiki/                       learnings.md + conjectures.md
objective.md, foundation.md, domain.md, code-standard.md   the tiers (`objective > foundation > domain > code-standard`)
now.md                      what is true today
skills/                     plain-file agent workflows (the eight ini skills: kickoff, mode, review,
                            delegate, restructure, compress, dream, harvest)
log/                        mat.md + agt.md (the append-only trail)
pyproject.toml, uv.lock    the environment (`uv sync`)
AGENTS.md                   agent contract
```

## pieces

| date | piece | what |
|---|---|---|
| 2026-12-17 | [wit: A Traversable Constellation of Judgement](essays/wit/) | judgement as a pure-stdlib graph: 122 dated claims, 356 typed edges, 62 held tensions, 12 question themes, deterministic BM25F (0 runtime deps, 50/50 unique briefs, 1.51e14 walk sets), honest misses, hash-test privacy boundary, and open conjectures c1-c5 |
| 2026-12-17 | [The Sovereign Triad: ini · phi · wit](infog/triad/) | structure (`ini` cobalt crystal, 13 proven gates), runtime (`phi` teal golden spiral, 2,803 kernel LOC, 5/8 TB 5.0 #1 tie (n = 8, Wilson 95% CI 30.6-86.3%, Fisher p = 1.0 vs freehand)), and judgement (`wit` gold Orion constellation, 122 nodes, 356 edges, 0 runtime deps) as one decoupled sovereign AI engineering entity working outward on one zoomable map |
| 2026-12-17 | [phi: One Recursive Primitive Over a Framework](essays/phi/) | harness decay (c8), the three-vertex triangle, 2,803-LOC recursive Python REPL kernel, the Spark checkpoint lesson, the 40:1 cost anatomy & wire-level CoT amnesia fix (c11), 8-harness blind R8-J results (9 scored arms) + c16 rollback, 5-competitor Terminal-Bench 5.0 #1 tie (5/8, -16% cost, promoted c17/c19), and c18/c20 frontier |
| 2026-12-03 | [The Next Last Bottleneck](essays/the-next-last-bottleneck/) | distance over intermediate layers, Goodhart's paradox and 12-hour agent regression (MisalignmentBench), Socratic alignment vs. compliance wrappers, AI enabling 10x and -10x output while raising the bar to wisdom, loyalty (Taleb), and bottlenecks as artifacts of perception |
| 2026-11-25 | [From Ambiguity to a Trusted AI System](essays/ambiguity-to-production/) | six-stage deployment playbook for ML and agentic AI: decision cost first, deterministic-to-generative ladder, ontology &amp; DDD with Clean Architecture boundaries (Evans, Uncle Bob, Matt Pocock), evaluation without clean labels, witness-proven gates, and handover |
| 2026-11-25 | [Closed AI vs. Sovereign AI](essays/sovereign-ai/) | tokens-to-tasks value-chain move (Druckenmiller) and geopolitical/monetary critique of closed frontier-AI capture paired with lived local-first practice (`ragblog` on one 16 GB GPU, `The Mirror` / Uqbar compiled-memory architecture, `ini`, and bridge to *Tsunami &amp; Printing Press*) |
| 2026-11-20 | [ini: Constraining the Generative](infog/ini/) | domain modelling, object orientation, and typed deterministic modularity to counterbalance hallucination, untested claims, and unbounded complexity: thirteen witness-proven gates, Deutsch conjectures + deterministic dream loop, eight budgeted skills, and deliberate redundancy on one zoomable map |
| 2026-10-14 | [Closing Doors](infog/closing-doors/) | data science in the age of agents: the tunnel face, classic ML, the copilot years, agent orchestration and the next rung on one zoomable map, his own experiments and takes scored |
| 2026-10-14 | [Tsunami & Printing Press](infog/tsunami-and-printing-press/) | money in the age of AI: bitcoin, zcash, bonds, equity, housing, the yen carry trade, quantum FUD and the AI capex sink, on one zoomable map with every number sourced |

## rules

- **Public only.** Nothing private, nothing personal: no holdings, no positions, no addresses, no
  family. A take may be quoted; the person's affairs never are.
- **Cite or omit.** A claim a reader could act on carries its source and its date; a gap is drawn
  as a gap. The prose carries the idea, and a count of the work stays in the repo or the paper.
- **Self-contained.** One file per piece. Inline CSS/JS/SVG. No CDN, no analytics, no cookies.
- **Plain prose.** No AI watermarks or hype: plain ASCII punctuation, no em-dashes, calm direct sentences.
- **Not advice.** Pieces are arguments with evidence, not recommendations.

## publish

GitHub Pages serves the repo root (`master`, `/`, `.nojekyll`, no build). Push to `master` and it is
live at `adrianmatias.github.io/pub/`.

`taoaieng.io/pub/` comes from the **user site**, not from this repo: a project site is served under
its owner's custom domain, so setting `taoaieng.io` on `adrianmatias.github.io` maps this repo to
`taoaieng.io/pub/` (and the CV site to `taoaieng.io/`). This repo must keep **no** custom domain of
its own; a `cname` here would claim the apex and drop the `/pub` path. Order matters:

1. DNS first (Cloudflare, zone `taoaieng.io`): replace the apex records that point to Squarespace with
   `CNAME @ -> adrianmatias.github.io`, **DNS only** (grey cloud); same for `www`. `opo` is untouched.
2. Then `gh api -X PUT repos/adrianmatias/adrianmatias.github.io/pages -f cname=taoaieng.io`, and
   *Enforce HTTPS* once the certificate is issued. Doing step 2 before step 1 redirects the CV site
   to the Squarespace page.

## license

[MIT](LICENSE): reuse anything with the copyright and permission notice.
