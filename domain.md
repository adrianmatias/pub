# domain

Tier 3. The words pub uses, what each one means here and what it is not, then the ontology,
rendered from the code by `uv run python -m ci domain --write`, never typed by hand. The domain
gate fails when the rendered block is older than the code.

## language

| term | means | is not |
|---|---|---|
| shelf | every piece the site serves: `essays/`, `infog/`, `archive/` | a blog engine |
| piece | one folder: a self-contained `index.html` plus `og.png` | a template plus a data file |
| essay | a prose piece under `essays/<slug>/`, sources in the list at the end | analytic reporting with evidence labels |
| infog | a zoomable map piece under `infog/<slug>/`, built from `research/src/` | an essay |
| engine | the one shared map engine (`infog/closing-doors/research/src/engine.js`) | a per-piece fork |
| archive | what mat published elsewhere, kept as published | new writing |
| preview | `og.png` (1200x630) and the tags that point a link card at it | a hero image inside the page |
| defect | one way a piece breaks the shelf's rule, as `Piece.defects()` names it | a style preference |
| gate | a deterministic check with a witness it must reject | a lint suggestion |
| witness | files planted in a scratch copy that must turn one gate red | a test of the project |
| finding | one defect: path, line, rule, message, and the function when one is named | a warning |
| ratchet | recorded debt per gate and key that may shrink and never grow | an ignore list |
| harness | `ci/`: the gates, the ratchet and the ontology renderer, run from the tree | an installed package |
| conjecture | a falsifiable, hard-to-vary claim with an id and its refutation condition in `wiki/conjectures.md` | a vibe |
| scale | the dimension, the cardinality or the impact of the problem a piece is about: what the thesis, the solution and the alternative each change | a receipt |
| receipt | a count of the work itself (gates, tests, lines, commits, runs), kept in the repo or the paper, one link away | the scale of the problem |

<!-- ontology:begin — `python -m ci domain --write` renders this block; a stale block is red -->

## ontology

```mermaid
flowchart LR
  cli
  core
  pub
  cli --> core
```

### cli

The run layer: one module per command line, parsing arguments and nothing else.

No entities: a run layer or a module of pure helpers.

### core

The kernel: the concepts every component shares, each with one home.

| entity | kind | is | has | what it is |
|---|---|---|---|---|
| `Piece` | value |  |  | One published piece: the folder it lives in, its page and its preview image. |

### pub

pub: the public shelf, and the package its own checks are built in.

No entities: a run layer or a module of pure helpers.

<!-- ontology:end -->
