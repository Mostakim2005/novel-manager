# Agentic Novel Harness — Architecture, Proposal & Handover

> **Purpose:** Complete blueprint and session handover for evolving `Novel Manager` into a unified, browser-based **Agentic Novel & Roleplay Harness** combining an editorial UI inspired by `otaku.sh`, hybrid structured-plus-Markdown canon storage, `CLIProxy` / `NanoGPT` / BYOK model routing, a **Two-Pass Chapter-Wise SFW Multi-Agent Pipeline** (with Mid-Scene Discovery Pivots, Hidden-Motive Firewall, Subtext Scalpel, and Pre-Chapter Snapshots), and an **Isolated Turn-by-Turn NSFW + Media Studio Track**.

---

### [TYPE: Handover-Executive-Summary] | Aliases: vision, goals, intent
> **1-Line Summary:** Unify raw mixed-inspiration routing, a Two-Pass Chapter-Wise SFW multi-agent loop with strict anti-bloat & advisor-only guardrails, hybrid auto-resolving storage, and full token/cost telemetry while keeping existing craft guides intact.

#### Core Creative & Engineering Intent (Separated From Execution)
1. **Preserve Core Writing Craft Untouched:**
   - `writing-guides/`, `prose-examples/`, `reader.md`, and `scripts/prose_lint.py` remain the literary backbone—never diluted by generic agent boilerplate.
2. **Mixed-Inspiration Intake Filtering & Routing (Non-Optional):**
   - Inspirations arrive unpredictably: a single voice prompt may mix ideas for the *current chapter*, a *future chapter*, *public lore*, *secret plots*, *factions*, *characters*, *story beats*, and *dialogue*.
   - The **Intake Router** automatically classifies and stages factual/future items into the right canon buckets while passing scene beats, dialogue, and creative intent **verbatim** to the Main Co-Author—zero robotic censoring, and **zero upfront full-database prep** (auto-generating lightweight 1-line stubs for newly mentioned minor names).
3. **SFW Mode = Chapter-Wise Co-Authoring + Mid-Scene Discovery Pivot:**
   - Serious novels run chapter-wise via a **Two-Pass Loop** (Trial Run + Parallel Character/Faction Pushback → Human + Co-Author Modification → Final Actor Commitments → Unified Co-Author Prose Draft → Subtext Scalpel → Blind Reader Audit → Pre-Chapter Snapshot + Exclusive Canon Write).
   - **Mid-Scene Discovery Pivot (`MITS`):** Whenever a scene sparks in an unexpected direction mid-chapter, the author can freeze progress up to that turning point and re-ping participating Character/Faction agents *from that midpoint forward* rather than forcing characters back onto stale Pass 1 rails.
4. **Advisor-Only Cast & Mandatory 5th Lens (`Flaw Bias & Blind Spots`):**
   - Character & Faction Agents **NEVER write final chapter prose** and **NEVER edit canon files directly**. They act strictly as in-character advisors—reasoning through **Five Mandatory Lenses** (*Logical, Psychological, Historical, Literary, and Flaw Bias & Blind Spots*)—returning realism pushback and sample reactions (`what they might say or do`) to the Human and Main Co-Author.
   - **Only ONE unified Main Co-Author voice** writes the finished chapter prose and commits human-approved updates to characters, factions, plots, and lore.
5. **Anti-Explanatory-Bloat Architecture:**
   - Multi-pass agent outputs are split by a **Hidden-Motive Firewall** (`HIDDEN_MOTIVE` vs. `SURFACE_ACTION_AND_SPEECH`) so the Prose Drafter only receives surface tells/dialogue, followed by a dedicated **Subtext & Bloat Scalpel Pass** before `reader.md` checks clarity.
6. **NSFW Mode = Isolated Turn-by-Turn RP + Media Studio:**
   - Separate message-by-message uncensored RP track (`NanoGPT` / custom keys) + Scene-to-Image-to-Video studio, kept bridged via `E:\SillyTavern` during Phases 1–3 and integrated natively in Phase 4.
7. **License Pragmatism:**
   - The owner confirmed licensing (`PolyForm Noncommercial 1.0.0` vs. permissive/copyleft) is flexible and secondary to intent.

---

### [TYPE: Hybrid-Structured-Storage] | Aliases: storage layer, sql, json, auto injection, lore lookup, snapshots
> **1-Line Summary:** Back Markdown chapters with a structured SQLite + FTS5 + JSON index featuring visibility walls, relational faction links, Just-in-Time 1-line stubs, and Pre-Chapter Branching Snapshots.

