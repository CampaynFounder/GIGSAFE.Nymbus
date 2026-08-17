# Fan-Out / Fan-In Pattern

Both the research phase and the build phase of this skill follow a
fan-out/fan-in shape: split into independent streams, run them, then
synthesize/integrate before moving on. Don't collapse this into one
undifferentiated pass — the value is in keeping streams genuinely separate
so each gets focused attention, then deliberately merging them.

## How to fan out, depending on environment

**If subagents are available (Claude Code, Cowork):** spawn one subagent per
stream so they genuinely run in parallel. Give each subagent a narrow,
self-contained brief (topic, what to return, rough depth) and have it report
back a short structured summary rather than a sprawling essay.

**If subagents are NOT available (Claude.ai chat):** true parallelism isn't
possible, but keep the streams structurally separate anyway:
- Batch multiple `web_search` / `web_fetch` calls for a given stream together
  in one turn rather than interleaving streams call-by-call.
- Produce a distinct, labeled findings block per stream before moving to
  synthesis — don't blend market findings with competitive findings with
  design-system findings in one running paragraph.
- Treat each stream as a discrete "task" in your working notes, complete it,
  then move to the next, then fan-in at the end. Sequential execution with
  clean separation still gets most of the benefit of the pattern: focused,
  uncontaminated research per topic.

## Research phase fan-out (Step 2 of the main workflow)

Typical streams:
1. **Market analysis** — market size/growth, target user segments, relevant
   trends for the domain (e.g. personal finance apps)
2. **Competitive analysis** — 3-5 existing products in the space, their core
   features, and where the gaps/differentiation opportunities are
3. **Design system research** — tokens, components, patterns from the
   referenced design system (if any)
4. *(Optional)* **Technical/prior-art research** — relevant OSS libraries,
   common architecture patterns for this app type

## Fan-in: synthesis

After all streams complete, write a single `research-summary.md` (or fold
into design.md's Introduction) that pulls the threads together into:
- The 1-2 concrete opportunities the app should target (from market +
  competitive analysis)
- The differentiation angle vs. existing products
- Concrete design tokens/components to use
- Anything that changes the scope decision in Step 3

This synthesis is what actually drives scope selection — don't run the
research and then ignore it when picking what to build.

## Build phase fan-out (Step 5 of the main workflow)

Mirror Kiro's own "wave" concept: group tasks.md items into waves of
independent tasks that don't depend on each other, then integrate.

- **Wave 1** (no dependencies): project scaffold, data model / mock data,
  design token setup
- **Wave 2** (depends on Wave 1): individual UI components/views built
  against the data model and tokens
- **Wave 3** (depends on Wave 2): wiring interactions/state, integrating
  components together
- **Fan-in**: integration pass — make sure components actually compose,
  styling is consistent, empty/error states work end to end

With subagents, Wave 1 and independent Wave 2 tasks can genuinely be
dispatched in parallel. Without subagents, build them in the same grouped
order but as discrete, checked-off steps — resist the urge to jump around.