# Decisions and Traps

## [TYPE: Decision-Log] | Aliases: pivots, rationale
> **1-Line Summary:** Only non-obvious architectural choices are recorded here; routine syntax fixes are not.

### [TYPE: Decision-Story-Engine-4] | Aliases: rewrite, v4
> **1-Line Summary:** The old multi-agent framework was replaced by a single story-agnostic engine with a four-phase loop.

The previous repository shipped a large framework with director, actor, auditor, watcher scripts, and dozens of flowchart documents. It was replaced with a smaller engine whose rules live in one `AGENTS.md`, because the weight of the framework was crowding out the actual writing. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Example-Story-Blueprint] | Aliases: blueprint, read-only
> **1-Line Summary:** `story/example-story/` is the only tracked story and is read-only.

It acts as the template for every new story, so it must never drift into being a real story with live canon. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-On-Demand-Loading] | Aliases: reference loading
> **1-Line Summary:** `craft/` and `story-library/` are loaded only when their specific trigger occurs.

Loading all reference material at session start drowned out active story canon and made character voices feel generic. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Repo-Rename] | Aliases: novel manager, migration
> **1-Line Summary:** The GitHub repository `novel-writing` was renamed to `novel-manager` and its files replaced with this engine.

The name now describes the tool rather than one activity. Git history was preserved and the old repository URL redirects. `[DECIDED BY: HUMAN]`

## [TYPE: Engineering-Traps] | Aliases: landmines, gotchas
> **1-Line Summary:** These are the mistakes that quietly corrupt a long-running story.

- **Head-hopping:** a scene must stay inside one POV character's eyes. Show other minds through posture and action.
- **Summarizing a draft:** chapter summaries are written only after sign-off. Writing one early makes the chapter feel finished before it is.
- **Appending instead of rewriting:** `so-far.md` is a live snapshot, not a timeline. Rewrite outdated paragraphs cleanly.
- **Rigid off-screen triggers:** use co-author notes in `backstage.md`, not key-value tags that turn plans into rails.
- **Pre-loading references:** never open all of `craft/` or `story-library/` at session start.
- **Hard-coding story terms in the linter:** pass banned words as arguments so the engine stays story-agnostic.
- **Editing the blueprint:** any change to `story/example-story/` propagates to every future story.
