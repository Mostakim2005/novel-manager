# Agentic Novel Harness — Architecture, Proposal & Handover

> **Purpose:** Complete blueprint and session handover for evolving `Novel Manager` into a unified, offline-first, browser-based **Agentic Novel & Roleplay Harness** combining a clean-room editorial UI inspired by `otaku.sh`, hybrid structured-plus-Markdown canon storage, `CLIProxy` / `NanoGPT` / BYOK model routing, a **Two-Pass Chapter-Wise SFW Multi-Agent Pipeline** (with Mid-Scene Discovery Pivots from prose/scalpel back through `FreezePrefix`, JSON-Schema Hidden-Motive Firewall, Defect-Driven Subtext Scalpel Diff, and `VACUUM INTO` Pre-Chapter Snapshots), and an **Isolated Turn-by-Turn NSFW + Media Studio Track**.

---

### Handover Executive Summary
Unify raw mixed-inspiration routing, a Two-Pass Chapter-Wise SFW multi-agent loop with strict anti-bloat & advisor-only guardrails, hybrid auto-resolving storage, localhost security boundaries, editorial UI ergonomics, and full token/cost telemetry while keeping existing craft guides intact.

#### Core Creative & Engineering Intent (Separated From Execution)
1. **Preserve Core Writing Craft Untouched:**
   - `writing-guides/`, `prose-examples/`, `reader.md`, and `scripts/prose_lint.py` remain the literary backbone—never diluted by generic agent boilerplate.
2. **Mixed-Inspiration Intake Filtering & Routing (Non-Optional in SFW Harness):**
   - Inspirations arrive unpredictably: a single voice prompt may mix ideas for the *current chapter*, a *future chapter*, *public lore*, *secret plots*, *factions*, *characters*, *story beats*, and *dialogue*.
   - The **Intake Router** classifies factual/future items into an `intake_staging` triage queue (with approve/reclassify/drop controls before `canon.db` commit) while passing scene beats, dialogue, and creative intent **verbatim** to the Main Co-Author—zero robotic censoring, and **zero upfront full-database prep** (auto-generating lightweight 1-line stubs with `aliases[]` for newly mentioned minor names).
   - *(Scope note: Legacy SillyTavern Phase A direct play and Track B NSFW RP retain the zero-middleman channel; SFW Chapter Harness routes through Intake with verbatim creative-beat passthrough.)*
3. **SFW Mode = Chapter-Wise Co-Authoring + Mid-Scene Discovery Pivot (`MITS`):**
   - Serious novels run chapter-wise via a **Two-Pass Loop** (Trial Run + Parallel Character/Faction Pushback → Human + Co-Author Modification → Delta-Scoped Pass 2 Actor Commitments → Unified Co-Author Prose Draft → Defect-Driven Subtext Scalpel Diff → Blind Reader Audit → `VACUUM INTO` Pre-Chapter Snapshot + Exclusive Canon Write).
   - **Mid-Scene Discovery Pivot (`MITS`):** Whenever a scene sparks in an unexpected direction mid-chapter during `Draft` or `Scalpel`, the author clicks **Pivot From Here** in the prose gutter to enter `FreezePrefix`, locking `frozen_prose_prefix` up to that paragraph anchor and re-polling participating Character/Faction advisors (filtered strictly by scene-presence tags) *from that midpoint forward* under a new monotonic `run_id` and cancellation token.
4. **Advisor-Only Cast & Mandatory 5th Lens (`Flaw Bias & Blind Spots`):**
   - Character & Faction Agents **NEVER write final chapter prose** and **NEVER edit canon files directly**. They act strictly as in-character advisors—reasoning through **Five Mandatory Lenses** (*Logical, Psychological, Historical, Literary, and Flaw Bias & Blind Spots*)—returning strict JSON Schema advisor payloads (`hidden_motive`, `surface_action`, `sample_dialogue`, `lenses`).
   - **Only ONE unified Main Co-Author voice** writes the finished chapter prose and commits human-approved updates to characters, factions, plots, and lore.
