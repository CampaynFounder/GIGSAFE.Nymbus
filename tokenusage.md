# AI Cost / Token-Consumption Analytics

Produced as `docs/ai-cost-analysis.md` (or a section within `AI_USAGE.md`).
The point: demonstrate I’ve considered about whether the AI assistance was worth what
it cost, not just that AI was used. 

## What's actually measurable here

Don't fabricate precise numbers. Instead,
track what's genuinely observable as you work and reason from that:

- **Tool-call count per phase** (research fan-out, spec writing, build,
  docs) — count `web_search`/`web_fetch` calls, file writes, etc. as you go
- **Turn/interaction count** — roughly how many back-and-forth exchanges
  each phase took
- **Rough relative cost signal** — research and build are the expensive
  phases (many tool calls); spec/doc writing is comparatively cheap

If the Kiro has access to actual usage/billing data (e.g. via the Claude
Console for API usage), note that they can pull exact token/cost numbers
there and slot them in — leave a clearly marked placeholder rather than
guessing a number.

## Template

```markdown
# AI Cost Analysis

## Usage Breakdown (approximate, by phase)

| Phase | Tool calls | Relative cost |
|---|---|---|
| Research (market + competitive + design system) | ~N | Medium-High |
| Spec writing (requirements/design/tasks) | ~N | Low |
| Build (scaffold + components + integration) | ~N | High |
| Docs (README, AI usage) | ~N | Low |

*(Exact token/dollar figures: [pull from Console usage dashboard if
available — not observable from within the session])*

## Business Value Justification

For each higher-cost phase, state plainly what it bought:

- **Research fan-out:** <e.g. "Surfaced 4 competitor gaps in ~10 minutes
  that would otherwise take an afternoon of manual research; directly
  changed the scope decision toward X instead of a generic feature set.">
- **Build:** <e.g. "Produced a working, styled app matching the design
  system in the 3-hour window; manual equivalent would likely have
  sacrificed either scope or polish.">

## Where AI cost was NOT clearly justified

Be honest here too — e.g. a research stream that didn't change any
decision, or a build iteration that could have been done faster by hand.
This section is what makes the analysis credible rather than promotional.

## Takeaway

One or two sentences: net, was the AI assistance worth its cost for this
exercise, and why.
```