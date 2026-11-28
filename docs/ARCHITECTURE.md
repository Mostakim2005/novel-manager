# Architecture

## [TYPE: System-Map] | Aliases: overview, map, stack
> **1-Line Summary:** A unified writing engine and portable SillyTavern automation stack: craft guides, showrunner bibles, and `st-cli` tooling in one single Git repository.

| Area | Role |
|---|---|
| `AGENTS.md` | Standing instruction set for the agent; Zero-Middleman and Four-Phase Collaboration Loop. |
| `new-premise-and-tone.md` | Setup interview recipe for new story Showrunner bibles. |
| `reader.md` | Prompt for the isolated Phase C Blind Reader audit chat. |
| `writing-guides/` | On-demand craft references: `character-craft.md`, `scene-craft.md`, `story-architecture.md`, `historical-realism.md`. |
| `prose-examples/` | Worked examples teaching voice, rhythm, and tone by demonstration. |
| `reference-novels/` | Optional shelf of readings about published works; never auto-loaded. |
| `scripts/prose_lint.py` | Post-draft mechanical formatting cleanup (quotes, dashes, banned terms). |
| `story/example-story/` | Read-only Showrunner template blueprint (tracked in Git). |
| `sillytavern/st-cli/` | CLI-Anything agent automation tool (`st-cli`) for headless SillyTavern control. |
| `sillytavern/plugin/` | Native SillyTavern server plugin (`st-cli-bridge`) exposing REST endpoints. |
| `sillytavern/extension/` | Frontend extensions (`st-cli-bridge`, `novel-manager-st`). |
| `sillytavern/config-templates/` | `model-tiers.json` and gateway configuration templates. |

## [TYPE: Subsystem-Mechanics] | Aliases: pipeline, phases, detour
> **1-Line Summary:** Work flows through four phases with Scoped Detours in Phase A and a human decision gate before canon lock.

```mermaid
flowchart TD
  classDef human fill:#2e3440,stroke:#88c0d0,stroke-width:2px,color:#eceff4;
  classDef narrator fill:#3b4252,stroke:#a3be8c,stroke-width:2px,color:#eceff4;
  classDef detour fill:#4c566a,stroke:#ebcb8b,stroke-width:2px,color:#eceff4;
  classDef compiler fill:#3b4252,stroke:#b48ead,stroke-width:2px,color:#eceff4;
  classDef audit fill:#2e3440,stroke:#d08770,stroke-width:2px,color:#eceff4;

  Human["Human Play / Dictation"]:::human
  Narrator["SFW Story Mode (SFW - Gemini 4 Neon / CLIProxy)"]:::narrator
  Handover["Pack Lean Handover (Librarian)"]:::detour
  NSFW["NSFW Mode (<story>-nsfw / NanoGPT Uncensored)"]:::detour
  ReturnDelta["NSFW -> SFW Emotional Delta + Archive"]:::detour
  Compile["Phase B: Chapter Compiler"]:::compiler
  Audit["Phase C: Blind Reader Audit"]:::audit
  Lock["Phase D: Canon Lock & Sync"]:::human

  Human -->|Phase A Direct Turn| Narrator
  Narrator -->|Explicit Scene Needed| Handover
  Handover -->|450-Word Packet| NSFW
  NSFW -->|SFW Delta Only| ReturnDelta
  ReturnDelta -->|Resume Clean Canon| Narrator
  Narrator -->|Export Played Beats| Compile
  Compile -->|Draft chXX / chXX.5| Audit
  Audit -->|Triage & Lint| Lock
```

- **Phase A (Play & 2-Account Handover):** Zero-middleman live roleplay in SillyTavern (`http://127.0.0.1:8005`).
  - **`Novel - SFW Co-Author` (`default-user`):** Pure SFW co-authoring (`Iron and Blood`, etc.) locked via `CharacterLocks` to `Hydrogen - Medium` + `<story>-canon` (only `arc*` and latest chapter summary `constant: true`). Uses 8 effort-pinned CLIProxy profiles (`Hydrogen Med/High/xHigh`, `Neon Med/High/xHigh`, `Sonnet 5.5 Med`, `Opus 5.5 Med`). Click **Pack Handover → NSFW** to copy a compact ~450-word brief, and **Paste SFW Return** to resume cleanly after an explicit scene.
  - **`NSFW Novel - Solo & Media` (`sfw-nsfw-novel`):** Completely isolated passwordless account with `novel-manager-st` disabled and `nanogpt-media-studio` enabled, running 6 community-vetted uncensored NanoGPT text profiles + dual image pipeline (cheap \$0.0034 draft → reference-guided i2i upgrade) + progressive video pipeline (short 480p 5s → longer 720p/1080p) + autonomous LLM `ToolManager` web tools (`web_search_free`, `scrape_webpage_free` via `/media/web-lookup`) + Basic/Advanced UI mode toggle + ready-made Quick Replies.
- **Phase B (Compile):** Compile beats into integer chapters (`ch01.md`) or companion `.5` interludes (`ch01.5-interlude-<name>.md`).
- **Phase C (Audit):** Zero-context Blind Reader Audit (`reader.md` on isolated `X-Session-ID`) + `prose_lint.py`.
- **Phase D (Lock & Sync):** Update `summaries/` and `session-status.md`, then run `st-cli novel sync <story>`.

## [TYPE: Extension-Recipes] | Aliases: how to extend, adding things
> **1-Line Summary:** Extend stories under `story/<story-name>/` and model tiers via `model-tiers.json`.

- **New story:** follow `new-premise-and-tone.md`; copy the layout from `story/example-story/` and never edit the blueprint.
- **Model Tiers:** configure `workhorse`, `prose`, `nsfw`, or `librarian` in `sillytavern/config-templates/model-tiers.json` or swap live via `st-cli models tier set`.
- **Deploy to SillyTavern:** run `.\sillytavern\sync-to-st.ps1 -StRoot "E:\SillyTavern"`.

## [TYPE: Planned-Harness-Architecture] | Aliases: agentic novel harness, two-pass chapter pipeline, hybrid storage
> **1-Line Summary:** Target evolution unifying an Otaku-style editorial Web UI, hybrid SQLite+Markdown auto-resolving storage, a Two-Pass Chapter-Wise SFW multi-agent loop, and turn-by-turn NSFW + Media generation.

- **Full Specification & Visual Flowcharts:** See `docs/Agentic Novel Harness.md` and `docs/Agentic Novel Harness Visual Guide.md` (`[TYPE: Handover-Executive-Summary]`, `[TYPE: Hybrid-Structured-Storage]`, `[TYPE: Two-Track-Middle-Brain]`, `[TYPE: Author-Craft-Critique]`).
- **Key Track Split & Execution Upgrades:** SFW mode evolves into a **Two-Pass Chapter-Wise Multi-Agent Loop** with mixed-inspiration Intake Routing + Just-in-Time 1-line stubs, mandatory **5th Lens (`Flaw Bias & Blind Spots`)**, **Advisor-Only Cast** (never writing final prose), **Mid-Scene Discovery Pivots (`MITS`)**, **Hidden-Motive Firewall + Subtext Scalpel**, `reader.md` (with optional 1–2 recent locked chapter excerpts), and **Pre-Chapter Snapshot Branching**—while `E:\SillyTavern` stays bridged for turn-by-turn NSFW + Media Studio during Phases 1–3 until integrated in Phase 4.