5. **Anti-Explanatory-Bloat Architecture & Author-Voice Protection:**
   - Multi-pass advisor outputs pass through a **Hidden-Motive Firewall** enforcing schema validation (fail-closed retry on malformed output; zero regex/raw-text fallback) so the Prose Drafter receives only `surface_action` and `sample_dialogue` plus explicit `<pov_perceivable_facts>` vs. `<world_constraints_do_not_reveal_in_thoughts>` partitions.
   - A **Defect-Driven Subtext & Bloat Scalpel** targets only explicit motive restatements, filter words (*noticed/felt/realized*), and redundant summaries (`0%` cut allowed on tight prose—no forced deletion quota) and emits a **non-destructive inline Accept/Reject diff** paired with in-process `scripts/prose_lint.py` before `reader.md` checks clarity.
6. **NSFW Mode = Isolated Turn-by-Turn RP + Media Studio:**
   - Separate message-by-message uncensored RP track (`NanoGPT` / custom keys) + Scene-to-Image-to-Video studio, kept bridged via `E:\SillyTavern` during Phases 1–3 and integrated natively in Phase 4 with strict `track` (`sfw` vs. `nsfw`) telemetry/log partitioning.
7. **License & Clean-Room Pragmatism:**
   - The owner confirmed licensing is flexible and secondary to intent. UI ergonomics are inspired by `otaku.sh` (`AGPL-3.0`), but all Vanilla ESM/CSS/JS must be written clean-room from scratch so copyleft does not taint the repository.

---

### Hybrid Structured Storage
Back Markdown chapters with a structured SQLite + FTS5 + JSON index featuring visibility walls, ownership-split Markdown sync, relational faction links, Just-in-Time 1-line stubs with alias merge, and `VACUUM INTO` Pre-Chapter Branching Snapshots.

#### Storage Architecture (`story/<story-name>/`)
1. **Structured Canon Store (`canon.db` SQLite + FTS5 + `PRAGMA user_version` migrations, round-trip `canon.json`):**
   Every entity is stored as a typed record (`character`, `faction`, `public_lore`, `secret_plot`, `future_beat`, `location`, `plot_thread`, `chapter_summary`, `character_journal`) with:
   - `status`: `alive` | `dead` | `missing` | `retired` | `stub` (supports Just-in-Time 1-line stubs for minor NPCs—promoted to full agents only if they recur).
   - `aliases[]` & `merge_entities(source_id, target_id)`: Prevents duplicate split entities when dictation varies between *"Lord Vane"* and *"Vane"*.
   - `visibility`: `public` | `faction:<id>` | `private:<char_id>` | `gm_secret`.
   - `flaw_bias` & `blind_spots`: Mandatory 5th-lens data for Character/Faction agents (Concordia/TinyTroupe-style persona schema).
   - `faction_links` & `relations`: Relational auto-graph pulling linked faction rules and rivalries automatically when a character is loaded.
   - `keywords` / `triggers`: SillyTavern Lorebook-style matching ranked by BM25/priority under explicit FTS5 token budgets so minor lore never crowds out active scene beats.
2. **Automatic Context Compiler (Per Agent Role):**
   - **Character / Faction Agents (Read-Only Advisors):** Auto-receive shared static context first (`public` matched lore + Pass 1 chapter trial) for provider prompt caching, followed by their own sheet, `flaw_bias`, private journal, linked `faction:<id>` info, and secrets explicitly `known_by` them. Zero access to unknown `gm_secret` items.
   - **Prose Drafter (Main Co-Author):** Receives active beats, verbatim user intent, `surface_action` + `sample_dialogue` (**`hidden_motive` stripped by schema-validated firewall**), `<pov_perceivable_facts>` partitioned cleanly from `<world_constraints_do_not_reveal_in_thoughts>`, summaries, and `prose-examples/`.
   - **Blind Reader Agent (`reader.md`):** Receives **ONLY** locked `Arc Summaries` + recent locked `Chapter Summaries` + optionally the **last 1–2 locked chapter prose excerpts** (for rhythm/tonal echo checks) + `Current Chapter Draft`—**zero** `canon.db`, sheets, or secrets.
3. **Atomic `VACUUM INTO` Pre-Chapter Snapshots & Branching:**
   - Before every Backstage Canon Lock, the harness snapshots `canon.db` via SQLite's native `VACUUM INTO 'snapshots/pre-chXX/canon.db'` (or `sqlite3.Connection.backup()`—never raw file copying under WAL mode) and snapshots `chapters/` via content-addressed blobs/hardlinks or Git tags instead of $O(N^2)$ directory copies.
   - Supports named alternate branches, `snapshot diff`, retention pruning, and an automatic `pre-rollback-<timestamp>` safety snapshot before restoring an older branch.
