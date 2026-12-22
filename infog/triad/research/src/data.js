// ---------- The Sovereign Triad: ini · phi · sah ----------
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
ideaFirst: true,
start: "thesis",
kicker: "sovereign AI architecture · ini · phi · sah · Dec 2026",
title: "The Sovereign Triad",
subtitle: "Three decoupled repositories acting as one engineering method: ini sets structure and gates, phi runs recursive code-mode execution, and sah compiles lived judgement.",
feedHint: "Start with the triad thesis, why three sovereign repositories outperform a coupled monolith, and the shared visual grammar. Then walk each vertex (ini crystal, phi spiral, sah Orion) from core design to empirical proof, ending with the distillation flows and outward work.",
lead: ["thesis", "why-three", "grammar"],
tail: ["method"],
sections: [
  { t: "I · ini (Structure & Goals)", s: "crystal seed · steering ladder · witness-proven gates", ids: ["ini-crystal", "ini-gates"] },
  { t: "II · phi (Runtime & Proof)", s: "one recursive REPL primitive · frozen folds · same model", ids: ["phi-spiral", "phi-proof"], now: true },
  { t: "III · sah (Judgement & Systems)", s: "Orion constellation · bounded claims · deterministic walk", ids: ["sah-orion", "sah-hash"], now: true },
  { t: "IV · Working Outward", s: "two-way distillation · held tensions · open falsifiers", ids: ["triad-edges", "triad-outward"] }
],
bands: [
  ...PILLARS.map(p => ({ x: p.gx * 1800 - 600, y: -3780, html: `${p.t}<small>${p.s}</small>`, cls: p.now ? "now" : "" })),
  { x: -2400, y: -2070, html: "the three vertices ↓", cls: "layer" },
  { x: -2400, y: -590,  html: "proof & outward work ↓", cls: "layer" }
],
nodes: [

// ───────────────────────────── row -2: THE ENTITY (crown)
{ id: "grammar", gx: -1, gy: -2, hue: "ink", short: "visual grammar", tag: "crystal · spiral · orion", lane: "entity", h: 1020,
  kicker: "shared identity · three symbols, one canvas", title: "Visual & Conceptual Grammar",
  feedKicker: "entity · shared identity",
  verdict: "Each repository carries the physical form of its engineering job, unified by one celestial-slate surface and Orion's Belt.",
  pill: "crystal · spiral · orion",
  lede: "A multi-repository system stays legible when each vertex carries a distinct physical form instead of generic dashboard chrome. `ini`, `phi`, and `sah` share one dark celestial-slate canvas, one typography scale, and one unifying triad diagram copied cleanly into each repository with no cross-repo links.",
  left: (id, nw) => nw ? visualGrammarHTML() : `<figure class="chart">${visualGrammarSVG()}<div class="cs">${rich("Signature forms across `ini/assets/`, `phi/assets/`, and `sah/assets/`.", id)}</div></figure>`,
  right: id => factsTable([
    ["ini · crystal", "**Faceted cobalt crystal (`#4C8BF5`)**: a seed and deterministic lattice that lowers generative entropy"],
    ["phi · spiral", "**Teal golden spiral (`#4AD6CE`)**: recursive self-similarity expanding cleanly from one `invoke` primitive"],
    ["sah · orion", "**Egyptian gold Orion (`#E8BA54`)**: a traversable constellation with Orion's Belt as center mark and dashed tension chords"],
    ["unity rule", "Each repository keeps its own copy of the canonical triad SVG (`ini-triad.svg`, `phi-triad.svg`, `sah-triad.svg`), honouring `distill-dont-link`"]], id),
  take: { q: "I praise what subtracts from me, because what remains gets closer to who I really am.", who: "Adrian Matias · public X archive", tr: "Subtraction shapes both the prose voice and the minimal geometry of all three repos." },
  tellLeft: true,
  tell: "**Recognition without branding noise.** One glance tells the reader whether a page governs structure (cobalt lattice), executes code (teal spiral), or routes judgement (gold stars).",
  src: [["ini: README.md & assets/ini-banner.svg, ini-triad.svg", INI + "README.md", "Dec 2026"],
    ["phi: README.md & assets/phi-triad.svg", PHI + "README.md", "Dec 2026"],
    ["sah: README.md & assets/sah-triad.svg", SAH + "README.md", "Dec 2026"],
    ["sah: graph/units/x-posts.md (public X archive)", SAH + "graph/units/x-posts.md", "Dec 2026"]] },

{ id: "thesis", gx: 0, gy: -2, hue: "gold", short: "the sovereign triad", tag: "ini · phi · sah", lane: "entity", h: 1080,
  kicker: "sovereign AI entity · ini · phi · sah", title: "The Sovereign Triad",
  feedKicker: "core thesis · ini · phi · sah", feedTitle: "Three decoupled vertices acting as one engineering method",
  verdict: "An AI engineering stack stays durable when structure, runtime, and judgement live in three sovereign repositories that sharpen each other without runtime coupling.",
  pill: "structure · runtime · judgement",
  lede: "Frontier models improve every quarter while monolithic agent frameworks rot under their own glue. **The Sovereign Triad** splits sovereign AI engineering into three minimal repositories owned in plain text and code on disk: **`ini`** (structure, goals, and witness-proven gates), **`phi`** (one recursive Python REPL primitive), and **`sah`** (a traversable graph of dated claims and held tensions). Joined by deliberate distillation (`distill-dont-link`), the triad exists to point **outward** at production ML, evaluations, research builds, and hard decisions.",
  left: (id, nw) => (nw ? triadTriangleHTML() : `<figure class="chart">${triadTriangleSVG()}<div class="cs">${rich("The canonical Triad diagram stored independently in `ini`, `phi`, and `sah`.", id)}</div></figure>`) +
    `<div class="bb"><div class="bull"><h4>why it holds</h4>${rich("Every repository stays operable on disk if the other two vanish, and each carries its own mechanical proof: witness-proven gates in `ini`, frozen-fold benchmarks in `phi`, and deterministic lexical traversal in `sah`.", id)}</div><div class="bear"><h4>what would kill it</h4>${rich("If maintaining three decoupled repos costs more than a monolith, if `phi`'s lean harness falls behind heavy rivals on unseen folds (`c8`), or if `sah` stops moving real decisions across two consecutive consumer rounds (`c4`).", id)}</div></div>`,
  right: id => `<div class="grid2">
    ${cell("ini · Structure", "crystal · goals", "**Entropy-decreasing seed**: an ordered steering ladder from objective to code, AST-rendered domain map, and witness-proven gates (`--prove`).", "bounded goals", true, id)}
    ${cell("phi · Runtime", "spiral · execution", "**One recursive primitive**: `invoke` over an isolated subprocess Python REPL, with algebraic hooks, live AST dataflow, and direct HTTP/CLI backends.", "code-mode loop", true, id)}
    ${cell("sah · Judgement", "orion · systems", "**Traversable wisdom graph**: atomic dated claims with `When not` boundaries and held tensions, walked lexically offline with an explicit miss.", "compounding priors", true, id)}
    ${cell("Outward Purpose", "zero-to-one -> compound", "Dogfooding sharpens the triad; **outward AI engineering work** (production ML, evals, architecture reviews, hard calls) is why it exists.", "deliberate redundancy", false, id)}
  </div>`,
  take: { q: "Human consciousness creates from zero to one, chatbots amplify human intelligence, judgement and wisdom, agentic AI compounds the amplification across iterations beyond the first horizon.", who: "Adrian Matias · public X archive", tr: "The triad organizes that compounding loop: ini bounds it, phi iterates it, sah steers it." },
  tellLeft: true,
  tell: "**Explore each pillar.** Open [`ini: Constraining the Generative`](../ini/) for gates and OOP modularity, [`phi: One Recursive Primitive`](../../essays/phi/) for the empirical harness study, and [`sah: Constellation of Judgement`](../../essays/sah/) for the graph design.",
  src: [["ini: README.md, foundation.md, domain.md", INI + "README.md", "Dec 2026"],
    ["phi: README.md & open-research preprint v0.2", PHI + "README.md", "Dec 2026"],
    ["sah: README.md & graph/seed.md", SAH + "README.md", "Dec 2026"],
    ["sah: graph/units/distill-dont-link.md & systems-over-goals.md", SAH + "graph/units/distill-dont-link.md", "Dec 2026"]] },

{ id: "why-three", gx: 1, gy: -2, hue: "rust", short: "why three repos", tag: "separate clocks", lane: "entity", h: 1020,
  kicker: "architecture · separation of clocks", title: "Why Three, Instead of One Monolith",
  feedKicker: "entity · separation of clocks",
  verdict: "Structure, execution, and judgement evolve on incompatible clocks; forcing them into one package turns every update into coupling debt.",
  pill: "goals vs runtime vs systems",
  lede: "A common instinct is to bundle standards, agent runtime, and memory into one mega-framework. The triad rejects that trade. Following Scott Adams's **systems-over-goals** distinction, `ini` runs on **goals** (bounded episodes that close when gates pass), `phi` runs on **frozen benchmarks** (changes survive only when unseen folds improve), and `sah` runs on **systems** (an unbounded graph of dated claims and tensions that compounds across years).",
  left: (id, nw) => nw ? goalsVsSystemsHTML() : `<figure class="chart">${goalsVsSystemsSVG()}<div class="cs">${rich("Three incompatible clocks reconciled by `distill-dont-link`.", id)}</div></figure>`,
  right: id => factsTable([
    ["different clocks", "`ini` changes slowly (portable principles); `phi` iterates fast against frozen evals; `sah` grows continuously from lived experience"],
    ["different audiences", "A team can adopt `ini` for Python CI without touching `phi`, install `phi` (`uv tool install`) without reading `sah`, or query `sah` from any harness"],
    ["blast radius", "If one repository fails or breaks a bet, the other two remain self-contained and runnable offline"],
    ["honest tension", "`sah` records explicit `tensions` edges against `ini` (`ini tensions sah`, `context-md-is-redundant tensions ini`) rather than hiding contradictions inside one doc tree"]], id),
  tellLeft: true,
  tell: "**Coupling hides decay; sovereignty exposes it.** When three repos communicate only by explicit distillation, any dead rule or broken abstraction becomes visible at the boundary.",
  src: [["sah: graph/units/systems-over-goals.md & scott-adams.md", SAH + "graph/units/systems-over-goals.md", "Dec 2026"],
    ["sah: graph/units/distill-dont-link.md", SAH + "graph/units/distill-dont-link.md", "Dec 2026"],
    ["phi: README.md (install & evidence)", PHI + "README.md", "Dec 2026"],
    ["ini: objective.md (claim, target, not, kill)", INI + "objective.md", "Dec 2026"],
    ["sah: graph/units/context-md-is-redundant.md", SAH + "graph/units/context-md-is-redundant.md", "Dec 2026"]] },

{ id: "method", gx: 2, gy: -2, hue: "ink", short: "scope & limits", tag: "scope & falsifiers", lane: "entity", h: 1020,
  kicker: "method · verification & limits", title: "Scope, Verification & Limits",
  feedKicker: "method · scope & limits",
  verdict: "Every architectural claim and benchmark figure is checked against the public repositories, with small-sample limits and open falsifiers stated beside the results.",
  pill: "scope & falsifiers",
  lede: "Every benchmark result, graph count, and architecture claim on this map is verified against the public `ini`, `phi`, and `sah` repositories before publication. Where an empirical result rests on a small sample (such as Terminal-Bench 5.0 `n = 8`), its scope, confidence interval, and Fisher exact `p`-value stay beside the headline (`score-travels-with-its-scope`).",
  left: id => factsTable([
    ["ini", "Open agentic engineering standard: steering ladder, AST ontology, witness-proven gates (`--prove`), and eight budgeted plain-file skills"],
    ["phi", "Minimal recursive Python REPL runtime, open-research preprint v0.2, and raw JSONL benchmark logs (587 completed runs + 8 rolled-back ablations)"],
    ["sah", "Pure-stdlib judgement graph (129 dated claims, 378 typed edges, 65 held tensions, 12 question themes) walked offline with BM25F"],
    ["cross-family review", "Changes and public artifacts are audited by a second model family before landing, with findings adjudicated in `pub/log/agt.md`"]], id),
  right: id => `<div class="prose"><p><b>What this map cannot prove.</b> Green CI gates, strong single-model benchmark slices (<code>n = 8</code>), and high retrieval cardinality do not prove commercial pull or multi-year superiority across future frontier models. Each repository keeps open conjectures with explicit refutation criteria.</p><p><b>Privacy boundary.</b> All three repositories and <code>pub</code> are public. Private working vaults feed the public graph only through the one-way hash test: distilled public ideas only, never client names, credentials, or personal holdings.</p><p><b>Sibling deep dives:</b> <a href="../ini/">ini: Constraining the Generative</a> · <a href="../../essays/phi/">phi: One Recursive Primitive</a> · <a href="../../essays/sah/">sah: Constellation of Judgement</a> · <a href="../../">pub shelf</a>.</p></div>`,
  tellLeft: true,
  tell: "**Check the raw files yourself.** Every tile links straight to the repository files, JSONL benchmark logs, and primary papers behind it.",
  src: [["ini repository (README, foundation, ci/)", INI + "README.md", "Dec 2026"],
    ["phi repository & preprint v0.2 (paper/paper.tex)", PHI + "paper/paper.tex", "Dec 2026"],
    ["sah repository (README, graph/seed.md)", SAH + "README.md", "Dec 2026"],
    ["sah: graph/units/score-travels-with-its-scope.md", SAH + "graph/units/score-travels-with-its-scope.md", "Dec 2026"],
    ["pub: AGENTS.md (verification & cross-family review)", "https://github.com/adrianmatias/pub/blob/master/AGENTS.md", "Dec 2026"]] },

// ───────────────────────────── row -1: THE THREE VERTICES + SIX FLOWS
{ id: "ini-crystal", gx: -1, gy: -1, hue: "ink", short: "ini: crystal seed", tag: "structure & gates", lane: "vertex", h: 1040,
  kicker: "vertex I · structure · goals", title: "ini: The Crystal & Seed Lattice",
  feedKicker: "I · ini · the crystal",
  verdict: "ini is a crystal, a seed, and a lattice: an entropy-decreasing force that turns probabilistic code generation into bounded engineering.",
  pill: "crystal · seed · lattice",
  lede: "Left unconstrained, LLMs generate plausible code with rising structural entropy: ungrounded wire shapes, piles of loose helper functions, and inert checks. **`ini`** acts as a crystal seed dropped into a repository. Its ordered steering ladder (`objective > foundation > domain > code-standard > gates & tests > implementation`) gives any human or agent an unambiguous tie-breaker when local code conflicts with system intent.",
  left: (id, nw) => nw ? iniCrystalHTML() : `<figure class="chart">${iniCrystalSVG()}<div class="cs">${rich("Entropy reduction through `ini`'s steering ladder and deterministic lattice.", id)}</div></figure>`,
  right: id => `<div class="grid2">
    ${cell("Tier 1 · Objective", "checkable target", "Every project opens with a machine- or stranger-checkable target, explicit non-goals, and a dated kill criterion.", "objective.md", true, id)}
    ${cell("Tier 2 · Foundation", "simplicity leads", "Compression as core intelligence, expand-then-compress rhythm, and four lenses (Taleb, Deutsch, Karpathy, Chollet).", "foundation.md", false, id)}
    ${cell("Tier 3-4 · Shape", "concept = class", "Illegal states unconstructible, AST-rendered `domain.md`, strict caps on free functions per module and cyclomatic complexity.", "domain & standard", true, id)}
    ${cell("Budgeted Skills", "plain markdown", "Portable workflows (`kickoff`, `mode`, `delegate`, `review`, `compress`, `dream`, `restructure`, `harvest`) kept small enough to read in one sitting.", "skills/*/SKILL.md", false, id)}
  </div>`,
  take: { q: "Good explanations have low entropy, because a minor rearrangement is meaningful to the whole.", who: "Adrian Matias · public X archive", tr: "A crystal lattice is the engineering analogue of a hard-to-vary Deutsch explanation." },
  tellLeft: true,
  tell: "**Go deeper on ini.** The dedicated map [`ini: Constraining the Generative`](../ini/) unpacks the steering ladder, witness-proven gates, CRAP contract, and dream loop.",
  src: [["ini: README.md & assets/ini-banner.svg", INI + "README.md", "Dec 2026"],
    ["ini: foundation.md (tiers, rhythm, lenses)", INI + "foundation.md", "Dec 2026"],
    ["ini: objective.md (claim, target, not, kill)", INI + "objective.md", "Dec 2026"],
    ["ini: code-standard.md (shape, boundaries, refusals)", INI + "code-standard.md", "Dec 2026"]] },

{ id: "phi-spiral", gx: 0, gy: -1, hue: "sea", short: "phi: one primitive", tag: "one recursive primitive", lane: "vertex", h: 1040,
  kicker: "vertex II · runtime · execution", title: "phi: One Recursive Primitive",
  feedKicker: "II · phi · the spiral",
  verdict: "Collapse agent orchestration into one recursive Python REPL primitive anchored on three vertices: statistical learning, symbolic code, and metacognition.",
  pill: "one primitive · minimal deps",
  lede: "A harness is a temporary scaffold: every model upgrade deletes part of what bespoke workflow graphs used to do (`c8`). **`phi`** bets on the opposite extreme: one recursive primitive `invoke(task, *, model, effort, **inputs)` (with `delegate` and `swarm` built directly on top of `invoke`) running inside an isolated subprocess Python REPL, keeping only `pydantic` and `rich` as runtime dependencies.",
  left: (id, nw) => nw ? phiPrimitiveHTML() : `<figure class="chart">${phiPrimitiveSVG()}<div class="cs">${rich("Three-vertex harness bet and single recursive kernel (`phi` preprint Section 2).", id)}</div></figure>`,
  right: id => factsTable([
    ["Statistical vertex", "Native `python(code)` tool with full `reasoning_content` replay across direct HTTP APIs and official subscription CLIs (`deepseek`, `openrouter`, `gemini-api`, `openai`, `local`, `agy-cli`, `claude-cli`, `codex-cli`, `gemini-cli`)"],
    ["Symbolic vertex", "Subprocess REPL with `/dev/null` stdio, symbolic error-tail guard blocking premature post-error exits (`c17`), AST-rendered `domain.md`, and witness-proven CI gates"],
    ["Metacognition", "Algebraic `Hook | Hook` composition (`RecursionLimit`, `BudgetPool`, `ReturnType`, `TraceHook`), acyclic `(turn, step)` `ExecutionGraph` (`c19`), deterministic `stop_reason`, and inline `status_line`"],
    ["ARC-AGI framing", "Chollet (Dec 2024) and ARC Prize 2026 (Kamradt, Knoop) treat symbolic test-time synthesis and program execution as the mechanism turning fluid reasoning into verifiable results [3][4][5]"]], id),
  tellLeft: true,
  tell: "**Read the full preprint.** [`phi/paper/phi-paper.pdf`](https://github.com/adrianmatias/phi/blob/main/paper/phi-paper.pdf) (v0.2) and the essay [`phi: One Recursive Primitive`](../../essays/phi/) carry the formal semantics and raw tables.",
  src: [["phi: README.md (architecture, backends, footprint)", PHI + "README.md", "Dec 2026"],
    ["phi: paper/paper.tex (preprint v0.2)", PHI + "paper/paper.tex", "Dec 2026"],
    ["Chollet: OpenAI o3 Breakthrough High Score on ARC-AGI-Pub", "https://arcprize.org/blog/oai-o3-pub-breakthrough", "20 Dec 2024"],
    ["Kamradt: OpenAI's GPT-6 Astra on ARC-AGI-3", "https://arcprize.org/blog/astra", "03 Sep 2026"],
    ["Knoop: ARC Prize 2026 Results and Analysis (Year of Symbolic Modeling)", "https://arcprize.org/blog/arc-prize-2026-results-analysis", "04 Dec 2026"]] },

{ id: "sah-orion", gx: 1, gy: -1, hue: "gold", short: "sah: Orion graph", tag: "bounded judgement", lane: "vertex", h: 1040,
  kicker: "vertex III · judgement · systems", title: "sah: The Orion Constellation",
  feedKicker: "III · sah · Orion",
  big: { v: "129 claims", u: "378 edges · 65 tensions", l: "dated Markdown claims with When not limits across 12 question themes; pure stdlib" },
  verdict: "Models commoditize prose while diluting personal priors; sah compiles judgement into a traversable graph of bounded claims and held tensions.",
  pill: "bounded claims · held tensions",
  lede: "Frontier models know every textbook, yet recall of a practitioner's specific principles is blurry and context files bloat quickly. **`sah`** compiles judgement into a directed graph of atomic Markdown files styled after Orion (`Sah`). Every unit states a **Claim**, **Why**, an explicit **`When not` boundary** where the rule breaks, **Bearing**, **Recall** keys, typed **Edges**, and dated **Sources**.",
  left: (id, nw) => nw ? sahOrionHTML() : `<figure class="chart">${sahOrionSVG()}<div class="cs">${rich("Closed schema and Orion topology (`sah/README.md`, `graph/seed.md`).", id)}</div></figure>`,
  right: id => `<div class="grid2">
    ${cell("Closed Node Types", "129 dated claims", "49 principles, 34 verdicts, 22 works, 15 people, and 9 systems organized across 12 question themes (`graph/themes.md`).", "atomic units", true, id)}
    ${cell("Held Tensions", "65 tension edges", "Every edge names its relation (`refines`, `instantiates`, `tensions`, `grounds`, `precedes`, `answers`, `contradicts`). Contradictions stay visible.", "tensions != noise", true, id)}
    ${cell("When Not Bounds", "anti-dogma", "Every unit names the exact regime where its claim fails, preventing principles from collapsing into slogans.", "enforced by gate", false, id)}
    ${cell("Pure Stdlib", "zero runtime deps", "No vector DB, no embedding API, no per-hop LLM call: deterministic lexical retrieval runs offline in milliseconds.", "plain Markdown", false, id)}
  </div>`,
  tellLeft: true,
  tell: "**Value comes from cross-domain tension edges.** Open conjecture `c3` bets that graph value grows with cross-domain tension edges rather than raw node count.",
  src: [["sah: README.md (overview, domain model)", SAH + "README.md", "Dec 2026"],
    ["sah: graph/seed.md & graph/themes.md", SAH + "graph/seed.md", "Dec 2026"],
    ["sah: docs/approach.md (design assumptions)", SAH + "docs/approach.md", "Dec 2026"],
    ["sah: graph/units/graph-retrieval-bounds.md", SAH + "graph/units/graph-retrieval-bounds.md", "Dec 2026"],
    ["sah: wiki/conjectures.md", SAH + "wiki/conjectures.md", "Dec 2026"]] },

{ id: "triad-edges", gx: 2, gy: -1, hue: "rust", short: "six semantic flows", tag: "two-way distillation", lane: "vertex", h: 1040,
  kicker: "triad dynamics · distill-dont-link", title: "Six Directed Flows (No Coupling)",
  feedKicker: "IV · triad · six flows",
  verdict: "The triad behaves as one entity because agents distil proven lessons across all six directed pairs while keeping every repository independent.",
  pill: "bidirectional distillation",
  lede: "If `ini`, `phi`, and `sah` never cross-pollinated, they would be three unrelated repos. If they imported one another as packages, one breaking commit would stall all three. Instead, `skills/harvest` and consumer rounds move verified lessons across all **six directed pairs** by meaning (`distill-dont-link`).",
  left: (id, nw) => nw ? sixEdgesHTML() : `<figure class="chart">${sixEdgesSVG()}<div class="cs">${rich("Recorded cross-repo transfers across `ini`, `phi`, and `sah`.", id)}</div></figure>`,
  right: id => factsTable([
    ["ini <-> phi", "`ini` seeded `phi`'s deterministic gates, AST `domain.md`, and round rhythm; `phi` harvested back multi-family critic rules and API-vs-plan model roles into `ini`"],
    ["sah <-> phi", "`sah walk` surfaced `gates-must-fail` and `benchmarks-measure-memorization tensions proof-over-prose` during `phi` audits; `phi`'s queries uncovered BM25 retrieval fixes landed back into `sah`"],
    ["ini <-> sah", "`ini` distilled its typed `ci/` harness and code standard into `sah`; `sah` returned Scott Adams's `systems-over-goals` frame and explicit tension boundaries on `ini`"],
    ["zero lock-in", "None of the three repositories imports another triad repo in `pyproject.toml`; each runs standalone offline"]], id),
  tellLeft: true,
  tell: "**Watch the loop close.** A bug caught by `phi` in the wild becomes a retrieval fix in `sah`, a new principle (`score-travels-with-its-scope`), and a stricter review rule harvested up to `ini`.",
  src: [["ini: README.md & log/agt.md (harvest up & down)", INI + "README.md", "Dec 2026"],
    ["phi: README.md & wiki/learnings.md", PHI + "README.md", "Dec 2026"],
    ["sah: README.md (consumer impact & round log)", SAH + "README.md", "Dec 2026"],
    ["sah: graph/units/distill-dont-link.md", SAH + "graph/units/distill-dont-link.md", "Dec 2026"]] },

// ───────────────────────────── row 0: PROOF & OUTWARD WORK
{ id: "ini-gates", gx: -1, gy: 0, hue: "ink", short: "ini: proven gates", tag: "seen red first", lane: "proof", h: 1020,
  kicker: "vertex I proof · witness-proven lattice", title: "ini Proof: Witness-Proven Gates",
  feedKicker: "I · ini · mechanical proof",
  verdict: "A green check proves nothing until it has been observed failing; ini witnesses every gate red on a planted defect via --prove.",
  pill: "seen red before green",
  lede: "Checks written alongside code routinely turn out to be inert: wrong path, unexecuted branch, or silent pass when a tool is missing (`gates-must-fail`). **`ini`'s `ci/` harness** enforces deterministic gates across types, complexity, modularity, AST domain ontology, and docs; `uv run python -m ci gates --prove` injects a minimal broken fixture for each gate in a scratch copy so every gate proves it can reject.",
  left: (id, nw) => nw ? iniGatesHTML() : `<figure class="chart">${iniGatesSVG()}<div class="cs">${rich("Deterministic gate bands witnessed red via `--prove`.", id)}</div></figure>`,
  right: id => `<div class="prose"><p><b>Deliberate redundancy in practice.</b> Both <code>phi</code> and <code>sah</code> carry their own distilled copy of <code>ci/</code>, adapted to their own package layout and behaviour suite. No shared PyPI package or git submodule links them.</p><p><b>Open falsifiers (2026-12-31).</b> Conjecture <code>c1</code> fails if refreshing a distillate costs more than re-distilling from scratch; <code>c2</code> fails if knowledge budgets must break their one-sitting caps to hold real procedures; <code>c3</code> tests transfer onto pre-3.14 repositories.</p></div>`,
  take: { q: "Sometimes the deepest coherence emerges when brute force meets its mirror in constraint.", who: "Adrian Matias · public X archive", tr: "Witness-proven gates supply the deterministic mirror that bounds statistical generation." },
  tellLeft: true,
  tell: "**Proof travels with every repo.** `ini`, `phi`, and `sah` run the same witness-proven gate discipline independently before `main` accepts a push.",
  src: [["ini: README.md & ci/ (gates + --prove)", INI + "README.md", "Dec 2026"],
    ["sah: graph/units/gates-must-fail.md", SAH + "graph/units/gates-must-fail.md", "Dec 2026"],
    ["ini: domain.md (AST-rendered ontology)", INI + "domain.md", "Dec 2026"],
    ["ini: wiki/learnings.md", INI + "wiki/learnings.md", "Dec 2026"],
    ["ini: wiki/conjectures.md", INI + "wiki/conjectures.md", "Dec 2026", "FORECAST"]] },

{ id: "phi-proof", gx: 0, gy: 0, hue: "sea", short: "phi: frozen folds", tag: "same model, lean harness", lane: "proof", h: 1060,
  kicker: "vertex II proof · frozen folds · same model", title: "phi Proof: Frozen Folds, Same Model",
  feedKicker: "II · phi · empirical evidence",
  big: { v: "5/8 tie", u: "−16% cost · n = 8", l: "Terminal-Bench 5.0 (5 harnesses, identical model); 587 completed runs; 8/8 blind R8-J hard gates" },
  verdict: "On identical models across 587 completed runs, lean one-tool harnesses tie for first on public SWE tasks, and phi hits that score at 16% lower cost.",
  pill: "587 runs · 9 harnesses",
  lede: "Public leaderboards mix models and harnesses. `phi` holds the model fixed (`deepseek-flash` at `high`, standardized pricing) across **587 completed runs** (595 with rolled-back `c16` ablations) and **9 harnesses** [1][2]. On Terminal-Bench 5.0 (`n = 8` verifier-clean CPU tasks), **`phi` (`c17`)** and Microsoft **`freehand`** tied for first at **`5/8`** (`62.5%`, Wilson 95% CI `30.6-86.3%`, Fisher `p = 1.0`), with `phi` spending **`16%` less** (`$1.70` vs `$2.03`) [2][3].",
  charts: [{
    kind: "bar",
    title: "Terminal-Bench 5.0 (n = 8, deepseek-flash high): standardized USD cost & pass rate",
    xf: "$",
    L: 168,
    rows: [
      ["phi c17 (5/8 #1 tie)", 1.7019, "sea", "$1.70 · 5/8"],
      ["freehand_fair (5/8 tie)", 2.0259, "gold", "$2.03 · 5/8"],
      ["pi_ref (4/8)", 1.6805, "ink", "$1.68 · 4/8"],
      ["opencode (2/7, 1 exc)", 1.8271, "dim", "$1.83 · 2/7"],
      ["phi c15 pre-guard (2/7)", 2.0802, "rust", "$2.08 · 2/7"],
      ["terminus-2 (3/7, 1 exc)", 5.5764, "rust", "$5.58 · 3/7"]
    ],
    src: "Standardized rates ($0.15/$0.015/$0.60 per 1M); phi c17 vs freehand_fair Fisher p = 1.0 (n = 8, Wilson CI 30.6-86.3%). Source: phi Terminal-Bench Slice 3 [3]."
  }],
  right: id => factsTable([
    ["40:1 cost paradox", "Output tokens cost `40x` cached input; at high cache-hit rates, output volume dominates USD (`phi` spent `5.1x` fewer tokens than `dsh` and `9.5x` fewer than `hermes` on unseen coding folds) [1][4]"],
    ["CoT amnesia (c11)", "Moving to a native `python(code)` tool with `reasoning_content` replay cut Slice 1 output `-71%` (`3.46x`), wall time `-63%` (`2.67x`), and cost `-43%` [1][2]"],
    ["R8-J blind audit", "Eight real repository audits scored blind by a third model family: `phi c15` rose from eighth to third of nine (`105 -> 119/160`) and cleared all `8/8` hard gates; `c17` cut turns `-21%` more [2]"],
    ["Kept refutation", "Conjecture `c16` (stripping explicit in-Python verification) left turns flat and regressed a word-limit gate, so it was reverted bit-for-bit and logged publicly as destroyed [2][4]"],
    ["c17 symbolic guard", "Refusing plain-text exits after an unhandled REPL error flipped Terminal-Bench Slice 3 from `2/7` (`$2.08`) to `5/8` (`$1.70`, zero exceptions) [3]"]], id),
  tellLeft: true,
  tell: "**Small-sample honesty.** At `n = 8`, `phi c17` (`5/8`) vs `pi` (`4/8`) has Fisher `p = 1.0` and vs `opencode` (`2/7`) has `p = 0.315`: the directional signal and trace mechanics are clear, while statistical power waits on larger unseen folds (`c8`).",
  src: [["phi: paper/paper.tex (v0.2, 587 completed + 8 rolled-back trials)", PHI + "paper/paper.tex", "17 Dec 2026"],
    ["phi: README.md (evidence summary & R8-J table)", PHI + "README.md", "17 Dec 2026"],
    ["phi: wiki/benchmarks/terminal-bench-slice3-results.md", PHI + "wiki/benchmarks/terminal-bench-slice3-results.md", "16 Dec 2026"],
    ["phi: wiki/conjectures.md", PHI + "wiki/conjectures.md", "16 Dec 2026"]] },

{ id: "sah-hash", gx: 1, gy: 0, hue: "gold", short: "sah: lexical walk", tag: "deterministic lexical walk", lane: "proof", h: 1060,
  kicker: "vertex III proof · deterministic traversal", title: "sah Proof: Deterministic Lexical Walk",
  feedKicker: "III · sah · proof & scale",
  big: { v: "2.68e14", u: "walk sets · 9.00e20 walks", l: "exact combinatorial surface at 129 nodes (k <= 10); deterministic offline BM25F, explicit miss" },
  verdict: "Pure-stdlib BM25F over a small curated graph behaves like a semantic hash: deterministic, offline, and high-cardinality across distinct questions.",
  pill: "deterministic · explicit miss",
  lede: "A common critique of hand-curated graphs is that 129 nodes looks too small to cover varied engineering calls. `sah` answers with combinatorial structure and real consumer rounds: because `walk` composes ordered subsets of `1 <= k <= 10` nodes across typed edges, the reachable output surface expands to `2.68e14` unordered node sets and `9.00e20` ordered rankings while staying inspectable and offline.",
  left: (id, nw) => (nw ? sahScaleHTML() : `<figure class="chart">${sahScaleSVG()}<div class="cs">${rich("Combinatorial surface at 129 nodes (`2.68e14` sets, `9.00e20` walks) and live Chao1 3-word BM25 probe (`6.38e6`, 16 Dec snapshot).", id)}</div></figure>`) + factsTable([
    ["Owned probe audit", "50 distinct queries returned 50 unique budgeted briefs at `--budget 4000`, byte-identical across reruns"],
    ["Honest misses", "Unmatched vocabulary returns an explicit one-line miss rather than opaque vector similarity"]], id),
  right: id => `<div class="prose"><p><b>Real consumer impact.</b> During <code>phi</code> harness reviews, <code>sah walk</code> surfaced <code>coverage-is-not-a-gate</code>, <code>gates-must-fail</code>, and <code>benchmarks-measure-memorization tensions proof-over-prose</code>. During a sibling document review, <code>sah brief</code> caught a dropped judgement clause missed by both format gates and an initial critic pass, yielding <code>score-travels-with-its-scope</code>.</p><p><b>Complexity waits for friction (<code>c5</code>).</b> Local Hebbian usage-weighting is designed and deliberately unshipped until two consecutive consumer rounds show unweighted BM25 ranking a routine path above a needed claim.</p></div>`,
  tellLeft: true,
  tell: "**Wait for measured friction before adding ML.** Pure-stdlib BM25F holds until a 20-query stranger-word audit misses a quarter of owned claims (`c1`).",
  src: [["sah: README.md (combinatorial counts & consumer impact)", SAH + "README.md", "Dec 2026"],
    ["sah: graph/units/graph-retrieval-bounds.md", SAH + "graph/units/graph-retrieval-bounds.md", "Dec 2026"],
    ["sah: wiki/conjectures.md (c1-c5)", SAH + "wiki/conjectures.md", "Dec 2026", "FORECAST"]] },

{ id: "triad-outward", gx: 2, gy: 0, hue: "gold", short: "outward & tensions", tag: "the real test", lane: "proof", h: 1020,
  kicker: "why it exists · held tensions & next bets", title: "Working Outward & Held Tensions",
  feedKicker: "IV · triad · outward & tensions",
  verdict: "The triad is not built to admire itself; its value is measured by external engineering work shipped and explicit tensions kept alive.",
  pill: "outward · falsifiable",
  lede: "Self-referential tooling easily becomes a hobby. All three repositories state the same exit condition: dogfooding sharpens the machinery, while **outward AI engineering work** (production ML systems, evaluation pipelines, research builds, architecture reviews, and hard calls) is why the triad exists. Rather than smoothing away disagreements, the triad keeps its hardest internal tensions explicit.",
  left: id => `<div class="px-grid">
    <div class="px-card"><b>ini tensions sah</b><span>Goals close bounded episodes (<code>ini</code>); systems compound forever (<code>sah</code>). Optimizing only for goals discards wisdom; optimizing only for systems never ships.</span></div>
    <div class="px-card"><b>context-md tensions ini</b><span>Prose agent files rot as models read code directly; <code>ini</code> survives only by capping anchor budgets and pushing enforceable rules into gates.</span></div>
    <div class="px-card"><b>memorization tensions proof</b><span>Benchmarks decay into memorization over time; <code>phi</code> defends proof only through fresh unseen folds and honest small-sample intervals.</span></div>
    <div class="px-card win"><b>sovereign-core</b><span>Open weights, plain files on disk, multi-family models, and zero vendor lock-in keep the core operable even if any one cloud API disappears.</span></div>
  </div>`,
  right: id => factsTable([
    ["ini next falsifier", "By `2026-12-31`, prove ongoing projects keep `ini` gates green and refreshing distillates stays cheaper than rebuilding (`c1-c3`)", "FORECAST"],
    ["phi next falsifier", "Test `c18` (sanctioned `CliSpec` auth-readiness probe) and `c20` (cross-family rubrics paired with live Python verification) before re-testing `c8` on the next model generation", "FORECAST"],
    ["sah next falsifier", "Prove `sah` moves real decisions in consecutive external rounds (`c4`) and keep Hebbian weighting parked until real BM25 collisions occur (`c5`)", "FORECAST"],
    ["Outward surface", "Production ML & agentic playbooks ([Ambiguity to Production](../../essays/ambiguity-to-production/)), sovereign local AI ([Closed vs Sovereign AI](../../essays/sovereign-ai/)), and open benchmarks"]], id),
  tellLeft: true,
  tell: "**Start anywhere in the triad.** Clone [`ini`](https://github.com/adrianmatias/ini) to shape a project, run [`phi`](https://github.com/adrianmatias/phi) (`uv tool install`) as a minimal REPL agent, or walk [`sah`](https://github.com/adrianmatias/sah) (`sah brief`) before a hard architectural call.",
  src: [["sah: README.md (the triad working outward)", SAH + "README.md", "Dec 2026"],
    ["phi: wiki/conjectures.md (c8, c18, c20)", PHI + "wiki/conjectures.md", "Dec 2026", "FORECAST"],
    ["sah: graph/units/systems-over-goals.md", SAH + "graph/units/systems-over-goals.md", "Dec 2026"],
    ["sah: graph/units/context-md-is-redundant.md", SAH + "graph/units/context-md-is-redundant.md", "Dec 2026"],
    ["sah: graph/units/benchmarks-measure-memorization.md", SAH + "graph/units/benchmarks-measure-memorization.md", "Dec 2026"],
    ["sah: graph/units/sovereign-core.md", SAH + "graph/units/sovereign-core.md", "Dec 2026"],
    ["ini: wiki/conjectures.md (c1-c3)", INI + "wiki/conjectures.md", "Dec 2026", "FORECAST"],
    ["sah: wiki/conjectures.md (c4-c5)", SAH + "wiki/conjectures.md", "Dec 2026", "FORECAST"]] }

],
links: [
  ["thesis", "grammar", "shared visual forms"],
  ["thesis", "why-three", "separate clocks"],
  ["thesis", "method", "scope & limits"],
  ["thesis", "ini-crystal", "vertex I · structure"],
  ["thesis", "phi-spiral", "vertex II · runtime"],
  ["thesis", "sah-orion", "vertex III · judgement"],
  ["why-three", "triad-edges", "distill-dont-link"],
  ["ini-crystal", "ini-gates", "seen red first"],
  ["phi-spiral", "phi-proof", "587 runs · 5/8 tie"],
  ["sah-orion", "sah-hash", "2.68e14 walk sets"],
  ["triad-edges", "triad-outward", "outward & tensions"],
  ["ini-gates", "phi-proof", "gates in phi"],
  ["sah-hash", "phi-proof", "priors & fixes"],
  ["ini-gates", "sah-hash", "ci/ in sah"]
]
};