#### Storage Architecture (`story/<story-name>/`)
1. **Structured Canon Store (`canon.db` SQLite + FTS5, exportable to `canon.json`):**
   Every entity is stored as a typed record (`character`, `faction`, `public_lore`, `secret_plot`, `future_beat`, `location`, `plot_thread`, `chapter_summary`, `character_journal`) with:
   - `status`: `alive` | `dead` | `missing` | `retired` | `stub` (supports Just-in-Time 1-line stubs for minor NPCs—promoted to full agents only if they recur).
   - `visibility`: `public` | `faction:<id>` | `private:<char_id>` | `gm_secret`.
   - `flaw_bias` & `blind_spots`: Mandatory 5th-lens data for Character/Faction agents (Concordia/TinyTroupe-style persona schema).
   - `faction_links` & `relations`: Relational auto-graph pulling linked faction rules and rivalries automatically when a character is loaded.
   - `keywords` / `triggers`: SillyTavern Lorebook-style matching on chapter beats.
2. **Automatic Context Compiler (Per Agent Role):**
   - **Character / Faction Agents (Read-Only Advisors):** Auto-receive `public` records matched by chapter keywords + their own sheet, `flaw_bias`, and private journal + linked `faction:<id>` info + secrets explicitly `known_by` them. Zero access to unknown `gm_secret` items.
   - **Prose Drafter (Main Co-Author):** Receives active beats, verbatim user intent, `SURFACE_ACTION_AND_SPEECH` (with **`HIDDEN_MOTIVE` stripped by firewall**), relevant lore/secrets for POV discipline, summaries, and `prose-examples/`.
   - **Blind Reader Agent (`reader.md`):** Receives **ONLY** locked `Arc Summaries` + recent locked `Chapter Summaries` + optionally the **last 1–2 locked chapter prose excerpts** (for rhythm/tonal echo checks) + `Current Chapter Draft`—**zero** `canon.db`, sheets, or secrets.
3. **Pre-Chapter Snapshot Branching:**
   - Before every Backstage Canon Lock, the harness saves an immutable snapshot (`snapshots/pre-chXX/`) of `canon.db` + `chapters/`. Rewriting a chapter or testing alternate character deaths/branches restores every journal, alive/dead status, and faction state in one click.
4. **Markdown Sync:**
   - `chapters/chXX.md` and `chapters/chXX.5-interlude-*.md` stay pure Markdown, and readable Markdown mirrors remain synced on Canon Lock for Git, Obsidian, and `st-cli` SillyTavern compatibility.

---

### [TYPE: Two-Track-Middle-Brain] | Aliases: middle layer, chapter pipeline, nsfw mode, workflow, mits
> **1-Line Summary:** Mixed-inspiration Intake Router feeding a Two-Pass SFW Chapter Pipeline (with Mid-Scene Discovery Pivot, Hidden-Motive Firewall, and Subtext Scalpel) alongside an isolated NSFW Turn-by-Turn track.

```mermaid
flowchart TD
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff

    In(["User Dictation: Mixed Ideas Across Chapters, Lore & Dialogue"]):::startNode -->|"raw input"| Intake["Intake Router: Sorts Current/Future/Lore + Auto 1-Line Stubs"]:::processNode

    Intake -->|"Track A: SFW Chapter Pipeline (beats verbatim)"| P1["Pass 1: Main Co-Author builds Chapter Trial"]:::processNode
    P1 -->|"filtered slices + 5th Lens Flaw Bias"| Fan["Advisor-Only Cast & Faction Agents (Never Write Prose)"]:::trapNode
    Fan -.->|"realism pushback & sample moves"| Mod{"Human + Co-Author Modify (or Mid-Scene Pivot)"}:::gateNode
    Mod -.->|"if scene sparks mid-chapter"| P1
    Mod -->|"revised plan"| P2["Pass 2: Actors commit moves -> Hidden-Motive Firewall"]:::processNode
    P2 -->|"surface tells & dialogue ONLY"| Draft["Unified Main Co-Author writes Chapter Prose"]:::processNode
    Draft -->|"cut 15-20% over-explanation"| Scalpel["Subtext & Bloat Scalpel + prose_lint.py"]:::processNode
    Scalpel -->|"Arc/Ch Summaries + Optional 1-2 Ch Excerpts + Draft"| Reader["Blind Reader Audit (reader.md — Zero Secrets)"]:::trapNode
    Reader -.->|"flags pacing, echoes, plot holes"| Fix{"Human + Co-Author Fix Prose Directly"}:::gateNode
    Fix -->|"auto-saves Pre-Chapter Snapshot"| Lock[("Exclusive Co-Author Canon Commit (canon.db + Markdown)")]:::outputNode

    Intake -.->|"Track B: NSFW Turn-by-Turn"| HO["Pack ~450-word SFW-to-NSFW Handover (ST Bridge Ph1-3)"]:::startNode
    HO -->|"isolated session"| RP["Turn-by-Turn Uncensored RP (NanoGPT)"]:::processNode
    RP -.->|"optional visual flow"| Media["Media Studio: Draft Image -> i2i -> Video"]:::processNode
    RP -.->|"returns SFW delta only"| Lock

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = User Entry / Trigger / Handover"]):::startNode
        L2["Teal = Processing, Prose & Subtext Scalpel"]:::processNode
        L3{"Amber = Human Decisions & Mid-Scene Pivots"}:::gateNode
        L4["Red = Blind Isolation & Advisor-Only Locks"]:::trapNode
        L5[("Green = Snapshots & Exclusive Canon Commit")]:::outputNode
    end
```

