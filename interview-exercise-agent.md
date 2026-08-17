
---
name: interview-exercise-agent
description: >-
  Use whenever  I have  a take-home coding exercise, technical
  assessment, or hiring-process brief (e.g. "build a small app in the X
  space," a design/product take-home, any timed interview exercise) and
  Am leveraging ai-assisted coding to  help completing it. Covers fintech/personal-finance exercises
  specifically plus any similarly-structured take-home brief. Trigger any
  time a brief has a time budget, a deliverable list, and/or a public
  GitHub repo request, even without the words "take-home" or "assessment."
  Runs a fan-out/fan-in research phase (market analysis, competitive
  analysis, design-system research) before scoping and building, then
  fans out the build itself into independent waves. Produces: a working
  small app, Kiro-style specs (requirements.md/design.md/tasks.md),
  market and competitive analysis docs, an AI-usage and token-cost/
  business-value justification doc, a README, and a repo prepped to push
  to GitHub. Consult before improvising the deliverable structure or
  research approach from scratch.
---

# Interview Exercise Agent

Turns a take-home assessment brief into a complete, submittable deliverable
— grounded in real market/competitive research, scoped realistically to the
time budget, and honest about whether the AI assistance used to build it
was worth its cost. The purpose of this skill is to prevent context rot and drift while managing context window size. 

Read `references/fan-out-fan-in.md` early — it governs how both the
research phase (Step 2) and the build phase (Step 5) are structured, and
adapts depending on whether subagents are available in this environment.

## Workflow

### 1. Parse the brief

Extract and confirm: domain/prompt, time budget, deadline, required
deliverables, any referenced design system or tech constraints, and stated
evaluation signals (what they say they're "interested in").

### 2. Research — fan out

Per `references/fan-out-fan-in.md`, run these as separate streams (parallel
subagents if available, otherwise sequential-but-cleanly-separated):

- **Market analysis** — use `references/market-competitive-analysis.md`.
  Search for current market context and target-user framing; don't rely on
  memory for a fast-moving space.
- **Competitive analysis** — same reference file. Find 3-5 real current
  competitors and identify concrete gaps/differentiation opportunities.
- **Design system research** — if a design system URL is given, `web_fetch`
  it plus a few likely sub-pages (`/colors`, `/typography`, `/components`).
  Many design-system sites are JS-rendered and won't yield much via fetch —
  say so plainly if that happens, and fall back to asking the user for
  details/screenshots rather than guessing. Also read
  `/mnt/skills/public/frontend-design/SKILL.md`.
- *(Optional)* **Technical/prior-art research** if the domain calls for it.

### 3. Research — fan in

Synthesize all streams into `docs/market-analysis.md` (market +
competitive sections) and fold design-system findings into design.md's
Introduction. The synthesis should name 1-2 concrete opportunities and a
differentiation angle — this is what drives scope, not decoration to
include after the fact.

### 4. Scope the app

A 3-hour budget means **one thing done well**, informed by Step 3's
differentiation angle — not five things half-built. Propose 2-3 concrete
scope options tied to the research findings and let the user pick, via
`ask_user_input_v0` (one question, a few options). Confirm tech stack if
unstated (default: React + Vite — fast to scaffold, GitHub-friendly, easy
to deploy).

### 5. Build — fan out, then fan in

Per `references/fan-out-fan-in.md`, group `tasks.md` items into waves
(scaffold/data-model/tokens → independent UI components → integration/
wiring), executing Wave 1 and independent Wave 2 tasks in parallel via
subagents where available. Build in `/home/claude/<project-name>` (becomes
the repo root). Favor a working, polished narrow slice with reasonable
empty/error/loading states over a broad, buggy one. Mock data is expected
for fintech/personal-finance exercises — don't wire real bank APIs; say so
in design.md.

### 6. Write the Kiro specs

Read `references/kiro-spec-format.md` for exact structure and EARS syntax.
Create:

```
.kiro/specs/<feature-slug>/requirements.md
.kiro/specs/<feature-slug>/design.md
.kiro/specs/<feature-slug>/tasks.md
```

Write requirements.md and design.md **before** building (real planning,
informed by Step 3's research), and keep tasks.md's checkboxes current
through the build waves so it reflects actual completion.

### 7. Document AI usage and cost-justification

Create `AI_USAGE.md` covering: what was AI-generated vs. human-directed,
tools/prompts used at a high level, anything corrected or rejected, and a
reflection on where AI helped most.

Also create `docs/ai-cost-analysis.md` using
`references/token-analytics.md` — track tool-call counts per phase as you
go, and give an honest business-value justification per phase, including
where the AI cost was *not* clearly justified. Don't fabricate precise
token/dollar figures; note where the user can pull exact usage data if they
want it.

### 8. Write the README

Cover: what the app does and the scope rationale (tie back to the
differentiation angle), setup/run instructions, key decisions (can point to
design.md), known limitations and next steps, and a pointer to
`docs/market-analysis.md` and the design system used.

### 9. Save All Context

Context should be savable

```
gh repo create <name> --public --source=. --push
```

or the plain `git remote add origin <url> && git push -u origin main`
equivalent for the web UI. Remind them the repo must be **public**.

### 10. Package and hand off

`present_files` the project directory. Flag anything needing the user's
input before submission (design system accuracy, deadline, final scope
sign-off).

## Notes

- Reusable across take-home briefs beyond fintech — only the app itself is
  domain-specific; research → specs → build → docs → repo is the general
  pattern.
- Don't skip Steps 2-4 under time pressure — building the wrong-sized (or
  undifferentiated) thing is the most common way these exercises go badly.
- Keep the cost-analysis doc honest, not promotional — a credible "here's
  where AI wasn't worth it" section is worth more to a reviewer than a
  glowing one.
- We will use Neon DB MCP and deploy working prototype to Cloudflare at nymbus.pharren.work
