# Architectural Decisions, Waivers & Landmines (`DECISIONS_AND_TRAPS.md`)
Non-obvious architectural choices and Windows/SillyTavern execution traps for the unified `novel-manager` engine and automation stack. *(1-line trap pointers live in root `AGENTS.md`.)*

## 1. Architectural Decisions & Pivot History

### Unified Repository (`novel-manager` + `st-cli`)
* **Decision Maker:** Human
* **Chosen:** Merge `st-cli` and SillyTavern automation assets directly into `novel-manager/sillytavern/`, eliminating dual-repo sync lag and unifying the writing engine with its execution harness.

### Zero-Middleman Direct Play Channel
* **Decision Maker:** Human
* **Chosen:** During Phase A, the human speaks directly to the Scene Narrator without intermediate classifiers or rewriters; background agents handle lore search, clocks, compiling, and audits post-scene.

### Scoped Detours
* **Decision Maker:** Human
* **Chosen:** Detour Strip sends only the last 6–8 messages or selected range plus a compact scene snapshot to specialized models (Sonnet 5.5 / Groq 120B), avoiding context burn.

### Model Tier Selection (Omit Opus 5.5 by Default)
* **Decision Maker:** Human
* **Chosen:** Default Prose Boost to `claude-sonnet-5-5-medium` and Workhorse to `gemini-3.8-flash-high` / `Hydrogen - Medium`, avoiding heavy Opus 5.5 quota burn in iterative roleplay.

### Unnumbered Style A Filenames
* **Decision Maker:** Human
* **Chosen:** Use unnumbered semantic filenames (`session-status.md`, `premise-and-tone.md`, `public-world-lore.md`, etc.) for voice-dictation clarity and reorganization without re-indexing.

### Two-Mode SFW/NSFW Handover
* **Decision Maker:** Human
* **Chosen:** Replace mid-chat model switching with isolated `Tier-SFW` and `NanoGPT-NSFW` cards connected via ~450-word handovers and SFW emotional-progression deltas, keeping `arc*` + latest chapter summary as the only `constant: true` summaries in `novel_sync.py`.

### Dual-Account Isolation in SillyTavern
* **Decision Maker:** Human
* **Chosen:** Separate SillyTavern `data/<handle>/` directories (`default-user` as `Novel` for co-authoring; `sfw-nsfw-novel` as `SFW & NSFW Novel` for isolated solo play) with `CharacterLocks` and `WorldInfoLocks`.

### Modular `st-cli-bridge` & CSRF Cookie Jar
* **Decision Maker:** Agent
* **Chosen:** Modularize `st-cli-bridge` routes (`routes/bridge.mjs`, `routes/novel.mjs`, `routes/media.mjs`, `lib/llm.mjs`, `lib/config.mjs`) with clean path guards, and handle session cookies/CSRF tokens in `STHttpClient`.

### Two-Pass Chapter-Wise SFW vs. Turn-by-Turn NSFW
* **Decision Maker:** Human
* **Chosen:** Run SFW novel creation as a Two-Pass Chapter-Wise Multi-Agent loop with Co-Author-only write authority (Intake Router -> Pass 1 advisor pushback -> Human + Co-Author edit -> Pass 2 prose lock -> Blind Reader -> Main Co-Author commit), keeping turn-by-turn RP strictly for isolated NSFW mode (`docs/Agentic Novel Harness.md`).

### Hybrid SQLite + FTS5 Structured Storage
* **Decision Maker:** Human
* **Chosen:** Back Markdown chapters and story bibles with SQLite + FTS5 + JSON (`visibility`, `status`, `faction_links`, keyword triggers) for automatic visibility-filtered context injection without scanning entire files.

### Five Lenses & Advisor-Only Cast
* **Decision Maker:** Human
* **Chosen:** Make **Flaw Bias & Blind Spots** a mandatory 5th Lens and restrict Character/Faction Agents strictly to read-only advisors so one Main Co-Author voice writes all prose.

### Anti-Bloat Firewall, Subtext Scalpel & Rhythm Echo Check
* **Decision Maker:** Human
* **Chosen:** Strip hidden motives at a Hidden-Motive Firewall (`SURFACE_ACTION_AND_SPEECH` only to the Prose Drafter), run a ~15–20% Subtext & Bloat Scalpel before `reader.md`, and optionally feed 1–2 recent locked chapter excerpts into `reader.md`.

### Mid-Scene Discovery Pivots, Focus Mode & Canon Snapshots
* **Decision Maker:** Human
* **Chosen:** Support Mid-Scene Discovery Pivots (`MITS`), Focus Mode with auto 1-line minor-NPC stubs, and immutable pre-chapter snapshots (`canon.db` + `chapters/`) while keeping `E:\SillyTavern` bridged for NSFW/Media during Phases 1–3 (`docs/Agentic Novel Harness.md`, `docs/Agentic Novel Harness Visual Guide.md`).

---

## 2. Engineering Traps (Do Not Touch Without Reading)

* **PowerShell UTF-8 BOM Corruption:** PowerShell 5.1 `Set-Content -Encoding utf8` injects a 3-byte BOM (`\uFEFF`) that crashes `JSON.parse()` in Node.js; always write JSON/MD/PS1 using UTF-8 without BOM.
* **Git Patch Line Ending Mismatch on Windows:** Patches generated with LF line endings can fail `git apply` under CRLF; use `git am --whitespace=fix` or `git apply --ignore-whitespace` when applying cross-platform patches.
* **SillyTavern CSRF & Session Jars:** Direct HTTP POST requests to `/api/` fail without CSRF cookies; `st-cli-bridge` executes in-process inside the server to bypass this safely.
* **Detached Process Lifecycle:** Never run SillyTavern or `cliproxyapi` inside agent-tracked background tasks or short-lived shells; launch detached via `Win32_Process`.
* **OAuth Callback Port Collisions:** Port `51121` is hardcoded for Antigravity OAuth callback; never spawn concurrent login listeners on the same port.
* **POV Head-Hopping:** Integer chapters must stay strictly inside one POV character's eyes; show others' minds through posture and action.
* **Read-Only Blueprint:** Any change to `story/example-story/` propagates to every future story; keep it read-only.