#### Track A: SFW Chapter-Wise Pipeline (Steps 1–8)
1. **Mixed Intake & Auto-Stubbing (`Intake Router`):** Routes facts (`current chapter`, `future chapter`, `public lore`, `secret plot`, `faction`, `character`) into staging while auto-creating 1-line stubs for minor names and passing beats/dialogue verbatim.
2. **Pass 1 — Trial Run & Advisor-Only Pushback:** Active Character/Faction agents evaluate the trial using all **Five Lenses (including Flaw Bias & Blind Spots)** and return read-only pushback and sample reactions.
3. **Human + Co-Author Modification & Mid-Scene Discovery Pivot (`MITS`):** Refine the plan—or hit **Mid-Scene Pivot** to freeze an unexpected mid-chapter turning point and re-poll agents from there forward.
4. **Pass 2 & Hidden-Motive Firewall:** Finalize actor commitments; strip `HIDDEN_MOTIVE` before handing `SURFACE_ACTION_AND_SPEECH` beats to the unified Main Co-Author voice.
5. **Single-Voice Prose Drafting:** Only the Main Co-Author writes `chapters/chXX.md` / `.5` using `writing-guides/` and `prose-examples/`.
6. **Subtext & Bloat Scalpel + `prose_lint.py`:** Dedicated pass deletes ~15–20% over-explained subtext, filter words, and mechanical issues before Reader review.
7. **Blind Reader Audit (`reader.md`):** Receives Arc Summaries + recent Chapter Summaries + optional last 1–2 locked chapter excerpts + Current Draft (zero secrets) to catch plot holes, continuity breaks, and tonal echoes; Human + Co-Author fix prose directly.
8. **Pre-Chapter Snapshot & Exclusive Canon Commit:** Saves `snapshots/pre-chXX/` before the Main Co-Author writes human-approved updates to journals, alive/dead status, factions, plots, and summaries.

#### Track B: NSFW Turn-by-Turn RP & Media Pipeline
- Preserves true **message-by-message roleplay** strictly inside the isolated NSFW lane, bridged via `E:\SillyTavern` (`st-cli` + `nanogpt-media-studio`) during Phases 1–3 and integrated natively into the unified UI in Phase 4.

---

### [TYPE: Top-Layer-UI-And-Telemetry] | Aliases: otaku ui, web gui, cost tracking, api keys, focus mode
> **1-Line Summary:** An Otaku-style editorial browser app unifying Focus Mode, Two-Pass Chapter Workbench, Story/Cast CRUD, Context Inspector, BYOK routing, and 4-level token/cost telemetry.

#### Core UI Surfaces
1. **Focus Mode Canvas + Story & Canon Manager:** One-key distraction-free Otaku-style editorial view (`Newsreader`/`Literata` serif prose) that hides DB drawers while drafting, plus fast story switching and CRUD drawers for Characters (`alive`/`dead`/`stub` + `flaw_bias` + journals), Factions, Public Lore, Secrets, Future Beats, and Snapshot Branches.
2. **Two-Pass Chapter Workbench & Mid-Scene Pivot UI:** Visual pipeline cards (`Intake -> Pass 1 Pushback -> Pivot/Edit -> Firewall & Draft -> Subtext Scalpel -> Blind Reader -> Snapshot & Commit`).
3. **Mode Bar & Handover Controls:** Toggle SFW Chapter Pipeline vs. NSFW Turn-by-Turn (bridged to ST in Phases 1–3, native in Phase 4) with 1-click **Pack Handover** and **Apply SFW Delta**.
4. **Providers, API Keys & Effort Matrix:** Configure **CLIProxy** (`http://127.0.0.1:8317/v1`), **NanoGPT** (`https://nano-gpt.com/api/v1`), or **any external BYOK OpenAI-compatible key** per role with Effort controls (`Low / Medium / High`).
5. **4-Level Token & Cost Ledger:** Live tracking **per run/chat**, **per chapter**, **per active story**, and **across all stories in the session**.
6. **Transparent Context Inspector:** Inspect exact auto-resolved slices, firewall strips, and active model/effort for every agent call.

---

