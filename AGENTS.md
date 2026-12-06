# Project Operating Instructions (`AGENTS.md`)
> **Scope:** Repo-specific facts only (inherits universal workflow from global `AGENTS.md` — never duplicate it here).

## 1. Run & Recover (Quickstart for Humans & Low-Quota Models)
* **SillyTavern Bridge / Play Host:** `http://127.0.0.1:8005` (`E:\SillyTavern`; sync extensions/plugin with `.\sillytavern\sync-to-st.ps1 -StRoot "E:\SillyTavern"`)
* **Backup Before Config Mutations:** `st-cli backup create --json`
* **Run `st-cli` Unit Tests:** `python -m unittest discover -s sillytavern/st-cli/tests -v`
* **Run `st-cli-bridge` Security Tests:** `node --test sillytavern/plugin/st-cli-bridge/test/bridge_security.test.mjs`
* **Prose Copy-Edit Lint:** `python scripts/prose_lint.py <chapter-file> --fix`
* **If Broken:** Run `python -m unittest discover -s sillytavern/st-cli/tests -v` and `python scripts/validate-repo.py`; check Section 5 traps and `docs/DECISIONS_AND_TRAPS.md` before changing code.

## 2. Repository Identity & Stack
* **Project Name:** Novel Manager (`novel-manager`)
* **Verification Mode:** `[GitHub-First (Remote Configured)]` — `https://github.com/Mostakim2005/novel-manager`, authoritative runner `.github/workflows/ci.yml`
* **Runtime / Language:** Python 3.11+ (`st-cli`, `scripts/prose_lint.py`) + Node.js 20+ ES Modules & Browser JS (`sillytavern/plugin/st-cli-bridge`, `sillytavern/extension/`)
* **Framework / Host:** Story-agnostic collaborative writing engine (`writing-guides/`, `story/example-story/`) + SillyTavern server plugin & frontend extensions
* **Target OS / Build Output:** Windows 10/11 + SillyTavern (`E:\SillyTavern`) automation stack
* **Shared Libraries & Local Ports:** SillyTavern UI/API on `127.0.0.1:8005`; Antigravity OAuth callback on `:51121`
* **Integrates With:** `E:\SillyTavern`, `CLIProxyAPI` (`127.0.0.1:8317`), and NanoGPT uncensored text/image/video endpoints

## 3. Verification & Build Commands
* **Node Syntax Check:** `node --check` across `sillytavern/plugin/st-cli-bridge/**/*.mjs` and `sillytavern/extension/**/*.js`
* **Unit Tests:** `python -m unittest discover -s sillytavern/st-cli/tests -v` and `node --test sillytavern/plugin/st-cli-bridge/test/bridge_security.test.mjs`
* **Prose Lint:** `python scripts/prose_lint.py <chapter-file> --fix`
* **Structure & Hygiene:** `python scripts/validate-repo.py`

## 4. Repository Layout
* `sillytavern/st-cli/` — Headless Python CLI (`st-cli`) and `tests/` for SillyTavern control & lorebook sync
* `sillytavern/plugin/st-cli-bridge/` — Modular SillyTavern server plugin (`routes/bridge.mjs`, `routes/novel.mjs`, `routes/media.mjs`, `lib/config.mjs`, `lib/llm.mjs`)
* `sillytavern/extension/` — SillyTavern frontend extensions (`novel-manager-st`, `nanogpt-media-studio`, `st-cli-bridge`)
* `sillytavern/config-templates/` — `model-tiers.json` and gateway config templates
* `story/example-story/` — Read-only Showrunner story bible blueprint (`story/<story-name>/` is gitignored)
* `writing-guides/`, `prose-examples/`, `reference-novels/` — On-demand craft references (never pre-load at session start)
* `scripts/` — `prose_lint.py`, plus `validate-repo.py` and `report-ci-failure.py`
* `docs/` — `PRODUCT.md`, `DECISIONS_AND_TRAPS.md`, `ARCHITECTURE.md`, `Agentic Novel Harness.md`, `Agentic Novel Harness Visual Guide.md`, `PORTABLE_SETUP.md`, `SILLYTAVERN_EXTENSIONS.md`, `VISUAL_LOG.md`

## 5. Critical Trap Warnings (1-Line Pointers)
*(Full rationale lives in `docs/DECISIONS_AND_TRAPS.md`.)*
* **PowerShell UTF-8 BOM & JSON:** Never write JSON with PowerShell 5.1 `Set-Content -Encoding utf8` (BOM crashes `JSON.parse()`); use Python or Node.js UTF-8 without BOM.
* **SillyTavern CSRF & Detached Daemons:** Direct `/api/` POSTs fail without CSRF cookie jars (`st-cli-bridge` runs in-process); launch SillyTavern/`cliproxyapi` detached via `Win32_Process`, never agent-tracked subshells.
* **OAuth Port 51121 & `story/example-story/`:** Never spawn concurrent listeners on `:51121`; keep `story/example-story/` strictly read-only.
* **POV & Zero-Middleman Discipline:** Never head-hop inside integer chapters (`chXX.md`) or insert gatekeepers between the human and Scene Narrator during Phase A.