4. **Explicit Ownership Split & Markdown Sync:**
   - `chapters/chXX.md` and `chapters/chXX.5-interlude-*.md` are **Markdown-authoritative** (hashed with SHA-256 on read/write; external Obsidian/Git edits trigger a merge prompt before any overwrite).
   - Entity records (`characters/`, `factions/`, lore, secrets) are **`canon.db`-authoritative** with generated Markdown mirrors carrying `sync_hash` and `read_only_mirror: true` frontmatter (plus an explicit `Import External Markdown Changes` diff action).
   - All disk writes use atomic temp-file-then-rename (`os.replace`) in **UTF-8 without BOM**, plus a Phase 1 `story-import` migrator for Story Engine 4.0 Showrunner folders and validated `canon.json` import.

---

### Two Track Middle Brain
Mixed-inspiration Intake Router feeding a pure-Python `asyncio` Two-Pass SFW Chapter Pipeline (with `MITS` `FreezePrefix` pivot, schema-enforced Hidden-Motive Firewall, and defect-driven Subtext Scalpel diff) alongside an isolated NSFW Turn-by-Turn track.

```mermaid
flowchart TD
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff

    In(["User Dictation: Mixed Ideas Across Chapters, Lore & Dialogue"]):::startNode -->|"raw input"| Intake["Intake Router -> Staging Triage + Auto 1-Line Stubs"]:::processNode

    Intake -->|"Track A: SFW Chapter Pipeline (beats verbatim)"| P1["Pass 1: Main Co-Author builds Chapter Trial"]:::processNode
    P1 -->|"static-prefix slices + 5th Lens Flaw Bias"| Fan["Advisor-Only Cast & Faction Agents (JSON Schema Only)"]:::trapNode
    Fan -.->|"realism pushback & sample moves"| Mod{"Human + Co-Author Modify (Diff Triage)"}:::gateNode
    Mod -->|"delta-scoped actors (or 1-click Skip Pass 2)"| P2["Pass 2: Commitments -> Schema Hidden-Motive Firewall"]:::processNode
    P2 -->|"surface_action + POV-partitioned facts"| Draft["Unified Main Co-Author writes Chapter Prose"]:::processNode
    Draft -.->|"Mid-Scene Pivot (MITS)"| Freeze["FreezePrefix: Lock Prose Anchor + Presence Filter + New run_id"]:::gateNode
    Draft -->|"defect-driven diff + prose_lint.py"| Scalpel["Subtext & Bloat Scalpel (Inline Accept/Reject Diff)"]:::processNode
    Scalpel -.->|"Mid-Scene Pivot (MITS)"| Freeze
    Freeze -->|"re-poll advisors from midpoint forward"| Fan
    Scalpel -->|"Arc/Ch Summaries + Optional 1-2 Ch Excerpts + Draft"| Reader["Blind Reader Audit (reader.md — Zero Secrets)"]:::trapNode
    Reader -.->|"flags pacing, echoes, plot holes"| Fix{"Human + Co-Author Fix Prose Directly"}:::gateNode
    Fix -->|"VACUUM INTO Snapshot + Canon Diff"| Lock[("Exclusive Co-Author Canon Commit (canon.db + Markdown)")]:::outputNode

    Intake -.->|"Track B: NSFW Turn-by-Turn"| HO["Pack ~450-word SFW-to-NSFW Handover (ST Bridge Ph1-3)"]:::startNode
    HO -->|"isolated session"| RP["Turn-by-Turn Uncensored RP (NanoGPT)"]:::processNode
    RP -.->|"optional visual flow"| Media["Media Studio: Draft Image -> i2i -> Video"]:::processNode
    RP -.->|"returns SFW delta only"| Lock

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = User Entry / Trigger / Handover"]):::startNode
        L2["Teal = Processing, Prose & Defect Scalpel"]:::processNode
        L3{"Amber = Human Decisions, FreezePrefix & Diff Gates"}:::gateNode
        L4["Red = Blind Isolation, Schema Firewall & Advisor-Only Locks"]:::trapNode
        L5[("Green = VACUUM INTO Snapshots & Exclusive Canon Commit")]:::outputNode
    end
```

