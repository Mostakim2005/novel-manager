# System Architecture (`ARCHITECTURE.md`)
A unified writing engine and portable SillyTavern automation stack: craft guides, showrunner bibles, and `st-cli` tooling in one Git repository. *(Verification commands live in root `AGENTS.md`.)*

## 1. System Map

| Area | Role |
|---|---|
| `AGENTS.md` | Standing instruction set for the agent; Zero-Middleman and Four-Phase Collaboration Loop. |
| `new-story.md` | Setup interview recipe for new story Showrunner bibles. |
| `reader.md` | Prompt for the isolated Phase C Blind Reader audit chat. |
| `writing-guides/` | On-demand craft references: `character-craft.md`, `scene-craft.md`, `story-architecture.md`, `historical-realism.md`. |
| `prose-examples/` | Worked examples teaching voice, rhythm, and tone by demonstration. |
| `reference-novels/` | Optional shelf of readings about published works; never auto-loaded. |
| `scripts/prose_lint.py` | Post-draft atomic mechanical formatting cleanup (`scripts/prose_lint.py :: main`). |
| `story/example-story/` | Read-only Showrunner template blueprint (tracked in Git). |
| `sillytavern/st-cli/` | Headless Python CLI (`sillytavern/st-cli/cli.py :: main`) and atomic disk/sync modules (`sillytavern/st-cli/src/st_cli/disk.py :: atomic_write_json`, `sillytavern/st-cli/src/st_cli/novel_sync.py :: sync_story`). |
| `sillytavern/plugin/` | Native SillyTavern server plugin (`sillytavern/plugin/st-cli-bridge/index.mjs :: init`) exposing REST routes (`sillytavern/plugin/st-cli-bridge/routes/bridge.mjs :: registerBridgeRoutes`, `sillytavern/plugin/st-cli-bridge/routes/novel.mjs :: registerNovelRoutes`, `sillytavern/plugin/st-cli-bridge/routes/media.mjs :: registerMediaRoutes`, `sillytavern/plugin/st-cli-bridge/lib/config.mjs :: resolveInside`, `sillytavern/plugin/st-cli-bridge/lib/llm.mjs :: callTierLLM`). |
| `sillytavern/extension/` | Frontend extensions (`sillytavern/extension/st-cli-bridge/index.js :: pollCommands`, `sillytavern/extension/novel-manager-st/index.js :: packHandoverForNsfwAccount`, `sillytavern/extension/nanogpt-media-studio/index.js :: stopVideoPolling`). |
| `sillytavern/config-templates/model-tiers.json` | Single source of truth for model tiers (`workhorse`, `prose`, `nsfw`, `librarian`) and gateway endpoints. |

## 2. Four-Phase Pipeline & Scoped Detours
Work flows through four phases with Scoped Detours in Phase A and a human decision gate before canon lock.

```mermaid
flowchart TD
  classDef human fill:#2e3440,stroke:#88c0d0,stroke-width:2px,color:#eceff4;
  classDef narrator fill:#3b4252,stroke:#a3be8c,stroke-width:2px,color:#eceff4;
  classDef detour fill:#4c566a,stroke:#ebcb8b,stroke-width:2px,color:#eceff4;
  classDef compiler fill:#3b4252,stroke:#b48ead,stroke-width:2px,color:#eceff4;
  classDef audit fill:#2e3440,stroke:#d08770,stroke-width:2px,color:#eceff4;

  Human["Human Play / Dictation"]:::human
  Narrator["SFW Story Mode (workhorse: Hydrogen Med / CLIProxy)"]:::narrator
  Handover["Pack Lean Handover (librarian tier)"]:::detour
  NSFW["NSFW Mode (<story>-nsfw / nsfw tier)"]:::detour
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

- **Phase A (Play & 2-Account Handover):** Zero-middleman live roleplay in SillyTavern (`http://127.0.0.1:8005`). Concrete model IDs live in `sillytavern/config-templates/model-tiers.json`:
  - **`Novel - SFW Co-Author` (`default-user`):** Pure SFW co-authoring locked via `CharacterLocks` to the `workhorse` profile (`Hydrogen - Medium`) + `<story>-canon` (only `arc*` and latest chapter summary `constant: true`). Click **Pack Handover → NSFW** to copy a ~450-word brief, and **Paste SFW Return** to resume cleanly after an explicit scene.
  - **`NSFW Novel - Solo & Media` (`sfw-nsfw-novel`):** Isolated passwordless account with `novel-manager-st` disabled and `nanogpt-media-studio` enabled, running uncensored NanoGPT text profiles (`nsfw` tier), dual image pipeline, progressive video pipeline, SSRF-guarded local Python web tools (`/media/web-lookup`), Basic/Advanced UI mode toggle, and Quick Replies.
- **Phase B (Compile):** Compile beats into integer chapters (`ch01.md`) or companion `.5` interludes (`ch01.5-interlude-<name>.md`).
- **Phase C (Audit):** Zero-context Blind Reader Audit (`reader.md` on isolated `X-Session-ID`, optionally including the last 1–2 locked chapter excerpts) + `prose_lint.py`.
- **Phase D (Lock & Sync):** Update `summaries/` and `session-status.md`, then run `st-cli novel sync <story>`.

## 3. Extension Recipes
- **New story:** Follow `new-story.md`; copy the layout from `story/example-story/` and never edit the blueprint.
- **Model Tiers:** Configure `workhorse`, `prose`, `nsfw`, or `librarian` in `sillytavern/config-templates/model-tiers.json` or swap live via `st-cli models tier set`.
- **Deploy to SillyTavern:** Run `.\sillytavern\sync-to-st.ps1 -StRoot "E:\SillyTavern"` (deploys `st-cli-bridge` server plugin, all 3 UI extensions including `nanogpt-media-studio`, presets, and `model-tiers.json`).

## 4. Planned Agentic Novel Harness Architecture
Target evolution unifying a clean-room Otaku-style editorial Web UI (`http://127.0.0.1:8010`), hybrid SQLite+Markdown auto-resolving storage, a pure-Python `asyncio` Two-Pass Chapter-Wise SFW multi-agent loop, headless CLI parity (`novel-harness`), and turn-by-turn NSFW + Media generation.
- **Full Specification & Visual Flowcharts:** See `docs/Agentic Novel Harness.md` and `docs/Agentic Novel Harness Visual Guide.md`.
- **Key Execution Upgrades:** SFW mode evolves into a **Two-Pass Chapter-Wise Multi-Agent Loop** backed by `canon.db` (`PRAGMA user_version` migrations, `VACUUM INTO` snapshots, SHA-256 Markdown ownership split), mixed-inspiration Intake Triage + Just-in-Time 1-line stubs (`aliases[]` + `merge_entities`), mandatory **5th Lens (`Flaw Bias & Blind Spots`)**, **Advisor-Only Cast** returning strict JSON Schema, Delta-Scoped Pass 2 (with 1-click skip), inline **Mid-Scene Discovery Pivots (`MITS` `FreezePrefix`)**, schema-enforced **Hidden-Motive Firewall** + **Defect-Driven Subtext Scalpel Diff**, `reader.md` (with optional 1–2 recent locked chapter excerpts), and localhost security/UI ergonomics (`X-Harness-Token`, DOMPurify + CSP, local fonts, Focus Mode hiding telemetry)—while `E:\SillyTavern` stays bridged for turn-by-turn NSFW + Media Studio during Phases 1–3.
