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
llms.txt, sitemap.xml       agent- and crawler-friendly index of every piece, map, and archive entry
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
| 2026-12-30 | [Train-Serve Parity and Bayesian Model Evaluation at Appodeal](essays/train-serve-parity-case/) | case note on Python-to-Rust/ONNX train-serve parity skew (custom log1p export bug, replay validation), Databricks Spark runtime cut from ~10h to 2.5h, and Gamma-posterior eCPI evaluation with honest residual boundaries |
| 2026-12-30 | [Skipping RAG: Contracts and Quote Provenance in Enterprise AI](essays/llm-contracts-provenance-case/) | case note on declining RAG where full vendor documents fit context, Pydantic output contracts with quote provenance, deterministic workshop scoring, and PR CI gates on a Big Four platform via Cavendish |
| 2026-12-17 | [sah: A Traversable Constellation of Judgement](essays/sah/) | judgement as a pure-stdlib graph of 129 dated claims, 378 typed edges and 65 held tensions, walked lexically: a budgeted brief or an explicit miss, no embeddings, no model call per hop, and a hash-test privacy boundary |
| 2026-12-17 | [The Sovereign Triad: ini · phi · sah](infog/triad/) | one engineering method in three sovereign repositories: structure (`ini` crystal), recursive runtime (`phi` golden spiral), and bounded judgement (`sah` Orion constellation) working outward on one zoomable map |
| 2026-12-17 | [phi: One Recursive Primitive Over a Framework](essays/phi/) | harness decay (c8), the three-vertex triangle and one recursive Python REPL primitive, the Spark checkpoint lesson and live AST execution graph (c13), the cost paradox and wire-level CoT amnesia fix (c11), the blind repo audit (third of nine, every hard gate) and its refuted rollback (c16), the 5/8 Terminal-Bench tie at 16% lower cost, and the open conjectures |
| 2026-12-03 | [The Next Last Bottleneck](essays/the-next-last-bottleneck/) | distance over intermediate layers, Goodhart's paradox and 12-hour agent regression (MisalignmentBench), Socratic alignment vs. compliance wrappers, AI enabling 10x and -10x output while raising the bar to wisdom, loyalty (Taleb), and bottlenecks as artifacts of perception |
| 2026-11-25 | [From Ambiguity to a Trusted AI System](essays/ambiguity-to-production/) | six-stage deployment playbook for ML and agentic AI: decision cost first, deterministic-to-generative ladder, ontology &amp; DDD with Clean Architecture boundaries (Evans, Uncle Bob, Matt Pocock), evaluation without clean labels, witness-proven gates, and handover |
| 2026-11-25 | [Closed AI vs. Sovereign AI](essays/sovereign-ai/) | tokens-to-tasks value-chain move (Druckenmiller) and geopolitical/monetary critique of closed frontier-AI capture paired with lived local-first practice (`ragblog` on one 16 GB GPU, `The Mirror` / Uqbar compiled-memory architecture, `ini`, and bridge to *Tsunami &amp; Printing Press*) |
| 2026-11-20 | [ini: Constraining the Generative](infog/ini/) | domain modelling, object orientation, and typed deterministic modularity to counterbalance hallucination, untested claims, and unbounded complexity: witness-proven gates, Deutsch conjectures with a deterministic dream loop, budgeted plain-file skills, and deliberate redundancy on one zoomable map |
| 2026-10-14 | [Closing Doors](infog/closing-doors/) | data science in the age of agents: the tunnel face, classic ML, the copilot years, agent orchestration and the next rung on one zoomable map, his own experiments and takes scored |
| 2026-10-14 | [Tsunami & Printing Press](infog/tsunami-and-printing-press/) | money in the age of AI: bitcoin, zcash, bonds, equity, housing, the yen carry trade, quantum FUD and the AI capex sink, on one zoomable map with every number sourced |

## rules

- **Public only.** Nothing private, nothing personal: no holdings, no positions, no addresses, no
  family. A take may be quoted; the person's affairs never are.
- **Verify before writing.** Factual and empirical claims are checked at the source with their date
  and scope; gaps stay drawn as gaps. Essays read as prose with sources at the end; architecture
  maps lead with the idea, diagrams and real empirical results; market/field maps keep headline
  figures and evidence labels.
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
