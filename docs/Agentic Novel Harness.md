# Agentic Novel Harness — Architecture, Proposal & Handover

> **Purpose:** Complete blueprint and session handover for evolving `Novel Manager` into a unified, browser-based **Agentic Novel & Roleplay Harness** combining an editorial UI inspired by `otaku.sh`, hybrid structured-plus-Markdown canon storage, `CLIProxy` / `NanoGPT` / BYOK model routing, a **Two-Pass Chapter-Wise SFW Multi-Agent Pipeline**, and an **Isolated Turn-by-Turn NSFW + Media Studio Track**.

---

### [TYPE: Handover-Executive-Summary] | Aliases: vision, goals, intent
> **1-Line Summary:** Replace fragmented manual copying with one unified web harness featuring a Two-Pass Chapter-Wise SFW multi-agent co-authoring pipeline, an isolated Turn-by-Turn NSFW + Media track, hybrid auto-resolving storage, and full token/cost telemetry.

#### Core Creative & Engineering Intent
1. **SFW Mode = Chapter-Wise Co-Authoring (Not Message-by-Message Chat):**
   - For serious novels (`Iron and Blood`, etc.), the author provides a full **chapter outline / mixed dictation dump** (plot beats, dialogue ideas, secrets, public lore, character cues).
   - The system runs a **Two-Pass Chapter Simulation** with participating Character & Faction Agents (who give read-only realism feedback and example reactions) → Human + Co-Author modify the plan → Character Agents deliver final reactions → Main Co-Author writes the chapter → **Blind Reader Agent** audits *only* the finished chapters → Human + Co-Author fix issues → Backstage sync commits approved updates.
2. **NSFW Mode = Turn-by-Turn Interactive Roleplay + Media Studio:**
   - Separate, isolated turn-by-turn roleplay mode routed through uncensored APIs (`NanoGPT` or custom uncensored keys), fed by a lean **SFW → NSFW Handover** and returning only an **SFW emotional/plot delta** so main canon stays clean and never trips SFW content filters.
   - Includes the integrated **Text/Scene → Draft Image → Reference-Guided i2i Upgrade → Image+Motion Video** pipeline.
3. **Zero Bureaucratic Censorship on Input & Anti-Dry-Prose Guarantee:**
   - Raw mixed dictation enters an **Intake Router** that separates factual canon items (`character`, `faction`, `secret`, `public lore`) from direct creative intent (`scene beats`, `dialogue`, `prose cues`), passing creative intent **verbatim** to the Co-Author.
   - Prose generation explicitly strips dry "wiki-style" LLM tone using `prose-examples/`, `writing-guides/`, and `scripts/prose_lint.py`.
4. **Exclusive Write Gate (`Co-Author Only`):**
   - Character, Faction, and Reader agents **never overwrite canon files directly**. They output read-only feedback, example snippets, and proposed memory updates. Only the **Main Co-Author** writes to canonical storage—and only after human review/approval.
5. **License Pragmatism:**
   - The owner confirmed licensing (`PolyForm Noncommercial 1.0.0` vs. permissive/copyleft) is flexible and secondary to intent. Selectively reusing or borrowing the best components from `otaku.sh`, `SillyTavern`, `LangGraph` (MIT), `Concordia` patterns, and `TinyTroupe` patterns is explicitly greenlit.

---

### [TYPE: Hybrid-Structured-Storage] | Aliases: storage layer, sql, json, auto injection, lore lookup
> **1-Line Summary:** Combine human-readable Markdown chapters and sheets with a structured SQLite + FTS5 + JSON relational index so agents auto-receive exact visibility-filtered slices without reading entire files.

#### Why Pure Flat Markdown + `grep` Isn't Enough
- Grepping/globbing across dozens of Markdown files forces models to waste tokens reading irrelevant sections or risk missing linked faction politics when loading a character.
- Meanwhile, **SillyTavern Lorebooks** prove how powerful automatic keyword-triggered injection is—and we can make that *smarter* using relational faction/character links and strict visibility rules.

