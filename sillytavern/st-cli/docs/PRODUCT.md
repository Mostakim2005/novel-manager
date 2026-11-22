# Product Intent & Feature Map (`PRODUCT.md`)
> **1-Line Summary:** Source of truth for user intent, active features, and model routing workflows in the SillyTavern CLI-Anything harness.

## 1. Core Vision & User Experience Intent
* **What This App Does (Plain English):** `st-cli` is an agent-native CLI-Anything harness for SillyTavern. It enables coding agents and terminal users to inspect, automate, configure, and control SillyTavern completely hands-free—auto-switching between uncensored Groq models for adult content and subscription agent harnesses for gritty political violence and high-fantasy literature.
* **How It Must Feel to Use:** Seamless and modular. The user never needs to manually navigate complex GUI dropdowns to configure characters or models. The agent uses `st-cli` to inspect files, import lorebooks, and trigger live slash commands directly.

---

## 2. Active Features (Do Not Break)

### [FEATURE: Dual-Layer-CLI-Control] | Aliases: st-cli, sillytavern cli, agent control bridge
> **1-Line Summary:** Enables programmatic and agent control of SillyTavern via offline disk operations and live browser STscript commands.
* **User Intention (Non-Negotiable):** The user can tell their AI assistant in chat to set up characters, lorebooks, or switch presets, and the agent uses `st-cli` with `--json` output to execute the setup immediately.
* **Code Anchors (Grep Targets):**
  * `cli.py` -> `main`
  * `src/st_cli/disk.py` -> `list_profiles`, `import_character_card`, `import_world_lorebook`
  * `src/st_cli/live.py` -> `send_live_command`, `live_switch_profile`

### [FEATURE: Multi-Story-Profile-Switching] | Aliases: connection profiles, character locks, auto profile swap
> **1-Line Summary:** Automatically swaps models, APIs, and presets between NSFW fiction (Groq) and political violence (Subscription Proxy).
* **User Intention (Non-Negotiable):** Opening an adult or NSFW character locks to Groq `openai/gpt-oss-120b`; opening a political high fantasy or complex story character locks to `Local-Proxy-Harness` without manual configuration.
* **Code Anchors (Grep Targets):**
  * `src/st_cli/disk.py` -> `list_profiles`, `set_active_profile`

### [FEATURE: Subscription-Harness-Proxy-Integration] | Aliases: cliproxyapi, local proxy, antigravity proxy
> **1-Line Summary:** Routes non-NSFW creative writing through subscription agent harnesses via a local OpenAI-compatible endpoint.
* **User Intention (Non-Negotiable):** Allow the user to utilize their subscription-backed agent quotas (Antigravity, Claude Code, Codex) for high-intelligence, non-explicit fiction writing at zero incremental token cost.
* **Code Anchors (Grep Targets):**
  * `cli.py` -> `p_prof`

---

## 3. Planned Features & Wishlist

### [WISHLIST: Automated-Storyline-Pipeline-Importer] | Aliases: story importer, pipeline converter
> **1-Line Summary:** Converts raw story drafts, markdown lore documents, and chapter transcripts into SillyTavern Character Card V2 and World Info format.
* **User Intention:** Allows the user to drop a folder of story lore and have `st-cli` compile it into a playable SillyTavern character + linked lorebook in seconds.
* **Target Integration Point:** Connects to `cli.py` under `st-cli story import`.
