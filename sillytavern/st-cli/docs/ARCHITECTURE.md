# System Architecture & Visual Flows (`ARCHITECTURE.md`)
> **1-Line Summary:** System architecture, plugin bridge mechanics, proxy routing topologies, and data flows for the SillyTavern CLI-Anything harness.

## 1. High-Level Visual System Map

```mermaid
flowchart TB
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef agentNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef cliNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef stNode fill:#6b21a8,stroke:#581c87,color:#ffffff
    classDef cloudNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef proxyNode fill:#15803d,stroke:#14532d,color:#ffffff

    Agent([AI Coding Agent / Terminal User]):::agentNode -->|executes commands| CLI[st-cli: CLI-Anything Harness]:::cliNode
    
    subgraph DiskOps["Layer 1: Offline Disk Control"]
        CLI -->|direct JSON ops| ST_Data[(E:\SillyTavern\data\default-user\)]:::stNode
        ST_Data --> Characters[characters/]:::stNode
        ST_Data --> Worlds[worlds/]:::stNode
        ST_Data --> Settings[settings.json]:::stNode
    end

    subgraph LiveOps["Layer 2: Live Browser Session Control"]
        CLI -->|POST /api/plugins/st-cli-bridge/command| ST_Plugin[SillyTavern Server Plugin]:::stNode
        ST_Plugin -->|HTTP poll| ST_UI[SillyTavern Browser UI Extension]:::stNode
        ST_UI -->|executeSlashCommandsWithOptions| ST_Core[ST Live State / Active Chat]:::stNode
    end

    subgraph ModelRouting["Phase 1 & 2: Intelligent Model Routing"]
        ST_Core -->|NSFW Characters| Groq[Groq LPU: openai/gpt-oss-120b]:::cloudNode
        ST_Core -->|Political Violence Characters| Proxy[CLIProxyAPI: 127.0.0.1:8317]:::proxyNode
        Proxy --> Harness[Antigravity / Claude Code / Codex Harness]:::agentNode
    end

    subgraph Legend["Legend (Color Guide)"]
        L1([Blue = Agent / User]):::agentNode
        L2[Teal = st-cli Harness]:::cliNode
        L3[Purple = SillyTavern Core & Data]:::stNode
        L4[Amber = Groq LPU Cloud]:::cloudNode
        L5[Green = Local Proxy Gateway]:::proxyNode
    end
```

---

## 2. Tech Stack & Why We Chose It

| Component | Technology | Plain-English Reason Why |
| :--- | :--- | :--- |
| **CLI Harness Engine** | **Python 3.10+ / `argparse`** | Standard, zero third-party dependency CLI providing full `--json` support matching HKUDS `CLI-Anything` conventions. |
| **Server Plugin Bridge** | **Node.js Express Router (`plugins/st-cli-bridge`)** | Native SillyTavern server plugin contract mounted at `/api/plugins/st-cli-bridge/` allowing asynchronous command queuing without monkey-patching. |
| **Browser UI Bridge** | **SillyTavern UI Extension (`extensions/st-cli-bridge`)** | Executes STscript commands inside the live browser context using official `executeSlashCommandsWithOptions` API. |
| **Auto-Switching Engine** | **SillyTavern-CharacterLocks (STCL)** | Community extension automatically persisting and applying model/preset locks per character. |
| **Local Proxy Router** | **`CLIProxyAPI` v8.1.0 (Go)** | Dedicated local gateway translating OpenAI requests to Antigravity, Claude Code, and Codex subscription sessions. |

---

## 3. Visual Feature Flows

### [SUBSYSTEM: Live-Command-Execution-Bridge] | Aliases: st-cli live bridge, server plugin polling
> **1-Line Summary:** Relays CLI commands into the live SillyTavern browser tab and returns the execution result.

```mermaid
flowchart LR
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef queueNode fill:#6b21a8,stroke:#581c87,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff

    CLI([st-cli live profile <name>]):::startNode --> POST[POST /api/plugins/st-cli-bridge/command]:::processNode
    POST --> Queue[(Command Queue + Resolver Map)]:::queueNode
    Poll[Browser UI: GET /poll]:::processNode --> Queue
    Queue --> Exec[executeSlashCommandsWithOptions]:::processNode
    Exec --> Result[POST /result/:id]:::processNode
    Result --> Output([CLI Receives Success JSON]):::outputNode

    subgraph Legend["Legend (Color Guide)"]
        L1([Blue = CLI Invocation]):::startNode
        L2[Teal = API Transport & Execution]:::processNode
        L3[Purple = Server Queue State]:::queueNode
        L4([Green = Resolved Response]):::outputNode
    end
```
