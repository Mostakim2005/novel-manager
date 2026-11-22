# Novel Manager × SillyTavern (Story Engine 4.0)

A unified collaborative novel-writing engine and portable **SillyTavern** automation stack. You play the protagonist (and direct optional `.5` companion interludes); the engine runs the world, cast, off-screen faction clocks, and continuity audits.

## Architecture at a Glance
- **`AGENTS.md` / `SKILL.md`:** Standing co-author rules (zero-middleman live narration, strict 3rd-person limited POV, `.5` companion interludes) and `CLI-Anything` agent discovery manifest.
- **`story/<story-name>/`:** Private story folders (gitignored except the read-only `story/example-story/` blueprint) using practical Showrunner filenames:
  - `session-status.md` — active phase, chapter tracker, story-specific term bans
  - `premise-and-tone.md` — premise, protagonist goals, POV scope, tone & realism anchors
  - `public-world-lore.md` — strictly public setting knowledge
  - `secret-plots-and-offscreen-world.md` — hidden truths & organic off-screen clocks
  - `current-state-snapshot.md` — live present-moment snapshot & rumors on the road
  - `characters/`, `factions/`, `chapters/` (`ch01.md` + optional `ch01.5-interlude-*.md`), `summaries/`
- **`writing-guides/`, `prose-examples/`, `reference-novels/`:** On-demand craft references (never pre-loaded at session start).
- **`sillytavern/`:** Portable SillyTavern Server Plugin (`st-cli-bridge`), custom UI extension (`novel-manager-st` with Scoped Context Detours), `st-cli` Python harness, sanitized presets, `model-tiers.json`, and 1-command Windows deployer (`sync-to-st.ps1`).
- **`scripts/prose_lint.py`:** Zero-dependency Python 3 mechanical prose checker (`--fix`, `--banned`).

## Quick Start (Windows)
1. Deploy into your local SillyTavern install:
   ```powershell
   .\sillytavern\sync-to-st.ps1 -StRoot "E:\SillyTavern"
   ```
2. Discover live models from `CLIProxyAPI` (`127.0.0.1:8317/v1`) and verify tiers:
   ```powershell
   st-cli models discover --json
   st-cli models tier list --json
   ```
3. Sync a story into SillyTavern (`CharacterLocks` + `WorldInfoLocks` + Lorebooks):
   ```powershell
   st-cli novel sync example-story --json
   ```