#### Track A: SFW Chapter-Wise Pipeline (Steps 1–8)
1. **Mixed Intake, Triage & Auto-Stubbing (`Intake Router`):** Routes facts (`current chapter`, `future chapter`, `public lore`, `secret plot`, `faction`, `character`) into `intake_staging` (approve/reclassify/drop before DB write) while auto-creating 1-line stubs (`aliases[]` supported) for minor names and passing beats/dialogue verbatim.
2. **Pass 1 — Trial Run & Advisor-Only Pushback:** Active Character/Faction agents evaluate the trial using all **Five Lenses (including Flaw Bias & Blind Spots)** under a static-prefix cache-friendly prompt and return strict JSON Schema pushback (`hidden_motive`, `surface_action`, `sample_dialogue`, `lenses`).
3. **Human + Co-Author Modification:** Refine the plan using collapsible 5-Lens advisor cards (`Adopt / Dismiss / Edit`).
4. **Delta-Scoped Pass 2 & Schema Hidden-Motive Firewall:** Re-poll *only* characters/factions affected by Step 3 edits (with a 1-click **Lock Pass 1 Commitments / Skip Pass 2** fast-path). The firewall validates JSON Schema (failing closed on malformed text) and strips `hidden_motive`, passing `surface_action`, `sample_dialogue`, `<pov_perceivable_facts>`, and `<world_constraints_do_not_reveal_in_thoughts>` to the unified Main Co-Author.
5. **Single-Voice Prose Drafting & `MITS` `FreezePrefix`:** Only the Main Co-Author drafts `chapters/chXX.md` / `.5`. At any point during drafting or Scalpel review, clicking **Pivot From Here** enters `FreezePrefix`, locking `frozen_prose_prefix` up to that paragraph anchor, cancelling in-flight tasks via monotonic `run_id` / `AbortController`, and re-polling scene-present advisors from that midpoint forward.
6. **Defect-Driven Subtext Scalpel + `prose_lint.py`:** Flags only explicit motive restatements, filter words, and redundant summaries (`0%` cut allowed—never a forced `15–20%` quota) as a non-destructive inline diff paired with in-process `scripts/prose_lint.py`.
7. **Blind Reader Audit (`reader.md`):** Receives Arc Summaries + recent Chapter Summaries + optional last 1–2 locked chapter excerpts + Current Draft (zero secrets) to catch plot holes, continuity breaks, and tonal echoes; Human + Co-Author fix prose directly.
8. **`VACUUM INTO` Snapshot & Exclusive Canon Commit:** Saves a WAL-safe `VACUUM INTO` DB snapshot + content-addressed/Git chapter snapshot before the Main Co-Author commits human-approved updates via the Canon Diff Sheet.

#### Track B: NSFW Turn-by-Turn RP & Media Pipeline
- Preserves true **message-by-message roleplay** strictly inside the isolated NSFW lane, bridged via `E:\SillyTavern` (`st-cli` + `nanogpt-media-studio`) during Phases 1–3 and integrated natively into the unified UI in Phase 4 (with Phase 4 Lightbox Quick-Look and payload-redacted telemetry).

---

### Localhost Security & Privacy Contracts
Hardened single-user local control plane (`127.0.0.1:8010`) with zero external runtime dependencies and strict cross-track isolation.

- **Control-Plane Auth & Origin Boundary:** Bind strictly to `127.0.0.1`, enforce `Host` + `Origin` allowlisting (`http://127.0.0.1:8010`, `http://localhost:8010`), and require a per-launch random `X-Harness-Token` (`HttpOnly; SameSite=Strict` cookie or shell-injected token) on all `POST`/`PUT`/`DELETE` and LLM-invocation endpoints.
- **Secret Hygiene:** Store BYOK keys exclusively server-side (Windows DPAPI / `keyring` or gitignored `.secrets.json` outside `story/`). Return masked previews (`sk-...1234` + `configured: true`) to the UI and strip all secrets from `canon.json`, settings exports, and diagnostic bundles.
- **XSS, CSP & Path Jailing:** Bundle DOMPurify locally for all rendered Markdown/scraped output alongside `Content-Security-Policy: default-src 'self'`, and resolve every story/snapshot path with `Path.resolve().is_relative_to(STORIES_ROOT)` before file I/O.
- **Offline-First Assets & NSFW Log Partitioning:** Bundle `Newsreader` / `Literata` `.woff2` fonts and `currentColor` SVG icons locally (zero CDN requests). Partition `cost_ledger.py` and Context Inspector logs by `track` (`sfw` vs. `nsfw`) with a cost-only (zero-payload) option for NSFW runs, and enforce explicit connect/read timeouts + bounded `429`/`5xx` backoff.

