# Story engine 4.0.0

A folder you can point any agent at to write a story with it, as a role-play. You play the main character. The agent plays everyone else, runs the world, and argues with you. The engine is the same for every story, and what changes is what you put in `story/<story-name>/`. Git tracks the engine only. Every story folder under `story/` is ignored, except `story/example-story/`, the read-only blueprint that new stories are copied from.

## How to start

Open this folder in an agent such as Antigravity or Codex, or paste the files into a chat, and tell it to follow `new-story.md`. It will interview you and fill `story/<story-name>/`. At the start of every later session, tell the agent which story you are working on. The agent reads `AGENTS.md` as its standing instruction, so if your tool wants a different name (CLAUDE.md, GEMINI.md), copy it under that name.

## How a story is written

Work is a two-phase creative loop, Phase A (Play) and Phase B (Compile), followed by Phase C (Reader audit) and Phase D (Lock and Arc Summary). `AGENTS.md` describes all four in full.

1. **Phase A, Play.** You and the agent play short scenes. You play the protagonist and the agent plays the world.
2. **Phase B, Compile.** Played scenes are stitched into a chapter and the canon files are updated.
3. **Phase C, Reader audit.** A fresh chat with `reader.md` reads the draft like a stranger. You and the agent triage what it finds together.
4. **Phase D, Lock and Arc Summary.** After your sign-off the chapter is summarized and locked. Every 5 to 6 chapters, the chapter summaries are compressed into an Arc Summary so a long book does not bloat the Reader's context.

**Multi-POV.** You play the primary protagonist and can direct occasional secondary or interlude viewpoints. Each scene still stays inside one viewpoint character.

## What is here

`AGENTS.md` is how the agent works with you, and the file that matters most. `craft/` holds four files: `people.md`, `scenes.md`, `story-shape.md` and `history.md`. `examples/` holds worked examples in invented settings. `new-story.md` is the setup interview. `make-an-example.md` is the instruction for making more examples. `reader.md` is for the audit chat. `scripts/prose_lint.py` is the copy-edit utility described below. `story-library/` holds readings of published books, which are not part of the engine.

`story/` holds one subfolder per story. Each contains `HANDOVER.md` (lean session state), `story.md`, `world.md` (public knowledge only), `backstage.md` (secrets and off-screen clocks), `so-far.md` (live world-state snapshot), `people/`, `factions/`, `chapters/` and `summaries/`. `story/example-story/` shows the exact layout and holds a template for every file type, including chapter and arc summaries. It is read-only and is never edited.

## Prose lint

Mechanical formatting is not done by the agent while drafting. After a chapter is finished, run:

```
python scripts/prose_lint.py story/<story-name>/chapters/ch04.md
python scripts/prose_lint.py story/<story-name>/chapters/ch04.md --fix
python scripts/prose_lint.py story/<story-name>/chapters/ch04.md --banned story/<story-name>/banned.txt
python scripts/prose_lint.py story/<story-name>/chapters/ch04.md --banned-words word1 word2
```

`--fix` (or `--fix-quotes`) turns curly quotes into straight ones. The script flags, but never rewrites, em dashes, possible serial commas and stray Markdown subheadings. `--banned` takes a file with one word per line, `--banned-words` takes a list, so story-specific terms stay out of the script. It needs only Python 3.

## Rules of thumb

Change one thing at a time so you know what helped. If the characters feel flat, the fix is usually a better example, not a new rule. Add a line to a story's style notes only after the same problem shows up twice.
