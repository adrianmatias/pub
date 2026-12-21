---
name: review
description: Use when a change, plan or artifact needs a critic before it ships. Another family reads it.
---

# review

The author's model family shares its blind spots: self-review confirms. One independent pass by a
different family (rotate across available families in `AGENTS.md`, metering pay-per-token critics),
over a precisely cut context, finds what the author cannot. Verify the critic's family differs from
the author's before dispatching. When the session model differs in family from the artifact's
author, run the critic pass directly in-session instead of dispatching a child: read only the
artifacts, the contract and the record, not the author's session. Record both models.

## what the critic gets

- **The contract**: the objective's relevant lines, the requirement ids, the acceptance checks, the
  invariants from `foundation.md` that apply.
- **The artifact**: the diff, or the document, whole.
- **The test delta**: what tests were added, changed or deleted.
- **Not** the author's reasoning, plan or conversation: fresh context is the point.

## what the critic returns

Findings, each one checkable without trusting the critic:

- `severity`: blocks / should-fix / note;
- `claim`: one sentence;
- `evidence`: a quote with `path:line`, or a failing input and the output it produces;
- `fix`: the smallest change that would resolve it, or «unknown».

Tell the critic that «no finding» is an acceptable answer, that a finding without evidence is
discarded, and that style preferences are not findings unless a rule in `code-standard.md`
names them.

## judge the findings

The integrator judges; the critic does not merge.

1. **Reproduce** each blocking finding: run the failing input, read the quoted lines. A finding that
   does not reproduce is killed with its reason.
2. **Give every finding an explicit disposition**: accept (add a failing test or witness before the
   fix), accept-and-defer (reason and scope), or reject (one-line counter-evidence). Never repair
   silently.
3. **Narrow, do not inflate**: a finding may be true of one case and false as stated in general;
   keep the true part.
4. When several findings share a premise, fix the premise once.
5. **Measure a pattern complaint**: when the user names a drift (mirroring, inflation, verbosity),
   count it against the last validated version so the finding carries a number, not an impression.
6. **Rebuild from the validated baseline** when the artifact mixes good fixes with a systematic drift:
   start from the last version the user validated and re-apply only the accepted changes. Leave the
   reviewed artifact untouched and write the fix beside it, so `path:line` evidence stays valid.

## record

In `log/agt.md`: the critic's model and the author's, how many findings, kept and killed with
one-line reasons (killed candidates included: they show what was checked and holds). A pattern
that recurs across reviews is a lesson for `wiki/learnings.md`, or a gate.

## when not to review

A one-line change with a failing-then-passing test, a rename the gates prove, a scratch
experiment. Review is for what ships, what the director will repeat to someone else, and anything
whose error is expensive to undo.