---

### Top Layer UI, Ergonomics & Telemetry
A clean-room Otaku-style editorial browser app unifying Focus Mode, inline Mid-Scene Pivot, reusable Diff Sheets, Story/Cast CRUD, Context Inspector, BYOK routing, and 4-level token/cost telemetry.

#### Core UI Surfaces & Ergonomic Contracts (`U1`–`U10`)
1. **Editorial Canvas, Focus Mode & Semantic Tokens:**
   - Warm Paper Light + Low-Glare Dark themes via `:root` semantic CSS tokens (`>= 4.5:1` text, `>= 3:1` controls), `60–72ch` serif reading measure (`1.7` line-height), `< 1024px` slide-over responsive drawers, explicit z-index ladder (`base:0 -> sticky:10 -> drawer:20 -> floating:30 -> popover:40 -> modal/diff:50 -> toast:60`), and `prefers-reduced-motion` support.
   - 1-key **Focus Mode** hides DB drawers, Context Inspector, and the Cost Telemetry Strip (surfacing only non-blocking error or budget-cap toasts).
2. **Inline `MITS` Pivot & Collapsible 5-Lens Workbench:**
   - Paragraph gutter / selection floating toolbar (`Pivot From Here`, `Lint Selection`, `View Entity Card`) pins a visual divider (`── Frozen Prefix | Re-Polling Advisors Below ──`) in-canvas instead of forcing a form detour.
   - Parallel Advisor Pushback renders as compact cards (`Surface Action` + `Flaw Bias` highlight + `Accept / Dismiss / Edit`) with an expandable accordion for the remaining 4 lenses, streaming progress chips (`3/6 Advisors Done`), and **Cancel Run / Retry Failed Agent**.
3. **Reusable Diff & Triage Sheet (`Plan -> Preview -> Commit`):**
   - One shared diff modal handles **Intake Staging Triage**, **Defect-Driven Subtext Scalpel**, and **Exclusive Canon Commit** (plus themed Confirmation dialogs for Snapshot Rollback and Delete—never native `confirm()`).
4. **Unified Action Registry, Navigation & Tab Guards:**
   - `Ctrl+K` Command Palette, `?` shortcut cheat-sheet, fuzzy quick-picker for stories/chapters/cast/lore, Comfortable/Compact density toggle, `aria-live="polite"` stage milestones, `>= 44x44 px` hit targets, `BroadcastChannel` + server ETag multi-tab write guard, `beforeunload` dirty guard, and hash/path deep-links (`/story/:slug/ch/:id?stage=draft&focus=1`).
5. **Grouped Settings, First-Run Onboarding & 4-Level Telemetry:**
   - Grouped Settings (`Providers & Keys`, `Routing & Effort`, `Canvas & Typography`, `Storage & Snapshots`, `Danger Zone`) with secret-free JSON config export/import and reset-to-defaults; zero-state onboarding for CLIProxy/NanoGPT check + Story Engine 4.0 import.
   - Clickable **Provider Health Pill** (`CLIProxy ●`, `NanoGPT ●`, `ST Bridge ●`) and **4-Level Cost Pill** (per run/chat, chapter, story, session) using `stream_options: {"include_usage": true}` for exact accounting.

---

### Ecosystem And Footprint Reference
Verified API-mode capability, install size, RAM, and CPU footprint (no local VRAM required).

| Component | Role in Architecture | Install Size (Disk) | RAM Usage | CPU Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Pure-Python `asyncio` State Machine + SQLite** *(Recommended)* | Explicit `canon.db` tables (`chapter_runs`, `stage_outputs`, `advisor_feedback`, `pivot_points`), `MITS` `FreezePrefix` branching, SSE streaming | **0 MB extra** *(stdlib)* | Negligible | Negligible |
| **FastAPI / Uvicorn + Clean-Room Vanilla ESM UI** | Local web app server (`127.0.0.1:8010`), auth/CSP middleware, SSE streaming, editorial UI | ~25–45 MB | ~60–120 MB | Negligible |
| **SQLite + FTS5** *(Python stdlib)* | Hybrid `canon.db`, relational faction graph, BM25-capped triggers, `VACUUM INTO` snapshots | 0 MB extra | <20 MB | Negligible |
| **Concordia + TinyTroupe Patterns** *(lightweight Python modules)* | Visibility-filtered Actor + GM isolation & JSON-Schema 5-lens (`flaw_bias`) personas | <1 MB *(skip PyTorch extras)* | <30 MB | Negligible |
| **Otaku (`otaku.sh`, AGPL-3.0)** *(clean-room reference only)* | Installed reference app at `C:\Users\kazir\.local\bin\otaku.exe`; ergonomics inspiration only (zero copied AGPL code) | ~74.3 MB *(external)* | ~100–250 MB | Low |
| **Writingway 2** *(optional comparison)* | External API reference; single-author editor | ~100–300 MB | ~200–400 MB | Low |

