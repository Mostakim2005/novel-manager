# Architectural Decisions, Pivots & Landmines (`DECISIONS_AND_TRAPS.md`)
> **1-Line Summary:** Records architectural pivots, model evaluations, quota boundaries, and critical landmines discovered during the development of SillyTavern CLI-Anything harness.

## 1. Architectural Decisions & Pivot History

### [DECISION: Dual-Model-Strategy-NSFW-vs-Political] | Aliases: separate profiles for adult vs political fiction, dual engine
> **1-Line Summary:** Decoupled model routing into two dedicated pipelines: Groq open-weights (`openai/gpt-oss-120b`) for uncensored adult content and subscription agent harnesses via local proxy for complex political high fantasy.
* **Decision Maker:** `[DECIDED BY: HUMAN]`
* **Original User Intention:** The user writes both explicit adult creative fiction (which commercial models refuse) and deep, intricate political violence / high fantasy (which thrives on the vast intelligence of subscription models like Gemini 2.5 Pro or Claude Sonnet). Rather than compromising, we enable automatic per-character switching.
* **Options Considered:**
  * **Option A (Rejected - Single Model for Everything):** Compromised either on intelligence (using small open models for complex politics) or hit censorship refusals on erotica.
  * **Option B (Chosen - Dynamic Profiles via Character Locks):** When switching characters in SillyTavern, the extension automatically routes the conversation to the optimal provider.
* **Plain-English Summary of Pivot:** Provides the best of both worlds with zero manual dropdown fiddling.
* **Code Anchors (Grep Targets):**
  * `src/st_cli/disk.py` -> `list_profiles`, `set_active_profile`

---

### [DECISION: Detached-Win32-Process-Execution] | Aliases: detached background server, no antigravity task
> **1-Line Summary:** Switched SillyTavern process launching from agent background tasks to detached native Windows `Win32_Process` execution.
* **Decision Maker:** `[DECIDED BY: HUMAN]`
* **Original User Intention:** The user does not want the agent chat interface cluttered with a persistent background task monitoring SillyTavern. SillyTavern must run independently as a detached background service.
* **Options Considered:**
  * **Option A (Rejected - Antigravity Background Task):** Cluttered the UI and kept an active session task open indefinitely.
  * **Option B (Chosen - Native Detached Process via CIM/WMI):** Spawns `node.exe server.js` as an independent Windows process (PID persistent, zero agent tasks).
* **Plain-English Summary of Pivot:** Server runs silently in the background on port 8000.
* **Code Anchors (Grep Targets):**
  * `E:\SillyTavern\server.js`

---

## 2. Do-Not-Touch Engineering Landmines (Traps)

### [TRAP: PowerShell-UTF8-BOM-Node-Crash] | Aliases: utf8 bom error, node json parse crash
> **1-Line Summary:** Saving JSON configuration files via Windows PowerShell `Set-Content -Encoding utf8` injects a UTF-8 Byte Order Mark (`\uFEFF`) that crashes Node.js `JSON.parse()`.
* **Strict Rule:** **NEVER** use Windows PowerShell `Set-Content -Encoding utf8` on SillyTavern JSON files (`secrets.json`, `settings.json`, etc.). Always write UTF-8 files using Python (`encoding="utf-8"`) or Node.js (`fs.writeFileSync(..., 'utf8')`).
* **Why This Trap Exists (Plain English):** Windows PowerShell 5.1 prepends a 3-byte BOM header (`0xEF, 0xBB, 0xBF`) to UTF-8 output. Standard JavaScript `JSON.parse()` strictly complies with RFC 8259, which forbids leading BOMs, throwing `SyntaxError: Unexpected token '﻿'`. This caused the SillyTavern server to crash silently on launch.
* **Protected Code Anchors (Grep Targets):**
  * `src/st_cli/disk.py` -> `save_settings`

---

### [TRAP: Commercial-Harness-RLHF-Refusals] | Aliases: subscription proxy nsfw refusal, claude code censorship
> **1-Line Summary:** Routing explicit sexual erotica or anatomical adult dialogue through `Local-Proxy-Harness` triggers commercial safety classifiers and risks subscription account flags.
* **Strict Rule:** **NEVER** bind adult NSFW characters to `Local-Proxy-Harness`. Always bind them to `Groq-NSFW-120B`.
* **Why This Trap Exists (Plain English):** Commercial coding harnesses (Claude Code, Antigravity, ChatGPT Codex) enforce strict server-side RLHF classifiers against sexually explicit content. While they handle political violence and battle scenes with exceptional prose, explicit sexual acts trigger refusals and potential account warnings.
* **Protected Code Anchors (Grep Targets):**
  * `E:\SillyTavern\data\default-user\settings.json` -> `connectionManager.profiles`