### [TYPE: Ecosystem-And-Footprint-Reference] | Aliases: writingway 2, concordia, tinytroupe, langgraph, otaku, ram, cpu, size
> **1-Line Summary:** Verified API-mode capability, install size, RAM, and CPU footprint (no local VRAM required).

| Component | Role in Architecture | Install Size (Disk) | RAM Usage | CPU Usage |
| :--- | :--- | :--- | :--- | :--- |
| **LangGraph (MIT Core + SQLite Checkpoints)** | Multi-pass orchestration, Mid-Scene Pivot checkpoints, human triage pauses | ~30–60 MB | ~100–200 MB | Negligible |
| **FastAPI / Uvicorn + Vanilla ESM UI** | Local web app server, SSE streaming, Otaku-style editorial UI | ~25–45 MB | ~60–120 MB | Negligible |
| **SQLite + FTS5** *(Python stdlib)* | Hybrid `canon.db`, relational faction graph, keyword triggers, snapshots | 0 MB extra | <20 MB | Negligible |
| **Concordia + TinyTroupe Patterns** *(lightweight Python modules)* | Visibility-filtered Actor + GM isolation & 5-lens (`flaw_bias`) schemas | <1 MB *(skip PyTorch extras)* | <30 MB | Negligible |
| **Otaku (`otaku.sh`, AGPL-3.0)** *(installed)* | Reference app at `C:\Users\kazir\.local\bin\otaku.exe` (`otaku serve`) | **~74.3 MB** *(measured)* | ~100–250 MB | Low |
| **Writingway 2** *(optional comparison)* | Supports external OpenAI/OpenRouter APIs; single-author editor | ~100–300 MB *(API mode)* | ~200–400 MB | Low |

---

### [TYPE: Cheap-First-Model-Routing] | Aliases: cost optimization, effort tiers, routing
> **1-Line Summary:** Route ~85–90% of intake, character-advisor, scalpel, and audit volume to cheap medium-effort models, escalating only for peak prose or plot deadlocks.

- **Cheap / Medium Effort (~85–90% of volume):** `Intake Router`, Pass 1 & Pass 2 `Character/Faction Advisors`, `Subtext Scalpel`, `Blind Reader` (`reader.md`), backstage summaries, and context packing (`Neon - Medium` via CLIProxy or budget NanoGPT models).
- **Balanced / Medium Effort:** `Main Co-Author` trial runs and single-voice prose drafting (`Hydrogen - Medium`).
- **Escalation / High Effort (~5–10% of volume):** `Sonnet 5.5 - Medium` or `Hydrogen - High/xHigh` triggered only on plot bottlenecks or pivotal chapters.
- **NSFW Isolated Track:** Uncensored NanoGPT models + dual-stage image & video APIs.

---

### [TYPE: Implementation-Roadmap] | Aliases: phases, build plan, handover steps, build order
> **1-Line Summary:** Sequence SFW harness, hybrid `canon.db`, and Otaku UI first (Phases 1–3) while keeping `E:\SillyTavern` bridged for live NSFW & Media Studio until Phase 4.

- **Phase 1 — Hybrid `canon.db` + Pre-Chapter Snapshots + Intake Router + Cost Ledger:**
  - Build `novel_harness` core (`story_store.py` SQLite+FTS5+JSON + 1-line auto-stubs + snapshots, `intake_router.py` sorting current/future/lore, `provider_router.py` for CLIProxy/NanoGPT/BYOK, and `cost_ledger.py`).
- **Phase 2 — Two-Pass SFW Pipeline + 5th Lens + Firewall + Subtext Scalpel + Mid-Scene Pivot:**
  - Implement LangGraph (MIT) state graph: `Intake -> Pass 1 Trial -> 5-Lens Advisor-Only Cast -> Human Modify / Mid-Scene Pivot -> Pass 2 + Hidden-Motive Firewall -> Unified Prose Draft -> Subtext Scalpel + prose_lint.py -> Blind Reader (reader.md + optional 1–2 ch excerpts) -> Pre-Chapter Snapshot -> Exclusive Co-Author Commit`.
- **Phase 3 — Otaku-Style Editorial Web UI (`http://127.0.0.1:8010`):**
  - Build FastAPI + Vanilla ESM UI: Focus Mode toggle, Two-Pass Chapter & Pivot Workbench, Story/Cast/Faction/Snapshot Manager, Context Inspector, Per-Role Model/Effort Matrix, and 4-Level Cost Telemetry Strip.
- **Phase 4 — Native NSFW Turn-by-Turn Mode & Media Studio Integration:**
  - Keep `E:\SillyTavern` (`st-cli` + `nanogpt-media-studio`) bridged during Phases 1–3; port turn-by-turn NSFW RP, lean handover round-trips, and dual image/video studio natively into the unified UI in Phase 4.
