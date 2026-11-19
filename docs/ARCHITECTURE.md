# Architecture

## [TYPE: System-Map] | Aliases: overview, map, stack
> **1-Line Summary:** A flat Markdown workspace: engine rules at the root, reusable reference material in `craft/` and `examples/`, and all story-specific canon under `story/<story-name>/`.

There is no build step, runtime, or dependency installation. The engine is a set of instructions a coding agent reads, plus one optional Python 3 utility. The repository tracks the engine only; `.gitignore` excludes every story folder except `story/example-story/`.

| Area | Role |
|---|---|
| `AGENTS.md` | Standing instruction set for the agent; the single most important file. |
| `new-story.md`, `make-an-example.md` | Setup interview and recipe for new reference examples. |
| `reader.md` | Prompt for the isolated Phase C audit chat. |
| `craft/` | On-demand craft references: `people.md`, `scenes.md`, `story-shape.md`, `history.md`. |
| `examples/` | Worked examples that teach rhythm and tone by demonstration. |
| `story-library/` | Optional shelf of readings about published works; never auto-loaded. |
| `scripts/prose_lint.py` | Post-draft mechanical cleanup flags; standard library only. |
| `story/example-story/` | Read-only blueprint copied when a new story is created. |

## [TYPE: Subsystem-Mechanics] | Aliases: pipeline, phases
> **1-Line Summary:** Work flows through four phases, with a human decision gate between drafting, auditing, and locking.

Phase A produces short played scenes. Phase B compiles those beats into a chapter and rewrites the canon files to match. Phase C sends the draft plus locked summaries to a fresh Reader subagent, and the human decides which findings to apply. Phase D locks the chapter after sign-off and compresses older summaries into arc summaries.

The agent reasons through four lenses before writing any character: logical, psychological, historical precedent, and literary precedent. Off-stage clocks live in `backstage.md` as plain co-author notes, not rigid triggers.

## [TYPE: Extension-Recipes] | Aliases: how to extend, adding things
> **1-Line Summary:** Extend by adding files, not by adding rules.

- **New story:** follow `new-story.md`; copy the layout from `story/example-story/` and never edit the blueprint.
- **New reference example:** follow `make-an-example.md`; place the file under `examples/`.
- **New banned term:** add it to the story's own banned list and pass it to the linter with `--banned`; do not hard-code it in the script.
- **New craft guidance:** prefer updating an existing `craft/` file over creating a new global rule.

## [TYPE: Tech-Rationale] | Aliases: why markdown, dependencies
> **1-Line Summary:** Plain Markdown and a standard-library Python script keep the engine portable across agents, editors, and chat tools.

No database, no framework, and no installed packages means any agent can read the whole engine as text. The linter is deliberately limited to mechanical formatting so creative attention stays on voice and subtext.
