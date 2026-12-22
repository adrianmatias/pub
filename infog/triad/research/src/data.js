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
subtitle: "Three decoupled repositories acting as one engineering entity: ini supplies structure and goals, phi supplies recursive execution, and sah supplies compounding judgement.",
feedHint: "Start with the triad thesis, why three sovereign repositories outperform a coupled monolith, and the shared visual grammar. Then walk each vertex (ini crystal, phi spiral, sah Orion) from core design to verified proof, ending with the six distillation flows and outward AI engineering work.",
lead: ["thesis", "why-three", "grammar"],
tail: ["method"],
sections: [
  { t: "I · ini (Structure & Goals)", s: "crystal seed · 6-tier ladder · 13 proven gates", ids: ["ini-crystal", "ini-gates"] },
  { t: "II · phi (Runtime & Proof)", s: "recursive REPL primitive · 587+ runs · TB 5.0 #1 tie", ids: ["phi-spiral", "phi-proof"], now: true },
  { t: "III · sah (Judgement & Systems)", s: "Orion constellation · 122 nodes · deterministic lexical hash", ids: ["sah-orion", "sah-hash"], now: true },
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
  big: { v: "3", u: "physical forms", l: "cobalt crystal (ini), teal golden spiral (phi), gold Orion hourglass (sah)" },
  verdict: "Each repository carries the physical form of its engineering job, unified by one celestial-slate surface and Orion's Belt.",
  pill: "crystal · spiral · orion",
  lede: "A multi-repository system stays legible to humans when each vertex has a distinct visual and physical signature instead of generic dashboard chrome. `ini`, `phi`, and `sah` share one dark celestial-slate canvas (`#060911` to `#131E34`), one typography scale, and one unifying triad diagram (`*-triad.svg`) copied cleanly into each repository with zero cross-repo file links [1][2][3].",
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
  big: { v: "3→1", u: "3 repos · 1 entity", l: "structure (ini) + runtime (phi) + judgement (sah), joined by semantic distillation and pointed outward" },
  verdict: "An AI engineering stack becomes durable when structure, runtime, and judgement live in three sovereign repositories that sharpen each other without runtime coupling.",
  pill: "structure · runtime · judgement",
  lede: "Frontier models improve every quarter while monolithic agent frameworks rot under their own glue. **The Sovereign Triad** splits sovereign AI engineering into three minimal repositories, each owned in plain text and code on disk: **`ini`** (crystal lattice of engineering standards, goals, and 13 proven gates) [1], **`phi`** (golden spiral of one recursive Python REPL primitive, `2,803` kernel LOC, `2` deps) [2], and **`sah`** (Orion constellation of `122` dated judgements, `356` typed edges, and `0` runtime deps) [3]. Joined by deliberate semantic distillation (`distill-dont-link`) [4], the triad exists to point **outward** at production ML, evaluations, research builds, and hard decisions.",
  left: (id, nw) => (nw ? triadTriangleHTML() : `<figure class="chart">${triadTriangleSVG()}<div class="cs">${rich("The canonical Triad map stored identically in `ini/assets/ini-triad.svg`, `phi/assets/phi-triad.svg`, and `sah/assets/sah-triad.svg` [1][2][3].", id)}</div></figure>`) +
    `<div class="bb"><div class="bull"><h4>why it holds</h4>${rich("Every repository stays green if the other two vanish; each already carries mechanical proof (`13/13` gates across all three, `5/8` TB 5.0 `#1` tie on `phi`, `50/50` unique briefs on `sah`) [1][2][3].", id)}</div><div class="bear"><h4>what would kill it</h4>${rich("If maintaining three decoupled repos costs more than a monolith, if `phi`'s lean harness falls behind bloated rivals on unseen folds (`c8`), or if `sah` stops moving real decisions across two consecutive consumer rounds (`c4`) [1][2][3].", id)}</div></div>`,
  right: id => `<div class="grid2">
    ${cell("ini · Structure", "crystal · goals", "**Entropy-decreasing seed**: 6-tier steering ladder, `882` L portable knowledge, `1,764` L `ci/`, `41` AST entities, `13/13` gates + `--prove` [1].", "f1ce1a1 · 19 tests", true, id)}
    ${cell("phi · Runtime", "spiral · execution", "**One recursive primitive**: `invoke` over an isolated subprocess Python REPL, `2,803` kernel LOC, `2` deps, `587+` empirical trials [2].", "6e0640e · 66 tests", true, id)}
    ${cell("sah · Judgement", "orion · systems", "**Traversable wisdom graph**: `122` nodes, `356` typed assertion edges (`62` tensions), `12` themes, `0` runtime deps, `15` graph + `13` code gates [3].", "c281f10 · 88 tests", true, id)}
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
  big: { v: "0", u: "cross-repo imports", l: "three sovereign repositories with independent lifecycles and zero shared runtime dependency" },
  verdict: "Structure, execution, and judgement evolve on incompatible clocks; forcing them into one package turns every update into coupling debt.",
  pill: "goals vs runtime vs systems",
  lede: "A common instinct is to bundle standards, agent runtime, and memory into one mega-framework. The triad rejects that trade. Following Scott Adams's **systems-over-goals** distinction (`sah: systems-over-goals`) [1], `ini` runs on **goals** (bounded episodes that close when gates pass), `phi` runs on **frozen benchmarks** (changes survive only if empirical folds improve), and `sah` runs on **systems** (an unbounded evolutionary graph that accumulates dated claims and tensions across years) [1][2][3].",
  left: (id, nw) => nw ? goalsVsSystemsHTML() : `<figure class="chart">${goalsVsSystemsSVG()}<div class="cs">${rich("Three incompatible clocks reconciled by `distill-dont-link` (`sah/graph/units/systems-over-goals.md`) [1][2].", id)}</div></figure>`,
  right: id => factsTable([
    ["different clocks", "`ini` changes slowly (portable principles); `phi` iterates fast against evals; `sah` grows continuously from lived experience [1][2][3]", "FACT"],
    ["different audiences", "A team can clone `ini` for Python CI without touching `phi`, install `phi` (`uv tool install`) without reading `sah`, or query `sah` from any harness [2][3][4]", "FACT"],
    ["blast radius", "If one repository fails or breaks a bet, the other two remain self-contained and runnable offline [2]", "FACT"],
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
  big: { v: "0", u: "private leaks", l: "every metric computed directly on disk across ini, phi, and sah; zero private vault content" },
  verdict: "Every count, benchmark score, and quote on this map traces to a public commit on disk, audited by a second model family.",
  pill: "proof over prose",
  lede: "Every metric in this map was computed mechanically from the local repositories on **17 December 2026** before publication: **`ini`** at `f1ce1a1` [1], **`phi`** at `6e0640e` (code and benchmark baseline `c235e2c`) [2], and **`sah`** at `c281f10` [3]. Where a score comes from a small sample (such as Terminal-Bench 5.0 `n = 8`), its scope, `95%` Wilson CI, and Fisher exact `p`-value travel beside the headline (`score-travels-with-its-scope`) [2][4].",
  left: id => factsTable([
    ["ini · f1ce1a1", "`882` L portable knowledge (`11` files: `foundation.md` `104` + `code-standard.md` `104` + `wiki/learnings.md` `111` + `8` `skills/*/SKILL.md` `563`), `1,764` L `ci/` (`24` files), `41` AST entities (`5` pkgs, `7` edges in `domain.md`), `13/13` gates + `--prove`, `19` pytest tests [1]", "FACT"],
    ["phi · 6e0640e", "`2,803` kernel LOC (`9,977` total `src/phi/`), `2` deps, `105` AST entities (`8` pkgs, `23` edges), `13/13` gates, `66` tests, `587+8` runs [2]", "FACT"],
    ["sah · c281f10", "`122` nodes, `356` edges (`62` tensions), `12` themes, `15` graph + `13` code gates, `88` tests, `0` runtime deps [3]", "FACT"],
    ["cross-family review", "Authoring model: Gemini; independent adversarial audit: DeepSeek (`effort=high`), with findings adjudicated in `pub/log/agt.md` [5]", "FACT"]], id),
  right: id => cites(`<div class="prose"><p><b>What this map cannot prove.</b> Green CI gates, strong single-model benchmark slices (<code>n = 8</code>), and high retrieval cardinality do not prove commercial market pull or multi-year superiority across future frontier models. Open conjectures (<code>ini</code> <code>c1-c3</code>, <code>phi</code> <code>c7-c9</code>/<code>c18</code>/<code>c20</code>, <code>sah</code> <code>c1-c5</code>) carry explicit refutation criteria [1][2][3].</p><p><b>Privacy boundary.</b> All three repositories and <code>pub</code> are public. Private working vaults feed the public graph only through the <code>distill-never-transfer</code> boundary: distilled public ideas only, zero client names, credentials, or personal holdings [3].</p><p><b>Sibling deep dives:</b> <a href="../ini/">ini: Constraining the Generative</a> · <a href="../../essays/phi/">phi: One Recursive Primitive</a> · <a href="../../essays/the-next-last-bottleneck/">The Next Last Bottleneck</a> · <a href="../../">pub shelf</a>.</p></div>`, id),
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
  big: { v: "882 L", u: "11 files", l: "entire portable knowledge base readable in one sitting; shapes every new repository from day one" },
  verdict: "ini is a crystal, a seed, and a lattice: an entropy-decreasing force that turns probabilistic code generation into bounded engineering.",
  pill: "crystal · seed · lattice",
  lede: "Left unconstrained, LLMs generate plausible code with rising structural entropy: ungrounded wire shapes, piles of loose helper functions, and inert checks. **`ini`** acts as a crystal seed dropped into a fresh repository [1][2]. Six ordered steering tiers (`objective > foundation > domain > code-standard > gates & tests > implementation`) give any human or agent an unambiguous tie-breaker when local code conflicts with system intent [2][3].",
  left: (id, nw) => nw ? iniCrystalHTML() : `<figure class="chart">${iniCrystalSVG()}<div class="cs">${rich("Entropy reduction through `ini`'s 6-tier steering ladder and deterministic lattice (`ini/assets/ini-banner.svg`, `foundation.md`) [1][2].", id)}</div></figure>`,
  right: id => `<div class="grid2">
    ${cell("Tier 1 · Objective", "loss = 0", "Every project opens with a machine- or stranger-checkable target, explicit non-goals, and a dated kill criterion [3].", "objective.md", true, id)}
    ${cell("Tier 2 · Foundation", "simplicity leads", "Compression as core intelligence, expand-then-compress rhythm, and four lenses (Taleb, Deutsch, Karpathy, Chollet) [2].", "foundation.md", false, id)}
    ${cell("Tier 3-4 · Shape", "concept = class", "Illegal states unconstructible, AST-rendered `domain.md`, `PILE <= 6` free functions per module, McCabe `C901 <= 6` [4].", "domain & standard", true, id)}
    ${cell("8 Budgeted Skills", "plain markdown", "`kickoff`, `mode`, `delegate`, `review`, `compress`, `dream`, `restructure`, `harvest` across `882` lines (`foundation.md` + `code-standard.md` + `wiki/learnings.md` + `8` `skills/*/SKILL.md`) [1][2][4].", "skills/*/SKILL.md", false, id)}
  </div>`,
  take: { q: "Good explanations have low entropy, because a minor rearrangement is meaningful to the whole.", who: "Adrian Matias · public X archive (epigraph on ini-banner.svg)", tr: "A crystal lattice is the engineering analogue of a hard-to-vary Deutsch explanation." },
  tellLeft: true,
  tell: "**Go deeper on ini.** The dedicated map [`ini: Constraining the Generative`](../ini/) unpacks all thirteen gates, the CRAP contract, and the deterministic dream loop.",
  src: [["ini: README.md & assets/ini-banner.svg", INI + "README.md", "17 Dec 2026", "FACT"],
    ["ini: foundation.md (tiers, rhythm, lenses)", INI + "foundation.md", "17 Dec 2026", "FACT"],
    ["ini: objective.md (claim, target, not, kill)", INI + "objective.md", "17 Dec 2026", "FACT"],
    ["ini: code-standard.md (shape, boundaries, refusals)", INI + "code-standard.md", "17 Dec 2026", "FACT"]] },

