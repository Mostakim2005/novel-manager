# Novel Manager × SillyTavern (Story Engine 4.0)

A unified collaborative novel-writing engine and portable **SillyTavern** automation stack. You play the protagonist (and direct optional `.5` companion interludes); the engine runs the world, cast, off-screen faction clocks, and continuity audits.

## Architecture at a Glance
- **`AGENTS.md` / `SKILL.md`:** Standing co-author rules (live Phase A narration, strict 3rd-person limited POV, `.5` companion interludes, Five Lenses including Flaw Bias & Blind Spots) and `CLI-Anything` agent discovery manifest (`st-cli`).
- **`story/<story-name>/`:** Private story folders (gitignored except the read-only `story/example-story/` blueprint) using practical Showrunner filenames:
  - `session-status.md` — active phase, chapter tracker, story-specific term bans
  - `premise-and-tone.md` — premise, protagonist goals, POV scope, tone & realism anchors
  - `public-world-lore.md` — strictly public setting knowledge
  - `secret-plots-and-offscreen-world.md` — hidden truths & organic off-screen clocks
  - `current-state-snapshot.md` — live present-moment snapshot & rumors on the road
  - `characters/`, `factions/`, `chapters/` (`ch01.md` + optional `ch01.5-interlude-*.md`), `summaries/`
- **`writing-guides/`, `prose-examples/`, `reference-novels/`:** On-demand craft references (never pre-loaded at session start).
- **`sillytavern/`:** Portable SillyTavern Server Plugin (`st-cli-bridge`), custom UI extensions (`novel-manager-st`, `nanogpt-media-studio`, `st-cli-bridge`), `st-cli` Python harness, sanitized presets, `model-tiers.json`, and 1-command Windows deployer (`sync-to-st.ps1`).
- **`scripts/prose_lint.py`:** Zero-dependency Python 3 atomic mechanical prose checker (`--fix`, `--banned`).
- **`docs/Agentic Novel Harness.md` & `docs/Agentic Novel Harness Visual Guide.md`:** Blueprint and Mermaid flowcharts for the next-stage browser-based **Agentic Novel Harness** (hybrid SQLite+FTS5+Markdown `canon.db`, pure-Python `asyncio` Two-Pass SFW pipeline with `MITS` `FreezePrefix` pivots, schema-enforced Hidden-Motive Firewall, defect-driven Subtext Scalpel diff, and clean-room editorial UI).

## Shipped SillyTavern UI & Dual-Account Surfaces
- **SFW Co-Author Account (`default-user`, `novel-manager-st`):**
  - Top chatbar strip with effort-pinned model toggles (`Hydrogen Med`, `Neon Med`, `Sonnet Med`, `Opus Med`), `Mode: Basic / Advanced` drawer toggle, `Window` turn selector (`6/8/12`), **`Pack Handover -> NSFW`** (~450-word lean brief packer), and **`Paste SFW Return`** (non-explicit continuation delta injector).
  - Extensions drawer workspace for `Tick Off-Screen World`, `Blind Reader Audit`, `Run Prose Lint`, `Discover CLIProxy Models`, and live tier overrides.
- **Isolated NSFW & Media Account (`sfw-nsfw-novel`, `nanogpt-media-studio`):**
  - Handover & media prompt strip (`Start From Handover`, `SFW Return Summary`, `Scene -> Image Prompt`, `Scene -> Video Prompt`, `Free Web Lookup`, and `Mode: Basic / Advanced`).
  - Dual-stage NanoGPT Image & Progressive Video Studio drawer (`Stage 1 Cheap Draft` -> `Stage 2 Ref Upgrade` -> `Animate Ref Video`) plus autonomous `ToolManager` Python web search/scrape tools (`/media/web-lookup`).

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
3. Sync a story into SillyTavern (`CharacterLocks` + `WorldInfoLocks` + token-lean Lorebooks):
   ```powershell
   st-cli novel sync example-story --json
   ```