#### Proposed Storage Architecture (`story/<story-name>/`)
1. **Structured Canon Store (`canon.db` SQLite + FTS5, exportable to `canon.json`):**
   Every piece of non-chapter lore is indexed as a structured record with:
   - `id`, `entity_type` (`character`, `faction`, `public_lore`, `secret_plot`, `location`, `plot_thread`, `chapter_summary`, `character_journal`)
   - `status` (`alive`, `dead`, `missing`, `retired` — cleanly supporting character deaths and newly introduced cast)
   - `visibility` (`public`, `faction:<id>`, `private:<char_id>`, `gm_secret`)
   - `faction_links` & `relations` (so selecting Character `X` automatically pulls public + member-tier entries for `X`'s factions, allies, and rivals)
   - `keywords` / `triggers` (SillyTavern-style keyword matching on chapter beats)
   - `granularity` (`summary_card` vs. `full_slice`)
2. **Automatic Context Compiler (Per Agent Role):**
   - **For Character / Faction Agents:** Receives *only* `public` records matched by chapter keywords + their own `private` sheet/journal + `faction:<id>` records for factions they belong to + secrets explicitly flagged `known_by` that agent. Zero access to `gm_secret` items they don't know.
   - **For Main Co-Author:** Receives the full Novelcrafter-style priority stack: `Active Chapter Beats -> Verbatim User Intent -> Participating Character/Faction Slices -> Relevant Public & Secret Plots -> Latest Arc/Chapter Summaries -> Prose Examples`.
   - **For Blind Reader Agent (`reader.md`):** Receives **ONLY `chapters/ch*.md`** (plus optional prior locked chapter text)—**zero** access to `canon.db`, character sheets, factions, or secret plots, mirroring a real book reader.
3. **Markdown Views Kept in Sync:**
   - `chapters/ch01.md` and `chapters/ch01.5-interlude-*.md` remain pure Markdown files.
   - Human-readable Markdown files (`public-world-lore.md`, `characters/*.md`, `factions/*.md`, `secret-plots-and-offscreen-world.md`) are automatically regenerated/updated by the Main Co-Author on Canon Lock so Git diffs, Obsidian, and `st-cli` SillyTavern sync continue working seamlessly.

---

### [TYPE: Two-Track-Middle-Brain] | Aliases: middle layer, chapter pipeline, nsfw mode, workflow
> **1-Line Summary:** Route mixed dictation into two distinct operational modes: a Two-Pass Chapter-Wise Multi-Agent SFW pipeline and an isolated Turn-by-Turn NSFW + Media roleplay loop.

```mermaid
flowchart TD
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff

    In(["User Input: Mixed Voice Dictation"]):::startNode -->|"passes raw input"| Intake["Intake Router: Splits Facts vs. Verbatim Beats"]:::processNode

    Intake -->|"Track A: SFW Chapter Plan"| P1["Pass 1: Main Co-Author builds Trial Run"]:::processNode
    P1 -->|"sends filtered slices"| Fan["Parallel Character & Faction Agents (Read-Only)"]:::processNode
    Fan -.->|"returns realism feedback & examples"| Mod{"Human + Co-Author Modify Plan"}:::gateNode
    Mod -->|"sends revised plan"| P2["Pass 2: Character Agents commit final moves"]:::processNode
    P2 -->|"feeds final beats"| Draft["Main Co-Author drafts Chapter Markdown"]:::processNode
    Draft -->|"chapters only"| Reader["Blind Reader Audit: Zero Lore or Secrets"]:::trapNode
    Reader -.->|"flags plot holes or flat pacing"| Fix{"Human + Co-Author Fix Chapter"}:::gateNode
    Fix -->|"commits approved updates"| Lock[("Backstage Sync & Exclusive Canon Lock")]:::outputNode

    Intake -.->|"Track B: NSFW Turn-by-Turn"| HO["Pack ~450-word SFW-to-NSFW Handover"]:::startNode
    HO -->|"starts isolated session"| RP["Turn-by-Turn Uncensored RP (NanoGPT)"]:::processNode
    RP -.->|"optional visual flow"| Media["Media Studio: Draft Image -> i2i -> Video"]:::processNode
    RP -.->|"returns SFW delta only"| Lock

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = User Entry / Trigger / Handover"]):::startNode
        L2["Teal = Agent & Co-Author Processing"]:::processNode
        L3{"Amber = Human Review & Edit Gate"}:::gateNode
        L4["Red = Strict Isolation (Blind Reader)"]:::trapNode
        L5[("Green = Canonical Storage & Output")]:::outputNode
    end
```

#### Track A: SFW Chapter-Wise Pipeline (Steps 1–6)
1. **Mixed Intake (`Intake Router`):** Extracts structured lore/character/secret updates into a staging queue while forwarding plot beats, dialogue, and style directions untouched.
2. **Pass 1 — Chapter Trial Run & Realistic Pushback:** Main Co-Author simulates the chapter skeleton; active Character & Faction agents (using Concordia-style information isolation + TinyTroupe-style personality/goal schemas) critique whether their behavior is realistic and return sample reactions (*read-only*).
3. **Human + Co-Author Modification:** Human triages pushback and refines the chapter beats with the Main Co-Author.
4. **Pass 2 — Final Actor Performance & Prose Drafting:** Participating character agents generate final dialogue/intention commitments under the revised plan; Main Co-Author writes the full literary chapter (`chXX.md` or `chXX.5`).
5. **Blind Reader Audit:** Isolated `reader.md` session reads *only* the chapters and reports plot holes, continuity confusion, or flat pacing; Human + Main Co-Author fix the prose directly.
6. **Backstage Sync & Canon Lock:** Main Co-Author proposes updates for character journals, deaths/new characters, faction power shifts, off-screen clocks, and chapter summaries; writes to `canon.db` + Markdown upon approval.

#### Track B: NSFW Turn-by-Turn RP & Media Pipeline
- Preserves true **message-by-message roleplay** strictly inside the isolated NSFW track.
- **Handover Loop:** Generates a compact handover packet from the SFW story state into NSFW play, and summarizes back only a non-explicit emotional/plot progression delta.
- **Media Pipeline:** Native buttons inside the same UI convert active scene text into image prompts, generate a cheap draft image, run reference-guided image-to-image refinement, and animate via image-to-video (`NanoGPT` endpoints).

---

### [TYPE: Top-Layer-UI-And-Telemetry] | Aliases: otaku ui, web gui, cost tracking, api keys, models
> **1-Line Summary:** A single Otaku-style editorial browser app unifying story/entity management, two-mode switching, model/effort controls, context inspection, media generation, and per-chat/chapter/story/session cost tracking.

#### Design & Selective Code Reuse
- **Visual Direction (Inspired by `otaku.sh`):** Clean editorial layout (`Newsreader` / `Literata` serif prose, `IBM Plex Sans` navigation, `IBM Plex Mono` inspectors & telemetry), light/dark themes, fast vanilla ES modules + FastAPI/Starlette SSE streaming (zero bloated frontend build toolchain).
- **Reusable Features Borrowed from SillyTavern & Otaku:**
  - *From SillyTavern (`novel-manager` & community):* Keyword-triggered Lorebooks, per-role/story profile locks, Quick Replies, Presets, and the `nanogpt-media-studio` image/video pipeline.
  - *From Otaku (`otaku.sh`):* Editorial reading canvas, transparent Context Inspector, automatic scene/journal tracking, clean dual-pane workspace.

#### Core UI Surfaces in the Unified Browser App
1. **Story & Canon Manager:** Instant story switcher (`Iron and Blood`, `Example Story`, new stories) + CRUD drawers for Characters (Alive/Dead/New + Private Journals), Factions, Public Lore, Secret Plots, and Chapters.
2. **Mode Bar (`SFW Chapter Pipeline` vs. `NSFW Turn-by-Turn`):** Clear visual state indicator + 1-click **Pack SFW → NSFW Handover** and **Paste/Apply SFW Delta** buttons.
3. **Pass-by-Pass Chapter Workbench (SFW):** Interactive cards showing *Intake Staging* → *Pass 1 Trial Run* → *Character/Faction Feedback Cards* → *Human Edits* → *Pass 2 Prose* → *Blind Reader Critique* → *Backstage Canon Diff Approval*.
4. **Providers, API Keys & Effort Matrix:** Configure **CLIProxy** (`http://127.0.0.1:8317/v1`), **NanoGPT** (`https://nano-gpt.com/api/v1`), or **any external BYOK OpenAI-compatible API** per agent role (`Intake`, `Character/Faction Sim`, `Main Co-Author`, `Blind Reader`, `NSFW RP`, `Media`) with effort-level selectors (`Low / Medium / High`).
5. **Token & Cost Telemetry Strip:** Tracks prompt/completion/cached tokens and estimated USD cost broken down at four levels:
   - Current **chat / step run**
   - Current **chapter**
   - Entire **active story**
   - **All stories across the current session**
6. **Transparent Context Inspector:** Expandable drawer on any response showing the exact auto-injected public, faction, private, and summary slices + active model/effort used.
7. **Media Studio Drawer:** Integrated Scene → Prompt → Draft Image → i2i Upgrade → Video generator powered by NanoGPT.

---

### [TYPE: Ecosystem-And-Footprint-Reference] | Aliases: writingway 2, concordia, tinytroupe, langgraph, otaku, ram, cpu, size
> **1-Line Summary:** Verified API-mode capability, install size, RAM, and CPU footprint for all evaluated tools and libraries (no local VRAM required).

#### Can Writingway 2 Use External API Keys?
- **Yes.** Writingway 2 (`aomukai/Writingway2`, FOSS, Java/JS/HTML) supports OpenRouter, OpenAI, Anthropic, and custom OpenAI-compatible API keys—so no local GPU/VRAM is needed.
- **Why we don't make it our core harness:** It is built as a single-author manuscript editor (chapter tree + compendium), lacking two-pass multi-agent character/faction pushback, strict reader-only blind audits, turn-by-turn NSFW handover isolation, and NanoGPT image/video pipelines.

#### Resource Footprint Matrix (API-Only Mode)

| Component | Role in Architecture | Install Size (Disk) | RAM Usage | CPU Usage |
| :--- | :--- | :--- | :--- | :--- |
| **LangGraph (MIT Core + SQLite Checkpoints)** | Harness state machine, pass orchestration, human pause gates, tool routing | ~30–60 MB | ~100–200 MB | Negligible |
| **FastAPI / Uvicorn + Vanilla ESM UI** | Local web app server, SSE streaming, Otaku-style editorial frontend | ~25–45 MB | ~60–120 MB | Negligible |
| **SQLite + FTS5** *(Python stdlib)* | Hybrid structured canon store, relational faction links, keyword triggers | 0 MB extra | <20 MB | Negligible |
| **Concordia Pattern** *(~200 lines Python; skip `gdm-concordia[huggingface]`)* | Visibility-filtered Actor + GM isolation *(avoid full package extras which pull 2–5 GB PyTorch)* | <1 MB *(pattern)* / ~50–100 MB *(core pkg)* | ~1–2 GB if full pkg w/ Pandas; **<30 MB** as lightweight module | Negligible |
| **TinyTroupe Pattern** *(persona schema; or `tinytroupe` pkg)* | Character personality, goals, and episodic journal schema | ~50–100 MB *(pkg)* / <1 MB *(schema)* | ~150–300 MB *(pkg)* | Negligible |
| **Otaku (`otaku.sh`, AGPL-3.0)** *(already installed)* | Reference app at `C:\Users\kazir\.local\bin\otaku.exe` (`otaku serve`) | **~74.3 MB** *(measured)* | ~100–250 MB | Low |
| **Writingway 2** *(optional standalone comparison)* | Manuscript editor with bundled `llama.cpp` | ~100–300 MB *(app only; +2–16+ GB per GGUF if local)* | ~200–400 MB *(API mode)* | Low *(API mode)* |

> **Bottom Line Footprint for Recommended Unified Harness:** Under **~120 MB disk**, **~150–300 MB RAM**, and near-zero CPU—because all inference runs over API keys (`CLIProxy`, `NanoGPT`, or external BYOK endpoints).

---

### [TYPE: Cheap-First-Model-Routing] | Aliases: cost optimization, effort tiers, routing
> **1-Line Summary:** Run 85–90% of structural and character-feedback volume on cheap medium-effort models, escalating to frontier/high-effort models only for final prose or plot deadlocks.

- **Cheap / Medium Effort (~85–90% of volume):** `Intake Router`, Pass 1 & Pass 2 `Character/Faction Agent` evaluations, `Blind Reader` first pass, backstage memory/summary compression, and context packing (e.g., `Neon - Medium` via CLIProxy or budget DeepSeek/Qwen via NanoGPT).
- **Balanced / Medium Effort:** `Main Co-Author` trial runs and chapter prose synthesis (`Hydrogen - Medium`).
- **Escalation / High Effort (~5–10% of volume):** `Sonnet 5.5 - Medium` or `Hydrogen - High/xHigh` triggered on demand when resolving tangled multi-faction contradictions or polishing pivotal scenes.
- **NSFW Isolated Track:** `DeepSeek V4.1 Heretic` / uncensored NanoGPT models + dual-stage NanoGPT image & video models.

---

### [TYPE: Implementation-Roadmap] | Aliases: phases, build plan, handover steps
> **1-Line Summary:** Phased implementation plan from today's baseline to the unified browser harness.

- **Phase 1 — Hybrid Canon Index & Intake Router (Core Data + Cost Telemetry):**
  - Build `novel_harness` Python package (`story_store.py` SQLite+FTS5+JSON schema synced with `story/<name>/`, `intake_router.py`, `cost_ledger.py`, and `provider_router.py` supporting `CLIProxy`, `NanoGPT`, and arbitrary BYOK keys).
- **Phase 2 — Two-Pass SFW Chapter Pipeline & Blind Reader Engine:**
  - Implement LangGraph (MIT) state graph for: `Intake -> Pass 1 Trial -> Parallel Character/Faction Feedback (Read-Only) -> Human Modification Gate -> Pass 2 Final Actor Beats -> Chapter Prose Draft -> Blind Reader Audit (Chapters Only) -> Backstage Canon Sync (Co-Author Write Only)`.
- **Phase 3 — Otaku-Style Editorial Web UI (`http://127.0.0.1:8010`):**
  - Build FastAPI + Vanilla ESM editorial frontend: Story/Character/Faction/Lore CRUD manager, Two-Pass Chapter Workbench, Live Context Inspector, Per-Role Model/Effort Picker, and 4-Level Token/Cost Ledger.
- **Phase 4 — Integrated NSFW Turn-by-Turn Mode, Media Studio & SillyTavern Bridge:**
  - Port `novel-manager-st` handover packing + `nanogpt-media-studio` dual image/video pipeline natively into the web UI's `NSFW Mode`, while keeping `st-cli` synchronized with `E:\SillyTavern` as an optional companion surface.
