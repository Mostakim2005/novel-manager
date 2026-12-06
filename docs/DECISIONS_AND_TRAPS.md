# Architectural Decisions, Waivers & Landmines (`DECISIONS_AND_TRAPS.md`)
Non-obvious architectural choices and Windows/SillyTavern execution traps for the unified `novel-manager` engine and automation stack. *(1-line trap pointers live in root `AGENTS.md`.)*

## 1. Architectural Decisions & Pivot History

### Unified Repository (`novel-manager` + `st-cli`)
* **Decision Maker:** Human
* **Chosen:** Merge `st-cli` and SillyTavern automation assets directly into `novel-manager/sillytavern/`, eliminating dual-repo sync lag and unifying the writing engine with its execution harness.

### Zero-Middleman Direct Play Channel `[Scope: Legacy ST Phase A & Isolated NSFW Track]`
* **Decision Maker:** Human
* **Chosen:** During Phase A inside SillyTavern (and in Track B NSFW RP), the human speaks directly to the Scene Narrator without intermediate classifiers or rewriters; background agents handle lore search, clocks, compiling, and audits post-scene.
* **Harness Boundary:** Superseded for SFW Chapter Mode in the planned Agentic Novel Harness by the non-optional **Intake Router** (`docs/Agentic Novel Harness.md`), which buckets factual/future items into staging while still passing creative beats and dialogue verbatim.

### Scoped Detours `[Scope: Legacy ST Phase A]`
* **Decision Maker:** Human
* **Chosen:** Detour Strip sends only the last 6–8 messages or selected range plus a compact scene snapshot to specialized models (`prose` / `nsfw` tiers in `sillytavern/config-templates/model-tiers.json`), avoiding context burn.

### Model Tier Selection (Omit Opus 5.5 by Default)
* **Decision Maker:** Human
* **Chosen:** Resolve all concrete model IDs from `sillytavern/config-templates/model-tiers.json` (`workhorse`: `Hydrogen - Medium`, `prose`: `Sonnet 5.5 - Medium`, `librarian`: `Neon - Medium`), avoiding heavy Opus 5.5 quota burn in iterative roleplay.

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

### Anti-Bloat Firewall, Defect-Driven Subtext Scalpel & Rhythm Echo Check
* **Decision Maker:** Human
* **Chosen:** Enforce strict JSON Schema on Character/Faction Advisors so the Hidden-Motive Firewall strips `hidden_motive` fail-closed (passing only `surface_action`, `sample_dialogue`, `<pov_perceivable_facts>`, and `<world_constraints_do_not_reveal_in_thoughts>`), run a **defect-driven** Subtext Scalpel emitting a non-destructive inline diff (`0%` cut allowed—no forced `15–20%` deletion quota) paired with `scripts/prose_lint.py`, and optionally feed 1–2 recent locked chapter excerpts into `reader.md`.

### Mid-Scene Discovery Pivots, Focus Mode & `VACUUM INTO` Snapshots
* **Decision Maker:** Human
* **Chosen:** Wire `MITS` Mid-Scene Discovery Pivots (`Draft/Scalpel -> FreezePrefix -> Advisors`) with paragraph-anchor prefix freezing, presence filtering, and monotonic `run_id` cancellation; enforce an explicit ownership split (`chapters/*.md` Markdown-authoritative with SHA-256 edit detection; entities `canon.db`-authoritative); create snapshots exclusively via SQLite `VACUUM INTO` (never raw WAL file copies) plus content-addressed/Git chapter snapshots and automatic `pre-rollback` safety recovery; and keep `E:\SillyTavern` bridged for NSFW/Media during Phases 1–3 (`docs/Agentic Novel Harness.md`, `docs/Agentic Novel Harness Visual Guide.md`).

