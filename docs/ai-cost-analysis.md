# AI Cost Analysis

Approximate, based on observable session activity (tool calls, turns). No
precise token/dollar figures are fabricated — pull those from your model
provider's usage dashboard if you want exact numbers to pair with this.

## Usage Breakdown (approximate, by phase)

| Phase | Tool calls (approx) | Relative cost | Notes |
|---|---|---|---|
| Orientation (reading pre-loaded docs) | ~15 | Low | Reading md files, several rounds because files were initially empty then populated |
| Research (design system, strategic docs) | ~10 | Low-Medium | Web fetch attempts against a JS-rendered site mostly failed; real signal came from human-provided CSS, not AI search |
| Spec writing (requirements/design/tasks) | ~10 | Low | Fast relative to build; specs were revised twice as scope grew (three-tier model, then auth/onboarding) |
| Build — scaffold & CI/CD (Wave 0) | ~20 | Medium | Project scaffold, dependency install, Cloudflare Pages + GitHub Actions setup |
| Build — DB, auth, API (Wave 1) | ~25 | High | Schema design, seed data, JWT/password implementation from scratch (edge-compatible constraint ruled out standard libraries), 8+ API route files |
| Build — screens & end-to-end flows (Wave 2) | ~20 | Medium-High | Auth pages, create-escrow flow, customer payment page, wiring API client |
| Debugging (Neon MCP, dark mode, contrast, Safari) | ~20 | Medium | Multiple rounds — see "not clearly justified" below |
| Docs (README, AI_USAGE, this file) | ~5 | Low | |

## Business Value Justification

- **Build — DB, auth, API (highest cost phase):** Produced a working
  multi-tenant schema, edge-compatible JWT auth (a genuinely non-obvious
  constraint — most JWT/bcrypt libraries assume Node's `crypto` module,
  which doesn't exist in Cloudflare's edge runtime), and 8 API routes with
  proper tenant scoping in roughly one work session. Hand-writing and
  debugging edge-runtime-specific crypto code without AI assistance would
  likely have taken meaningfully longer, since it required knowing the
  Web Crypto API surface precisely rather than reaching for familiar npm
  packages.
- **Spec writing:** Cheap relative to build, and directly shaped scope —
  the three-tier model was written into design.md *before* any screens
  were built, which kept the build focused instead of retrofitting
  admin/platform views after the fact.
- **Troubleshooting Neon MCP:** Two distinct root causes (env var
  interpolation, then a version-specific CLI arg requirement) were found
  by directly invoking the server binary and reading raw error output,
  rather than trial-and-error guessing at JSON config shapes. This was a
  case where systematic debugging (vs. guessing) kept the cost bounded to
  two rounds instead of many.

## Where AI cost was NOT clearly justified

- **Design system guesswork before ground truth.** The first theme
  implementation was built and deployed against an assumed color palette
  because the real design system site couldn't be fetched. That work was
  fully redone once real CSS was provided. In hindsight, asking the human
  for a screenshot or CSS dump *before* building the first theme pass would
  have avoided a full redo — this is the single clearest case of AI
  proceeding on an assumption where a blocking question would have been
  cheaper.
- **Multiple dark-mode/contrast rounds.** Four separate rounds of contrast
  fixes (dark mode not applying, demo toolbar unreadable, dropdown text,
  card outlines) were each caught by human visual inspection, not by any
  AI-side check. Each round cost a build + deploy cycle. A single upfront
  pass — deploying once and asking the human to screenshot every screen in
  both the toolbar and main content before declaring the theme "done" —
  would likely have consolidated 3-4 small fixes into one.
- **No automated visual regression check exists in this workflow.** This
  isn't a wasted phase so much as a structural gap: the AI's own
  "verification" (TypeScript compiles, Vite build succeeds) is necessary
  but not sufficient for a UI-heavy deliverable, and that gap directly
  produced the repeated-fix cost above.

## Takeaway

Net, the AI assistance was worth its cost for this exercise: the highest-value
work (multi-tenant schema, edge-compatible auth, full onboarding-to-payment
lifecycle) would have taken substantially longer to hand-write correctly,
especially the Web Crypto API auth implementation. The cost that was *not*
clearly justified was concentrated in visual/design-system fidelity — building
ahead of ground-truth design data, and lacking any automated way to catch
contrast/rendering issues before a human had to spot them manually. A
tighter feedback loop (asking for design system truth before the first theme
pass, or a lightweight visual check before declaring styling done) would have
reduced total round-trips without changing the final result.
