# Product Intent & Feature Map (`PRODUCT.md`)
Permanent source of truth for `Novel Manager`, a story-agnostic writing engine and SillyTavern automation stack turning short roleplay scenes into locked chapters through a four-phase human-and-agent loop. *(Implementation overview lives in `docs/ARCHITECTURE.md`.)*

## 1. Core Vision & User Experience Intent
* **What This App Does:** The human plays the primary protagonist and directs occasional secondary points of view. The agent plays every other character, runs the world, and pushes back when a direction strains character, timeline, or history. The engine is identical for every story; only `story/<story-name>/` changes.
* **How It Must Feel to Use:** Direct, zero-middleman live storytelling during Phase A inside SillyTavern (and in isolated NSFW RP), with background compilation, token-lean lorebook syncing, isolated blind reader audits, and strict POV discipline. In the planned **Agentic Novel Harness** SFW Chapter Mode (`docs/Agentic Novel Harness.md`), raw mixed voice dictation routes through a non-optional **Intake Router** for factual/future bucketing while still passing creative beats and dialogue verbatim to the Main Co-Author.

## 2. Active Features (Do Not Break)
- [x] **Phase A (Play):** Short scene-by-scene roleplay with strict third-person limited POV (`sillytavern/plugin/st-cli-bridge/routes/novel.mjs :: registerNovelRoutes`).
- [x] **Two-Mode SFW + NSFW Handover Loop:** SFW main story runs on CLIProxy (`workhorse` tier); explicit scenes pack a lean handover into isolated `<story>-nsfw` cards on NanoGPT (`nsfw` tier), archive explicit prose separately, and return a strictly SFW emotional-progression delta (`sillytavern/extension/novel-manager-st/index.js :: packHandoverForNsfwAccount`, `sillytavern/plugin/st-cli-bridge/routes/novel.mjs :: registerNovelRoutes`).
- [x] **Token-lean Lorebook Sync:** `st-cli novel sync` keeps only `arc*` and the latest chapter summary `constant: true`, triggering older summaries, cast, and factions on demand. *Verified By:* `sillytavern/st-cli/tests/test_st_cli.py :: TestSTCli.test_novel_sync_keeps_only_arc_and_latest_chapter_summary_constant`.
- [x] **NanoGPT Uncensored Media & Sheet Builder:** Native ST image generation, async video helper (`/media/video` & `/novel/generate-video`), SSRF-guarded local Python web search/scraping (`/media/web-lookup`), Basic/Advanced UI mode toggle, and `NSFW-Media-Sheet-Builder` card generation (`sillytavern/plugin/st-cli-bridge/routes/media.mjs :: registerMediaRoutes`, `sillytavern/extension/nanogpt-media-studio/index.js :: stopVideoPolling`). *Verified By:* `sillytavern/plugin/st-cli-bridge/test/bridge_security.test.mjs`.
- [x] **Phase B (Compile):** Played beats stitched into a chapter (`chXX.md` or `.5` interlude), with canon files updated in the same pass (`sillytavern/st-cli/src/st_cli/novel_sync.py :: export_beats`).
- [x] **Phase C (Reader Audit):** Isolated audit chat using `reader.md` (with optional last 1–2 locked chapter prose excerpts for rhythm/echo checks), followed by human-led triage (`sillytavern/plugin/st-cli-bridge/routes/novel.mjs :: registerNovelRoutes`).
- [x] **Phase D (Lock):** Sign-off, chapter summary, and arc compression every 5–6 chapters (`sillytavern/st-cli/src/st_cli/novel_sync.py :: sync_story`). *Verified By:* `sillytavern/st-cli/tests/test_st_cli.py :: TestSTCli.test_novel_sync_includes_premise_backstage_and_locks`.
- [x] **Multi-POV Support:** One viewpoint character per scene, plus optional `.5` companion interludes.
- [x] **Read-Only Blueprint & Reference Isolation:** `story/example-story/` template blueprint tracked in Git (story folders ignored), plus on-demand loading for `writing-guides/` and `reference-novels/`.
- [x] **Mechanical Prose Linter:** `scripts/prose_lint.py` atomic UTF-8 no-BOM copy-edit utility (`scripts/prose_lint.py :: main`). *Verified By:* `sillytavern/st-cli/tests/test_st_cli.py :: TestSTCli.test_prose_lint_fix_and_banned_words`.

## 3. Planned Features & Wishlist
- Optional chapter-level word-count targets set per story rather than hardcoded in the engine.
- A helper for rebuilding `current-state-snapshot.md` from locked chapters, always requiring human review before writing.
- Example packs for additional genres added under `examples/` rather than as new rules.
- Unified Multi-Mode Agentic Novel Harness & Clean-Room Editorial Web UI (`docs/Agentic Novel Harness.md`, `docs/Agentic Novel Harness Visual Guide.md`), including pure-Python `asyncio` pipeline orchestration, `VACUUM INTO` snapshots, schema-enforced Hidden-Motive Firewall, defect-driven Subtext Scalpel diff, and `novel-harness` headless CLI.

## 4. Non-Goals & Scope Boundaries
The engine does not automate creative decisions or summarize chapters before they are locked. The agent never decides what the human's active character does, says, or thinks, never silently overwrites prose via forced deletion quotas, and never runs autonomous fix-and-reaudit loops without the human. Chapter summaries are written only after sign-off.