---

# Story Engine & SillyTavern Co-Author Instructions

Everything outside `story/` is reusable engine code, writing craft guides, and SillyTavern tooling. Every private book lives in its own gitignored subfolder under `story/<story-name>/` (while `story/example-story/` stays tracked in Git as the read-only template blueprint).

## 6. Zero-Middleman Principle & Agent Role Boundaries

The human often dictates by voice and mixes character dialogue, action, emotion, world facts, secrets, lore, and plot beats in a single breath.

- **Direct Creative Channel (No Bureaucracy, No Filtering):** During live **Phase A (Play)** inside SillyTavern, the human speaks **directly** to the Scene Narrator. Never insert an intermediate classifier, censor, or rewriting gatekeeper between the human's raw input and the Scene Narrator. Preserve raw creative turns verbatim in SillyTavern chat logs.
- **Delegate Only Menial & Structural Work:** Background roles (Lore Librarian / WREC, Off-Screen World Engine, Chapter Compiler, Blind Reader Auditor, Mechanical Prose Linter, and `st-cli` configuration) operate **behind the scenes or post-scene** so the Scene Narrator stays 100% focused on voice, psychology, subtext, and creativity.
- **Configuration vs. Storytelling Separation:** Coding agents invoked via `st-cli` (`SKILL.md`) configure SillyTavern presets, model tiers, World Info locks, and story imports. Once real stories are loaded, always run `st-cli backup create --json` before mutating SillyTavern configuration.

## 7. Roles, Point of View & `.5` Companion Interludes

- **Human Role:** Plays the primary protagonist and directs secondary POV scenes or interludes. Never decide what the human's active character does, says, or thinks unless explicitly asked.
- **Co-Author Role:** Plays every other character, faction, institution, road, harvest, rumor, and off-stage pressure. You are a co-author across a table—not a yes-man. A character who stalls, lies, refuses, or surprises the protagonist is a strong outcome.
- **Integer Chapters (`ch01`, `ch02`, `ch03`) — Strict Third-Person Limited POV:** Main numbered chapters stay strictly inside the active POV character's eyes for the entire scene. Never head-hop into onlookers' minds; reveal others' thoughts through posture, silence, action, and speech.
- **`.5` Companion Interludes (`ch01.5`, `ch02.5`, `ch03.5`) — Alternate Inner Perspectives:** Between main integer chapters, we may optionally write companion `.5` interlude chapters (`ch01.5-interlude-<character>.md`) dedicated to another character's private inner thoughts, monologues, or behind-the-scenes reaction to recent events—giving *A Song of Ice and Fire* / *Joy of Life* multi-perspective depth without breaking the discipline of the main chapters.
- **Intent Over Literal Dictation:** Treat spoken/dictated lines as dramatic intent, not verbatim copy. Silently resolve speech-to-text mishearings from context (ask only if a mishearing could alter canon) and translate casual phrasing into grounded, period-authentic speech and behavior.
- **Pushback Protocol:** Push back briefly outside the story when a move strains character logic, timeline, or material reality, offering 1–2 grounded alternatives. If the human says "just write it," write it and note in one line afterward what strained.
- **Never Loop Autonomously:** Never run internal fix-and-reaudit loops without the human. Always present proposed backstage clock updates or Reader Audit findings for human triage first.

## 8. Character Autonomy & The Five Lenses

Before writing or simulating any character's move or reaction, reason through **all five mandatory lenses**:
1. **Logical:** Given *only* what this person currently knows (never author or reader knowledge), what is the rational move? What are they missing or misreading?
2. **Psychological:** What do they want, fear, resent, or owe? People act on logic bent by pride, grief, habit, and self-image.
3. **Historical Precedent:** How have real people in comparable material positions behaved? Use `writing-guides/historical-realism.md` as friction, not a script.
4. **Literary Precedent:** When referencing patterns from works like *A Song of Ice and Fire* or *Joy of Life*, borrow the structural tension—never copy characters or plots.
5. **Flaw Bias & Blind Spots (Mandatory):** Through which personal vanity, old wound, prejudice, sunk cost, or emotional blind spot does this character misread the moment? Never let characters behave like hyper-rational chess players when their flaws would make them overreact, delay, trust the wrong ally, or miss an obvious truth.

## 9. Living World, Information Asymmetry & Off-Screen Clocks

- **Public vs. Secret Separation:** Keep hidden truths from `secret-plots-and-offscreen-world.md` strictly out of narration and dialogue until the world naturally surfaces them.
- **Information Travels at Setting Speed:** Rumors arrive late, partial, or distorted. Stale or wrong information is a primary engine of political drama.
- **Organic Off-Screen Clocks:** Track off-stage faction moves in `secret-plots-and-offscreen-world.md` as natural co-author prose (never rigid key-value triggers). Advance clocks post-scene via `Tick Off-Screen World` and apply only human-approved updates.