{ id: "phi-spiral", gx: 0, gy: -1, hue: "sea", short: "phi: 1 primitive", lane: "vertex", h: 1040,
  kicker: "vertex II · runtime · execution", title: "phi: One Recursive Primitive",
  feedKicker: "II · phi · the spiral",
  big: { v: "2,803", u: "kernel LOC", l: "core + hooks + repl + runtime + package entry, with 2 runtime deps (pydantic, rich)" },
  verdict: "Collapse agent orchestration into one recursive Python REPL primitive anchored on three vertices: statistical learning, symbolic code, and metacognition.",
  pill: "1 primitive · 2 deps",
  lede: "A harness is a temporary scaffold: every model upgrade deletes part of what bespoke workflow graphs used to do (`c8`) [1]. **`phi`** bets on the opposite extreme: one recursive primitive `invoke(task, *, model, effort, **inputs)` (with `delegate` and `swarm` built directly on top of `invoke`) running inside a `/dev/null`-isolated subprocess Python REPL (`2,803` kernel LOC across `core`, `hooks`, `repl`, `runtime`, and entry; `9,977` total `src/phi/` including CLI, nine backends, and TUI; `2` runtime deps: `pydantic`, `rich`) [2].",
  left: (id, nw) => nw ? phiPrimitiveHTML() : `<figure class="chart">${phiPrimitiveSVG()}<div class="cs">${rich("Three-vertex harness bet and single recursive kernel (`phi/paper/paper.tex` Section 2) [2].", id)}</div></figure>`,
  right: id => factsTable([
    ["Statistical vertex", "Native `python(code)` tool with full `reasoning_content` replay across `5` direct HTTP and `4` official CLI backends (`deepseek`, `openrouter`, `gemini-api`, `openai`, `local`, `agy-cli`, `claude-cli`, `codex-cli`, `gemini-cli`) [1][2]", "FACT"],
    ["Symbolic vertex", "Subprocess REPL with `/dev/null` stdio, symbolic error-tail guard blocking premature exits (`c17`), AST `domain.md` (`105` entities), and `13/13` CI gates [2]", "FACT"],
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
  big: { v: "122 / 356", u: "nodes / edges (16 Dec)", l: "16 Dec 2026 snapshot: atomic dated claims with When not boundaries, 62 held tensions, 12 themes, 0 runtime deps" },
  verdict: "Models commoditize prose while diluting personal priors; sah compiles judgement into a traversable graph of bounded claims and held tensions.",
  pill: "122 nodes · 62 tensions",
  lede: "Frontier models know every textbook, yet recall of a practitioner's specific principles is blurry and context files bloat quickly. **`sah`** structures judgement as a directed graph on disk (`graph/seed.md` + `122` atomic markdown units) styled after Orion (`Sah`) [1][2]. Every unit states a **Claim**, **Why**, an explicit **`When not` boundary** (when the rule breaks), **Bearing**, **Recall** keys, typed **Edges**, and dated **Sources** [1].",
  left: (id, nw) => nw ? sahOrionHTML() : `<figure class="chart">${sahOrionSVG()}<div class="cs">${rich("Closed schema and Orion topology (`sah/README.md`, `graph/seed.md`, commit `c281f10`) [1][2].", id)}</div></figure>`,
  right: id => `<div class="grid2">
    ${cell("Closed Node Types", "122 units", "`45` principles, `32` verdicts, `22` works, `14` people, and `9` systems across `12` question themes (`graph/themes.md`) [1][2].", "0 unattributed", true, id)}
    ${cell("Held Tensions", "62 tension edges", "Edges are typed assertions (`121` refines, `105` instantiates, `62` tensions, `56` grounds, `10` precedes, `2` answers). Contradictions stay visible [1].", "tensions != noise", true, id)}
    ${cell("When Not Bounds", "anti-dogma", "Every unit names the exact regime where its claim fails, preventing principles from collapsing into slogans [1][3].", "enforced by gate", false, id)}
    ${cell("Zero Runtime Deps", "pure Python stdlib", "No vector DB, no embedding API, no per-hop LLM call: deterministic lexical retrieval runs offline in milliseconds (`pyproject.toml`) [1][4].", "dist/sah.json (sah/3)", false, id)}
  </div>`,
  take: { q: "Real wisdom comes from links and associations across lived context, a sea of exploded possibilities that the human mind still navigates better than a token window.", who: "Adrian Matias · The Next Last Bottleneck (03 Dec 2026)", tr: "sah turns those lived associations into an inspectable, deterministic traversal surface." },
  tellLeft: true,
  tell: "**Value comes from cross-domain tension edges.** Open conjecture `c3` bets that graph value grows with cross-domain tension edges rather than raw node count [5].",
  src: [["sah: README.md (overview, domain model, counts)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/seed.md & graph/themes.md (122 nodes, 356 edges, 12 hubs)", SAH + "graph/seed.md", "16 Dec 2026", "FACT"],
    ["sah: docs/approach.md (design assumptions & narrative)", SAH + "docs/approach.md", "16 Dec 2026", "FACT"],
    ["sah: graph/units/graph-retrieval-bounds.md", SAH + "graph/units/graph-retrieval-bounds.md", "16 Dec 2026", "FACT"],
    ["sah: wiki/conjectures.md (c1-c5)", SAH + "wiki/conjectures.md", "16 Dec 2026", "FACT"]] },

{ id: "triad-edges", gx: 2, gy: -1, hue: "rust", short: "six semantic flows", lane: "vertex", h: 1040,
  kicker: "triad dynamics · distill-dont-link", title: "Six Directed Flows (Zero Coupling)",
  feedKicker: "IV · triad · six flows",
  big: { v: "6", u: "directed flows", l: "every pair of vertices exchanges distilled lessons in both directions with zero runtime imports" },
  verdict: "The triad behaves as one entity because agents distil proven lessons across all six directed pairs while keeping every repository independent.",
  pill: "bidirectional distillation",
  lede: "If `ini`, `phi`, and `sah` never cross-pollinated, they would be three unrelated repos. If they imported one another as packages, one breaking commit would stall all three. Instead, `skills/harvest` and consumer rounds move verified lessons across all **six directed edges** by meaning (`distill-dont-link`) [1][2][3][4].",
  left: (id, nw) => nw ? sixEdgesHTML() : `<figure class="chart">${sixEdgesSVG()}<div class="cs">${rich("Recorded cross-repo transfers from `ini/log/agt.md`, `phi/log/agt.md`, and `sah/README.md` [1][2][3].", id)}</div></figure>`,
  right: id => factsTable([
    ["ini <-> phi", "`ini` seeded `phi`'s 13 gates, `domain.md` (`105` entities), and round rhythm; `phi` harvested back multi-family critic rules and API-vs-plan model roles into `ini` [1][2]", "FACT"],
    ["sah <-> phi", "`sah walk` surfaced `gates-must-fail` and `benchmarks-measure-memorization tensions proof-over-prose` during `phi` audits; `phi`'s queries uncovered `4` BM25 retrieval fixes landed back into `sah` [3]", "FACT"],
    ["ini <-> sah", "`ini` distilled its 13-gate typed `ci/` harness and code standard into `sah` (Round 9); `sah` returned Scott Adams's `systems-over-goals` frame and explicit tension boundaries on `ini` [3][4]", "FACT"],
    ["zero lock-in", "Neither `ini`, `phi`, nor `sah` lists another triad repo in `pyproject.toml` dependencies (`dependencies = ['pydantic']`, `['pydantic', 'rich']`, `[]`) [1][2][3]", "FACT"]], id),
  tellLeft: true,
  tell: "**Watch the loop close.** A bug caught by `phi` in the wild becomes a retrieval fix in `sah`, a new principle (`score-travels-with-its-scope`), and a stricter gate or review rule harvested up to `ini`.",
  src: [["ini: README.md & log/agt.md (harvest up & down)", INI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: README.md & wiki/learnings.md", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["sah: README.md (recent impact on real queries & round log)", SAH + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/distill-dont-link.md", SAH + "graph/units/distill-dont-link.md", "16 Dec 2026", "FACT"]] },

// ───────────────────────────── row 0: PROOF & OUTWARD WORK
{ id: "ini-gates", gx: -1, gy: 0, hue: "ink", short: "ini: 13 gates", lane: "proof", h: 1020,
  kicker: "vertex I proof · witness-proven lattice", title: "ini Proof: Thirteen Proven Gates",
  feedKicker: "I · ini · mechanical proof",
  big: { v: "13/13", u: "gates + --prove", l: "every gate is mechanically witnessed failing on a synthetic fault before it is trusted green" },
  verdict: "A green check proves nothing until it has been observed failing; ini witnesses all thirteen gates red via --prove.",
  pill: "13/13 proven red",
  lede: "Checks written alongside code routinely turn out to be inert: wrong path, unexecuted branch, or silent pass when a tool is missing (`sah: gates-must-fail`) [1][2]. **`ini`'s `ci/` harness (`1,764` LOC across `24` files)** enforces 13 deterministic gates across types, complexity, modularity, domain AST ontology (`41` entities, `5` packages, `7` DAG edges), and docs; `uv run python -m ci gates --prove` injects a minimal broken fixture for each gate to verify **13/13 reject** [1][3].",
  left: (id, nw) => nw ? iniGatesHTML() : `<figure class="chart">${iniGatesSVG()}<div class="cs">${rich("Thirteen deterministic gates (`1,764` L `ci/`) witnessed red via `--prove` (`ini/README.md`, `domain.md`) [1][3].", id)}</div></figure>`,
  right: id => cites(`<div class="prose"><p><b>Deliberate redundancy in practice.</b> Both <code>phi</code> and <code>sah</code> carry their own distilled copy of <code>ci/</code>, adapted to their own package layout and test suite. No shared PyPI package or git submodule links them [1][4].</p><p><b>Open falsifiers (2026-12-31).</b> Conjecture <code>c1</code> fails if refreshing a distillate costs more than re-distilling from scratch; <code>c2</code> fails if knowledge budgets must break their one-sitting caps to hold real procedures; <code>c3</code> tests transfer onto pre-3.14 repositories [5].</p></div>`, id),
  take: { q: "Sometimes the deepest coherence emerges when brute force meets its mirror in constraint.", who: "Adrian Matias · public X archive (cited in ini/README.md)", tr: "Witness-proven gates supply the deterministic mirror that bounds statistical generation." },
  tellLeft: true,
  tell: "**Proof travels with every repo.** `ini` (`19` tests), `phi` (`66` tests), and `sah` (`88` tests) run the same 13-gate discipline independently before `main` accepts a push.",
  src: [["ini: README.md & ci/ (live gates + --prove run, commit f1ce1a1)", INI + "README.md", "17 Dec 2026", "FACT"],
    ["sah: graph/units/gates-must-fail.md", SAH + "graph/units/gates-must-fail.md", "16 Dec 2026", "FACT"],
    ["ini: domain.md (5 packages, 7 DAG edges, 41 AST entities)", INI + "domain.md", "17 Dec 2026", "FACT"],
    ["ini: wiki/learnings.md", INI + "wiki/learnings.md", "17 Dec 2026", "FACT"],
    ["ini: wiki/conjectures.md (c1-c5)", INI + "wiki/conjectures.md", "17 Dec 2026", "FORECAST"]] },

{ id: "phi-proof", gx: 0, gy: 0, hue: "sea", short: "phi: 587+ runs", lane: "proof", h: 1060,
  kicker: "vertex II proof · frozen folds · same model", title: "phi Proof: 587+ Runs & #1 Tie",
  feedKicker: "II · phi · empirical evidence",
  big: { v: "5/8", u: "#1 tie · -16% USD", l: "Terminal-Bench 5.0 (5 competitors, deepseek-flash high); 8/8 blind R8-J hard gates" },
  verdict: "On identical models across 587+ trials, lean 1-tool harnesses tie for #1 on public SWE tasks, and phi hits that score at 16% lower cost.",
  pill: "587+ runs · 9 harnesses",
  lede: "Public leaderboards mix models and harnesses. `phi` holds the model fixed (`deepseek-flash` @ `high`, standardized `$0.15` in / `$0.015` cached / `$0.60` out per 1M tokens) across **587 completed runs (+ 8 rolled-back `c16` trials = 595)** and **9 harnesses** [1][2]. On Terminal-Bench 5.0 (`n = 8` clean CPU tasks), **`phi` (`c17`)** and Microsoft **`freehand`** tied for `#1` at **`5/8` (`62.5%`, Wilson 95% CI `30.6-86.3%`, Fisher `p = 1.0`)** with `phi` spending **`-16.0%` less USD** (`$1.7019` vs `$2.0259`) [2][3].",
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
    source: "Standardized pricing ($0.15/$0.015/$0.60 per 1M); phi c17 vs freehand_fair Fisher exact p = 1.0 (n = 8, Wilson CI 30.6-86.3%). As of 17 Dec 2026, phi/wiki/benchmarks/terminal-bench-slice3-results.md (FACT)."
  }],
  right: id => factsTable([
    ["40:1 cost paradox", "Output tokens (`$0.60/M`) cost `40x` cached input (`$0.015/M`); at `71-98.8%` cache hits, output volume dominates USD (`hermes` used `2.48x-10.95x` more tokens across R3-R6 and `9.5x` on unseen R2-B) [1][4]", "FACT"],
    ["CoT amnesia (c11)", "Switching to native `python(code)` tool + `reasoning_content` replay cut TB Slice 1 (`n = 3`) output `-71%` (`3.46x`) and wall time `-63%` (`2.67x`) [1][2]", "FACT"],
    ["R8-J blind audit", "8 harnesses x 8 repo tasks (blind third-family judge): `phi c15` moved `105 -> 119/160`, `4/8 -> 8/8` hard gates; `c17` cut turns `-21%` (`168 -> 133`) with `0` regressions [2]", "FACT"],
    ["Negative knowledge", "Conjecture `c16` (removing Python constraint check) kept turns flat (`169` vs `168`) and broke `r8j_08` (`~1,200w > 900w`), so it was reverted bit-for-bit and published [2][4]", "FACT"],
    ["c17 symbolic guard", "Adding the error-tail completion guard + live `ctx`/`elapsed_s` flipped TB Slice 3 from `2/7` (`$2.08`) to `5/8` (`$1.70`, `0` exceptions) [3]", "FACT"]], id),
  tellLeft: true,
  tell: "**Small-sample honesty.** At `n = 8`, `phi c17` (`5/8`) vs `pi` (`4/8`) has Fisher `p = 1.0` and vs `opencode` (`2/7`) has `p = 0.315`: the directional advantage is clear, while statistical power waits on larger unseen folds (`c8`) [1][3][4].",
  src: [["phi: paper/paper.tex (v0.2, 587 completed + 8 rolled-back trials)", PHI + "paper/paper.tex", "17 Dec 2026", "FACT"],
    ["phi: README.md (evidence summary & R8-J table)", PHI + "README.md", "17 Dec 2026", "FACT"],
    ["phi: wiki/benchmarks/terminal-bench-slice3-results.md (56 raw rows)", PHI + "wiki/benchmarks/terminal-bench-slice3-results.md", "16 Dec 2026", "FACT"],
    ["phi: wiki/conjectures.md (c7-c20)", PHI + "wiki/conjectures.md", "16 Dec 2026", "FACT"]] },

