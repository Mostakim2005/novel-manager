---
name: novel-manager-st-cli
description: CLI-Anything agent automation harness for SillyTavern and the Novel Manager story co-authoring engine. Provides programmatic control over model tiers, presets, character locks, lorebooks, and bidirectional story synchronization.
---

# `st-cli` — SillyTavern & Novel Manager Agent Automation Harness

`st-cli` is an agent-native CLI tool for headless and live control of SillyTavern and the `novel-manager` Showrunner writing engine.

## Command Reference

All commands support the `--json` flag for machine-readable output.

### 1. Model Tiers & Live Discovery (`st-cli models`)
- `st-cli models discover --json`: Queries live models available from `CLIProxyAPI` (`http://127.0.0.1:8317/v1`) and Groq, returning available model IDs and current tier bindings.
- `st-cli models tier list --json`: Lists current tier assignments (`workhorse`, `prose`, `nsfw`, `librarian`).
- `st-cli models tier set <workhorse|prose|nsfw|librarian> <model-id> [--gateway <name>] [--detour-msgs <N>] --json`: Reassigns a model tier and synchronizes SillyTavern connection profiles.

### 2. Bidirectional Story Synchronization (`st-cli novel`)
- `st-cli novel sync <story-name> --json`: Synthesizes the Showrunner Bible (`session-status.md` through `current-state-snapshot.md`, `characters/`, `factions/`, `summaries/`) into:
  1. SillyTavern Character Card V2 (`<story-name>.json`),
  2. World Info Lorebook (`<story-name>-canon.json`),
  3. Character Lock to `Tier-Workhorse`.
- `st-cli novel export-beats <story-name> --json`: Extracts played Phase A chat turns verbatim from SillyTavern into `story/<story-name>/drafts/beats-<timestamp>.md`.
- `st-cli novel import-legacy <source-dir> --story <story-name> [--canonical <file>] --json`: Ingests multi-version legacy story drafts into clean unnumbered Style A Showrunner Bible files and emits `CONFLICTS_TO_TRIAGE.md` for human review.

### 3. Settings & Configuration (`st-cli settings`, `st-cli backup`)
- `st-cli settings summary --json`: Token-efficient JSON summary of active API, preset, profile, and character locks.
- `st-cli backup create --json`: Creates a timestamped backup of `settings.json`, `novel-manager-tiers.json`, `OpenAI Settings/`, `characters/`, and `worlds/`.
  *(Automatically triggered before all mutating CLI commands).*

### 4. Character Locks (`st-cli locks`)
- `st-cli locks list --json`: Lists all character-to-profile bindings.
- `st-cli locks set <character> <profile> --json`: Binds a character strictly to a connection profile.

### 5. Presets (`st-cli presets`)
- `st-cli presets list --json`: Lists available sampler/prompt presets.
- `st-cli presets export <name> --out <path> --json`: Exports preset to JSON file.
- `st-cli presets upsert <file-path> --json`: Imports/updates a preset.

### 6. Live Browser Session Control (`st-cli live`)
- `st-cli live status --json`: Verifies live server plugin bridge.
- `st-cli live profile <profile-name> --json`: Switches connection profile in the active browser tab.
- `st-cli live preset <preset-name> --json`: Switches sampler preset in the active browser tab.
- `st-cli live exec "<slash-command>" --json`: Executes arbitrary STscript in the active browser tab.

## Automatic Safety & Pre-Mutation Backups
Any operation modifying disk state (`models tier set`, `novel sync`, `novel import-legacy`, `profiles select`, `locks set`, `presets upsert`, `characters import`, `worlds import`) automatically creates a timestamped pre-mutation snapshot in `E:\SillyTavern\backups\st-cli\` before executing changes.
