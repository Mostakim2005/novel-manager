# Decisions and Traps

## [TYPE: Decision-Log] | Aliases: pivots, rationale
> **1-Line Summary:** Non-obvious architectural choices for the unified `novel-manager` engine and SillyTavern automation stack.

### [TYPE: Decision-Unified-Repo] | Aliases: merge, single repo
> **1-Line Summary:** Merged `st-cli` and SillyTavern automation assets directly into `novel-manager/sillytavern/`.

Previously `st-cli` lived in a sibling repository. Merging them into a single repo under `novel-manager` eliminates dual-repo synchronization lag and keeps the writing engine and its execution harness unified. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Zero-Middleman] | Aliases: direct channel, no filter
> **1-Line Summary:** Human speaks directly to Scene Narrator during Phase A without intermediate rewriters or filter agents.

Inserting classification or censorship gates between voice dictation and the LLM ruins creative momentum. Background agents handle menial, structural, or post-scene work (lore search, clocks, compiling, audits) without touching the live dialogue channel. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Scoped-Detours] | Aliases: token burn, selective routing
> **1-Line Summary:** Detour Strip sends only the last 6–8 messages or selected range to specialized models (Sonnet 5.5 / Groq 120B).

Dumping 30+ turns and full World Info into heavy models exhausts context and credits. The Scoped Detour packet builds a lean slice with a compact scene snapshot and appends the reply directly back into the primary chat. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-No-Opus-5-5] | Aliases: model selection, tier config
> **1-Line Summary:** Omit Opus 5.5 everywhere; use `claude-sonnet-5-5-medium` for Prose Boost and `gemini-3.8-flash-high` for Workhorse.

Opus 5.5 burns quota excessively and is unnecessarily heavy for iterative roleplay. Sonnet 5.5 provides superior prose nuance with fast turnaround, while Gemini 3.8 Flash handles daily scene volume with large context headroom. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Style-A-Unnumbered] | Aliases: naming convention, showrunner bible
> **1-Line Summary:** Use unnumbered Style A filenames (`session-status.md`, `premise-and-tone.md`, etc.).

Clear, semantic filenames are easier for speech-to-text dictation and avoid numeric prefix re-indexing when files are reorganized. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Two-Mode-Handover] | Aliases: sfw nsfw split, handover, token burn
> **1-Line Summary:** Replace mid-chat model switching with isolated `Tier-SFW` and `NanoGPT-NSFW` cards connected via lean handovers and SFW emotional-progression deltas.

Switching models mid-chat breaks prompt caching and forces paid uncensored APIs to re-read full novel context. Packing a ~450-word handover into `<story>-nsfw` and returning only an SFW canon/emotional delta keeps NanoGPT costs minimal, prevents SFW provider filter triggers, and keeps `arc*` + latest chapter summary as the only `constant: true` summaries in `novel_sync.py`. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Dual-Account-Isolation] | Aliases: multi-user, privacy, accounts
> **1-Line Summary:** Use SillyTavern multi-user accounts (`default-user` as `Novel` for co-authoring; `sfw-nsfw-novel` as `SFW & NSFW Novel` for isolated solo play) with passwordless local switching.

Separating ST `data/<handle>/` directories keeps private solo chats, cards, and media completely isolated from `Novel Manager` syncs and coding agents, while `CharacterLocks` and `WorldInfoLocks` manage SFW vs. NSFW switching inside each account. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Modular-Bridge-CSRF] | Aliases: audit patches, st-cli-bridge refactor
> **1-Line Summary:** Modularize st-cli-bridge routes and enforce CSRF cookie-jar in st-cli client.

Separating server plugin into modular route handlers (`routes/bridge.mjs`, `routes/novel.mjs`, `lib/llm.mjs`, `lib/config.mjs`) ensures cleaner path guards and isolation, while st-cli's `STHttpClient` manages session cookies and CSRF tokens automatically for direct API interaction. `[DECIDED BY: AGENT]`

### [TYPE: Decision-Chapter-TwoPass-SFW-Vs-Turn-NSFW] | Aliases: agentic novel harness, chapter pipeline, character agency, exclusive write gate
> **1-Line Summary:** Run SFW novel creation as a Two-Pass Chapter-Wise Multi-Agent loop with Co-Author-only write access, keeping turn-by-turn RP strictly for isolated NSFW mode.

In SFW storytelling, running multi-agent turns per chat message hurts pacing and burns tokens. Instead, the author supplies a chapter-level mixed dictation dump -> Intake Router separates canon facts from verbatim creative beats -> Pass 1 runs a chapter trial with read-only Character/Faction realism pushback -> Human + Co-Author modify -> Pass 2 locks final character dialogue/moves and prose -> Blind Reader audits chapters only (zero lore/secrets) -> only the Main Co-Author commits approved backstage updates to hybrid SQLite+Markdown storage. See `docs/Agentic Novel Harness.md`. `[DECIDED BY: HUMAN]`

### [TYPE: Decision-Hybrid-Structured-Storage] | Aliases: sqlite fts5, auto context injection, lore graph
> **1-Line Summary:** Back Markdown chapters and story bibles with a structured SQLite + FTS5 + JSON index for automatic visibility-filtered context injection.

Reading full Markdown files on every call wastes tokens and risks leaking hidden plots. Tagging structured lore/character/faction records with `visibility`, `status` (alive/dead/new), `faction_links`, and Lorebook-style keyword triggers lets the harness automatically inject relevant public, faction, and known-secret slices per agent without scanning entire files. `[DECIDED BY: HUMAN]`

## [TYPE: Engineering-Traps] | Aliases: landmines, gotchas
> **1-Line Summary:** Hard-won lessons and traps in local Windows execution and SillyTavern automation.

- **PowerShell UTF-8 BOM Corruption:** PowerShell 5.1 `Set-Content -Encoding utf8` injects a 3-byte byte order mark (`\uFEFF`) that silently crashes `JSON.parse()` in Node.js. Always write JSON using Python or Node.js native `utf-8`.
- **Git Patch Line Ending Mismatch on Windows:** Patches generated with LF line endings will fail `git apply` on Windows if CRLF conversion is enabled. Always use `git am --whitespace=fix` or `git apply --ignore-whitespace` when applying cross-platform patch sets.
- **SillyTavern CSRF & Session Jars:** Direct HTTP POST requests to SillyTavern's `/api/` endpoints fail without the CSRF token cookie. The native plugin bridge (`st-cli-bridge`) bypasses this cleanly by executing in-process inside the server.
- **Detached Process Lifecycle:** Do not run SillyTavern or `cliproxyapi` inside agent-tracked background tasks or short-lived shells, which terminate child processes on session exit. Launch them detached via `Win32_Process`.
- **OAuth Callback Port Collisions:** Port 51121 is hardcoded in the Antigravity OAuth callback. Never spawn concurrent login listeners on the same port.
- **Head-hopping:** A scene must stay inside one POV character's eyes. Show others' minds through posture and action.
- **Editing the blueprint:** Any change to `story/example-story/` propagates to every future story; keep it read-only.