{ id: "sah-hash", gx: 1, gy: 0, hue: "gold", short: "sah: lexical hash", lane: "proof", h: 1060,
  kicker: "vertex III proof · deterministic traversal", title: "sah Proof: Lexical Hash & Scale",
  feedKicker: "III · sah · proof & scale",
  big: { v: "50/50", u: "unique briefs", l: "distinct queries yield 50 distinct briefs at --budget 4000; 1.51e14 structural walk sets" },
  verdict: "Pure-stdlib BM25F over a small curated graph behaves like a semantic hash: deterministic, zero-dependency, and high-cardinality across distinct questions.",
  pill: "1.51e14 walk sets",
  lede: "A common critique of hand-curated graphs is that `122` nodes looks too small to cover varied engineering questions. `sah` answers with combinatorial analysis and live probe measurements: because `walk` composes ordered subsets of `1 <= k <= 10` nodes connected by typed edges, the combinatorial output surface scales super-exponentially while staying `100%` inspectable and offline [1][2].",
  left: (id, nw) => (nw ? sahScaleHTML() : `<figure class="chart">${sahScaleSVG()}<div class="cs">${rich("Combinatorial ceilings (`1.51e14` sets, `5.05e20` walks) and live Chao1 lower bound (`6.38e6`) (`sah/README.md`, `graph-retrieval-bounds`) [1][2].", id)}</div></figure>`) + factsTable([
    ["Owned probe audit", "`50/50` distinct queries -> `50` unique briefs at `--budget 4000`; `15` graph + `13` code gates, `88` tests (`32` gate-witness) [1]", "FACT"],
    ["Honest misses", "Unmatched vocabulary returns an empty miss rather than opaque vector similarity (`graph-retrieval-bounds`) [2]", "FACT"]], id),
  right: id => cites(`<div class="prose"><p><b>Real consumer impact (distilled).</b> During <code>phi</code> harness reviews, <code>sah walk</code> surfaced <code>coverage-is-not-a-gate</code>, <code>gates-must-fail</code>, and <code>benchmarks-measure-memorization tensions proof-over-prose</code>; during document reviews in a sibling workspace, <code>sah brief</code> caught a dropped judgement clause missed by deterministic format gates and an initial critic pass, yielding the new principle <code>score-travels-with-its-scope</code> [1].</p><p><b>Parked complexity (<code>c5</code>).</b> Local Hebbian usage-weighting is deliberately parked until two consecutive consumer rounds show unweighted BM25 ranking a routine path above a needed claim across <code>&gt; 5</code> competing candidates, avoiding small-sample overfitting [3].</p></div>`, id),
  tellLeft: true,
  tell: "**Wait for measured friction before adding ML.** Pure-stdlib BM25F beats opaque embeddings until a 20-query stranger-word audit misses `>= 25%` of owned claims (`c1`) [3].",
  src: [["sah: README.md (combinatorial counts, impact, test counts, commit c281f10)", SAH + "README.md", "17 Dec 2026", "FACT"],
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
  ["ini-crystal", "ini-gates", "13 proven gates"],
  ["phi-spiral", "phi-proof", "587+ runs · #1 tie"],
  ["sah-orion", "sah-hash", "lexical hash · 50/50"],
  ["triad-edges", "triad-outward", "outward & tensions"],
  ["ini-gates", "phi-proof", "gates in phi"],
  ["sah-hash", "phi-proof", "priors & fixes"],
  ["ini-gates", "sah-hash", "ci/ in sah"]
]
};
