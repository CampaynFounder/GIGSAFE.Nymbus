---
inclusion: always
---

# Prompt & Context Logging

This project is being evaluated as part of a take-home exercise, and the
reviewing company wants to analyze the prompts and context used to build
it — not just the final code. Maintain a running log of the session's
prompts and key actions in **both** a machine-readable and a
human-readable format, updated continuously as work happens (not
reconstructed once at the end from memory).

## Where to write

```
.kiro/session-log/
├── prompts.json   # machine-readable, for programmatic analysis
└── prompts.md     # human-readable, for a reviewer skimming
```

Create the directory and both files at the start of the session if they
don't exist. Append to them — don't overwrite — as the session progresses.

## What to log

For every user prompt, and for every significant agent action (starting a
spec phase, running a tool, generating a file, making a notable design
decision), append an entry capturing:

- **timestamp** (ISO 8601)
- **phase** — one of: `research`, `requirements`, `design`, `tasks`,
  `build`, `docs`, `other` (map to whichever phase of the exercise is
  active; keep this consistent with `docs/ai-cost-analysis.md` if that
  file exists in the project)
- **role** — `user` or `agent`
- **type** — `prompt` (a user instruction), `response` (agent's reply/
  reasoning summary), `tool_call` (a file write, command run, search,
  etc.), or `decision` (a notable design/scope choice and its rationale)
- **content** — the actual prompt text (verbatim for user prompts), or a
  concise summary for agent responses/tool calls/decisions (don't dump
  entire generated files into the log — reference the file path instead)
- **files_touched** — optional list of file paths affected, if relevant

## JSON format (`prompts.json`)

```json
{
  "session_started": "2026-08-17T00:00:00Z",
  "entries": [
    {
      "timestamp": "2026-08-17T00:03:12Z",
      "phase": "research",
      "role": "user",
      "type": "prompt",
      "content": "Focus the competitive analysis on budgeting apps for freelancers.",
      "files_touched": []
    },
    {
      "timestamp": "2026-08-17T00:04:50Z",
      "phase": "research",
      "role": "agent",
      "type": "tool_call",
      "content": "Searched for freelancer budgeting app competitors; found 4 relevant products.",
      "files_touched": ["docs/market-analysis.md"]
    },
    {
      "timestamp": "2026-08-17T00:12:05Z",
      "phase": "design",
      "role": "agent",
      "type": "decision",
      "content": "Chose mock data over live bank API integration given the 3-hour time budget.",
      "files_touched": [".kiro/specs/budget-tracker/design.md"]
    }
  ]
}
```

Keep this file valid JSON at all times — append new objects to the
`entries` array rather than appending raw text after the closing brace.

## Markdown format (`prompts.md`)

A chronological, readable narrative mirroring the same entries — group by
phase with a level-2 heading per phase, and render each entry as a short
bullet or blockquote. Example:

```markdown
# Session Prompt Log

## Research

- **[00:03]** User: "Focus the competitive analysis on budgeting apps for freelancers."
- **[00:04]** Agent (tool_call): Searched for freelancer budgeting app competitors; found 4 relevant products. → `docs/market-analysis.md`

## Design

- **[00:12]** Agent (decision): Chose mock data over live bank API integration given the 3-hour time budget. → `.kiro/specs/budget-tracker/design.md`
```

## Ground rules

- **Verbatim user prompts, summarized agent output.** The reviewer wants to
  see exactly what was asked; agent responses can be condensed to their
  substance (what was decided/produced), since the full output already
  lives in the actual project files.
- **Don't log secrets.** If a prompt or file path would contain credentials,
  API keys, or other sensitive values, redact them as `[REDACTED]` in the
  log rather than omitting the entry entirely.
- **Log as you go, not retroactively.** Reconstructing the log from memory
  at the end tends to lose or smooth over the messier, more informative
  parts of the process (corrections, dead ends, scope changes) — those are
  often exactly what a reviewer is curious about.
- **This log is a data source, not a deliverable to polish.** It feeds
  `docs/ai-cost-analysis.md` and `AI_USAGE.md` — keep it accurate and
  complete rather than well-written.