---

### Cheap First Model Routing
Route ~85–90% of intake, character-advisor, scalpel, and audit volume to cheap medium-effort models, escalating only for peak prose or plot deadlocks. Concrete model IDs are resolved dynamically from `sillytavern/config-templates/model-tiers.json`.

- **Cheap / Medium Effort (~85–90% of volume):** `Intake Router`, Pass 1 & Delta Pass 2 `Character/Faction Advisors`, `Defect-Driven Subtext Scalpel`, `Blind Reader` (`reader.md`), backstage summaries, and context packing (`librarian` tier via CLIProxy or budget NanoGPT models).
- **Balanced / Medium Effort:** `Main Co-Author` trial runs and single-voice prose drafting (`workhorse` tier).
- **Escalation / High Effort (~5–10% of volume):** `prose` tier or high-effort reasoning triggered only on plot bottlenecks or pivotal chapters.
- **NSFW Isolated Track:** `nsfw` tier uncensored NanoGPT models + dual-stage image & video APIs.

---

### Implementation Roadmap
Sequence SFW harness, hybrid `canon.db`, security contracts, headless CLI, and clean-room editorial UI first (Phases 1–3) while keeping `E:\SillyTavern` bridged for live NSFW & Media Studio until Phase 4.

- **Phase 1 — Hardened Hybrid `canon.db` + `VACUUM INTO` Snapshots + Intake Triage + Cost Ledger:**
  - Build `novel_harness` core (`story_store.py` SQLite+FTS5+`PRAGMA user_version`+`VACUUM INTO` snapshots+`aliases[]`/`merge_entities`+SHA-256 Markdown conflict detection+`story-import`, `intake_router.py` with `intake_staging` triage, `provider_router.py` with timeouts/backoff/`include_usage`, server-side secret store, and track-partitioned `cost_ledger.py`).
- **Phase 2 — Pure-Python `asyncio` Two-Pass Pipeline + Schema Firewall + `MITS` `FreezePrefix` + Headless CLI:**
  - Implement pure-Python `asyncio` pipeline in `canon.db` (`Intake -> Pass 1 -> Collapsible 5-Lens Advisors -> Delta Pass 2 / Skip -> Schema Hidden-Motive Firewall -> Unified Prose Draft -> Defect-Driven Scalpel Diff + prose_lint.py -> Blind Reader -> VACUUM INTO Snapshot -> Exclusive Commit`) plus `FreezePrefix` `MITS` pivot with `run_id` cancellation.
  - Ship `novel-harness` CLI (`intake --dry-run --json`, `context-inspect --json`, `snapshot create/list/diff/restore --dry-run`, `doctor --json`, `serve --open`) over the same service layer.
- **Phase 3 — Clean-Room Editorial Web UI (`http://127.0.0.1:8010`):**
  - Build FastAPI (`Host`/`Origin`/`X-Harness-Token`/CSP/path-jailing) + bundled Vanilla ESM UI: local fonts/icons/DOMPurify, Warm Paper Light & Dark WCAG AA themes, Focus Mode (auto-hiding cost strip), inline `Pivot From Here` divider, reusable Diff & Triage Sheet, `Ctrl+K` Command Palette, `?` cheat-sheet, fuzzy quick-picker, `BroadcastChannel` + `beforeunload` guards, and grouped Settings + onboarding.
- **Phase 4 — Native NSFW Turn-by-Turn Mode & Media Studio Integration:**
  - Keep `E:\SillyTavern` (`st-cli` + `nanogpt-media-studio`) bridged during Phases 1–3; port turn-by-turn NSFW RP, lean handover round-trips, Media Lightbox Quick-Look (`Esc` + scroll lock), and dual image/video studio natively into the unified UI in Phase 4.
