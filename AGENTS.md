# pub: agent contract

Portable rules, read first by any agent in this repository, in any harness. One file; do not
duplicate it. This repo is **public** and served as a website: everything committed is published the
moment it is pushed.

## entry (every session)

1. Read the tiers in order: `objective.md` → `foundation.md` → `domain.md` → `code-standard.md`.
2. Read `now.md` and the **latest prompt at the bottom of `log/mat.md`**: that is the task.
3. Read the skill whose trigger matches (table below), `wiki/learnings.md` and
   `wiki/conjectures.md`, then only the files the task needs.
4. Do the work. Close the round: `uv run python -m ci gates` green, `now.md` rewritten,
   `log/agt.md` appended.

Steering: `objective > foundation > domain > code-standard > gates and behaviour tests >
implementation`. Lower tiers obey higher ones; a conflict escalates upward.

## the round

A round runs from a prompt to a green tree. Two voices, never mixed: `log/mat.md` is the
director's (append-only; the prompt in his own words) and `log/agt.md` the agent's (one entry per
round, H1 = `# YYYY-MM-DD`, topic subsections under `##`). `now.md` is the only compression of
both. **Verify the prompt before working:** restate scope, out-of-scope and binding constraints in
a few lines; ask when the restatement and the prompt disagree.

## rhythm

Each round is one breath. **Expand**: generate paths toward the objective, build, make it work.
**Compress**: judge against the objective, kill with reasons, fold what survived into fewer
concepts, lines and files, name the one next move (`skills/compress`). Every round ends compressed.

## writing

- **Verify before writing; write by genre.** Check figures, quotes and results at the source and
  state experimental scope or uncertainty honestly, without turning verification into a quota on
  prose. Essays lead with the insight and experimental story, with sources at the end and no inline
  audit stamps; architecture maps lead with the idea, diagrams and real empirical results, while
  market/field maps keep headline figures and evidence labels. Plain voice (`foundation.md` `pub`).

## roles and models

Roles are portable; routes are config. A route is `vendor/model`; `:effort` is the tier it is bought
at. No skill, gate or test names a model; this table is the project's single route config.

| tier | route (2026-12) | effort | billing | for |
|---|---|---|---|---|
| director | mat | - | - | direction, judgement, pushes |
| base | `deepseek/deepseek-flash` | max | per-token pool, shared | lanes, bulk, extraction, drafts |
| capable | `gemini/gemini-helium` or `gemini/gemini-4-neon` (plan; base route at limit) | high | plan | plans, merges, code |
| wisdom | `gemini/gemini-4-neon` (plan; base route at limit) | xhigh | plan | judgement nothing cheaper can make |
| critic | `deepseek/deepseek-flash` (main, if not author; else `minimax/minimax-m4` or `moonshotai/kimi-k3.1-pro`) | max | per-token pool | review, adversarial passes |

The critic is dynamic (`deepseek/deepseek-flash` at `max` when it did not author; else another
family). Active on `gemini/gemini-4-neon`
(`gemini/gemini-helium` replaces hydrogen); if a Gemini plan hits its limit, capable and wisdom
fall back to the base route. Billing is two purses: a plan never runs parallel lanes, a strong
per-token route never does bulk. Default is **none**: one session, direct; delegate when it earns it.

## log

- `log/mat.md`: mat's log, append-only; the latest prompt at the bottom is the task.
- `log/agt.md`: the agent's replies, append-only, one entry per round, H1 = `# YYYY-MM-DD`.

## skills

| skill | use when |
|---|---|
| `kickoff` | a project starts or its bet changes |
| `mode` | writing or changing code: make it work, make it right, practice |
| `review` | a change, plan or artifact needs a critic from another family |
| `delegate` | work could fan out: roles, patterns, briefs, integration |
| `restructure` | reshaping code without changing behaviour |
| `compress` | a round ends, or code, docs or skills have grown |
| `dream` | logs outpace docs or wiki, or `wiki/conjectures.md` stalls: replay, pair, judge |
| `harvest` | a lesson holds beyond one project, or a project takes in ini |

## gates

`uv run python -m ci gates` - red blocks the change; `--prove` plants a defect per gate in a
scratch copy. Rules and the gate table: `code-standard.md`. Debt in `ci/ceilings.json` only shrinks
(`--record` lowers it). `.githooks/pre-push` (`git config core.hooksPath .githooks`) blocks pushes
to `master` when red. `uv run python -m pub.cli.check` checks every piece on the shelf.

## do

- One piece = one folder = one self-contained `index.html` (inline CSS/JS/SVG, data embedded) plus
  its `og.png`; it opens from `file://` with the network off. No trackers, analytics, cookies,
  external fonts or CDNs.
- Relative links only; the exception is link-preview metadata (`og:*`, `twitter:*`, `canonical`),
  which points at `https://taoaieng.io/pub/...`. Every page carries it.
- Verify rendered HTML in headless Chromium before claiming done: text inside its SVG box, the
  390 px feed with every card open with no horizontal overflow, and a phone landing on the
  whole-graph view with a second tap opening the feed.
- Pieces share the map engine `infog/closing-doors/research/src/engine.js`; fix it there once.
- Archive by re-running `tools/` scripts, never by hand-editing `archive/`; archived text stays as
  published.
- English for pieces and logs; a quote keeps its original language with a translation beside it.
- Do not push unless mat says so.

## don't

- Don't commit anything private: holdings, positions, amounts, addresses, phone numbers, family,
  health, an employer's internal material, or anything from a private vault that is not an idea.
  `archive/` is the one exception: it keeps what mat already chose to publish himself.
- Don't present a piece as financial advice or a forecast as a fact.
- Don't copy the CV here: it lives in `adrianmatias.github.io` and is linked.
- Don't set a custom domain on this repo; `taoaieng.io` belongs to the user site.

## commands

```
uv sync                                       # the environment, from uv.lock
uv run python -m ci gates                     # every gate (--prove, --record, --only <gate>)
uv run pytest                                 # the behaviour suite alone
uv run python -m ci domain --write            # re-render the ontology into domain.md
uv run python -m pub.cli.check                # every piece on the shelf against the shelf rule
```
