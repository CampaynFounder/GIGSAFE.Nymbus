# AI Usage

This project was built end-to-end in collaboration with Kiro (an AI coding
agent) inside the Kiro IDE. This document covers what was AI-generated
versus human-directed, and where AI assistance was corrected or redirected.

## What was human-directed

- **Strategic direction and scope.** The decision to build a multi-tenant
  credit-union-embedded escrow product (rather than a generic budgeting
  app) came from pre-loaded research (`gigsafeidea.md`) that the human
  provided. The AI reviewed and summarized it, but the underlying market
  thesis was human-authored input, not AI-generated.
- **UX direction choice.** Three UX directions were proposed by the AI
  (banking portal, modern SaaS, worker-first mobile); the human selected
  the banking-portal direction and explicitly asked for the three-tier
  model (Nymbus / FI / customer) to be designed in, which shaped the
  entire routing and data model.
- **Design system source of truth.** The AI initially built against a
  generic/assumed color palette because the actual Nymbus Design System
  site is JS-rendered and didn't yield content through automated fetching.
  The human manually reviewed the live site, extracted the actual CSS, and
  provided it — the AI then rebuilt the theme against real tokens instead
  of guesses. This was a case where AI assistance would have shipped an
  inaccurate result without human intervention.
- **Infrastructure decisions.** Neon DB, Cloudflare Pages, the specific
  domain (`nymbus.pharren.work`), and GitHub repo were all pre-existing
  accounts/decisions the human provided; the AI configured against them
  rather than choosing the stack independently.
- **Bug reports and QA.** Dark mode not rendering, text contrast issues in
  the demo toolbar and dropdowns, Safari not loading, and the demo
  switcher's z-index were all caught by the human testing the live deploy
  — not by the AI proactively checking. This is worth naming plainly: the
  AI's own verification (build passes, TypeScript compiles) did not catch
  any of the visual/UX defects; only a human looking at the rendered page
  did.

## What was AI-generated

- **Full implementation**: React components, Cloudflare Functions API
  routes, database schema and migrations, JWT/password hashing utilities,
  theme configuration, and CI/CD workflow — written by the AI based on the
  agreed design.
- **Kiro specs** (requirements.md, design.md, tasks.md) — drafted by the AI
  before the build started, then updated as scope evolved (e.g., adding
  the three-tier model, adding the JWT auth/onboarding lifecycle).
- **Auth architecture proposal.** When asked how to implement JWT auth with
  FI self-onboarding, Nymbus approval, and a no-login customer payment
  flow, the AI proposed the full token structure, database schema
  additions, and API surface. The human approved the approach as proposed
  ("yes proceed") without requesting changes.
- **Troubleshooting.** The Neon MCP connection failures (wrong env var
  syntax, then wrong CLI argument format for a newer server version) were
  diagnosed by the AI running the MCP server binary directly and reading
  its error output, rather than guessing at config syntax.

## Corrections and redirects during the session

- The AI's first attempt at the Nymbus theme was not grounded in the real
  design system (see above) — corrected once the human supplied actual CSS.
- Neon MCP setup failed twice with different root causes (env var
  interpolation syntax, then a version-specific CLI argument requirement).
  Both were root-caused by directly invoking the server binary rather than
  guessing at additional config permutations.
- Several dark-mode contrast issues (cards with light-mode-only shadows,
  hardcoded light colors in the demo toolbar, dropdown text) required more
  than one round of fixes — the first fix (theme token color changes)
  didn't fully resolve visibility, so a second pass used hardcoded hex
  values in the highest-visibility component (the demo toolbar) to
  guarantee contrast regardless of how theme tokens resolved.

## Where AI assistance was most valuable

- **Speed of full-stack scaffolding.** Standing up a working multi-tenant
  schema, JWT auth (edge-compatible, which ruled out common libraries),
  and a three-tier UI in a single session would take substantially longer
  hand-written, especially the edge-runtime-specific auth code (Web Crypto
  API instead of Node's `crypto`), which is a non-obvious constraint that
  the AI handled correctly on the first pass once identified.
- **Design system extraction and reapplication.** Once given the raw CSS,
  translating ~150 lines of CSS custom properties into a structured Joy UI
  theme object (with light/dark variants) was fast and accurate.

## Where AI assistance was not clearly justified

- **Visual QA.** As noted above, every visual/contrast/compatibility bug in
  this project was caught by human inspection of the live site, not by the
  AI. The AI's default verification loop (compile + build) gave false
  confidence — the build succeeded every time a contrast bug shipped. If
  this project had a real design QA step (e.g., a screenshot-diffing tool
  or a human design review gate before each deploy), several rounds of
  back-and-forth fixes would likely have been caught in one pass instead of
  three or four.
- **First-pass design system guess.** Time spent building and deploying a
  theme based on an assumed palette (before the human provided real CSS)
  was not wasted architecturally, but the actual color values had to be
  fully redone — a case where waiting for ground truth before building
  would have been cheaper than building twice.
