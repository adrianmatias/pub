// ---------- The Sovereign Triad: ini · phi · sah (verified on disk 17 Dec 2026) ----------
const INI = "https://github.com/adrianmatias/ini/blob/main/";
const PHI = "https://github.com/adrianmatias/phi/blob/main/";
const SAH = "https://github.com/adrianmatias/sah/blob/main/";

const PILLARS = [
  { gx: -1, t: "I · ini", s: "crystal · goals" },
  { gx: 0,  t: "II · phi", s: "spiral · runtime", now: true },
  { gx: 1,  t: "III · sah", s: "orion · systems", now: true },
  { gx: 2,  t: "IV · triad", s: "flows · outward" }
];

const DATA = {
start: "thesis",
kicker: "sovereign AI architecture · ini · phi · sah · 17 Dec 2026",
title: "The Sovereign Triad",
subtitle: "One method in three decoupled repositories: ini sets structure and gates, phi is the runtime where a model reasons through code, and sah is the graph of judgement an agent consults before a hard decision.",
feedHint: "Start with the triad thesis, why three sovereign repositories outperform a coupled monolith, and the shared visual grammar. Then walk each vertex (ini crystal, phi spiral, sah Orion) from core design to verified proof, ending with the six distillation flows and outward AI engineering work.",
lead: ["thesis", "why-three", "grammar"],
tail: ["method"],
sections: [
  { t: "I · ini (Structure & Goals)", s: "crystal seed · structure and gates", ids: ["ini-crystal", "ini-gates"] },
  { t: "II · phi (Runtime & Proof)", s: "recursive REPL primitive · frozen folds", ids: ["phi-spiral", "phi-proof"], now: true },
  { t: "III · sah (Judgement & Systems)", s: "Orion constellation · deterministic lexical walk", ids: ["sah-orion", "sah-hash"], now: true },
  { t: "IV · The Entity Working Outward", s: "six distillation flows · outward work · held tensions", ids: ["triad-edges", "triad-outward"] }
],
bands: [
  ...PILLARS.map(p => ({ x: p.gx * 1800 - 600, y: -3780, html: `${p.t}<small>${p.s}</small>`, cls: p.now ? "now" : "" })),
  { x: -2400, y: -2070, html: "the three vertices ↓", cls: "layer" },
  { x: -2400, y: -590,  html: "proof & outward work ↓", cls: "layer" }
],
nodes: [

// ───────────────────────────── row -2: THE ENTITY (crown)
{ id: "grammar", gx: -1, gy: -2, hue: "ink", short: "visual grammar", lane: "entity", h: 1020,
  kicker: "shared identity · three symbols, one canvas", title: "Visual & Conceptual Grammar",
  feedKicker: "entity · shared identity",
  big: { v: "one method", u: "three forms", l: "cobalt crystal (ini), teal golden spiral (phi), gold Orion hourglass (sah)" },
  verdict: "Each repository carries the physical form of its engineering job, unified by one celestial-slate surface and Orion's Belt.",
  pill: "crystal · spiral · orion",
  lede: "A multi-repository system stays legible when each part carries a distinct form instead of generic dashboard chrome. `ini`, `phi`, and `sah` share one dark celestial-slate canvas (`#060911` to `#131E34`), one typography scale, and one unifying triad diagram (`*-triad.svg`) copied into each repository by hand, with no cross-repo file links [1][2][3].",
  left: (id, nw) => nw ? visualGrammarHTML() : `<figure class="chart">${visualGrammarSVG()}<div class="cs">${rich("Signature forms across `ini/assets/`, `phi/assets/`, and `sah/assets/` [1][2][3].", id)}</div></figure>`,
  right: id => factsTable([
    ["ini · crystal", "**Faceted cobalt crystal (`#4C8BF5`)**: a seed and deterministic lattice that lowers generative entropy [1][4]", "FACT"],
    ["phi · spiral", "**Teal golden spiral (`#4AD6CE`)**: recursive self-similarity expanding cleanly from one `invoke` primitive [2]", "FACT"],
    ["sah · orion", "**Egyptian gold Orion (`#E8BA54`)**: a traversable constellation with Orion's Belt as center mark and dashed tension chords [3]", "FACT"],
    ["unity rule", "Each repository stores its own copy of the canonical triad SVG (`ini-triad.svg`, `phi-triad.svg`, `sah-triad.svg`), honouring `distill-dont-link` [1][2][3]", "FACT"]], id),
  take: { q: "I praise what subtracts from me, because what remains gets closer to who I really am.", who: "Adrian Matias · public X archive (sah: x-posts)", tr: "Subtraction shapes both the prose voice and the minimal geometry of all three repos." },
  tellLeft: true,
  tell: "**Recognition without branding noise.** One glance tells the reader whether a page governs structure (cobalt lattice), executes code (teal spiral), or routes judgement (gold stars).",
  src: [["ini: README.md & assets/ini-banner.svg, ini-triad.svg", INI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: README.md & assets/phi-triad.svg", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["sah: README.md & assets/sah-triad.svg", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/x-posts.md (public X archive, 2014-2026)", SAH + "graph/units/x-posts.md", "16 Dec 2026", "FACT"]] },

{ id: "thesis", gx: 0, gy: -2, hue: "gold", short: "the sovereign triad", lane: "entity", h: 1080,
  kicker: "sovereign AI entity · ini · phi · sah · 17 Dec 2026", title: "The Sovereign Triad",
  feedKicker: "core thesis · ini · phi · sah", feedTitle: "Three decoupled vertices acting as one engineering entity",
  big: { v: "one method", u: "three parts", l: "structure (ini) + runtime (phi) + judgement (sah), joined by semantic distillation and pointed outward" },
  verdict: "An AI engineering stack becomes durable when structure, runtime, and judgement live in three sovereign repositories that sharpen each other without runtime coupling.",
  pill: "structure · runtime · judgement",
  lede: "Frontier models improve every quarter while monolithic agent frameworks rot under their own glue. **The Sovereign Triad** splits sovereign AI engineering into three minimal repositories, each owned in plain text and code on disk: **`ini`** (the crystal lattice of structure, goals, and witness-proven gates) [1], **`phi`** (the golden spiral of a runtime where a model reasons through code) [2], and **`sah`** (the Orion constellation, a graph of judgement an agent consults before a hard decision) [3]. Joined by deliberate semantic distillation (`distill-dont-link`) [4], the triad exists to point **outward** at production ML, evaluations, research builds, and hard decisions.",
  left: (id, nw) => (nw ? triadTriangleHTML() : `<figure class="chart">${triadTriangleSVG()}<div class="cs">${rich("The canonical Triad map stored identically in `ini/assets/ini-triad.svg`, `phi/assets/phi-triad.svg`, and `sah/assets/sah-triad.svg` [1][2][3].", id)}</div></figure>`) +
    `<div class="bb"><div class="bull"><h4>why it holds</h4>${rich("Every repository stays green if the other two vanish; each already carries its own mechanical proof, from witness-proven gates in `ini` to frozen folds in `phi` and live briefs in `sah` [1][2][3].", id)}</div><div class="bear"><h4>what would kill it</h4>${rich("If maintaining three decoupled repos costs more than a monolith, if `phi`'s lean harness falls behind bloated rivals on unseen folds (`c8`), or if `sah` stops moving real decisions across two consecutive consumer rounds (`c4`) [1][2][3].", id)}</div></div>`,
  right: id => `<div class="grid2">
    ${cell("ini · Structure", "crystal · goals", "**Entropy-decreasing seed**: a tiered steering ladder, a small portable knowledge base, and a `ci/` harness whose gates are witnessed failing before green [1].", "crystal seed", true, id)}
    ${cell("phi · Runtime", "spiral · execution", "**One recursive primitive**: `invoke` over an isolated subprocess Python REPL, a kernel small enough to read in one sitting and a harness tested against frozen folds [2].", "one primitive", true, id)}
    ${cell("sah · Judgement", "orion · systems", "**Traversable wisdom graph**: dated claims, typed assertion edges, held tensions, and a pure-stdlib lexical walk that returns a budgeted brief or an explicit miss [3].", "graph on disk", true, id)}
    ${cell("Outward Purpose", "zero-to-one -> compound", "Dogfooding sharpens the triad; **outward AI engineering work** (production ML, evals, architecture reviews, hard calls) is why it exists [3][4].", "deliberate redundancy", false, id)}
  </div>`,
  take: { q: "Human consciousness creates from zero to one, chatbots amplify human intelligence, judgement and wisdom, agentic AI compounds the amplification across iterations beyond the first horizon.", who: "Adrian Matias · public X archive (cited in sah/README.md)", tr: "The triad organizes that compounding loop: ini bounds it, phi iterates it, sah steers it." },
  tellLeft: true,
  tell: "**Explore each pillar.** Open [`ini: Constraining the Generative`](../ini/) for the deep dive on gates and OOP discipline, and [`phi: One Recursive Primitive`](../../essays/phi/) for the full empirical harness anatomy.",
  src: [["ini: README.md, foundation.md, domain.md (commit f1ce1a1)", INI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: README.md, paper/paper.tex (commit 6e0640e; code baseline c235e2c)", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["sah: README.md, graph/seed.md (commit c281f10)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/distill-dont-link.md & systems-over-goals.md", SAH + "graph/units/distill-dont-link.md", "16 Dec 2026", "FACT"]] },

{ id: "why-three", gx: 1, gy: -2, hue: "rust", short: "why three repos", lane: "entity", h: 1020,
  kicker: "architecture · separation of clocks", title: "Why Three, Instead of One Monolith",
  feedKicker: "entity · separation of clocks",
  big: { v: "none", u: "shared runtime", l: "three sovereign repositories with independent lifecycles and no shared runtime dependency" },
  verdict: "Structure, execution, and judgement evolve on incompatible clocks; forcing them into one package turns every update into coupling debt.",
  pill: "goals vs runtime vs systems",
  lede: "A common instinct is to bundle standards, agent runtime, and memory into one mega-framework. The triad rejects that trade. Following Scott Adams's **systems-over-goals** distinction (`sah: systems-over-goals`) [1], `ini` runs on **goals** (bounded episodes that close when gates pass), `phi` runs on **frozen benchmarks** (changes survive only if empirical folds improve), and `sah` runs on **systems** (an unbounded evolutionary graph that accumulates dated claims and tensions across years) [1][2][3].",
  left: (id, nw) => nw ? goalsVsSystemsHTML() : `<figure class="chart">${goalsVsSystemsSVG()}<div class="cs">${rich("Three incompatible clocks reconciled by `distill-dont-link` (`sah/graph/units/systems-over-goals.md`) [1][2].", id)}</div></figure>`,
  right: id => factsTable([
    ["different clocks", "`ini` changes slowly (portable principles); `phi` iterates fast against evals; `sah` grows continuously from lived experience [1][2][3]", "FACT"],
    ["different audiences", "A team can clone `ini` for Python CI without touching `phi`, install `phi` (`uv tool install`) without reading `sah`, or query `sah` from any harness [2][3][4]", "FACT"],
    ["blast radius", "If one repository fails or breaks a bet, the other two stay self-contained and runnable offline [2]", "FACT"],
    ["honest tension", "`sah` records explicit `tensions` edges against `ini` (`ini tensions sah`, `context-md-is-redundant tensions ini`) rather than hiding contradictions inside one doc tree [1][5]", "FACT"]], id),
  tellLeft: true,
  tell: "**Coupling hides decay; sovereignty exposes it.** When three repos communicate only by explicit distillation, any dead rule or broken abstraction is visible at the boundary.",
  src: [["sah: graph/units/systems-over-goals.md & scott-adams.md", SAH + "graph/units/systems-over-goals.md", "16 Dec 2026", "FACT"],
    ["sah: graph/units/distill-dont-link.md", SAH + "graph/units/distill-dont-link.md", "16 Dec 2026", "FACT"],
    ["phi: README.md (install & evidence)", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["ini: objective.md (claim, target, kill)", INI + "objective.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/context-md-is-redundant.md", SAH + "graph/units/context-md-is-redundant.md", "16 Dec 2026", "FACT"]] },

{ id: "method", gx: 2, gy: -2, hue: "ink", short: "ledger & limits", lane: "entity", h: 1020,
  kicker: "provenance · verified on disk · 17 Dec 2026", title: "Ledger, Provenance & Limits",
  feedKicker: "method · ledger & limits",
  big: { v: "scale here", u: "receipts in the repo", l: "every claim traced to a public commit on disk across ini, phi, and sah; the prose gives the scale of the problem, the counts of the work stay in the repositories" },
  verdict: "Every claim, figure, and quote on this map traces to a public commit on disk, audited by a second model family.",
  pill: "proof over prose",
  lede: "Every claim on this map was checked against the public repositories on **17 December 2026**: **`ini`** at `f1ce1a1` [1], **`phi`** at `6e0640e` (code and benchmark baseline `c235e2c`) [2], and **`sah`** at `c281f10` [3]. Following `proof-over-prose` and `score-travels-with-its-scope`, the prose carries the idea and the scale of its problem: its dimension, its cardinality, the impact of the thesis, the solution and the alternative. The counts of the work (gates, tests, lines, commits, runs) stay in the repositories and the paper, and a figure appears in a sentence only where the claim turns on it, with its scope [2][4].",
  left: id => factsTable([
    ["ini · f1ce1a1", "a portable knowledge base, a `ci/` harness whose gates are witnessed failing through `--prove`, and a public-surface test suite; the line counts, entity map, and test counts live in the repository [1]", "FACT"],
    ["phi · 6e0640e", "one recursive kernel with a small dependency set, witness-proven gates, and a published benchmark log; the footprint, entity map, and trial counts live in the repository and the paper [2]", "FACT"],
    ["sah · c281f10", "a dated claim graph with typed edges and held tensions, a pure-stdlib lexical walk, graph gates over the graph and distilled code gates over the code, and a public-surface test suite; the counts live in the repository [3]", "FACT"],
    ["cross-family review", "Authoring model: Gemini; independent adversarial audit: DeepSeek (`effort=high`), with findings adjudicated in `pub/log/agt.md` [5]", "FACT"]], id),
  right: id => cites(`<div class="prose"><p><b>What this map cannot prove.</b> Green CI gates, strong single-model benchmark slices, and a wide retrieval surface do not prove commercial market pull or multi-year superiority across future frontier models. Open conjectures (<code>ini</code> <code>c1-c3</code>, <code>phi</code> <code>c7-c9</code>/<code>c18</code>/<code>c20</code>, <code>sah</code> <code>c1-c5</code>) carry explicit refutation criteria [1][2][3].</p><p><b>Privacy boundary.</b> All three repositories and <code>pub</code> are public. Private working vaults feed the public graph only through the <code>distill-never-transfer</code> boundary: distilled public ideas only, zero client names, credentials, or personal holdings [3].</p><p><b>Sibling deep dives:</b> <a href="../ini/">ini: Constraining the Generative</a> · <a href="../../essays/phi/">phi: One Recursive Primitive</a> · <a href="../../essays/the-next-last-bottleneck/">The Next Last Bottleneck</a> · <a href="../../">pub shelf</a>.</p></div>`, id),
  tellLeft: true,
  tell: "**Check the raw files yourself.** Every tile carries numbered citations to exact repository paths, JSONL result logs, and primary papers.",
  src: [["ini repository at commit f1ce1a1 (live CI + pytest verification)", INI + "README.md", "17 Dec 2026", "FACT"],
    ["phi repository at commit 6e0640e / code baseline c235e2c (paper v0.2 & benchmarks)", PHI + "paper/paper.tex", "17 Dec 2026", "FACT"],
    ["sah repository at commit c281f10 (sah check, ci gates, pytest)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/score-travels-with-its-scope.md", SAH + "graph/units/score-travels-with-its-scope.md", "16 Dec 2026", "FACT"],
    ["pub: AGENTS.md (cross-family review & proof-over-prose contract)", "https://github.com/adrianmatias/pub/blob/master/AGENTS.md", "17 Dec 2026", "FACT"]] },

// ───────────────────────────── row -1: THE THREE VERTICES + SIX FLOWS
{ id: "ini-crystal", gx: -1, gy: -1, hue: "ink", short: "ini: crystal seed", lane: "vertex", h: 1040,
  kicker: "vertex I · structure · goals", title: "ini: The Crystal & Seed Lattice",
  feedKicker: "I · ini · the crystal",
  big: { v: "one sitting", u: "portable knowledge", l: "the whole knowledge base reads in one sitting and shapes every new repository from day one" },
  verdict: "ini is a crystal, a seed, and a lattice: an entropy-decreasing force that turns probabilistic code generation into bounded engineering.",
  pill: "crystal · seed · lattice",
  lede: "Left unconstrained, LLMs generate plausible code with rising structural entropy: ungrounded wire shapes, piles of loose helper functions, and inert checks. **`ini`** acts as a crystal seed dropped into a fresh repository [1][2]. An ordered steering ladder (`objective > foundation > domain > code-standard > gates & tests > implementation`) gives any human or agent an unambiguous tie-breaker when local code conflicts with system intent [2][3].",
  left: (id, nw) => nw ? iniCrystalHTML() : `<figure class="chart">${iniCrystalSVG()}<div class="cs">${rich("Entropy reduction through `ini`'s steering ladder and deterministic lattice (`ini/assets/ini-banner.svg`, `foundation.md`) [1][2].", id)}</div></figure>`,
  right: id => `<div class="grid2">
    ${cell("Tier 1 · Objective", "loss = 0", "Every project opens with a machine- or stranger-checkable target, explicit non-goals, and a dated kill criterion [3].", "objective.md", true, id)}
    ${cell("Tier 2 · Foundation", "simplicity leads", "Compression as core intelligence, expand-then-compress rhythm, and four lenses (Taleb, Deutsch, Karpathy, Chollet) [2].", "foundation.md", false, id)}
    ${cell("Tier 3-4 · Shape", "concept = class", "Illegal states unconstructible, a `domain.md` rendered from the AST, and gates on free functions per module and on complexity [4].", "domain & standard", true, id)}
    ${cell("Budgeted Skills", "plain markdown", "`kickoff`, `mode`, `delegate`, `review`, `compress`, `dream`, `restructure`, `harvest`: each a plain markdown file under a line cap (`skills/*/SKILL.md`) [1][2][4].", "skills/*/SKILL.md", false, id)}
  </div>`,
  take: { q: "Good explanations have low entropy, because a minor rearrangement is meaningful to the whole.", who: "Adrian Matias · public X archive (epigraph on ini-banner.svg)", tr: "A crystal lattice is the engineering analogue of a hard-to-vary Deutsch explanation." },
  tellLeft: true,
  tell: "**Go deeper on ini.** The dedicated map [`ini: Constraining the Generative`](../ini/) unpacks every gate, the CRAP contract, and the deterministic dream loop.",
  src: [["ini: README.md & assets/ini-banner.svg", INI + "README.md", "17 Dec 2026", "FACT"],
    ["ini: foundation.md (tiers, rhythm, lenses)", INI + "foundation.md", "17 Dec 2026", "FACT"],
    ["ini: objective.md (claim, target, not, kill)", INI + "objective.md", "17 Dec 2026", "FACT"],
    ["ini: code-standard.md (shape, boundaries, refusals)", INI + "code-standard.md", "17 Dec 2026", "FACT"]] },

{ id: "phi-spiral", gx: 0, gy: -1, hue: "sea", short: "phi: one primitive", lane: "vertex", h: 1040,
  kicker: "vertex II · runtime · execution", title: "phi: One Recursive Primitive",
  feedKicker: "II · phi · the spiral",
  big: { v: "one primitive", u: "recursive runtime", l: "a model reasons through code in an isolated Python REPL, inside a kernel small enough to read" },
  verdict: "Collapse agent orchestration into one recursive Python REPL primitive anchored on three vertices: statistical learning, symbolic code, and metacognition.",
  pill: "one primitive",
  lede: "A harness is a temporary scaffold: every model upgrade deletes part of what bespoke workflow graphs used to do (`c8`) [1]. **`phi`** bets on the opposite extreme: one recursive primitive `invoke(task, *, model, effort, **inputs)` (with `delegate` and `swarm` built directly on top of `invoke`) running inside a `/dev/null`-isolated subprocess Python REPL, inside a kernel small enough to read in one sitting and a dependency set small enough to audit (`core`, `hooks`, `repl`, `runtime`, and entry; deps `pydantic` and `rich`) [2].",
  left: (id, nw) => nw ? phiPrimitiveHTML() : `<figure class="chart">${phiPrimitiveSVG()}<div class="cs">${rich("Three-vertex harness bet and single recursive kernel (`phi/paper/paper.tex` Section 2) [2].", id)}</div></figure>`,
  right: id => factsTable([
    ["Statistical vertex", "Native `python(code)` tool with full `reasoning_content` replay across direct HTTP and official CLI backends (`deepseek`, `openrouter`, `gemini-api`, `openai`, `local`, `agy-cli`, `claude-cli`, `codex-cli`, `gemini-cli`) [1][2]", "FACT"],
    ["Symbolic vertex", "Subprocess REPL with `/dev/null` stdio, a symbolic error-tail guard blocking premature exits (`c17`), a `domain.md` rendered from the AST, and witness-proven CI gates [2]", "FACT"],
    ["Metacognition", "Algebraic `Hook | Hook` composition (`RecursionLimit`, `BudgetPool`, `ReturnType`, `TraceHook`), acyclic `(turn, step)` `ExecutionGraph` (`c19`), deterministic `stop_reason`, inline `status_line` [2]", "FACT"],
    ["ARC-AGI framing", "Chollet (Dec 2024) and ARC Prize 2026 (Kamradt, Knoop) treat symbolic test-time synthesis and program verification as the core mechanism turning fluid reasoning into verifiable results [3][4][5]", "FACT"]], id),
  tellLeft: true,
  tell: "**Read the full preprint.** [`phi/paper/phi-paper.pdf`](https://github.com/adrianmatias/phi/blob/main/paper/phi-paper.pdf) (v0.2) and the essay [`phi: One Recursive Primitive`](../../essays/phi/) carry the full formal semantics and raw tables.",
  src: [["phi: README.md (architecture, backends, footprint)", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: paper/paper.tex (v0.2, commit c235e2c code baseline)", PHI + "paper/paper.tex", "17 Dec 2026", "FACT"],
    ["Chollet: OpenAI o3 Breakthrough High Score on ARC-AGI-Pub (checked 17 Dec 2026)", "https://arcprize.org/blog/oai-o3-pub-breakthrough", "20 Dec 2024", "FACT"],
    ["Kamradt: OpenAI's GPT-6 Astra on ARC-AGI-3 (harness-on verification, checked 17 Dec 2026)", "https://arcprize.org/blog/astra", "03 Sep 2026", "FACT"],
    ["Knoop: ARC Prize 2026 Results and Analysis (Year of Symbolic Modeling, checked 17 Dec 2026)", "https://arcprize.org/blog/arc-prize-2026-results-analysis", "04 Dec 2026", "FACT"]] },

{ id: "sah-orion", gx: 1, gy: -1, hue: "gold", short: "sah: Orion graph", lane: "vertex", h: 1040,
  kicker: "vertex III · judgement · systems", title: "sah: The Orion Constellation",
  feedKicker: "III · sah · Orion",
  big: { v: "graph", u: "of judgement", l: "atomic dated claims with When not boundaries, held tensions, and question themes; consulted before a hard decision" },
  verdict: "Models commoditize prose while diluting personal priors; sah compiles judgement into a traversable graph of bounded claims and held tensions.",
  pill: "bounded claims · held tensions",
  lede: "Frontier models know every textbook, yet recall of a practitioner's specific principles is blurry and context files bloat quickly. **`sah`** structures judgement as a directed graph on disk (`graph/seed.md` plus atomic markdown units) styled after Orion (`Sah`) [1][2]. Every unit states a **Claim**, **Why**, an explicit **`When not` boundary** (when the rule breaks), **Bearing**, **Recall** keys, typed **Edges**, and dated **Sources** [1].",
  left: (id, nw) => nw ? sahOrionHTML() : `<figure class="chart">${sahOrionSVG()}<div class="cs">${rich("Closed schema and Orion topology (`sah/README.md`, `graph/seed.md`, commit `c281f10`) [1][2].", id)}</div></figure>`,
  right: id => `<div class="grid2">
    ${cell("Closed Node Types", "one vocabulary", "Principles, verdicts, works, people, and systems, each typed in a closed schema and reached through question themes (`graph/themes.md`) [1][2].", "closed schema", true, id)}
    ${cell("Held Tensions", "typed edges", "Edges are typed assertions (`refines`, `instantiates`, `tensions`, `grounds`, `precedes`, `answers`). Contradictions stay visible beside the context that picks a side [1].", "tensions stay", true, id)}
    ${cell("When Not Bounds", "anti-dogma", "Every unit names the exact regime where its claim fails, preventing principles from collapsing into slogans [1][3].", "enforced by gate", false, id)}
    ${cell("Pure Stdlib Walk", "no embeddings", "No vector store, no embedding API, no model call per hop: deterministic lexical retrieval runs offline straight from Markdown (`pyproject.toml`) [1][4].", "offline walk", false, id)}
  </div>`,
  take: { q: "Real wisdom comes from links and associations across lived context, a sea of exploded possibilities that the human mind still navigates better than a token window.", who: "Adrian Matias · The Next Last Bottleneck (03 Dec 2026)", tr: "sah turns those lived associations into an inspectable, deterministic traversal surface." },
  tellLeft: true,
  tell: "**Value comes from cross-domain tension edges.** Open conjecture `c3` bets that graph value grows with cross-domain tension edges rather than raw node count [5].",
  src: [["sah: README.md (overview, domain model)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/seed.md & graph/themes.md (seed, edges, themes)", SAH + "graph/seed.md", "16 Dec 2026", "FACT"],
    ["sah: docs/approach.md (design assumptions & narrative)", SAH + "docs/approach.md", "16 Dec 2026", "FACT"],
    ["sah: graph/units/graph-retrieval-bounds.md", SAH + "graph/units/graph-retrieval-bounds.md", "16 Dec 2026", "FACT"],
    ["sah: wiki/conjectures.md (c1-c5)", SAH + "wiki/conjectures.md", "16 Dec 2026", "FACT"]] },

{ id: "triad-edges", gx: 2, gy: -1, hue: "rust", short: "six semantic flows", lane: "vertex", h: 1040,
  kicker: "triad dynamics · distill-dont-link", title: "Six Directed Flows (No Coupling)",
  feedKicker: "IV · triad · six flows",
  big: { v: "two-way", u: "distillation", l: "every pair of vertices exchanges distilled lessons in both directions with no runtime imports" },
  verdict: "The triad behaves as one entity because agents distil proven lessons across all six directed pairs while keeping every repository independent.",
  pill: "bidirectional distillation",
  lede: "If `ini`, `phi`, and `sah` never cross-pollinated, they would be three unrelated repos. If they imported one another as packages, one breaking commit would stall all three. Instead, `skills/harvest` and consumer rounds move verified lessons across all **six directed edges** by meaning (`distill-dont-link`) [1][2][3][4].",
  left: (id, nw) => nw ? sixEdgesHTML() : `<figure class="chart">${sixEdgesSVG()}<div class="cs">${rich("Recorded cross-repo transfers from `ini/log/agt.md`, `phi/log/agt.md`, and `sah/README.md` [1][2][3].", id)}</div></figure>`,
  right: id => factsTable([
    ["ini <-> phi", "`ini` seeded `phi`'s gate harness, its AST domain map, and its round rhythm; `phi` harvested back cross-family critic rules and API-vs-plan model roles into `ini` [1][2]", "FACT"],
    ["sah <-> phi", "`sah walk` surfaced `gates-must-fail` and `benchmarks-measure-memorization tensions proof-over-prose` during `phi` audits; `phi`'s queries uncovered BM25 retrieval fixes that landed back into `sah` [3]", "FACT"],
    ["ini <-> sah", "`ini` distilled its typed `ci/` gate harness and code standard into `sah`; `sah` returned Scott Adams's `systems-over-goals` frame and explicit tension boundaries on `ini` [3][4]", "FACT"],
    ["no lock-in", "No repository lists another triad repo in `pyproject.toml`; each installs on its own (`dependencies = ['pydantic']`, `['pydantic', 'rich']`, `[]`) [1][2][3]", "FACT"]], id),
  tellLeft: true,
  tell: "**Watch the loop close.** A bug caught by `phi` in the wild becomes a retrieval fix in `sah`, a new principle (`score-travels-with-its-scope`), and a stricter gate or review rule harvested up to `ini`.",
  src: [["ini: README.md & log/agt.md (harvest up & down)", INI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: README.md & wiki/learnings.md", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["sah: README.md (recent impact on real queries & round log)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/distill-dont-link.md", SAH + "graph/units/distill-dont-link.md", "16 Dec 2026", "FACT"]] },

// ───────────────────────────── row 0: PROOF & OUTWARD WORK
{ id: "ini-gates", gx: -1, gy: 0, hue: "ink", short: "ini: proven gates", lane: "proof", h: 1020,
  kicker: "vertex I proof · witness-proven lattice", title: "ini Proof: Witness-Proven Gates",
  feedKicker: "I · ini · mechanical proof",
  big: { v: "witnessed", u: "red before green", l: "every gate is mechanically seen failing on a synthetic fault before it is trusted green" },
  verdict: "A green check proves nothing until it has been observed failing; ini witnesses each gate red through --prove before trusting it green.",
  pill: "proven red",
  lede: "Checks written alongside code routinely turn out to be inert: wrong path, unexecuted branch, or silent pass when a tool is missing (`sah: gates-must-fail`) [1][2]. **`ini`'s `ci/` harness** holds the code to deterministic gates over lint, docs, annotations, types, surface, shape, complexity, duplication, dead code, the AST domain ontology, harness budgets, behaviour, and coverage; `uv run python -m ci gates --prove` injects a minimal broken fixture for each gate and requires every one of them to turn red [1][3].",
  left: (id, nw) => nw ? iniGatesHTML() : `<figure class="chart">${iniGatesSVG()}<div class="cs">${rich("The deterministic gates of `ci/`, each witnessed red via `--prove` (`ini/README.md`, `domain.md`) [1][3].", id)}</div></figure>`,
  right: id => cites(`<div class="prose"><p><b>Deliberate redundancy in practice.</b> Both <code>phi</code> and <code>sah</code> carry their own distilled copy of <code>ci/</code>, adapted to their own package layout and test suite. No shared PyPI package or git submodule links them [1][4].</p><p><b>Open falsifiers (2026-12-31).</b> Conjecture <code>c1</code> fails if refreshing a distillate costs more than re-distilling from scratch; <code>c2</code> fails if knowledge budgets must break their one-sitting caps to hold real procedures; <code>c3</code> tests transfer onto pre-3.14 repositories [5].</p></div>`, id),
  take: { q: "Sometimes the deepest coherence emerges when brute force meets its mirror in constraint.", who: "Adrian Matias · public X archive (cited in ini/README.md)", tr: "Witness-proven gates supply the deterministic mirror that bounds statistical generation." },
  tellLeft: true,
  tell: "**Proof travels with every repo.** `ini`, `phi`, and `sah` each carry their own distilled copy of the gate discipline and run it independently before `main` accepts a push.",
  src: [["ini: README.md & ci/ (live gates + --prove run, commit f1ce1a1)", INI + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/gates-must-fail.md", SAH + "graph/units/gates-must-fail.md", "16 Dec 2026", "FACT"],
    ["ini: domain.md (packages, DAG edges, AST entities)", INI + "domain.md", "17 Dec 2026", "FACT"],
    ["ini: wiki/learnings.md", INI + "wiki/learnings.md", "17 Dec 2026", "FACT"],
    ["ini: wiki/conjectures.md (c1-c5)", INI + "wiki/conjectures.md", "17 Dec 2026", "FORECAST"]] },

{ id: "phi-proof", gx: 0, gy: 0, hue: "sea", short: "phi: empirical proof", lane: "proof", h: 1060,
  kicker: "vertex II proof · frozen folds · same model", title: "phi Proof: Frozen Folds, Same Model",
  feedKicker: "II · phi · empirical evidence",
  big: { v: "tied first", u: "at lower cost", l: "same model across competing harnesses on Terminal-Bench 5.0, plus a blind third-family audit on unseen repositories" },
  verdict: "On identical models across frozen folds, a lean single-tool harness ties for first on public SWE tasks and reaches that score at lower cost.",
  pill: "frozen folds · same model",
  lede: "Public leaderboards mix models and harnesses. `phi` holds the model fixed (`deepseek-flash` at high effort, one standardized price list) and runs the same tasks across competing harnesses, publishing the raw rows, the small samples, and the reverted trials beside the result [1][2]. On the Terminal-Bench 5.0 slice, **`phi`** and Microsoft **`freehand`** tied for first, with `phi` spending less to reach the same score [2][3].",
  charts: [{
    kind: "bar",
    title: "Terminal-Bench 5.0 (deepseek-flash high): standardized USD cost per harness",
    xf: "$",
    L: 168,
    rows: [
      ["phi c17", 1.7019, "sea", "$1.70"],
      ["freehand_fair", 2.0259, "gold", "$2.03"],
      ["pi_ref", 1.6805, "ink", "$1.68"],
      ["opencode (1 exc)", 1.8271, "dim", "$1.83"],
      ["phi c15 pre-guard", 2.0802, "rust", "$2.08"],
      ["terminus-2 (1 exc)", 5.5764, "rust", "$5.58"]
    ],
    source: "One standardized price list for input, cached input, and output tokens; same model and tasks across harnesses. As of 17 Dec 2026, phi/wiki/benchmarks/terminal-bench-slice3-results.md (FACT)."
  }],
  right: id => factsTable([
    ["Output dominates cost", "Cached input is cheap and output tokens dominate a run's spend, so a harness that reasons less spends less; the per-arm token counts live in the benchmark log [1][4]", "FACT"],
    ["Reasoning replay (c11)", "Switching to a native `python(code)` tool with `reasoning_content` replay cut output volume and wall time, because the model stops losing its own chain of thought between turns [1][2]", "FACT"],
    ["Blind audit", "A blind third-family judge scored each harness on unseen repository tasks: the error-tail guard flipped the hard gates from mostly missed to all met, and a later revision cut turns with no regressions [2]", "FACT"],
    ["Negative knowledge", "Conjecture `c16` (removing the Python constraint check) kept turns flat and broke a repository task's word budget, so it was reverted bit-for-bit and published [2][4]", "FACT"],
    ["c17 symbolic guard", "Adding the error-tail completion guard with live `ctx` and `elapsed_s` lifted the Terminal-Bench slice and removed the exceptions [3]", "FACT"]], id),
  tellLeft: true,
  tell: "**Small-sample honesty.** On a slice this small the intervals overlap: the directional advantage is clear, while statistical power waits on larger unseen folds (`c8`) [1][3][4].",
  src: [["phi: paper/paper.tex (v0.2, completed and rolled-back trials)", PHI + "paper/paper.tex", "17 Dec 2026", "FACT"],
    ["phi: README.md (evidence summary & R8-J table)", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: wiki/benchmarks/terminal-bench-slice3-results.md (raw result rows)", PHI + "wiki/benchmarks/terminal-bench-slice3-results.md", "16 Dec 2026", "FACT"],
    ["phi: wiki/conjectures.md (c7-c20)", PHI + "wiki/conjectures.md", "16 Dec 2026", "FACT"]] },

{ id: "sah-hash", gx: 1, gy: 0, hue: "gold", short: "sah: lexical hash", lane: "proof", h: 1060,
  kicker: "vertex III proof · deterministic traversal", title: "sah Proof: The Deterministic Walk",
  feedKicker: "III · sah · proof & scale",
  big: { v: "lexical", u: "hash of judgement", l: "distinct questions reach distinct briefs, deterministically, offline, from plain Markdown" },
  verdict: "Pure-stdlib BM25F over a curated graph behaves like a hash of judgement: deterministic, dependency-free, and different for every distinct question.",
  pill: "one deterministic walk",
  lede: "A common critique of hand-curated graphs is that a small graph looks too small to cover varied engineering questions. `sah` answers with the shape of the walk itself: `walk` composes ordered subsets of nodes joined by typed edges, so the reachable surface grows far beyond the graph while every step stays inspectable and offline [1][2].",
  left: (id, nw) => (nw ? sahScaleHTML() : `<figure class="chart">${sahScaleSVG()}<div class="cs">${rich("The reachable surface of typed walks over a curated graph (`sah/README.md`, `graph-retrieval-bounds`) [1][2].", id)}</div></figure>`) + factsTable([
    ["Owned probe audit", "Distinct queries returned distinct briefs at a fixed budget, and the graph and code gates are witnessed failing before green [1]", "FACT"],
    ["Honest misses", "Unmatched vocabulary returns an empty miss rather than opaque vector similarity (`graph-retrieval-bounds`) [2]", "FACT"]], id),
  right: id => cites(`<div class="prose"><p><b>Real consumer impact (distilled).</b> During <code>phi</code> harness reviews, <code>sah walk</code> surfaced <code>coverage-is-not-a-gate</code>, <code>gates-must-fail</code>, and <code>benchmarks-measure-memorization tensions proof-over-prose</code>; during document reviews in a sibling workspace, <code>sah brief</code> caught a dropped judgement clause missed by deterministic format gates and an initial critic pass, yielding the new principle <code>score-travels-with-its-scope</code> [1].</p><p><b>Parked complexity (<code>c5</code>).</b> Local Hebbian usage-weighting is deliberately parked until two consecutive consumer rounds show unweighted BM25 ranking a routine path above a needed claim across several competing candidates, avoiding small-sample overfitting [3].</p></div>`, id),
  tellLeft: true,
  tell: "**Wait for measured friction before adding ML.** Pure-stdlib BM25F holds until a stranger-word audit misses a meaningful share of owned claims (`c1`) [3].",
  src: [["sah: README.md (walk surface, consumer impact, commit c281f10)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/graph-retrieval-bounds.md", SAH + "graph/units/graph-retrieval-bounds.md", "16 Dec 2026", "FACT"],
    ["sah: wiki/conjectures.md (c1-c5: BM25, distillation, tensions, Hebbian park)", SAH + "wiki/conjectures.md", "16 Dec 2026", "FORECAST"]] },

{ id: "triad-outward", gx: 2, gy: 0, hue: "gold", short: "outward & tensions", lane: "proof", h: 1020,
  kicker: "why it exists · held tensions & next bets", title: "Working Outward & Held Tensions",
  feedKicker: "IV · triad · outward & tensions",
  big: { v: "outward", u: "the real test", l: "dogfooding sharpens the three tools; real AI engineering & hard decisions justify them" },
  verdict: "The triad is not built to admire itself; its value is measured by external engineering work shipped and explicit tensions kept alive.",
  pill: "outward · falsifiable",
  lede: "Self-referential tooling easily becomes a hobby. All three repositories state the same exit condition: dogfooding tests the machinery, while **outward AI engineering work** (production ML systems, evaluation pipelines, research builds, architecture reviews, and high-stakes decisions) is why the triad exists [1][2]. Rather than smoothing away disagreements, the triad keeps its hardest internal tensions explicit [1][3].",
  left: id => cites(`<div class="px-grid">
    <div class="px-card"><b>ini tensions sah</b><span>Goals close bounded episodes (<code>ini</code>); systems compound forever (<code>sah</code>). Optimizing only for goals discards wisdom; optimizing only for systems never ships [1][3].</span></div>
    <div class="px-card"><b>context-md tensions ini</b><span>Prose agent files rot and become a bottleneck as models read code directly; <code>ini</code> survives only by keeping prose under strict line caps and pushing rules into gates [4].</span></div>
    <div class="px-card"><b>memorization tensions proof</b><span>Benchmarks decay into memorization over time; <code>phi</code> defends proof only through fresh unseen folds and honest small-sample intervals [2][5].</span></div>
    <div class="px-card win"><b>sovereign-core</b><span>Open weights, plain files on disk, multi-family models, and zero vendor lock-in keep the core operable even if any one cloud API disappears [6].</span></div>
  </div>`, id),
  right: id => factsTable([
    ["ini next falsifier", "By `2026-12-31`, prove ongoing projects keep `ini` gates green and refreshing distillates stays cheaper than rebuilding (`c1-c3`) [7]", "FORECAST"],
    ["phi next falsifier", "Test `c18` (turn-budget reflection before exit) and `c20` (unseen multi-model transfer beyond `deepseek-flash`) in isolated worktrees [2]", "FORECAST"],
    ["sah next falsifier", "Prove `sah` moves real decisions in consecutive external rounds (`c4`) and keep Hebbian weighting parked until real BM25 collisions occur (`c5`) [8]", "FORECAST"],
    ["Outward surface", "Production ML & agentic playbooks ([Ambiguity to Production](../../essays/ambiguity-to-production/)), sovereign local AI ([Closed vs Sovereign AI](../../essays/sovereign-ai/)), and open benchmarks [2]", "FACT"]], id),
  tellLeft: true,
  tell: "**Start anywhere in the triad.** Clone [`ini`](https://github.com/adrianmatias/ini) to shape a project, run [`phi`](https://github.com/adrianmatias/phi) (`uv tool install`) as your minimal REPL agent, or walk [`sah`](https://github.com/adrianmatias/sah) (`sah brief`) before a hard architectural call.",
  src: [["sah: README.md (the three-vertex triad working outward)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["phi: wiki/conjectures.md (c8, c18, c20)", PHI + "wiki/conjectures.md", "16 Dec 2026", "FORECAST"],
    ["sah: graph/units/systems-over-goals.md (ini tensions sah)", SAH + "graph/units/systems-over-goals.md", "16 Dec 2026", "FACT"],
    ["sah: graph/units/context-md-is-redundant.md", SAH + "graph/units/context-md-is-redundant.md", "16 Dec 2026", "FACT"],
    ["sah: graph/units/benchmarks-measure-memorization.md", SAH + "graph/units/benchmarks-measure-memorization.md", "16 Dec 2026", "FACT"],
    ["sah: graph/units/sovereign-core.md", SAH + "graph/units/sovereign-core.md", "16 Dec 2026", "FACT"],
    ["ini: wiki/conjectures.md (c1-c3)", INI + "wiki/conjectures.md", "17 Dec 2026", "FORECAST"],
    ["sah: wiki/conjectures.md (c4-c5)", SAH + "wiki/conjectures.md", "16 Dec 2026", "FORECAST"]] }

],
links: [
  ["thesis", "grammar", "shared visual forms"],
  ["thesis", "why-three", "separate clocks"],
  ["thesis", "method", "verified ledger"],
  ["thesis", "ini-crystal", "vertex I · structure"],
  ["thesis", "phi-spiral", "vertex II · runtime"],
  ["thesis", "sah-orion", "vertex III · judgement"],
  ["why-three", "triad-edges", "distill-dont-link"],
  ["ini-crystal", "ini-gates", "witness-proven gates"],
  ["phi-spiral", "phi-proof", "frozen folds"],
  ["sah-orion", "sah-hash", "lexical walk"],
  ["triad-edges", "triad-outward", "outward & tensions"],
  ["ini-gates", "phi-proof", "gates in phi"],
  ["sah-hash", "phi-proof", "priors & fixes"],
  ["ini-gates", "sah-hash", "ci/ in sah"]
]
};