### Pure-Python `asyncio` State Machine (Over LangGraph)
* **Decision Maker:** Agent / Architecture Review
* **Chosen:** Implement the Phase 2 Two-Pass pipeline as a ~250-line pure-Python `asyncio` state machine persisted directly in `canon.db` tables (`chapter_runs`, `stage_outputs`, `advisor_feedback`, `pivot_points`) instead of pulling in LangGraph (~30–60 MB deps + opaque checkpoint blobs), matching the repository's zero-bloat stdlib ethos.

### Clean-Room `Otaku` (`otaku.sh`) AGPL-3.0 Boundary
* **Decision Maker:** Agent / Architecture Review
* **Chosen:** Treat the locally installed `otaku.sh` (`AGPL-3.0`) strictly as UI/UX layout inspiration; write all Phase 3 Vanilla ESM/CSS/JS clean-room from scratch so copyleft never taints `novel-manager`.

### Localhost Security, Offline Assets & UI Waivers
* **Decision Maker:** Agent / UIUX Review
* **Chosen:** Bind Phase 3 FastAPI strictly to `127.0.0.1:8010` with `Host`/`Origin` allowlisting + per-launch `X-Harness-Token`, server-side-only BYOK secrets, bundled local DOMPurify + `CSP: default-src 'self'`, and locally bundled fonts/SVG icons. *Intentional UI Waivers:* Focus Mode hides the 4-level Cost Telemetry Strip (surfacing only error/budget-cap toasts), and Media Lightbox Quick-Look (`U6.3`) is deferred until Phase 4 Media Studio.

---

## 2. Engineering Traps (Do Not Touch Without Reading)
*(1-line pointers live in root `AGENTS.md`.)*
- **SSRF in Web Lookup (`sillytavern/plugin/st-cli-bridge/routes/media.mjs :: registerMediaRoutes`):** `/media/web-lookup` must validate `http`/`https` schemes, reject private/loopback/link-local IPs via `ipaddress`, and manually re-validate redirects (`follow_redirects=False`).
- **Atomic UTF-8 No-BOM Writes (`sillytavern/st-cli/src/st_cli/disk.py :: atomic_write_json`, `sillytavern/plugin/st-cli-bridge/lib/config.mjs :: atomicWriteFileSync`):** Never write JSON/Markdown directly with unguarded `open(..., 'w')` or PowerShell 5.1 `Set-Content -Encoding utf8`; use atomic temp-file-then-rename without BOM.
- **Browser Extension XSS & Polling Races (`sillytavern/extension/nanogpt-media-studio/index.js :: stopVideoPolling`, `sillytavern/extension/novel-manager-st/index.js :: showProposalModal`):** Never interpolate untrusted URLs, chapter names, or model strings into `innerHTML`, and always clear/guard `setInterval` video polling on chat switch or timeout.

* **PowerShell UTF-8 BOM Corruption:** PowerShell 5.1 `Set-Content -Encoding utf8` injects a 3-byte BOM (`\uFEFF`) that crashes `JSON.parse()` in Node.js; always write JSON/MD/PS1 using UTF-8 without BOM.
* **Git Patch Line Ending Mismatch on Windows:** Patches generated with LF line endings can fail `git apply` under CRLF; use `git am --whitespace=fix` or `git apply --ignore-whitespace` when applying cross-platform patches.
* **SillyTavern CSRF & Session Jars:** Direct HTTP POST requests to `/api/` fail without CSRF cookies; `st-cli-bridge` executes in-process inside the server to bypass this safely.
* **Detached Process Lifecycle:** Never run SillyTavern or `cliproxyapi` inside agent-tracked background tasks or short-lived shells; launch detached via `Win32_Process`.
* **OAuth Callback Port Collisions:** Port `51121` is hardcoded for Antigravity OAuth callback; never spawn concurrent login listeners on the same port.
* **POV Head-Hopping:** Integer chapters must stay strictly inside one POV character's eyes; show others' minds through posture and action.
* **Read-Only Blueprint:** Any change to `story/example-story/` propagates to every future story; keep it read-only.
