# Product

## [TYPE: Product-Intent] | Aliases: Product, goals, user intentions
> **1-Line Summary:** Novel Manager is a story-agnostic writing engine that turns short roleplay scenes into locked chapters through a four-phase human-and-agent loop.

The human plays the primary protagonist and directs occasional secondary points of view. The agent plays every other character, runs the world, and pushes back when a direction strains character, timeline, or history. The engine is identical for every story; only `story/<story-name>/` changes.

### [TYPE: Active-Feature-Checklist] | Aliases: checklist, features
> **1-Line Summary:** These are the capabilities that define the current engine version.

- [x] Phase A (Play): short scene-by-scene roleplay with strict third-person limited POV.
- [x] Two-Mode SFW + NSFW Handover Loop: SFW main story runs on CLIProxy (`Tier-SFW`); explicit scenes pack a lean handover into isolated `<story>-nsfw` cards on NanoGPT (`NanoGPT-NSFW`), archive explicit prose separately, and return a strictly SFW emotional-progression delta.
- [x] Token-lean Lorebook Sync: `st-cli novel sync` (`novel_sync.py`) keeps only `arc*` and the latest chapter summary `constant: true`, triggering older summaries, cast, and factions on demand.
- [x] NanoGPT Uncensored Media & Sheet Builder: native ST image generation, async video helper (`/novel/generate-video`), free local Python web search/scraping (`/media/web-lookup`), Basic/Advanced UI mode toggle, and `NSFW-Media-Sheet-Builder` card generation for established franchises.
- [x] Phase B (Compile): played beats stitched into a chapter, with canon files updated in the same pass.
- [x] Phase C (Reader audit): isolated audit chat using `reader.md`, followed by human-led triage.
- [x] Phase D (Lock): sign-off, chapter summary, and arc compression every 5–6 chapters.
- [x] Multi-POV support with one viewpoint character per scene.
- [x] Read-only `story/example-story/` blueprint for new story setup.
- [x] On-demand reference loading for `writing-guides/` and `reference-novels/`.
- [x] `scripts/prose_lint.py` mechanical copy-edit utility (Python 3 standard library only).
- [x] Story folders ignored by Git except the read-only blueprint.

### [TYPE: Merge-Wishlist] | Aliases: wishlist, future
> **1-Line Summary:** Candidate improvements deliberately left out of the current version.

- Optional chapter-level word-count targets, set per story rather than hard-coded in the engine.
- A helper for rebuilding `current-state-snapshot.md` from locked chapters, always requiring human review before writing.
- Example packs for additional genres, added as files under `examples/` rather than as new rules.
- Unified Multi-Mode Agentic Novel Harness & Otaku-style editorial Web UI (`docs/Agentic Novel Harness.md`, `docs/Agentic Novel Harness Visual Guide.md` — `[TYPE: Handover-Executive-Summary]`, `[TYPE: Two-Track-Middle-Brain]`, `[TYPE: Author-Craft-Critique]`).

## [TYPE: Non-Goals] | Aliases: scope, boundaries
> **1-Line Summary:** The engine does not automate creative decisions or summarize chapters before they are locked.

The agent never decides what the human's active character does, says, or thinks. The agent never runs autonomous fix-and-reaudit loops without the human. Chapter summaries are written only after sign-off.
