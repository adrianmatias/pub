# 2026-10-14

## reply — pub is born: the archive pulled in, and Tsunami & Printing Press shipped after a 40-finding adversarial review

- **Repo.** `pub` — the public shelf, served as a static site (GitHub Pages, `.nojekyll`, no build). README (why / layout / rules / publish), AGENTS (public-only, cite-or-omit, one self-contained file per piece, no trackers), `log/`, CC BY 4.0.
- **Archive** (`archive/`, source map in `archive/README.md`): the blog in full — 59 posts, 2011–2026, markdown + images, re-rendered to static HTML by `tools/render.py`; the *not the tao* channel indexed (17 videos, dates, descriptions); READMEs of the repos the CV links to. Two dead links found on the CV site: `seedtag-doc-classification` (404) and `the-real-mle-challenge-adrianmatias` (404 — the repo is `the-real-mle-challenge`). X and LinkedIn are linked only (login walls).
- **Piece** `infog/tsunami-and-printing-press/`: one HTML file, 15 tiles on a pan-and-zoom map with three depths (map face → chart, facts, takes, bull/bear, tell → sources), read mode for phones and print, deep links (`#btc`), keyboard walk, minimap. Thesis: *AI is deflationary in what it sells and inflationary in what it buys*; the four futures are the author's own June maybes sorted into a 2×2 (boom holds or busts × the press runs or not), provisionally top-left. Each take is scored against the evidence; several score against him.
- **Evidence:** six research slices fetched on 14 Oct (`research/`), each row labelled FACT / REPORTED / FORECAST / UNVERIFIED. BTC–Nasdaq-100 daily correlation 2026 YTD computed here (r = 0.415, n = 196) and independently reproduced by the reviewer.
- **Review:** a different-family model read every node against the research: FAIL, 40 findings (24 blocking) — wrong valuation arithmetic, a false warning chronology, a rebased index read as a level, omnibus citations, positive real yields treated as proof that nothing is being printed, a byline disclosing city and profession. All fixed; the re-check found 16 partly open (mostly repeated wording and split citations) plus 2 new blockers introduced by the fixes; those were repaired and verified mechanically. Full report and dispositions in `research/review.md`.

## reply — taoaieng.io/pub comes from the user site's domain, not from this repo; the apex was taken off pub, the last step waits on DNS

- The prompt: *«serve https://adrianmatias.github.io/pub/ from https://taoaieng.io/pub»*. GitHub serves a project site under its owner's custom domain, so the path `/pub` appears only when `taoaieng.io` is set on `adrianmatias.github.io` (the CV site then answers at `taoaieng.io/`). A `cname` on this repo claims the apex instead and drops the path.
- Done: `cname` removed from this repo (`gh api -X PUT repos/adrianmatias/pub/pages -F cname=null`); `adrianmatias.github.io/pub/` serves again. README › publish and AGENTS now say how it works and that this repo carries no domain.
- Waiting on DNS: `taoaieng.io` still resolves to the Squarespace page through Cloudflare. Setting the domain on the user site before DNS moves would redirect the CV site to that page, so it was not set.

## reply — the root of taoaieng.io still pointed to Squarespace; the domain was taken off the user site until the DNS was fixed (done by mat, now live)

- The four apex `A` records were still Squarespace's (proxied), and `_domainconnect` had been changed instead of them. With the domain on the user site, both the CV site and pub redirected to "Coming Soon", so I removed it again (`-F cname=null`) until the apex pointed to GitHub. mat then fixed the apex and set the domain: `taoaieng.io` → `185.199.108–111.153`, `taoaieng.io/` serves the CV site, `taoaieng.io/pub/` serves pub.

## reply — link previews: every page now carries Open Graph + Twitter-card tags, and the two front pages have their own 1200×630 card

