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
  Narrator["Scene Narrator (Workhorse)"]:::narrator
  Detour["Scoped Detour (Prose Boost / NSFW)"]:::detour
  Compile["Phase B: Chapter Compiler"]:::compiler
  Audit["Phase C: Blind Reader Audit"]:::audit
  Lock["Phase D: Canon Lock & Sync"]:::human

  Human -->|Phase A Direct Turn| Narrator
  Human -.->|Shift Mid-Chat (Last N Turns)| Detour
  Detour -.->|Return Output to Chat| Human
  Narrator -->|Export Played Beats| Compile
  Compile -->|Draft chXX / chXX.5| Audit
  Audit -->|Triage & Lint| Lock
```

- **Phase A (Play):** Zero middleman live roleplay in SillyTavern. Scoped Detours (`POST /novel/detour`) send only the last 6–8 turns to specialized models (`Sonnet 5.5` or `Groq 120B/70B`) without dumping full chat history.
- **Phase B (Compile):** Compile beats into integer chapters (`ch01.md`) or companion `.5` interludes (`ch01.5-interlude-<name>.md`).
- **Phase C (Audit):** Zero-context Blind Reader Audit (`reader.md` on isolated `X-Session-ID`) + `prose_lint.py`.
- **Phase D (Lock & Sync):** Update `summaries/` and `session-status.md`, then run `st-cli novel sync <story>`.

## [TYPE: Extension-Recipes] | Aliases: how to extend, adding things
> **1-Line Summary:** Extend stories under `story/<story-name>/` and model tiers via `model-tiers.json`.

- **New story:** follow `new-premise-and-tone.md`; copy the layout from `story/example-story/` and never edit the blueprint.
- **Model Tiers:** configure `workhorse`, `prose`, `nsfw`, or `librarian` in `sillytavern/config-templates/model-tiers.json` or swap live via `st-cli models tier set`.
- **Deploy to SillyTavern:** run `.\sillytavern\sync-to-st.ps1 -StRoot "E:\SillyTavern"`.