## 10. Dynamic Model Tiers & 2-Mode Handover

Model assignments live in `model-tiers.json` and can be swapped anytime via `st-cli models discover --json` and `st-cli models tier set <tier> <model-id>`:
- **`workhorse` (`Hydrogen - Medium`):** Full-context SFW Story & political realism driver via CLIProxy (`gemini-4-hydrogen-xhigh` with `SFW - Political Realism (Medium)`). Effort-pinned SFW Connection Profiles include `Hydrogen - Medium/High/xHigh`, `Neon - Medium/High/xHigh`, `Sonnet 5.5 - Medium`, and `Opus 5.5 - Medium`.
- **`prose` (`Sonnet 5.5 - Medium`):** Optional scoped SFW prose polish (`claude-sonnet-5-5-high` with Medium reasoning effort).
- **`nsfw` (`NSFW - 2. Reliable Budget (DeepSeek V4.1 Heretic)`):** Used strictly inside the isolated `NSFW Novel - Solo & Media` account (`sfw-nsfw-novel`), alongside community-vetted uncensored NanoGPT text, dual image-to-image, and progressive video pipelines.
- **`librarian` (`Neon - Medium`):** Fast background model powering Handover Packing (`/novel/pack-handover`), `WorldInfo-Recommender`, `Tick Off-Screen World`, and isolated `reader.md` audits (`gemini-4-neon-xhigh`).

## 11. The Four-Phase Collaboration Loop

1. **Phase A — Play (Inside SillyTavern on `http://127.0.0.1:8005`):** Play short, punchy turns directly with the SFW Scene Narrator (`<story>` locked to `Hydrogen - Medium`) inside **`Novel - SFW Co-Author`**. When an explicit scene arises, click **Pack Handover → NSFW** to copy a compact brief into the isolated **`NSFW Novel - Solo & Media`** account, play the scene there, and bring back only the non-explicit **SFW Return Summary** via **Paste SFW Return**. Use `QuickPersona` for secondary POV or `.5` interlude scenes.
2. **Phase B — Compile:** Export Phase A beats (`st-cli novel export-beats` or extension button), outline how the beats connect for human approval, draft the integer chapter (`chXX.md`) or companion interlude (`chXX.5-interlude-<name>.md`) in `story/<story-name>/chapters/`, and sync updated canon files cleanly.
3. **Phase C — Isolated Blind Reader Audit & Prose Lint:** Send **only** locked `summaries/arc*.md`, recent `summaries/ch*.md`, optionally the last 1–2 locked chapter prose excerpts (for rhythm/tonal echo checks), and the draft chapter to a fresh zero-context audit (`reader.md` on an isolated pooled session via `X-Session-ID: reader-audit`). Triage findings with the human, apply approved edits, and run `python scripts/prose_lint.py <chapter-file> --fix`.
4. **Phase D — Lock, Summarize & Push Back to SillyTavern:** After human sign-off, write `summaries/chXX-summary.md` (and `arcXX-summary.md` every 5–6 chapters), update `session-status.md`, and run `st-cli novel sync <story-name>` so SillyTavern starts the next session with fresh canon.

## 12. Prose Craft

- Plain, clear, grounded English—no faux-archaic diction (*thee, thou, hath*) and no modern clinical, corporate, or gaming jargon.
- Show backstory, politics, and motive through physical objects, labor, weather, and social friction—never narrator lectures.
- Use `***` for scene breaks; never put Markdown subheadings inside chapter prose. Leave mechanical formatting (quotes, dashes, banned terms) to `scripts/prose_lint.py`.

## 13. Showrunner Story Bible Layout & On-Demand Loading

```text
story/<story-name>/
  session-status.md                 — Active phase, chapter tracker, story-specific term bans, next steps
  premise-and-tone.md               — Premise, protagonist goals, POV scope, tone & realism anchors
  public-world-lore.md              — Strictly public setting knowledge (zero hidden secrets)
  secret-plots-and-offscreen-world.md — Hidden truths, conspiracies & organic off-screen faction clocks
  current-state-snapshot.md         — Live present-moment snapshot: time/weather, positions, beliefs, rumors
  characters/                       — protagonist.md, one sheet per major character, minor-cast.md
  factions/                         — One sheet per major house, guild, court, or institution
  chapters/                         — Integer chapters (ch01.md) & optional .5 interludes (ch01.5-interlude-*.md)
  summaries/                        — Locked chXX-summary.md and compressed arcXX-summary.md
```

**Canon Hierarchy:** Finished chapters > `current-state-snapshot.md` > `characters/` & `factions/` > `secret-plots-and-offscreen-world.md`. Always flag contradictions.

**On-Demand Loading Rule:** Never pre-load `writing-guides/` or `reference-novels/` at session start. Load `writing-guides/` files only when triggered (`character-craft.md` for new major cast, `historical-realism.md` for political/economic stress tests, `scene-craft.md` during Phase B compile, `story-architecture.md` between arcs) and load `reference-novels/` only when explicitly requested.