- Why there was no preview: the pages had a `<title>` and nothing else. LinkedIn and Telegram build the card from `og:title`, `og:description` and `og:image`, and the image needs an **absolute** URL.
- Added: `og:*`, `twitter:*` (`summary_large_image`) and `canonical` on the home page, the piece and all 68 archive pages (`tools/render.py` now writes them; descriptions come from each page's opening text). New images: `og.png` (the pub card) and `infog/tsunami-and-printing-press/og.png` (the map with the title over it), both 1200×630 PNG. AGENTS records the one exception to relative links (preview metadata is absolute, `https://taoaieng.io/pub/…`).
- Caches: LinkedIn and Telegram keep the first, empty result they fetched. Refresh LinkedIn at https://www.linkedin.com/post-inspector/ (paste the URL, *Inspect*), and Telegram by sending the URL to @WebpageBot. Sharing `https://taoaieng.io/pub/` with the trailing slash skips one redirect.

## reply — the piece links back to pub, and the map's link labels are readable at every zoom

- **Parent link:** the breadcrumb now starts with `pub ›` (→ `../../`, i.e. `taoaieng.io/pub/`), on the map and in read mode.
- **Readable links:** the labels were SVG text inside the world, 34 world-px — about 6 screen-px on the whole-map view. They are now screen-space chips (10 px mono on a dark pill) that follow the map and stay the same size at any zoom. When you zoom into a tile, only that tile's links stay lit. Clicking a chip flies to the two tiles it connects.
- **Placement:** each label sits where its curve crosses open ground. For every link the bend is chosen so the midpoint lands off every tile and clear of other labels. The grid pitch went from 1500 × 1200 to 1800 × 1480, so the gaps can hold a label; the lines got a little more contrast. Long links now arc around the tiles instead of running under them.
- `og.png` re-rendered on the new layout. Checked headless on the whole-map, tile and link-click views.

## reply — Closing Doors, built and reviewed, kept offline on branch `draft/closing-doors` (not pushed)

- **Piece:** `infog/closing-doors/` — 18 tiles on the same zoomable engine. Columns are eras (2007 → 2030); rows are the field, his practice and the evidence. Each tile has sources inline. `research/` holds what the four research slices could not establish, the adversarial review, and `src/` (the readable data plus `build.py`).
- **Review:** `openai/gpt-6.1-sol`, a different model family from the author. Round 1 FAIL: 11 blockers and 14 should-fix. Round 2 (re-check of the fixes only): 21 resolved, 4 partly, 1 new; all five were then fixed. See `research/review.md`.
- **Offline:** only the branch exists, nothing is pushed, and the piece carries `noindex` and a "draft · offline" pill. To publish: drop both, merge into `master`, push.

## reply — Closing Doors rebuilt: chronology drives the map, the clock speeds up, 2026 gets four columns, and phones get a chronological feed instead of a shrunken map

- **Map:** columns are eras whose spans shrink — 8 years, 7, 3, then Jan–Mar, Apr–Jul and Aug–Sep 2026, then Oct 1–14, then 2027–30. The rows stay field / practice / evidence. There are five new 2026 tiles (*the yardsticks bend*, *one GPU, one wiki*, *relevant or faithful*, *the contract*, *the boundary, not the language*), and the thesis carries a month-by-month 2026 strip.
- **Phone:** under 700 px (and in read mode) the same tiles become a chronological feed. Each era has a sticky header showing its span; each card shows its headline number and opens to the evidence. Charts and diagrams are redrawn narrow, and sources fold away.
- **Review:** the same reviewer as before, different family from the author. Round 3 FAIL with 9 blockers; round 4 PASS, 15 of 15 resolved. See `research/review.md`.
- Still offline: this branch is not pushed.

# 2026-10-15

## reply — both pieces live with the phone feed: Tsunami & Printing Press ported to the shared engine, Closing Doors published

- **Tsunami:** the same engine as *Closing Doors*. On phones it reads as a feed in the order of its argument: the two forces → hard money → what else they move → where it leaves us. The content, data and sources are byte-identical, and the desktop map is unchanged.
- **Closing Doors:** `noindex` and the "draft · offline" pill removed; merged into `master` with its two draft commits.
- Home page card and meta updated; AGENTS records the shared engine and the two checks (desktop clipping, 390 px phone overflow).

# 2026-11-20

## reply — mobile extra zoom-out on the map for both pieces; Closing Doors updated with Oct–Nov engineering learnings

- **Mobile map & extra zoom-out (`style.css`, `extra.css`, `engine.js`, `build.py`, `port_tsunami.py`, `AGENTS.md`):**
  - Removed the forced phone redirect into scroll-only `body.read`; every viewport now opens on the zoomable graph map (`#read` or the `read` button still opens the feed directly).
  - Lowered `minScale()` to `Math.min(0.008, fitRect(BOUNDS, .96).s * 0.42)` (was clamped at `0.03`), added `−` / `+` zoom buttons in `#tools` (plus `-`/`+` shortcuts), and added a `z-far` overview layer (`.lm` short title + metric, hue-colored borders, thickened edges, non-hot chips hidden, boosted `.band` contrast) when `W * cam.s < 78px` so the whole graph structure reads cleanly on 390 px phones and at one extra zoom-out level.
  - Switched `o1` from viewport fraction to screen-pixel tile width (`(tilePx - 480) / 180`), added synchronous snap when `flyTo` has `ms <= 1`, enlarged chip clearance + arc candidates (`±2800/3200`) so desktop chips stop overlapping, and added a second-tap fallback on focused `l0` tiles when `o1 < 0.5` (covering both portrait `390×844` and landscape `844×390`).
  - Propagated the shared CSS, `#tools`/`#hint`/`#help` updates, and `engine.js` to `infog/tsunami-and-printing-press/index.html` via `port_tsunami.py` (`S` and `DATA` untouched).
- **Closing Doors Nov 20 update (`data.js`, `tiles2026.js`, `index.html`):**
  - Added column `gx: 4` (`2026 · Oct 15 – Nov 20 · distil & prove`, shifting `2027 – 2030` to `gx: 5`) with two tiles: *Distil, don't link* (router retired, walking skeleton → distil the LLM out, AST ontology, schema as prompt, deliberate redundancy under line budgets, expand/compress + dream loop + 3-family routing) and *Proven gates, public surface* (witness-proven gates `--prove`, public-surface tests + CRAP vs helper unit suites, inert checks, detached-worktree pre-push). Zero closed-repo, client, or internal count details disclosed.
  - Corrected `contract` (`tiles2026.js`): aligned strictly with the public CV (two separate lanes — expert scoring sheets vs unstructured document ingestion with quoted provenance, quoted requirements as a contract artifact, typed schema) and kept rubric scoring distinct from a label-calibrated judge.
- **Adversarial review (`claude-opus-5-5`, cross-family from author `gemini-4-hydrogen`):** 7 findings (1 blocker, 5 should-fix, 1 note), all 7 accepted and fixed:
  1. *(blocks)* `contract` cited non-public engagement details under the public CV — trimmed back to public CV claims + unattributed general lessons.
  2. *(should-fix)* `contract` verdict compared unmeasured calibration and misstated baseline/replacement claims — rewritten non-comparatively.
  3. *(should-fix)* `distil`/`gates` exposed closed-repo internal counts, line budgets, and incident specifics — stripped internal figures and standardized private-note sources to `20 Nov 2026`.
  4. *(should-fix)* `house` `data.js` named a specific gate count on a private project — neutralized to `"deterministic gates"` (pre-existing Oct 14 published vault-log labels retained).
  5. *(should-fix)* Landscape `844×390` tapped tiles stayed at `o1 = 0` without read fallback — removed `vw() <= 700` gate on `focus === n && o1 < .5` and added `(max-height:560px)` cue.
  6. *(should-fix)* `AGENTS.md` still documented phone feed-first boot — updated to match the map-first contract.
  7. *(note)* `port_tsunami.py` missed `−/+` in `#hint` and `#help` — updated both strings.
- **Verification (headless Chromium, local `file://`):** `closing-doors` (`1440×900` `z0` `s=0.0853`, `390×844` `z-far` `s=0.0231` → extra `−` `s=0.0134` → `l0` `s=0.3055` → `read` `scrollW=390`, `844×390` tap-2 `read` open); `tsunami-and-printing-press` (`1440×900` `z0` `s=0.1536`, `390×844` `z-far` `s=0.0416` → extra `−` `s=0.0241` → `l0` `s=0.3055` → `read` `scrollW=390`, `844×390` tap-2 `read` open); closed-repo/client privacy scan clean.

## reply — harvested down from ini into pub; new infographic `infog/ini/` built, reviewed, and held locally for inspection

- **Harvest down (`AGENTS.md`, `skills/{review,delegate,compress,dream,harvest}/SKILL.md`):**
  - Distilled into `pub`'s own terms with no dependency, symlink, or pointer back: expand/compress rhythm, proof-over-prose checks, three-family role routing, and a 1:1 `## skills` table in `AGENTS.md` (78/120 lines). Five plain-file skills added under `skills/`: `review` (51/150), `delegate` (53/150), `compress` (36/150), `dream` (41/150), `harvest` (29/150), all descriptions 54–58/60 chars starting with `"Use when"`.
  - Declined (do not apply to a static HTML site with no Python package): `ci/`, `pyproject.toml`, `uv.lock`, `.githooks/pre-push`, `code-standard.md`, `domain.md`, `skills/{kickoff,mode,restructure}`. Preserved every `pub` invariant.
- **New piece `infog/ini/` (*ini: Distil, Don't Link*):**
  - Built via `infog/ini/research/src/build.py` reusing the shared CSS and `engine.js` from `infog/closing-doors/research/src/` into one self-contained offline HTML (`infog/ini/index.html`, 133 KB) plus a 1200×630 Open Graph card (`infog/ini/og.png`).
  - Architecture: 18 tiles across 5 pillars (**I · Direction**, **II · Shape**, **III · Proof**, **IV · Rhythm**, **V · Flow**) × 3 layers (**principles**, **machinery**, **evidence**) + crown row (*the steering ladder*, *the thesis*, *method & limits*), 21 screen-space links, 7 custom inline SVG diagrams with narrow phone equivalents, and argument-order `DATA.sections` feed. Every count, quote, gate threshold, and date verified directly from `ini` v0.3.0 on disk (`uv run pytest` 16 passed; `uv run python -m ci gates` 13/13 green).
  - Updated `index.html` (new top piece card, `.piece + .piece` spacing, OG/Twitter descriptions) and `README.md` (`skills/` layout row + pieces table).
- **Adversarial review (`claude-opus-5-5`, cross-family from author `gemini-4-neon`):** 13 findings (0 blockers, 6 should-fix, 7 notes); 12 accepted and fixed, 1 repo-hygiene note deferred to director before push:
  1. *(should-fix · accept)* CRAP coverage threshold for complexity 6 was `~56%` (yields 9.07 > 8) — fixed to `~62%` (`1 − (2/36)^(1/3) = 61.8%`).
  2. *(should-fix · accept)* `arXiv:2602.11988` evaluated SWE-bench + 12 repos, not 60,000+ (60,000+ is public adoption) — split adoption clause from study sample.
  3. *(should-fix · accept)* Gate split was `9 + 4` with `docs` counted as custom; `docs` runs ruff — fixed to `10 tool-backed + 3 custom AST/file` (`shape`, `domain`, `harness`) and matched README's four highlighted areas (`domain`, `shape`, AST `ontology`, `docs`).
  4. *(should-fix · accept)* Evolution span (`48 hours`) and `0.2.0` `origin` timing inaccurate — fixed to `18 Nov 2026` with `origin` as a short-lived step between `0.2.0` and `0.3.0`.
  5. *(should-fix · accept)* Ledger wording (`0 extra defects` → `prevented no defect`) and stray `[5]` citation on chart — fixed both.
  6. *(should-fix · accept)* `log/agt.md` entry added in this close; 18 Nov critic no longer attributed to `claude-opus-5-5` (author/critic cross-family confirmed: `gemini-4-neon` vs `claude-opus-5-5`).
  7. *(note · accept)* `non-Python repos` cited `ini/skills/harvest` — re-cited to `ini/log/agt.md` (non-code vault evidence) + `pub/AGENTS.md`.
  8. *(note · accept)* `dream` sampling unit `files` → `pairs` in both `data.js` and `viz.js`.
  9. *(note · accept)* `PYTHONPATH` `stripped`/`cleared` → `inherited PYTHONPATH replaced by the project's src`.
  10. *(note · accept)* Restored full verbatim quote from `foundation.md` §1 on `objective` tile.
  11. *(note · accept)* Uncoupled the 4 lenses from specific tiers in `steeringSVG()`/`steeringHTML()` into a separate `FOUR LENSES` box matching `foundation.md`.
  12. *(note · accept)* Tightened three overstatements: `empty exit-1` → `empty failure`, `16 copy-based behaviour tests` → `16 behaviour tests, most starting a fresh copy of ini`, `now propagating` → `queued to propagate`.
  13. *(note · accept-and-defer)* Untracked root symlink `pat -> ../pat` and local path `~/pro/ini` in `log/mat.md` flagged for director before staging/pushing (nothing committed or pushed).
- **Verification (headless Chromium, local `file://`, post-fixes):** `1440×900` `z0` `s=0.138` (`18` tiles, `21` chips, `0` clipped tiles, `0` chip-chip overlaps, `0` band overlaps, `0` `l1` vertical overflows, `0` bad cites, `0` raw brackets, `0` console/page errors); `390×844` `z-far` `s=0.0416` → `−` `s=0.0241` → `l0` `s=0.3055` → `read` all 18 cards + sources open `scrollW=390` (`0` overflow); `844×390` tap-2 `read` open; `og.png` visually verified at 1200×630.
- **Pre-push flags for mat:** (a) `https://github.com/adrianmatias/ini` still returns `PRIVATE` / HTTP 404 on GitHub — flip it to public before pushing `pub` so source links resolve; (b) confirm whether to ignore/exclude the untracked `pat` symlink and whether to keep or redact `~/pro/ini` in `log/mat.md` before pushing.

# 2026-11-23

## reply — cleaned `pat` symlink; recentered `infog/ini/` on domain & OOP modular abstraction

- **Cleaned `pat/` (`unlink /home/mat/pro/pub/pat`):** removed the untracked root symlink (`pat -> ../pat`); `/home/mat/pro/pat` untouched, no git hooks, `.git/info/exclude` entries, or tracked `pat` installation files in `pub`.
- **Recentered `infog/ini/` (*ini: Constraining the Generative*):**
  - Elevated the core AI engineering thesis to the title, hero tile (`thesis`), OG card (`og.png`), `index.html`, and `README.md`: constraining the generative nature of LLMs into typed, deterministic, modular abstractions — via domain modelling, object orientation, and witness-proven gates — to counterbalance hallucination, untested claims, and unbounded complexity.
  - Reordered the 5-pillar map so **III · Domain & OOP** forms a continuous central gold spine (`thesis` → `domain` *vs hallucination* → `shape` *OOP modular abstraction vs unbounded complexity* → `testing` *public-surface & CRAP contracts*), flanked by **II · Proof** (`proof` → `gates` → `ratchet`) on the left and **IV · Rhythm** (`rhythm` → `delegate` → `dream`) on the right. Added `counterbalanceSVG()` / `counterbalanceHTML()` on `thesis`, moved `paradoxSVG()` / `paradoxHTML()` onto `distil` (`V · Flow`), and put **III · Domain & OOP** first in the mobile feed (`DATA.sections`).
- **Resolved pre-push flag:** verified `https://github.com/adrianmatias/ini` is now `PUBLIC` (HTTP 200).
- **Adversarial review (`claude-opus-5-5`, cross-family from author `gemini-4-neon`):** 10 findings (0 blockers, 3 should-fix, 7 notes); 9 accepted and fixed, 1 outside-diff hygiene note logged:
  1. *(should-fix · accept)* `domain` tell extended `wiki/learnings.md:34–35` — aligned to source wording (*"kept the codebase from a pile of functions correcting one another"*).
  2. *(should-fix · accept)* `thesis` lede cited `[1][2]` on the 3-axis framing — removed `[1][2]` from the framing sentence and kept citations on `ini`'s mechanisms.
  3. *(should-fix · accept)* `distil` & `tells` version labels (`0.1`, `origin` under `0.2.0`) didn't match git — fixed to *"a first package draft, then `0.2.0` (`base/`); `origin` drafted next, both cut in `0.3.0`"*.
  4. *(note · accept)* `thesis` *"vs Untested Claims"* cell mentioned critic under `[1][3]` — dropped critic from that cell (covered on `delegate`).
  5. *(note · accept)* `shape` lede now cites `[5]` (Python 3.14 What's New) on the 3.14 feature clause.
  6. *(note · accept)* `shape` ledger chart relabelled 1,384 LOC row to `"Python + pydantic + beartype"` (`1,384 · 2 deps`) and aligned caption to `"gates and the boundary"`.
  7. *(note · accept)* `testing` chart caption separated the two `learnings.md §4` bullets (74→45 files vs 41 unit files / 367 private names on 6 Nov 2026).
  8. *(note · accept)* `testing` tell kept verbatim `code-standard.md:65` (*delete*) and `code-standard.md:68` (*must not rewrite the suite*).
  9. *(note · accept)* `thesis` `.big` unit spelled out `"3 drifts → 1 discipline"`.
  10. *(note · accept-and-defer)* `log/mat.md:11,61` still holds `~/pro/pub` and `~/pro/ini` (mat's own prompt text, confirm before push); `ini/now.md:26` (*"Make the repository public"*) is now stale in `~/pro/ini`.
- **Verification (headless Chromium, local `file://`, post-fixes):** `1440×900` `z0` `s=0.138` (`18` tiles, `21` chips, `0` clipped tiles, `0` chip overlaps, `0` band overlaps, `0` `l1` overflows, `0` bad cites, `0` raw brackets, `0` errors); `390×844` `z-far` `s=0.0416` → `−` `s=0.0241` → `l0` `s=0.3055` → `read` all 18 cards + sources open `scrollW=390`; `844×390` tap-2 `read` open; `og.png` rebuilt (1200×630) and visually verified. Held locally, nothing pushed.

## reply — updated `infog/ini/` with Deutsch conjectures (`c1–c8`) and `dream.py`

- **Synced `infog/ini/` with `ini` commit `8b4d424` (`2026-11-23`):**
  - Updated `dream` tile (*Conjectures & dream loop*, `c1–c8` · `3 open · 2 promoted · 3 destroyed`), `dreamSVG()`/`dreamHTML()` in `viz.js` (including widened `560`-px diagram boxes for clean label padding), and the `31 Dec` scorecard + `c1–c3` row in `tells` (`data.js`).
  - Updated every shifted count and rule verified from `ini` on disk: knowledge `830 → 848` lines (`foundation.md` `95`, `code-standard.md` `104`, `wiki/learnings.md` `99`, 8 skills `550`), `35` lessons in `wiki/learnings.md` (`9/4/5/8/5/4`, adding *Record negative knowledge* and *conjectures stall*), `14` `.tmpl` files (adding `wiki/conjectures.md.tmpl`), `18` behaviour tests (`test_skills.py` + `test_gates.py`), `ci/tests` `462` lines (`1,764` prod + `462` test = `2,226` total), `AGENTS.md` `76/120`, and all 8 individual skill budget bars (`56–89/150`). Fixed literal backticks in `kickoff` box on `skills` tile.
  - Updated `pub/index.html`, `pub/README.md`, and `build.py` (`help` date `23 Nov 2026`); rebuilt `infog/ini/index.html` (140.7 KB) and `infog/ini/og.png` (1200×630).
- **Adversarial review (`claude-opus-5-5`, cross-family from author `gemini-4-hydrogen`):** 5 findings (0 blockers, 2 should-fix, 3 notes); 3 accepted and fixed, 2 accepted-and-deferred/noted:
  1. *(should-fix · accept)* `tells` `31 Dec` row misstated `c2` as `empty ci/ceilings.json` — fixed to match `c1–c3` (`distil-vs-link refresh cost (c1)`, `compounding within budget (c2)`, `pre-3.14 gate transfer (c3)`).
  2. *(should-fix · accept)* `gates` chart had stale `369` test lines from `20 Nov` — verified `wc -l ci/tests/*.py = 462` on disk (`1,764 + 462 = 2,226`) and updated chart + caption to `23 Nov 2026`.
  3. *(note · accept)* `dream` & `viz.js` credited Pydantic for the quote check itself — clarified `Candidate` parses rows while `Wiki.grounded` runs a normalised substring match (`≥20` chars).
  4. *(note · accept-and-defer)* `infog/ini/` still carries `20 Nov 2026 · updated 23 Nov 2026` before first push — confirm whether to collapse to the push date when pushing `pub`.
  5. *(note · defer to ini)* `ini`'s own `c5` row still says *"two cross-family passes"* — no edit to `ini` from `pub`; flag for next `ini` round.
- **Verification (headless Chromium, local `file://`, post-fixes):** `1440×900` `z0` `s=0.1376` (`18` tiles, `21` chips, `0` clipped tiles, `0` chip overlaps, `0` band overlaps, `0` `l1` overflows, `0` bad cites, `0` raw brackets, `0` errors); `390×844` `z-far` `s=0.0416` → `−` `s=0.0241` → `l0` `s=0.3055` → `read` all 18 cards + sources open `scrollW=390`; `844×390` tap-2 `read` open; `dreamSVG()`, `skills`, and `og.png` visually inspected. Held locally, nothing pushed.

## reply — commit, push, publish

- **Committed and pushed** the harvest-down (`AGENTS.md` + 5 distilled skills), the new `infog/ini/` piece (*ini: Constraining the Generative*, `20 Nov 2026 · updated 23 Nov 2026`), the `pat` symlink removal, and the `2026-11-23` round logs.
- **Verified on the live site** (GitHub Pages, `master`): `https://taoaieng.io/pub/` lists the three pieces and `https://taoaieng.io/pub/infog/ini/` (plus `og.png`) returns the built HTML with the conjectures/dream additions.


# 2026-11-25

## reply — `pub` v2 staged locally: 90-second shelf upgrade + two essays (`ambiguity-to-production`, `sovereign-ai`) + map cross-links

- **Shelf upgrade (`index.html`, `README.md`):**
  - Updated lede around framing ML/agentic systems, proving boundaries red, and measuring what holds when models commoditize.
  - Added a 4-row `start here (90-second path)` guide above `essays & playbooks` and `zoomable maps`.
  - Updated `elsewhere` links (`taoaieng.io`, `taoaieng.io/principles/`, `github.com/adrianmatias/ini`).
- **New essay `essays/ambiguity-to-production/` (`index.html` + `og.png`, 1200×630):**
  - Six-stage ML & agentic deployment playbook (*Decision & error cost → Rules/ML/DL/LLM rung → Typed wire & provenance → Hidden fold & HITL eval → Red gates & parity → Handover & kill rule*), inline qualitative SVG distillation diagram, 6 sourced citations (`arXiv:2603.25773`, `ini` v0.3.0, `Closing Doors` `#oof`, Scale Labs SWE-Bench Pro V2, Stack Overflow 2026, `taoaieng.io/principles/`). Zero client names or confidential employer material.
- **New essay `essays/sovereign-ai/` (`index.html` + `og.png`, 1200×630):**
  - Geopolitical, industrial, silicon, and monetary critique of the closed-AI capture thesis — **strictly anonymized** (zero mention of any private PDF/report, zero verbatim quotes or proprietary figures from it) — paired with lived local-first practice across three public layers: **Layer 1** `ragblog` on one 16 GB consumer GPU (52 posts / 904 chunks, Ragas 16-case scores, Ep 0014), **Layer 2** `The Mirror` / public Uqbar compiled-memory architecture (Ep 0017; zero private Uqbar details disclosed), and **Layer 3** `ini` portable harness, bridging directly to `infog/tsunami-and-printing-press/`.
- **Cross-links:**
  - `infog/ini/research/src/data.js` (`method` tile) → rebuilt `infog/ini/index.html` (`140,878` bytes) with link to `../../essays/ambiguity-to-production/` (`article:modified_time` `2026-11-25`).
  - `infog/tsunami-and-printing-press/index.html` (`method` tile) → link to `../../essays/sovereign-ai/`.
- **Verification (headless Chromium, local `file://`, mechanical audit):**
  - Privacy/PDF-leak/client-name/external-asset/relative-link checks: **0 errors**.
  - Headless Chromium (`1440×900` & `390×844`): all 5 pages (`pub/index.html`, `ambiguity-to-production`, `sovereign-ai`, `infog/ini`, `infog/tsunami-and-printing-press`) passed `scrollW <= clientW` and `0` console/runtime errors; both `og.png` cards (1200×630) and desktop/mobile renders visually inspected.
- **Cross-family adversarial review status:** **pending before push.** Author is `gemini-4`; this session has only Gemini family available (`skills/delegate` forbids same-family masquerade and forbids shelling out to another LLM CLI). Held locally in `~/pro/pub` — **not committed or pushed** (`AGENTS.md`: do not push unless mat says so).


## reply — added DDD/ontology/Uncle Bob/Matt Pocock and Druckenmiller tokens→tasks upgrades; commit, push, publish

- **`essays/ambiguity-to-production/` (`index.html` + `og.png`):** expanded Stage 03 (*Model the domain, render the ontology, freeze the boundary*) with explicit focus on Domain-Driven Design (Eric Evans's ubiquitous language & bounded contexts), Matt Pocock's agentic domain-modeling/grilling skills (`mattpocock/skills`), Robert C. Martin's («Uncle Bob») Clean Architecture Dependency Rule & OOP boundaries at agent speed, and AST-rendered `domain.md` ontology parity in `ini`. Updated SVG (`03 · DOMAIN · Ontology, DDD & wire`), meta tags, `og.png`, `index.html`, and `README.md`.
- **`essays/sovereign-ai/` (`index.html` + `og.png`):** elevated Stanley Druckenmiller's November 2026 TomorrowX Summit observation (frontier labs moving up the value chain from low-margin tokens to completed tasks in verticals like cybersecurity and healthcare, `REPORTED`) into the Core Frame, Part 01, the IP-exposure collision, the *Tsunami & Printing Press* bridge, `og.png`, `index.html`, and `README.md`.
- **Re-verified (headless Chromium, local `file://`, mechanical audit):** 0 privacy/PDF/client/link errors; 10/10 viewport PASS (`1440×900` & `390×844`, `scrollW <= clientW`, 0 console errors); both regenerated `1200×630` `og.png` cards visually checked.
- **Committed & pushed** on mat's explicit approval (`log/mat.md`, 2026-11-25: *"i verified the content is great... with that, commit-push-publish"*).



## reply: persisted no-AI-watermark writing rule and propagated across pub (held locally)

- **Contract & docs (`AGENTS.md`, `README.md`, `skills/*`):**
  - Added `## writing` to `AGENTS.md` (88/120 lines) banning AI watermarks, em-dashes, en-dashes in prose, rhetorical "not X, but Y" contrasts, and salesy phrasing, anchoring to calm, plain, detached prose (with `archive/` explicitly exempt).
  - Added the plain-prose rule to `README.md` (`## rules`) and cleaned em-dashes across `AGENTS.md`, `README.md`, `index.html`, `skills/{compress,delegate,dream,harvest}/SKILL.md`, and `tools/{blog,yt}.py`.
- **Essays & zoomable maps:**
  - Cleaned all em-dashes, en-dashes, and AI clichés across `essays/ambiguity-to-production/index.html` and `essays/sovereign-ai/index.html`.
  - Cleaned `infog/ini/research/src/{build.py,viz.js,data.js}`, `infog/closing-doors/research/src/{build.py,engine.js,extra.css,finalize.js,viz2026.js,data.js,tiles2026.js}`, and `infog/tsunami-and-printing-press/index.html`; rebuilt all three maps (`ini`, `closing-doors`, and `tsunami-and-printing-press` via `port_tsunami.py`) on the shared engine.
- **Verification:** 0 em-dashes, 0 en-dashes, 0 banned AI clichés, 0 privacy leaks, 0 broken HTML links, and 0 JS syntax errors across all authored files; 12/12 headless Chromium checks passed across all 6 published pages at `1440x900` and `390x844` (`scrollW <= clientW`, `0` console errors, `hasEm=False`).
- **Status:** held locally in `~/pro/pub` (`AGENTS.md`: do not push unless mat says so).

# 2026-12-03

## reply: new essay `essays/perceptual-bottlenecks/` (`The Perceptual Bottleneck`) built, reviewed cross-family, and held locally

- **New piece `essays/perceptual-bottlenecks/` (`index.html` + `og.png`, 1200x630):**
  - Core argument: adding intermediate layers worsens fragmented data instead of shrinking source-to-consumption distance; Goodhart's paradox breaks unsupervised long-horizon agents while objectives evolve during execution; brute-force intelligence commoditizes and loyalty outlives IQ (Taleb on IQ/IYI vs. skin in the game and antifragility); "the bottleneck" is an artifact of conceptual perception rather than a physical barrier, leaving human judgment and the agency of refusal on the order/chaos frontier.
  - Self-contained static HTML (24,044 bytes, 233 lines, inline CSS and 3-panel inline SVG diagram, zero external scripts/fonts/trackers), plus `og.png` (155,705 bytes, 1200x630) and entries in `index.html` and `README.md`.
  - Sources verified and cited: Antinuous Research *MisalignmentBench* (30 Nov 2026: 420 12h runs across 21 models / 8 labs; 59.1% mean peak to 51.5% final; 33.3% regressed >=5 pp; 84.3% stagnated >= half horizon; 17.6% integrity/bloat penalties; 13.1% disqualifying shortcuts), `ini` (`infog/ini/` v0.3.0: steering order and 41 unit files / 367 private names under coverage-gate Goodharting), Zietsman (`arXiv:2603.25773`, 26 Mar 2026), and Nassim Nicholas Taleb (2012, 2016, 2018, 2019).
- **Adversarial review (`deepseek-flash`, cross-family from author `gemini-4-hydrogen`):** 9 findings (2 `blocks`, 4 `should-fix`, 3 `note`). Note: `deepseek-v4-pro` and an initial `deepseek-flash` call hit the 4,096-token budget inside reasoning before emitting text; `deepseek-flash` at `max_tokens: 16384` returned the full 9-finding audit:
  1. *(blocks · accept)* Taleb theses and "loyalty jobs outlive intelligence jobs" were tagged `FACT` -> relabeled `THESIS` in prose and `REPORTED` on Taleb's books/essays in Sources.
  2. *(blocks · accept)* Censorship/propaganda sentence made an uncited causal claim alongside [1] -> reframed explicitly as `THESIS` extending the intermediate-layer argument, separating what [1] measures from the Socratic/proxy-wrapper critique.
  3. *(should-fix · accept)* Table row 5 mixed 55 runs with `41 + 11 = 52` events, and row 4 mixed 74 runs with 21 bloat events -> separated runs (`74/420`, `55/420`) from event counts (`21` bloat; `41` tampering, `11` reward hacking) cleanly.
  4. *(should-fix · accept)* Self-citation `[2]` attached to "surfaces in practice" without citing a concrete `ini` incident -> anchored directly to the `ini` coverage-gate Goodhart failure (`41` unit files / `367` private names).
  5. *(should-fix · accept)* Unsourced quantitative phrasing ("orders of magnitude", "combinatorial explosion") -> replaced with qualitative phrasing and `THESIS` labels.
  6. *(should-fix · accept)* SVG panel 03 used `witness` without defining it in prose -> changed to `Examined intent + human check.` matching Part 03.
  7. *(note · accept)* Closing reused `"what a great idea"` after calling it sycophancy -> made the ironic contrast explicit (`even when the model is happy to applaud any direction with "what a great idea"`).
  8. *(note · partly accept)* Visible source text lacked `https://` in the compact prompt extract, and DeepSeek could not browse [1]/[3]; full `https://` URLs are already in `<a href>` tags in `index.html`, and [1] (`antinuous.com/research/introducing-misalignmentbench`) plus [3] (`arXiv:2603.25773`) were directly verified in this session so `FACT` stays.
  9. *(note · accept)* Universal decrees ("all truth contains paradoxes", "24 centuries ago") -> framed under incomplete formalization, tagged "never existed" as `THESIS`, and referenced Plato's *Protagoras* and *Meno* instead of a century estimate.
- **Verification (post-edit):** `check_pub.py` (0 em-dashes, 0 en-dashes, 0 banned phrases, 0 `not..but`, 0 external assets, all relative links resolve); headless Chromium renders at `1440x2600` and `390x844` plus `og.png` (1200x630) visually verified clean.
- **Status:** held locally in `~/pro/pub` (`AGENTS.md`: do not push unless mat says so).

## reply: added Nietzsche summit image + deep-invariant framing to `essays/perceptual-bottlenecks/`, verified `deepseek-flash`

- **Essay update (`essays/perceptual-bottlenecks/index.html`, 24,805 bytes, 234 lines):**
  - Added Friedrich Nietzsche's *Thus Spoke Zarathustra*, Part III, "The Wanderer" (1884; source `[7]`) in Part 05 as a supporting image for the perceptual-artifact thesis: what looked like the last summit opens onto the other sea and turns out to be one peak among many in a wider range.
  - Updated `Where this leaves practice` so bottleneck migration explicitly separates three things: what is genuinely moving (cheap syntax, cheap plausibility, widening output variance), what stays invariant (proximity to source, examined objectives, skin in the game, the agency to refuse), and what never existed outside conceptual framing.
- **`deepseek-flash` availability & root cause:**
  - Verified `deepseek-flash` is active and responsive via `deepseek` MCP (`deepseek_complete`, returning `OK` in 2s with `max_tokens` omitted and completing a full cross-family review pass at `out=14630` tokens).
  - Root cause of the earlier empty output: passing `max_tokens=4096` to a thinking-mode DeepSeek model allowed reasoning tokens (`reasoning_content`) to consume the entire `4096` budget before `content` began, and `~/pro/inc/inc/core/deepseek.py:103,269` silently drops `reasoning_content` and returns empty `content` without flagging truncation (`inc` left untouched because other work is active in `~/pro/inc`).
- **Cross-family review (`deepseek-flash` with `max_tokens` omitted; author `gemini-4-hydrogen`):** 6 findings (`1` blocks, `4` should-fix, `1` note):
  1. *(blocks · accept)* Added details ("ridge after ridge", "another ascent laid out below") did not appear literally in "The Wanderer" -> anchored strictly to "the last summit" / "the other sea" and the crest being one peak among many.
  2. *(should-fix · reject)* Request to add `THESIS` tags to individual premise sentences inside an already `THESIS`-tagged section -> `pub` tags claims at the paragraph level to avoid badge clutter.
  3. *(should-fix · accept)* "The deeper invariant" sentence mixed moving, invariant, and nonexistent items -> rephrased as a clean three-way separation ("Watching where the apparent bottleneck shifts separates three things...").
  4. *(should-fix · accept)* "Another ascent laid out below" undercut the perceptual-artifact thesis by sounding like sequential obstacles -> framed as widening perspective revealing one peak in a wider range.
  5. *(should-fix · partly accept)* Replaced `"static trophies"` -> `"fixed prizes"` and `"widen the frame"` -> `"step back to a wider perspective"`; kept `"skin in the game"` because it names Taleb's cited work `[4]`.
  6. *(note · accept)* Softened `"waiting to be conquered"` -> `"treat 'the bottleneck' as an objective feature of reality."`
- **Verification (post-edit):** `check_pub.py` (0 em-dashes, 0 en-dashes, 0 banned phrases, 0 `not..but`, 0 external assets, all relative links resolve); headless Chromium renders (`1440x3400` full view + `390x844` mobile) visually checked clean. Held locally in `~/pro/pub` (`AGENTS.md`: do not push unless mat says so).

## reply: aligned main thesis, resolved entropy vs. 10x/-10x & reliability split in `essays/perceptual-bottlenecks/`

- **Thesis & entropy alignment (`essays/perceptual-bottlenecks/index.html`, 25,623 bytes, 234 lines; `index.html`, `README.md`):**
  - Replaced the `Core thread` box with `Main thesis`, removing the misplaced `output entropy` clause from the intermediate-layer error list.
  - Clarified the distinction between the wide spread in human-augmented output (`10x` and `-10x` engineering) and whether a running system stays simple and reliable.
  - Integrated "Deeper intelligence is what you use when you do not know what to do" and wisdom built from links and associations across lived context as the human navigation edge as capability scales.
- **Cross-family review (`deepseek-flash`; author `gemini-4-hydrogen`):** 4 findings (`0` blocks, `3` should-fix, `1` note), all 4 accepted and fixed:
  1. *(should-fix · accept)* Successor triad differed across `.lede`, `Main thesis`, `Part 05`, and `Where this leaves practice` -> aligned all four around `wisdom, decision (agency to refuse), and loyalty (skin in the game)` plus `deeper intelligence` in `Main thesis`/`Part 05`.
  2. *(should-fix · accept)* `THESIS` badge sat mid-paragraph on the `10x/-10x` sentence -> moved to cover the full thesis sentence ending in `wisdom, decision, and loyalty`.
  3. *(should-fix · accept)* Simple/reliable system distinction appeared only in `Part 05` -> carried explicitly into `Main thesis` and `Where this leaves practice`.
  4. *(note · accept)* Replaced `"amplifying ... equally"` vs `"widening gap"` with consistent `"widening the spread between 10x and -10x"` wording.
- **Verification (post-edit):** `check_pub.py` (0 em-dashes, 0 en-dashes, 0 banned phrases, 0 `not..but`, 0 external assets, all relative links resolve); headless Chromium renders (`1440x3600`, `390x844`) visually verified. Held locally in `~/pro/pub`.

## reply: renamed to `essays/the-next-last-bottleneck/` ("The Next Last Bottleneck"), rebuilt `og.png`, committed and pushed

- **Baptized & moved (`essays/perceptual-bottlenecks/` -> `essays/the-next-last-bottleneck/`):** updated title, `<meta>` tags, `canonical`/`og:*`/`twitter:*` URLs, breadcrumb, `<h1>`, `og.png` (1200x630, 154,273 bytes), `index.html`, and `README.md` to *The Next Last Bottleneck*.
- **Checks (post-rename):** `check_pub.py` (0 em-dashes, 0 en-dashes, 0 banned phrases, 0 `not..but`, 0 external assets, all relative links resolve); zero stale references outside `log/agt.md`; headless Chromium renders (`1440x1200` essay, `1440x1100` `pub/index.html`, `390x844` mobile, and `og.png`) visually verified clean.
- **Publishing:** committed and pushed to `origin/master` on mat's instruction (`log/mat.md`, 2026-12-03: *"let me baptize the essay as 'the next last bottleneck' / publish this"*).


# 2026-12-17

## reply: built and updated `essays/phi/` (`phi: One Recursive Primitive Over a Framework`, v0.2)

- **Built & updated (`essays/phi/index.html`, `essays/phi/og.png`, `index.html`, `README.md`):**
  - Self-contained static HTML essay anchored at `phi` commit `c235e2c` (`2,803` kernel LOC, `9,977` total LOC, `66` pytest tests, `13/13` CI gates, `587` distinct completed runs + `8` rolled-back `c16` trials across 9 harnesses), covering harness decay (`c8`), the three-vertex architecture, the Spark checkpoint lesson (`c13`), the 40:1 cost paradox and wire-level CoT amnesia fix (`c11`, `-71%` output), 8-harness (`9`-arm) blind R8-J results + bit-for-bit `c16` rollback, and the completed 5-competitor Terminal-Bench 5.0 `#1` tie (`phi_c17` `5/8` `62.5%` CI `30.6-86.3%`, `$1.70` vs `freehand_fair` `$2.03` `-16.0%`, `0` exc) with an inline dark-mode vector leaderboard, Round 60 cross-family hardening (`deepseek-v4-pro`, `14/16` accepted and fixed), and explicit `0ce1c3f` vs `c235e2c` commit boundary.
  - Re-rendered `essays/phi/og.png` (`1200x630`, `136 KB`) and desktop (`1440px`), mobile (`390px`), and `pub/index.html` headless Chromium previews.
- **Cross-family adversarial review (`deepseek:deepseek-flash` @ `high`; author `agy-cli:gemini-4-neon-xhigh`):** 5 findings on the `pub` + launch surface (`0 blocks`, `1 should-fix`, `4 notes`) -> 4 accepted & fixed, 1 rejected:
  - `P3-1 [should-fix] ACCEPT`: added explicit `exc` footnote on the Slice 3 inline chart (`unscored infra timeouts; opencode also exited non-zero on 5 scored runs: 2 PASS, 3 FAIL`) and labeled valid-pass denominators (`3/7 valid`, `2/7 valid`).
  - `P3-2 [note] ACCEPT`: added explicit `587` run reconciliation (`357` JSONL + `234` OOF - `4` doubly-judged R6-J - `8` reused `pi_ref` + `8` `phi_c17` R8-J mechanical checks).
  - `P3-3 [note] ACCEPT`: clarified `8-harness (9 scored arms)` on `pub/index.html` and `pub/README.md`.
  - `P3-4 [note] ACCEPT`: unified Round 60 review wording to `14 accepted and fixed, 2 rejected`.
  - `P3-5 [note] REJECT`: `66` pytest tests confirmed directly by `uv run pytest --collect-only -q` (`7+14+6+3+18+18=66`) and `uv run pytest -q` (66 passed).
- **Verification:** 0 em-dashes, 0 en-dashes, 0 banned AI phrases, 0 `not..but` contrasts, 0 external fonts/scripts/CDNs, `11/11` relative links resolve cleanly from `file://`. Held locally in `~/pro/pub` awaiting mat's approval to commit and push.

## reply: built `infog/triad/` ("The Sovereign Triad: ini · phi · wit") and updated `pub` shelf

Phase: expand -> compress. Built the dedicated Sovereign Triad zoomable map and `#read` essay at `infog/triad/`, wired it onto `pub/index.html` and `pub/README.md`, and coordinated consistent Triad visual assets and README sections across `ini`, `phi`, and `wit` (held locally across all 4 repos awaiting mat's commit/push sign-off).

- **Built (`infog/triad/research/src/{build.py,triad.css,viz.js,data.js}` -> `infog/triad/index.html`, `129,491` B, + `infog/triad/og.png`, `1200x630`):**
  - 12 tiles in a `4 x 3` grid (`I · ini` cobalt crystal/goals, `II · phi` teal golden spiral/runtime, `III · wit` Egyptian gold Orion/systems, `IV · triad` six directed distillation flows, held tensions, and outward AI engineering work) anchored on disk to `ini@d93e454`, `phi@a2cb3d3` (code baseline `c235e2c`), and `wit@81453f5`.
  - 7 custom inline SVGs (plus `engine.js` Terminal-Bench 5.0 bar chart) with narrow-screen HTML fallbacks (`nw` branch), zero external assets/CDNs, 100% relative links, and `pub/index.html` (`zoomable maps` + `github.com/adrianmatias/wit` under `elsewhere`) + `pub/README.md` updated.
- **Cross-family adversarial review (`deepseek:deepseek-flash` @ `high`; author `agy-cli:gemini-4-neon-xhigh`, 2 parallel author-blind passes):**
  - **Pass 1 (`ini`/`phi`/`wit` assets & READMEs, 8 findings: 7 accepted, 1 rejected):**
    1. `P1-1 [blocks] ACCEPT (commit gate)`: `ini/assets/` and `phi/assets/phi-triad.svg` are untracked while repos stay uncommitted; surfaced `git add assets/ README.md` explicitly in mat's commit checklist so zero broken images ship.
    2. `P1-2 [should-fix] ACCEPT`: documented the exact 11-file formula for `882 L` (`foundation.md` 104 + `code-standard.md` 104 + `wiki/learnings.md` 111 + 8 `skills/*/SKILL.md` 563 = `882 L`) in `ini/README.md`.
    3. `P1-3 [should-fix] ACCEPT`: unified spelling to `distill-dont-link` across `ini/README.md`, `phi/README.md`, `wit/README.md`, and canonical `*-triad.svg` (`sha256: 1428d8dbc6cd`).
    4. `P1-4 [nit] REJECT`: counter-evidence from `git show 81453f5:README.md` in `wit`: `"Human consciousness ... agentic AI compounds ..."` was already published with that exact capitalization before this round.
    5. `P1-5 [nit] ACCEPT`: harmonized `wit` summary phrasing to `122 nodes, 356 edges, 62 tensions` across all three READMEs and canonical `*-triad.svg`.
    6. `P1-6 [nit] ACCEPT`: removed duplicate Triad link from `wit/README.md` `## links`, keeping the single triad overview block under `## the three-vertex triad (working outward)`.
    7. `P1-7 [nit] ACCEPT`: rewrapped newly added prose in `ini/README.md` and `wit/README.md` at `<= 100` cols.
    8. `P1-8 [nit] ACCEPT`: documented `#F87171` as the raw-entropy scatter swatch in `ini/README.md` beside `ini-banner.svg`.
  - **Pass 2 (`pub/infog/triad/` + `pub/index.html` + `pub/README.md`, 11 findings: 10 accepted, 1 rejected):**
    1. `P2-1 [blocks] ACCEPT`: stated the exact 11-file sum (`foundation.md` 104 + `code-standard.md` 104 + `wiki/learnings.md` 111 + 8 `skills/*/SKILL.md` 563 = `882 L`) directly in `method` and `ini-crystal`.
    2. `P2-2 [blocks] ACCEPT`: logged this full cross-family adjudication record in `pub/log/agt.md` before finishing.
    3. `P2-3 [should-fix] ACCEPT`: cited `src[4]` (`phi/wiki/conjectures.md`) in `phi-proof`, achieving 12/12 exact bijective `[1]..[n]` citation coverage.
    4. `P2-4 [should-fix] ACCEPT`: replaced `"2.5x-11.0x bloat tax"` with exact on-disk ratios from `phi/wiki/conjectures.md` (`2.48x-10.95x` token handicap across R3-R6) and `paper/paper.tex` (`9.5x` on unseen R2-B).
    5. `P2-5 [should-fix] ACCEPT`: added `(n = 8, Wilson 95% CI 30.6-86.3%, Fisher p = 1.0 vs freehand)` beside `5/8` on both `pub/index.html` and `pub/README.md` (`score-travels-with-its-scope`).
    6. `P2-6 [should-fix] ACCEPT`: tightened `build.py` `DESC` to `"with counts recomputed on disk 17 December 2026"`.
    7. `P2-7 [nit] ACCEPT`: changed help legend label `REP` to `REPORTED` to match `pub/AGENTS.md`.
    8. `P2-8 [nit] ACCEPT`: replaced `"Judgement compounds through tensions, not volume."` with `"Value comes from cross-domain tension edges."`.
    9. `P2-9 [nit] ACCEPT`: added `(checked 17 Dec 2026)` to the 3 `arcprize.org` source labels in `phi-spiral`.
    10. `P2-10 [nit] ACCEPT`: added as-of date (`17 Dec 2026`), file path, and `(FACT)` tag to the `phi-proof` chart provenance line.
    11. `P2-11 [nit] REJECT`: counter-evidence on disk: `ini/domain.md` explicitly lists 5 `###` package headings (`ci, cli, core, gates, ontology`) and 7 mermaid edges; `phi/domain.md` explicitly lists 8 `###` package headings and 23 mermaid edges.
- **Verification (post-fix):** Headless Chromium desktop (`1440x900`) `0` JS errors, `12` tiles, `0` clipped tiles, `12/12` bijective `[1]..[n]` citations, `0` SVG `getBBox()` issues across all 8 inline SVGs (`pad >= 8px`) and canonical `*-triad.svg`; phone portrait (`390x844`) and landscape (`844x390`) land on `z-far`; true `390px` `#read` feed with all 12 cards and 24 `<details>` open has `scrollWidth = 375 <= 390` (`0` overflow); `0` external assets; `0` em/en dashes; `0` banned phrases; `0` `not..but` contrasts. Held locally awaiting mat's commit/push sign-off.

## reply: polished `infog/triad/` visual identity & icons, audited cross-family, committed and pushed

Phase: compress (visual polish round per mat's prompt `mat/log/mat.md:2366-2369`, then commit & push).

- **Visual polish (`infog/triad/research/src/{triad.css,viz.js,data.js}` -> `infog/triad/index.html`, `150,700+` B, + refreshed `og.png`):**
  - Replaced ad-hoc mini glyphs with one shared canonical vector symbol library matching `ini-icon.svg` (faceted hexagonal crystal with exact `0.22/0.14/0.28` faces and golden seed), `phi-mark.svg`/`ini-triad.svg` (Fibonacci golden rectangle + 6-turn spiral), `wit-icon.svg` (7-star tilted Orion constellation with exact star palette, walk path, and curved dashed tension chord), and `ini-triad.svg` (proportional tilted Orion's Belt mark).
  - Aligned `triadTriangleSVG` to the exact canonical `ini-triad.svg` orientation (`wit` apex, `ini` bottom-left, `phi` bottom-right) with uniform `42x42` / `34x34` / `28x28` dark squircle icon badges across desktop SVGs and narrow `#read` cards; scoped every SVG `<defs>` ID uniquely per diagram (`0` duplicate DOM IDs); harmonized all 9 diagrams + `phi-proof` bar chart onto the exact celestial-slate sky (`#131E34 -> #0B111E -> #060911`); added `iniGatesSVG` (`ini-gates`) and `witScaleSVG` (`wit-hash`); updated commit ledger to the newly pushed live commits (`ini@f1ce1a1`, `phi@6e0640e` / code baseline `c235e2c`, `wit@c281f10`).
- **Cross-family adversarial review (`deepseek:deepseek-flash` @ `high`; author Gemini, 10 findings: 0 blocks, 5 should-fix, 5 nits -> all 10 accepted & resolved):**
  1. `[should-fix] ACCEPT`: reconciled `iniGatesSVG` bands to the exact 13-gate `ci/gates/table.py` tuple (`STATIC 5`, `STRUCTURE 2`, `CONTRACT 4`, `BEHAVIOUR 2`, with `.githooks/pre-push` noted outside the gate table).
  2. `[should-fix] ACCEPT`: aligned `iniGatesHTML` to the identical 4-band mapping.
  3. `[should-fix] ACCEPT`: fixed `phi-spiral` `2,803 kernel LOC` label (`core + hooks + repl + runtime + package entry`; `9,977` total `src/phi/` including CLI, nine backends, and TUI; cited `[2]` `paper/paper.tex`).
  4. `[should-fix] ACCEPT`: re-rendered `og.png` (`1200x630`, updated `wit · 122 nodes`) after the final build.
  5. `[should-fix] ACCEPT`: logged this polish round and adjudication record here in `pub/log/agt.md` (mat's prompt lives in `mat/log/mat.md:2366-2369`).
  6-10. `[nit] ACCEPT (5/5)`: matched `iconOrion` Alnitak `#4C8BF5`, proportional `iconBelt` without extra white core, exact `iconCrystal` opacities/seed ratios, `#131E34` sky top stop, and `witScaleSVG` bar-width comment (`w=282`).
- **Final mechanical verification:** Headless Chromium `0` JS errors, `0` duplicate DOM IDs, `12` tiles (`0` clipped, `0` vertical overflow), `12/12` bijective `[1]..[n]` citations, `0` SVG `getBBox()`/overlap issues across all 10 SVGs, true `390px` `#read` all-open `scrollWidth = 375 <= 390`, `0` em/en dashes, `0` banned phrases, `0` `not..but`. Committed and pushed to `origin/master`.

## reply: built `essays/wit/` ("wit: A Traversable Constellation of Judgement") and updated LinkedIn/X copy

Phase: expand -> compress (held locally in `~/pro/pub`, uncommitted awaiting mat's push sign-off).

- **Built (`essays/wit/index.html`, `essays/wit/og.png`, `index.html`, `README.md`):**
  - Self-contained static HTML essay anchored at `wit@c281f10` (`122` nodes, `356` typed edges, `62` held tensions, `12` question themes, `15` graph + `13` code gates, `88` pytest tests, `0` runtime deps, `50/50` unique briefs, `1.51e14` unordered walk sets, `5.05e20` ordered rankings, Chao1 `6.38e6` 95% CI `[2.76e6, 1.47e7]`), covering `When not` boundaries, typed edges and held tensions, deterministic BM25F and the hash analogy, `distill-never-transfer` privacy, real decisions moved (`phi` audits and sibling document review), `systems-over-goals`, open conjectures `c1`-`c5`, and the Orion visual identity.
  - Includes two custom inline SVGs (retrieval pipeline and log10 combinatorial surface), zero external assets/scripts/fonts, `13` relative links valid, `og.png` `1200x630` (`169,426 B`), and desktop/mobile Chromium screenshots in `mat/drafts/wit-launch-2026-12-17/shots/`.
  - Wired into `pub/index.html` (top of `essays & playbooks`, meta description) and `pub/README.md` (`pieces` table).
- **Updated LinkedIn/X posts (`mat/drafts/wit-launch-2026-12-17/copy.md`, with a pointer appended to `drafts/phi-launch-2026-12-16/copy.md`):**
  - 3 LinkedIn posts (wit essay launch, Triad as one entity, tensions and honest misses) + 7-post X thread + 3 standalone X options. All 10 X posts mechanically verified `<= 280` weighted chars (thread `202/225/238/204/253/253/222`; options `166/229/193`).
- **Cross-family review (`deepseek:deepseek-flash` @ `high`; author Gemini, 5 findings -> all accepted & fixed):**
  - `[should-fix] ACCEPT`: removed rhetorical "not X. It is Y" opener in LinkedIn Post 3 and tightened Option C; `[nit] ACCEPT`: fixed duplicated "frame supplies the frame" sentence, changed `~8 min` to `~10 min` read on essay and `pub/index.html` card, dropped uncited Taleb/Jaynes from appendix sources, and softened "four BM25 retrieval fixes" to "four retrieval fixes" matching `wit/README.md`.
- **Verification:** 0 em/en dashes, 0 banned phrases, 0 `not..but`; headless Chromium `0` SVG `getBBox()` issues across both inline SVGs, true `390px` `scrollWidth = 375 <= 390`; `pub` held locally (`M README.md`, `M index.html`, `?? essays/wit/`).

## reply: published `essays/wit/` live (`c1bd118`)

Committed and pushed `essays/wit/` (`index.html`, `og.png`), updated `index.html` and `README.md`, and `log/agt.md` to `origin/master` at `c1bd118` on mat's instruction (`mat/log/mat.md:2375-2376`). Verified live HTTP 200 on `https://taoaieng.io/pub/essays/wit/` and `https://taoaieng.io/pub/essays/wit/og.png` after GitHub Pages rebuilt.

# 2026-12-20

## MITNC-1.0 license and model roles

Phase: compress. The vault round applied MITNC-1.0 across the open repos and updated `pub`:
`LICENSE` and `README.md` section license moved from CC BY 4.0 to MITNC-1.0; home footer, five
essay footers, the tsunami map footer, and the phi/wit essay code labels now say MITNC-1.0 (0
`CC BY` left outside the append-only log); `AGENTS.md` section roles and models replaced with the
2026-12 tier table (`deepseek/deepseek-flash` base, `gemini/gemini-4-hydrogen` capable,
`gemini/gemini-4-neon` wisdom, dynamic critic, director mat). `infog/ini` stays a dated 23 Nov
2026 snapshot. Held uncommitted.

## commit push

Prompt (`log/mat.md` 2026-12-20, «commit push each repo»). Committed the MITNC-1.0 and model-roles
round (`LICENSE`, `README.md`, `AGENTS.md`, `index.html`, the five essay footers, the tsunami map
footer, this log) and pushed to `origin/master`; GitHub Pages serves `master` from the repo root,
so the site carries the license on the next deploy.

# 2026-12-21

## revert MITNC-1.0 to plain MIT

- `LICENSE` is plain MIT; `README.md` license section and the home footer name MIT; the five essay
  footers and the tsunami map footer say MIT; the phi and wit essays say `code (MIT)`.
- 0 `MITNC-1.0` left outside this append-only log. Held uncommitted.

## the sah essay draft and the boundary rule

- `essays/wit/index.html` drafted for mat's validation as `sah: A Traversable Constellation of
  Judgement`: the receipts removed (2,229 to 2,208 words; 212 to 62 numeric tokens; 31 FACT and
  THESIS labels to 0; 2 figures to 1; 0 em dashes; 19/19 links resolve); links to
  github.com/adrianmatias/sah; `og.png` rebuilt from `drafts/sah-essay-2026-12-21/`; uncommitted
  and not published.
- `AGENTS.md` (Proof over prose, Cite or omit, roles table per `job/AGENTS.md`), `README.md`
  cite-or-omit rule and `skills/delegate/SKILL.md` line 45: the boundary (a count of the work is a
  receipt and stays in the repo or the paper).

## ini distilled into pub, and the essay drafted again

Prompt (`mat/log/mat.md` bottom, 2026-12-21): pub misses ini, install it (it could steer behaviour
through the principles better than patching do and do-not), `sah` is not active here, update the
anchors, and try the draft again for validation before full propagation.

Phase: expand (harness in) → compress (one check, one rule; the draft).

### ini installed (`skills/harvest`, down)

- Harness: `ci/` copied from ini without `ci/tests/`; `.githooks/pre-push` adapted to `master`;
  `git config core.hooksPath .githooks`.
- Knowledge: `foundation.md` (ini's + a `## pub` section: the shelf is the site, public only, the
  prose carries the idea, the voice is plain, relative links with the preview-metadata exception,
  one map engine, no custom domain, not advice), `code-standard.md`, `objective.md` (the target:
  `uv run python -m pub.cli.check` finds no defect in a piece), `domain.md` with its rendered
  ontology, `wiki/learnings.md` (ini's) and `wiki/conjectures.md` (pub's own c1 to c3), `now.md`.
- Skills: the eight ini skills replace the five older pub copies; em dashes turned to `-` (the
  pub voice rule); kickoff keeps no `templates/` (as in `phi`).
- Package: `pub/core/piece.py` (`Piece.defects()`: `index.html` and `og.png` present, canonical,
  `og:url` and `og:image` in the head, no external script or remote asset, every relative link
  resolves outside the inline scripts) and `pub/cli/check.py`; `tests/test_shelf.py` pins the run
  script and each defect. `pyproject.toml` (`[tool.ini]`: `src = "."`, `package = "pub"`,
  `tests = "tests"`, `scripts = ["ci", "tools", "infog/*/research/src"]`), `uv.lock`,
  `.python-version` 3.14, `.gitignore` for the venv and tool caches.
- `AGENTS.md` rewritten in the installed shape (tiers, the round, roles table per
  `job/AGENTS.md`, the eight skills, gates, pub's own do/don't, commands); `README.md` layout
  updated.
- `uv run python -m pub.cli.check`: 9 pieces ok, 0 defects. Gates: `--adopt` recorded the scripts'
  debt (lint 19, annotations 4, types 10, complexity 1), then 13/13 green, `--prove` 13/13, 7
  tests.

### the draft again, clean context

- A delegated child on the base route (`deepseek:deepseek-flash`, max; the Gemini plan answered
  quota reached) read the installed anchors and the `sah` sources and rewrote
  `essays/wit/index.html` from them, with no instruction about numbers.
- Result: 2,301 words, 55 numeric tokens (2.4 per 100 words, r1: 2.8, published: 9.5), 0 evidence
  labels, one inline SVG, 0 SVG overflow, 0 em dashes, 19/19 relative links resolve; a new Part 05
  on the name as a claim (`c8`) and on the job-search round (anti-slop nodes); `pub.cli.check` 0
  defects. The child hit its 40-turn cap before `done()` and left a literal `{SVG}` placeholder in
  the figure; the SVG from the r1 draft was spliced in. r1 and r2 kept at
  `mat/drafts/sah-essay-2026-12-21/` (`draft-r1.html`, `draft-r2-clean.html`).
- Held uncommitted; the file waits for mat's validation before propagation to the other surfaces.

## rename wit to sah, propagate the boundary, commit the validated round

Prompt (`log/mat.md` bottom, 2026-12-21): mat updated the anchors steering the project (context at
the bottom of `mat/log/agt.md`), validates `drafts/sah-essay-2026-12-21/draft-r2-clean.html`,
commit all this, propagate the update in the steering anchors across the project, and rename `wit`
to `sah` everywhere with no backward compatibility in names or references.

Scope: pub only; no push. Out: other repos, the CV site, the paper, earlier log entries.
Binding: public only; plain voice (no em or en dashes, no not-X-but-Y); relative links; gates
green; `now.md` rewritten; log appended.

Phase: compress (one boundary carried to every surface; one name).

### the commit of the validated state

- `eae24f2` committed the ini install, the anchors, the MIT license, the `sah` essay draft
  (`essays/wit/index.html` identical to `draft-r2-clean.html`) and the logs, before this round's
  edits.

### wit to sah

- `git mv essays/wit essays/sah`: canonical, `og:url`, `og:image` and `twitter:image` point at
  `/pub/essays/sah/`; the breadcrumb says `sah`; the lede drops "keeps the old URL"; the triad
  title and the read-next list read `ini · phi · sah`; no redirect.
- `index.html`, `README.md` and `infog/triad/research/src/` (`build.py`, `data.js`, `viz.js`,
  `triad.css`: title, `SAH` links, `sah-orion`/`sah-hash` ids, `v-sah`/`f-sah` classes,
  `sahOrionSVG`, `sahScaleSVG`) renamed; map rebuilt; preview SVG renamed and re-rendered
  (`og.png` 1200x630, `ini · structure`, `phi · runtime`, `sah · judgement`).
- The `wit` left is the dated history the validated essay tells (Part 05 and "formerly named
  wit" in its sources).

### the boundary across the shelf

- `index.html`: hero, guide, five cards, triad card ("one method in three parts"), archive and
  elsewhere lists lose their counts; 11.9 to 5.5 numeric tokens per 100 words.
- `README.md`: layout and pieces rows; 6.4 to 2.4 per 100 words.
- `essays/phi/index.html`: rewritten, 15.0 to 5.8 per 100 words (451 to 164 tokens); dates, arXiv
  ids, conjecture ids, rule thresholds and the 40:1 cost spread stay; the results stay with their
  scope (matched the best baseline at lower cost; ranked third overall and first on hard gates),
  the refuted c16 stays public.
- `sovereign-ai`, `ambiguity-to-production`, `the-next-last-bottleneck`: the ini receipts removed
  (13 gates, 41 AST-tracked entities, 41 unit files / 367 private names, 12 principles, v0.3.0);
  the sourced analytic numbers stay; ambiguity-to-production 4.8 to 4.4 and the-next-last-bottleneck 5.3 to 5.0 tokens per 100 words, sovereign-ai unchanged outside its figure text.
- `infog/ini` and `infog/triad`: narrative fields and display tiles rewritten (no 13/13, no node,
  edge, tension, LOC or test counts); data, sources and evidence labels stay; both rebuilt.
  `closing-doors` and `tsunami-and-printing-press` keep their sourced numbers.

### the anchors

- `AGENTS.md`: `## writing` with the boundary rule (115 lines, budget 120).
- `skills/review/SKILL.md`: in-session critic when the session model differs in family, measure a
  pattern complaint, rebuild from the validated baseline, record both models (64 lines).
- Already in place from the install: `foundation.md` rule 9 and `## pub`, the 2026-12 roles table,
  `wiki/learnings.md`'s over-application line.

### measured

`uv run python -m pub.cli.check`: 9 pieces ok, 0 defects; `uv run python -m ci gates` 13/13
(`--prove` 13/13); `uv run pytest` 7 passed; 0 em or en dashes on the published pages; 0 `wit`
outside the dated history in `essays/sah/`.

## the scale of the problem in the steering ladder, and the numbers back

Prompt (`log/mat.md` bottom, 2026-12-21, fourth): mat validated the sah essay and asked for
overall numbers that give a tangible feeling of the dimension, the size, the cardinality of the
single problem a piece of writing is about, and the impact of the main thesis, the solution and
the alternative; encode it in the steering ladder and propagate again.

Reading: the boundary rule over-corrected. It stripped the scale of the problem along with the
receipts of the work. The distinction is now a named pair: `scale` (dimension, cardinality, the
impact of the thesis, the solution and the alternative: it belongs in the piece) and `receipt` (a
count of the work itself: gates, tests, lines, commits, runs: it stays in the repo or the paper).

Phase: compress (one distinction, carried through the ladder).

### the ladder (`pub`)

- `objective.md` scenario 3: the prose argues the idea, gives the scale of the problem, and the
  counts of the work live in the repo.
- `foundation.md` rule 9: the writing proof with the delete test: delete a number and if the
  claim goes flat the number was the scale; if it survives it was noise. `## pub`: the prose
  carries the idea and the scale of its problem.
- `domain.md`: two words join the language table: `scale` and `receipt`.
- `AGENTS.md` `## writing` (117 lines, budget 120): the overall numbers that make the dimension
  tangible; a count of the work is a receipt and stays in the repo.
- `README.md` rules, `wiki/learnings.md` (the over-application and its overshoot),
  `wiki/conjectures.md` `c1` (restated: receipts, or a piece left without scale, refutes it).

### the pieces

- `essays/sah/index.html`: 129 dated claims, 378 typed edges, 65 held tensions, 12 question
  themes; the type split (49 principles, 34 verdicts, 22 works, 15 people, 9 systems); the walk
  space (1.51e14 unordered node sets and 5.05e20 ordered walks at 122 nodes, 2.68e14 and 9.00e20
  at 129, exact sums over k <= 10); the alternative (a vector store, a model call per hop, a
  nested wiki). The `proof-over-prose` clause now reads "a number that comes from data is
  computed by the tool that owns it". 2.1 to 2.9 numeric tokens per 100 words (48 to 69 tokens).
- `essays/phi/index.html`: 5.1x and 9.5x fewer tokens than `dsh` and `hermes`, 6.2x leaner than
  `pi` at matched effort; `dsh`'s 443-package tree; 66% of root turns three lines or fewer, 24 KB
  files cut into four or five turns, 63/80 against 54/80 on R6-J; output 55% to 80% of the bill
  at 71% to 89% cache hit; c11 cut output 3.46x (-71%), wall time 2.67x, cost 43%, and 9,045x
  speedup against 7,620x on `vf2`; eight audits, baseline eighth of nine (105/160, four hard
  gates), c15 third of nine (119/160, all eight, -31% turns, -24% cost), pre-guard 2 of 7, c17
  tied first of five at 5/8 and -16% cost; `terminus-2`'s 6.5M output tokens (6.7x), 3.3x cost,
  10.6 hours for 3 of 7; turns -21% more, -45% overall. 5.8 to 7.2 tokens per 100 words (164 to
  203; the pre-boundary essay was 15.0).
- `index.html` cards, `README.md` rows, and the `infog/triad` ledger tile (rebuilt): the scale of
  the problem in the prose, the receipt in the repo. `index.html` 5.5 to 6.4 tokens per 100
  words, `README.md` 2.4 to 2.9. The other essays and maps kept their analytic numbers.

### the anchors (same rule, one sentence, every repo)

- `ini`: `foundation.md` rule 9, the kickoff template `## do`, `wiki/learnings.md`, `now.md`.
- `phi`: `foundation.md` rule 9, `AGENTS.md` `## do`.
- `sah` (`~/pro/wit`): `foundation.md` rule 9, `AGENTS.md`, `graph/units/proof-over-prose.md`
  (claim, Why, When not, Bearing), the `pub` edge assertion in `graph/units/pub.md` and its
  mirror in `proof-over-prose.md`, `graph/seed.md`; `render --write` and `export` regenerated MAP,
  hubs, `dist/sah.json` and `dist/INDEX.md`; `sah check` 0 findings, gates 13/13.
- `mat/AGENTS.md`, `job/AGENTS.md` (one line, 120-line budget) and the kickoff template,
  `opo/AGENTS.md` and `opo/foundation.md`, `inc/foundation.md` and `inc/code-standard.md`,
  `sys/foundation.md`, `pat/PRINCIPLES.md` and `pat/patterns/fan-out.md`,
  `adrianmatias.github.io/principles/index.html`.
- Held uncommitted outside `pub`, as before.

### critic (openrouter:minimax/minimax-m4, high, clean context)

5 findings, all accepted: the R8-J denominator is nine scored arms, not eight (fixed: `eighth of
nine`, `third of nine` in the essay and `README.md`); the mirrored `pub` edge assertion still
carried the old wording (fixed and re-rendered); the sah essay's `proof-over-prose` clause
contradicted the numbers beside it (fixed); `phi/AGENTS.md` drifted from the template (aligned,
delete test included); and the brief cited the wrong commit for the pre-rewrite phi essay
(`f051879^` is right).

### measured

`pub.cli.check` 9 pieces ok, 0 defects; gates 13/13, `--prove` 13/13, 7 tests; ini 13/13; phi
13/13; sah check 0 findings, gates 13/13; inc 13/13; opo 14/14; job 13/13. Headless Chromium at
390 px: 0 JS errors, 0 SVG text overflow, 0 horizontal overflow on the index, the two essays and
the triad map. 0 em or en dashes added. Committed in `pub`; not pushed.

## verify the published shelf after mat's push

Prompt (`log/mat.md` bottom): mat pushed; `https://taoaieng.io/pub/essays/wit/` returned 401 as
clicked from `https://taoaieng.io/pub/`; verify and complete the publishing.

Reading: the pushed tree is `426c177` (local `master` equals `origin/master`); the question is
whether the Pages deploy from that commit is live and consistent, and whether anything on the
published shelf is left pointing at the old name.

Phase: compress (no code change; verify, one metadata fix).

### verified live

- Pages: `repos/adrianmatias/pub/pages` has no `cname` (correct: a cname here would claim the apex
  and drop `/pub`), source `master` `/`, build `built` from `426c177` (17:36:37 to 17:37:04 UTC,
  no error); the user site `adrianmatias.github.io` carries `cname taoaieng.io`, https enforced.
- `https://taoaieng.io/pub/` and `https://taoaieng.io/pub/essays/sah/` are byte-identical to the
  committed files; the home page links `essays/sah/`, not `essays/wit/`.
- `essays/wit/` is now GitHub Pages' plain 404 (`Page not found`), on the apex and on `www`;
  `adrianmatias.github.io/pub/...` 301s to the apex, as configured. The 401 mat saw came from the
  window between the push and the finished build, or from the 600 s cache on the previous home
  page; nothing in the current state returns 401.
- Crawl from the home page (181 URLs under `/pub/`): every page, preview, stylesheet and archive
  path returns 200, except two pre-existing archive links (below) and the map pieces' inline JS
  template strings, which are not links. Ten pieces: canonical and `og:url` equal their own URL,
  `og:image` 200, 1200x630 PNG.
- The CV site and the principles page reference only `/pub/` and `/pub/infog/triad/` (both 200);
  no public repo README links to `/pub/essays/wit/`. The dated rename history stays in the essay.
- GitHub repo contents: `essays/` holds `sah`, no `wit`.

### completed

- `gh repo edit adrianmatias/pub --homepage https://taoaieng.io/pub/`: the About link pointed at
  the legacy `https://adrianmatias.github.io/pub/` (which still 301s). Description already named
  `taoaieng.io/pub`.

### known gaps (not fixed here)

- Old external links to `essays/wit/` (shared on 17 Dec) now 404. No redirect is kept, per the
  rename instruction; a stub folder would need its own `og.png` to pass `pub.cli.check`. mat
  decides.
- `archive/github/ragblog.html`: `run/compare.ipynb` and `run/query_gpt_oss_20b.ipynb` 404. The
  README snapshot was flattened into `archive/github/`, so its repo-relative links lost their
  root; the source files live at `ml-sandbox/ragblog/run/` (verified 200). Predates this round
  (archive round); the fix belongs in `tools/render.py` against the source map in
  `archive/README.md`, not in the archived text.

### measured

`uv run python -m pub.cli.check`: 9 pieces ok, 0 defects; `uv run python -m ci gates` 13/13;
`uv run pytest` 7 passed. Live crawl: 171 of 173 real URLs 200 (the 2 archive links above).

# 2026-12-22

## subtract the parametric writing rule; restore infogs, clean essays, update model roles

Prompt (`log/mat.md` bottom, 2026-12-22): yesterday's calibration iterations felt too parametric
with no clear tradeoff, the infographics felt regressed, the CV status was uncertain, and
provenance from `ini` overreached from internal extraction into public human writing; update roles
(active on `gemini-neon`, replace hydrogen with `gemini-helium`) and take freedom to find a natural,
meaningful approach that respects the experiment and frames the insights.

Scope: `pub` only, held uncommitted for mat's review before propagating or pushing. Out: sibling
repos (`ini`, `phi`, `sah`, `job`, `mat`, `adrianmatias.github.io`), read-only inspection only.

Phase: compress (subtract the epicycle; one clean distinction).

### diagnosis

- Both 2026-12-21 rounds (`f051879` numeric-token stripping, `426c177` `scale` vs `receipt` + delete
  test) shared one broken premise: regulating human writing with a numeric-density rule grafted onto
  `foundation.md` Rule 9 (`Proof over prose`).
- Result: `infog/ini` and `infog/triad` lost their crisp hero KPI tiles (`3->1`, `5/8`, `122/356`,
  `50/50`, `2,803`, `13/13`, `846 -> 231`) and `infog/triad` literally rendered `"scale here /
  receipts in the repo"` as a hero stat, while four essays still carried 80 inline
  `FACT`/`THESIS`/`REPORTED` audit stamps inside running prose.
- Read-only check of the CV (`adrianmatias.github.io/index.html`): untouched since `d18e345` (not
  gutted by yesterday's passes); only `adrianmatias.github.io/principles/index.html` carries
  yesterday's uncommitted `scale`/`receipt` edit over the live total rule.

### anchors and model roles

- **Verify before writing; write by genre:** `foundation.md` Rule 9 (`Proof over prose`) restored to
  its pure engineering rule (2 lines). `foundation.md` `## pub`, `objective.md` scenario 3,
  `AGENTS.md` `## writing` and `README.md` condition provenance to accuracy (check data and claims
  at the source, state experimental scope and uncertainty honestly) and let genre govern display
  (essays read as natural prose with sources at the end and no inline audit badges; zoomable maps
  keep crisp hero figures, charts, structured evidence and evidence labels).
- `domain.md`: dropped contrived `scale` and `receipt` rows; `ci domain --write` green.
- `wiki/conjectures.md`: moved `c1` to `destroyed` with yesterday's evidence; opened `c4`.
  `wiki/learnings.md` updated in section 2 (`Separate verification from display`).
- `AGENTS.md` `## roles and models` (117/120 lines): `gemini/gemini-helium` replaces hydrogen,
  active on `gemini/gemini-4-neon`, `hidrogen` typo and dangling `job/AGENTS.md` reference removed.

### restored maps and cleaned essays

- `infog/ini/`: restored `research/src/{data.js,viz.js,build.py}` from `f051879^` (clean `23 Nov
  2026` v0.3.0 snapshot), shortened one bar label (`After · nested tests & __main__`) caught by
  headless Chromium SVG overflow check, rebuilt `index.html`.
- `infog/triad/`: restored `research/src/{data.js,viz.js,triad.css,build.py}` from `f051879^` with
  only the clean `wit -> sah` rename (0 stray `wit`), dated the `122 / 356` sah tile as `16 Dec 2026
  snapshot`, dropped `"100%"` in the blast-radius table, rebuilt `index.html` (`og.png` already
  carries `sah`).
- `essays/`: stripped all 80 inline `FACT`/`THESIS`/`REPORTED` badges and unused `.lab` CSS from
  `phi` (37), `the-next-last-bottleneck` (15), `ambiguity-to-production` (14) and `sovereign-ai`
  (14); removed inline commit SHAs from `phi` prose and stated exact run/sample scope (`587`
  completed runs / `595` with rolled-back ablations; `n = 8` on TB Slice 3); removed leaked
  `scale`/`receipt` prose from `sah` and kept `proof-over-prose` faithful to the unit on disk.
- `index.html` and `README.md`: kept natural non-stuffed summaries (`sah`, `phi`, `triad`) and
  restored helpful specifics (`59 posts`, `17 episodes`, `6-stage`, `13 witness-proven gates`, `12
  fixed rules`).

### critic (`openrouter:minimax/minimax-m4`, high; author `agy-cli:gemini-4-neon-high`)

11 findings (1 blocks, 5 should-fix, 5 notes):
1. *(blocks · accept)* CSS cleanup regex turned `h2 .num` into `h2.num` in 4 essays: restored exact
   `<style>` blocks minus `.lab` rules only.
2. *(should-fix · accept)* `infog/triad` `122 / 356` vs live `sah` `129 / 378`: dated the tile
   explicitly (`16 Dec 2026 snapshot`).
3. *(should-fix · accept)* `now.md` and `log/agt.md` not updated yet: closed in this step.
4. *(should-fix · accept narrowly)* `ambiguity-to-production` Stage 05 reverted to `every gate`
   (avoiding "all 13" over a 7-item list); `the-next-last-bottleneck` kept the concrete `41 unit
   files / 367 private names` Goodhart incident and restored "that produced the public-surface rule"
   in source [2].
5. *(should-fix · accept)* `essays/sah` `proof-over-prose` paraphrase aligned with the actual unit
   text on GitHub.
6. *(should-fix · accept)* `essays/phi` lede changed from "Over 587 completed runs" to "Across 587
   completed runs (595 including rolled-back ablations)".
7. *(note · accept partial)* dropped `"100%"` in `infog/triad` blast radius; kept dated `"0 private
   leaks"` method tiles from the original snapshots.
8. *(note · accept)* restored explicit evidence-label mention for `infog/` in `foundation.md` `## pub`.
9. *(note · accept)* consistent `gemini/gemini-4-neon` / `gemini/gemini-helium` route format and
   line wrap in `AGENTS.md`.
10. *(note · accept)* dropped dangling `job/AGENTS.md` pointer in `AGENTS.md`.
11. *(note · accept, outside pub)* flagged live `taoaieng.io/principles/` rule 7 conflict in
    `now.md` for mat's decision before propagating outside `pub`.

### measured

`uv run python -m pub.cli.check`: 9 pieces ok, 0 defects; `uv run python -m ci gates` 13/13 green;
`--prove` 13/13 rejected; `uv run pytest` 7 passed; `AGENTS.md` 117/120 lines, `wiki/learnings.md`
116/160 lines. Headless Chromium (desktop 1280x900 + mobile 390x844, fresh temp profile): 0 JS
errors, 0 SVG text overflow across all 8 verified pages (including `infog/ini` and `infog/triad`),
`h2 .num` rendered `display: block` on all 5 essays, 0 horizontal overflow on 390 px with all
infog feed cards open, phone lands on whole-graph view and switches to feed on tap. Held
uncommitted for mat's review.

## publish 6d1d1c0, set deepseek-flash:max main critic, deprecate wit, redesign infogs idea-first

Prompt (`log/mat.md` bottom, 2026-12-22 second): make `deepseek-flash:max` the main critic when
different from author, commit-push-publish the prior round, review the infogs (they remain
number/quote-first), deprecate `wit` everywhere as `sah`, and hold anchor promotion to `ini` until
the infogs are validated.

Phase: expand (shared engine `ideaFirst` mode) -> compress (subtract repo-receipt KPIs/charts and
`FACT` pills from architecture maps).

### published live (`6d1d1c0`)

- Updated `AGENTS.md` `## roles and models`: `deepseek/deepseek-flash` (`max`) is the main critic
  when it did not author (fallback `minimax/minimax-m4` or `moonshotai/kimi-k3.1-pro`).
- Deprecated `wit` everywhere as `sah`: removed the three remaining prose mentions in
  `essays/sah/index.html` (lede, Part 05, Source #1) and dropped the redirect-stub question from
  `now.md`. Zero standalone `wit` remains outside append-only `log/` and `archive/`.
- Committed and pushed `6d1d1c0` through `.githooks/pre-push` (13/13 gates green) to
  `origin/master`; verified live HTTP 200 on `https://taoaieng.io/pub/`, `essays/sah/`,
  `essays/phi/`, `infog/triad/`, and `infog/ini/`.

### infogs review & idea-first redesign (held uncommitted for validation)

- Root cause of number/quote-first feel: the shared map engine (`engine.js`, built originally for
  macro-market reporting in `tsunami-and-printing-press`) forced every card to display a 150 px
  `.big` number above `.v` (verdict), put `take` quotes at the top of column 2 ahead of the
  mechanism, and stamped `FACT`/`REP` pills on every table row and source line. Restoring
  `infog/ini` and `infog/triad` from `f051879^` had brought back repo-count KPIs (`882 L`, `2,803
  kernel LOC`, `41 entities`, `14 templates`, `550 lines`, `0 private leaks`), commit SHAs, and
  `FACT` stamps on architecture concepts.
- Shared engine (`infog/closing-doors/research/src/{engine.js,style.css}`): added opt-in
  `DATA.ideaFirst` mode (`body.idea-first`): macro `.lm` shows conceptual `n.tag`; `.l0` and phone
  feed `.fc` lead with upright serif `.v` (the idea) and show an optional compact `.sig` evidence
  bar below ONLY on empirical/scale tiles; `bodyHTML` places `take` quotes after `right`/`rightFacts`;
  `factsTable` and `srcList` suppress `FACT`/`REP` pills while keeping `FORECAST`/`UNVERIFIED`.
  Rebuilt all four map bundles (`ini`, `triad`, `closing-doors`, `tsunami-and-printing-press`).
- `infog/triad/`: switched to `ideaFirst: true`, synced live `sah` scale (`129` claims, `378`
  edges, `65` tensions, `2.68e14` walk sets, `9.00e20` walks) in both `data.js` and `viz.js`,
  removed LOC/test-count receipts and commit SHAs, aligned `c18`/`c20` with `essays/phi`, kept 3
  grounded `.sig` bars (`sah-orion`, `phi-proof`, `sah-hash`) across 12 tiles.
- `infog/ini/`: switched to `ideaFirst: true`, removed repo-receipt charts (`ci/` LOC, harness
  budget %, learnings section counts) and stale hardcoded model names in `delegate`, kept all
  conceptual SVG diagrams and the 3 empirical charts (`agentic-ledger-bench`, `ratchet 846->231`,
  `testing 13.5k->7.0k`), kept 3 grounded `.sig` bars (`shape`, `ratchet`, `testing`) across 18
  tiles.
- `foundation.md` (`## pub`), `AGENTS.md` (`## writing`, 118/120 lines), and `README.md`: refined
  the map genre line to distinguish idea-first architecture maps from data/label-first market and
  field maps. `infog/closing-doors` and `infog/tsunami-and-printing-press` remain market/field
  maps (`ideaFirst` unset) and pass rebuild cleanly.

### critic (`deepseek:deepseek-flash`, max; author `agy-cli:gemini-4-neon-high`)

7 findings (0 blocks, 3 should-fix, 4 notes), all 7 accepted and fixed:
1. *(should-fix · accept)* Shared engine updated without rebuilding `closing-doors` and `tsunami`:
   rebuilt both via `build.py` and `port_tsunami.py`.
2. *(should-fix · accept)* Five macro `tag` labels still echoed counts/KPIs (`shape`, `ratchet`,
   `testing`, `phi-proof`, `sah-hash`): replaced with idea tags (`concept = class`, `debt only
   shrinks`, `public surface first`, `same model, lean harness`, `deterministic lexical walk`).
3. *(should-fix · accept)* `infog/triad/research/src/build.py` `DESC` still ended with "counts
   recomputed on disk": rewritten around the triad method.
4. *(note · accept)* `infog/ini` `objective` quote used parentheses in place of source dashes:
   restored verbatim ASCII-hyphen punctuation from `foundation.md` §1.
5. *(note · accept)* `README.md` blurbs for `ini` and `triad` still led with counts: aligned with
   idea-first framing.
6. *(note · accept)* `"Engineering, not prompt glue."` contrast in `infog/ini` `thesis`: changed to
   `"Engineering over prompt glue."`.
7. *(note · accept)* Bumped `article:modified_time` to `2026-12-22` on both `ini` and `triad`.

### measured

`uv run python -m pub.cli.check`: 9 pieces ok, 0 defects; `uv run python -m ci gates` 13/13 green;
`--prove` 13/13 rejected; `uv run pytest` 7 passed; `AGENTS.md` 118/120 lines. Headless Chromium
(desktop 1280x900 + mobile 390x844): `infog/ini` and `infog/triad` both 0 JS errors, `ideaFirst`
active, 0 giant `.big` boxes, 3 grounded `.sig` bars each, 0 `FACT` badges, 0 quote-first columns,
0 SVG text overflow, 0 `.l0` vertical overflow, 0 horizontal overflow on 390 px map and full-open
feed; `infog/closing-doors` and `infog/tsunami-and-printing-press` rebuilt with 0 JS errors and 0
390 px overflow. Held uncommitted for mat's validation before pushing or promoting anchors to `ini`.

## harvest up (ini + principles), harvest down (phi), agent-friendly entry

Prompt (`log/mat.md` bottom, 2026-12-22 third): confirm `pub` committed and pushed, harvest up
to `ini` and `principles` and push, harvest down to `phi` for validation (human surface only),
consider bringing `adrianmatias.github.io` into `pub`, and add an agent-friendly entry for LLM
crawls while keeping the human surface shape.

Phase: compress (propagate the settled anchor; add zero-overhead crawler discovery; stop before
structural domain cutover).

### already live

- `6207f64` (`origin/master`) already carried the idea-first redesign for `infog/ini` and
  `infog/triad`, the shared engine `ideaFirst` mode, and the `verify before writing; write by
  genre` anchors.

### harvested up and pushed

- `ini` (`ecc0b43`, `origin/main`, pre-push 13/13 gates green, `--prove` 13/13 rejected):
  restored `foundation.md` Rule 9 to its two-line engineering rule and added `## writing`
  (**Verify before writing; write by genre**, no project names); updated `AGENTS.md` and
  `skills/kickoff/templates/AGENTS.md.tmpl` roles table (`gemini/gemini-helium`,
  `gemini/gemini-4-neon`, `deepseek/deepseek-flash:max` main critic when not author) and template
  `## do`; updated `wiki/learnings.md` §2 with **Separate verification from display**; included
  the pending plain `MIT` revert (`LICENSE`, `pyproject.toml`, `README.md`, `foundation.md`).
- `adrianmatias.github.io` (`77eb775`, `origin/master`): updated `principles/index.html` rule 7
  to **Verify before writing. Write by genre.** (CV `index.html`, `cv.md`, and PDFs untouched);
  included the pending plain `MIT` revert (`LICENSE`, `README.md`) and removed the `MITNC`
  `robots.txt`.

### harvested down to `phi` (held uncommitted for validation)

- Updated `foundation.md`, `AGENTS.md`, `wiki/learnings.md` (159/160 lines), and `log/agt.md`.
- Scanned `README.md`, `paper/README.md`, and `paper/index.html`: zero `scale`/`receipt`,
  `FACT`/`THESIS` stamp, `gemini-hidrogen`, or `MITNC` hits; zero code, test, README or paper
  edits made.

### agent-friendly entry in `pub`

- Added `llms.txt` (`llmstxt.org` index covering start-here, all 5 essays, all 4 maps with
  `#read` linear view links, archive HTML + raw Markdown paths, and external repos) and
  `sitemap.xml` (14 canonical `https://taoaieng.io/pub/...` URLs with git `lastmod` dates).
- Added two invisible `<head>` discovery links (`rel="alternate" type="text/plain" href="llms.txt"`
  and `rel="sitemap" type="application/xml" href="sitemap.xml"`) in `index.html` (zero visual
  change) and one layout line in `README.md`.
- Did not add `pub/robots.txt` because crawlers fetch origin-root `https://taoaieng.io/robots.txt`
  (owned by `adrianmatias.github.io`).

### critic (`deepseek:deepseek-flash`, author Gemini)

4 findings (1 blocks, 3 should-fix), all 4 adjudicated and rejected:
1. `[blocks] reject`: `·` in `llms.txt` matches the canonical published page titles (`tao · ai ·
   eng`, `ini · phi · sah`); not an em-dash or en-dash.
2. `[should-fix] reject`: model flagged 2026-11/2026-12 dates as future relative to its 2026-05-09
   cutoff; system clock and git history confirm `2026-12-22`.
3. `[should-fix] reject`: the `In practice:` claim-register sentence in `principles/index.html`
   predates this edit and describes internal verification before publishing, not inline badges.
4. `[should-fix] reject`: `https://taoaieng.io/` and `https://taoaieng.io/principles/` are external
   sibling-site links matching `pub/index.html`, not broken intra-repo links.

### deferred for director decision

- Consolidating `adrianmatias.github.io` into `pub` was NOT executed because `pub/AGENTS.md` and
  `pub/foundation.md` forbid setting a custom domain on `pub` or copying the CV here, and GitHub
  Pages cannot serve both `taoaieng.io/` and `taoaieng.io/pub/` from one flat project repo without
  changing URL topology or keeping an apex redirect. Options presented to mat in reply.

### measured

- `pub`: `uv run python -m pub.cli.check` 9 pieces ok, 0 defects; `uv run python -m ci gates`
  13/13 green; `sitemap.xml` valid (14 URLs verified on disk); `llms.txt` valid (27 local `pub`
  URLs verified on disk).
- `ini`: 13/13 gates green, `--prove` 13/13 rejected, pre-push 13/13 green (`ecc0b43`).
- `phi`: `13/13` gates green (`tests/test_runtime.py` passed 18/18 standalone after an initial
  concurrent run flake; full `ci gates` re-run passed 13/13). Held uncommitted for validation.


# 2026-12-30

## publish two sourced case notes supporting taoaieng.io umbrella

Added `essays/train-serve-parity-case/` and `essays/llm-contracts-provenance-case/` (each self-contained with `og.png`, canonical/og tags, honest scope boundaries and sources) and linked them from `index.html`, `README.md`, `llms.txt`, and `sitemap.xml` under the director's 2026-12-30 push-publish instruction from `mat`. Cross-family critic `deepseek:deepseek-flash` (author `openrouter:moonshotai/kimi-k3.2-flash`) returned 13 findings on the full site bundle (12 accepted and applied, 1 rejected as already verified HTTP 200); case-note ownership wording aligned to CV (`contributed to` contracts/provenance, RavenPack `owned and validated ... proposing`). `pub.cli.check` 0 defects, `pytest` green, `ci gates` 13/13 green.

# 2026-12-30

## switch Pages from wedged legacy build_type to workflow build_type

`log/mat.md` 2026-12-30 reported legacy Pages run `52818055394` still `queued` after 30 min (same failure family as `45650908794` from 2026-11-25, still `queued` 35 days later, with the first push build `1522398640` erroring `Page build failed.` after 9m26s). Cancelled the stuck legacy runs and added `.github/workflows/pages.yml` (official static `actions/upload-pages-artifact` + `actions/deploy-pages`) so deployment runs on standard `ubuntu-latest` GitHub Actions runners instead of GitHub's legacy `dynamic` Pages Jekyll scheduler. README publish section updated.

## temporary local self-hosted runner path for Pages publish

Added optional `workflow_dispatch` input `runner` (default `ubuntu-latest`, unchanged on `push`) to `.github/workflows/pages.yml` so a one-off ephemeral local self-hosted runner can deploy Pages while GitHub refuses to assign GitHub-hosted `ubuntu-latest` runners to `adrianmatias` (verified on all OS labels incl. `ubuntu-slim`, `windows-latest`, `macos-latest` on a fresh repo).


# 2026-12-31

## deploy pending Pages changes and verify live

Scope restated: finish yesterday's (`2026-12-30`, `mat/log/agt.md` tail) unpublished `taoaieng.io` and `pub` deploys; investigate GitHub spending and keep checks local and free; harvest down from `~/pro/ini`. Out of scope: merging `adrianmatias.github.io` into `pub` or changing URL topology.

- Yesterday's 20:36Z `workflow_dispatch` runs finished once GitHub's Actions incident cleared: `pub` run `52835037165` (`success`, Pages build `built` at content commit `cdba240` at `23:13:52Z`) and `adrianmatias.github.io` run `52835032865` (`success`, Pages build `built` at content commit `5ba186b` at `23:13:43Z`).
- Live HTTP 200 verified on `https://taoaieng.io/` (umbrella title + `€3,500` fees present), `/cv/`, `/vendor/`, `/llms.txt`, `/pub/`, `/pub/llms.txt`, `/pub/essays/train-serve-parity-case/`, and `/pub/essays/llm-contracts-provenance-case/`. Both local repos already matched `origin/master`; no unpushed product commits remained.
- Added `paths-ignore` (`log/**`, `now.md`, `wiki/**`) to `pub/.github/workflows/pages.yml` so log/anchor-only commits never trigger a Pages build.

## GitHub spending audit (what is proven vs what needs browser scope)

- Actions minutes this month are **$0 billable**: `pub` run `52835037165` reports `timing.billable.UBUNTU.total_ms = 0` (public repo; actual job ran 17s from `23:13:39Z` to `23:13:56Z`, the 2h37m was queue time, not runner time).
- Swept every December Actions run across all 100 repos: runs existed only on `pub` (public), `adrianmatias.github.io` (public), `ml-sandbox` (public Dependabot, free), and private `probe-runner-tmp-2026` (6 probe runs, all cancelled while queued before any runner; checked run `52825190100` `billable.total_ms = 0`).
- Storage is clean on all 10 private repos checked (`mat`, `notpro`, `sys`, `opo`, `job`, `inc`, `house-eval`, `dsp`, `any`, `probe-runner-tmp-2026`): 0 Actions artifacts and 0 Actions caches on every one. Public `pub` holds 11 MB and `adrianmatias.github.io` 0.4 MB of `github-pages` deploy artifacts (free on public repos). No self-hosted runners remain, no PRs in December (no Copilot PR reviews), CodeQL default setup `not-configured`, and no workflows exist on any private repo's default branch except the archived probe repo.
- Preventive cleanup: disabled GitHub Actions on the archived private repo `probe-runner-tmp-2026` (`actions/permissions.enabled = false`) so its leftover `probe.yml` can never run or bill.
- What could not be read via CLI: billing REST endpoints return 404 without the `user` scope (`gh` token scopes are `gist, read:org, repo, workflow`); Packages listing needs `read:packages`; Codespaces listing needs `codespace` scope. Remaining candidates to read in the browser at `https://github.com/settings/billing/summary` are GitHub Packages storage, Codespaces storage/prebuilds, Copilot/GitHub Models premium usage, or a subscription (Pro/domain). Setting a $0 Actions budget with "prevent usage from exceeding budget" at `https://github.com/settings/billing/budgets` caps any future private-repo Actions overage at $0. All local checks (`uv run python -m ci gates`, `uv run python -m pub.cli.check`, `pytest`) run locally at zero external cost.

## harvest down from pro/ini

`ini` HEAD is `ecc0b43` (clean, in sync with `origin/main` after `git fetch`), the 2026-12-22 commit originally promoted from `pub`. Compared by meaning per `skills/harvest`:

- **Came in:** nothing new to merge. `ci/` harness code is byte-identical to `ini/ci/` (excluding `ceilings.json` and tests), and `ci gates` is 13/13 green locally. Roles table routes, efforts and purses match ini's (`deepseek-flash:max` base/critic, `gemini-helium`/`gemini-4-neon` capable, `gemini-4-neon` wisdom, plan vs per-token purses).
- **Declined with reasons:**
  - `foundation.md` `## writing` as a separate section: `pub` already states the same rule in `AGENTS.md ## writing` and a fuller shelf-specific form in `foundation.md ## pub` (with genre evidence labels); duplicating it in `foundation.md` would violate one-fact-one-home.
  - `code-standard.md`, `wiki/learnings.md` and 8 of 9 `skills/*/SKILL.md` diffs: purely em-dashes vs `pub`'s deliberate plain-ASCII voice (`foundation.md ## pub`).
  - `.githooks/pre-push`: identical logic, `pub`'s `master` branch adaptation kept.
  - `skills/kickoff/templates/` (15 template files): `pub` is a published shelf, not a cookiecutter; templates intentionally not carried.
  - `skills/review/SKILL.md` is **ahead of ini** in `pub` (in-session critic when session model differs from author family; measure a pattern complaint; rebuild from validated baseline). Left unpromoted here since prompt asked harvest down only.
- Verification: `uv run python -m pub.cli.check` 11 pieces ok, 0 defects; `uv run python -m ci gates` 13/13 green.


## restore interactive HTML CV at taoaieng.io/cv/ with PDF download button

Scope restated (from `log/mat.md` 2026-12-31 second prompt: "perfect, but i liked the html version of the cv, and the pdf static version as download button named default as adrian_matias_cv.pdf"): mat approved yesterday's umbrella deploy and `/cv/` URL topology, but the `/cv/` page currently rendered from `md2html.web_html` looked like a print-layout sheet, whereas the interactive HTML CV he liked was the dark themed card/accordion CV that used to sit at root (`5ba186b~1:index.html`). In scope: restore that interactive HTML CV at `https://taoaieng.io/cv/` on repo `adrianmatias.github.io`, with PDF download buttons defaulting to filename `adrian_matias_cv.pdf`, and stop `build.sh` from overwriting it. Out of scope: changing the umbrella home page `/` topology or redesigning the CV layout.

- **Restored `/cv/index.html`** in `~/pro/adrianmatias.github.io` from the pre-umbrella interactive HTML CV, adapted for `/cv/`:
  - canonical `https://taoaieng.io/cv/`, favicon and OG tags added; `Home` nav link back to `../` (the taoaieng.io consulting/umbrella page).
  - All 4 PDF links (`nav PDF`, hero `CV (PDF)`, hero `Download PDF CV` button, contact `Download PDF CV` button) point to `../adrian_matias_cv.pdf` with `download="adrian_matias_cv.pdf"` (works over HTTP and `file://`); umbrella "download the PDF CV" link also got `download="adrian_matias_cv.pdf"`.
  - Kept the `5ba186b` content alignments: email `mat@taoaieng.io` (per mat's earlier instruction, replacing `aadrian.mat@gmail.com`), `~30% better eCPI in a 2025 Q2 training-window ablation` qualifier, `Independent · taoaieng.io` studio/side-projects card (2022-Present), and a Bell on Google Play card in Selected Work. Added consulting pointer to `../` in Contact.
- **Build pipeline decoupled:** removed `web_html` from `md2html.py` and its `cv/index.html` write from `build.sh`. `build.sh` now builds only `adrian_matias_cv.pdf` and `cv.pdf` (3 pages, `pdfinfo` verified) from `cv.md`; `cv/index.html` is edited directly. Updated `README.md` and `sitemap.xml` `lastmod` dates.
- **Verified locally (Playwright + Chromium over local HTTP, external network blocked):** desktop 1440px and mobile 390px both have zero horizontal overflow, zero JS errors, 4 `download="adrian_matias_cv.pdf"` links; clicking Download produced a real file download with suggested filename `adrian_matias_cv.pdf`; collapse-all/expand-all toggle (`6` closed then `6` open) and mobile menu toggle work; all local internal links return HTTP 200. `cv/index.html` md5 unchanged by `./build.sh`.
- **Published:** committed `291244c` and pushed `adrianmatias.github.io` `master`; GitHub Pages Actions run completed `success` in ~25s. Verified live: `https://taoaieng.io/cv/` returns HTTP 200 with the 36,664-byte restored interactive HTML CV and `download="adrian_matias_cv.pdf"`, and `https://taoaieng.io/adrian_matias_cv.pdf` returns HTTP 200.
