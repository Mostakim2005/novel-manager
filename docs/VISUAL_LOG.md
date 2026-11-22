# Visual Log

## [TYPE: Visual-Writing-Pipeline] | Aliases: flowchart, phases, pipeline
> **1-Line Summary:** One pass through the engine: play, compile, audit, lock, then repeat with compressed arc summaries.

```mermaid
flowchart TD
    A["Human names the active story"] --> B{"Story folder exists?"}
    B -->|No| C["Follow new-premise-and-tone.md interview"]
    B -->|Yes| D["Phase A: Play short scenes"]
    C --> D
    D --> E["Phase B: Compile chapter and sync canon"]
    E --> F["Phase C: Reader audit in a fresh chat"]
    F --> G["Human and agent triage findings"]
    G --> H["Phase D: Sign-off, lock, write summary"]
    H --> I{"5 to 6 chapters locked?"}
    I -->|No| D
    I -->|Yes| J["Compress into an Arc Summary"]
    J --> D

    classDef human fill:#E8F1FF,stroke:#2F6FED,color:#10243E
    classDef agent fill:#EAF7EE,stroke:#2E8B57,color:#123B23
    classDef decision fill:#FFF4E5,stroke:#D98719,color:#4A2F00

    class A,C,G,H human
    class D,E,F,J agent
    class B,I decision

    subgraph Legend["Legend"]
        L1["Blue = Human decision or action"]
        L2["Green = Agent-led work"]
        L3["Orange = Decision or branch point"]
    end
    class L1 human
    class L2 agent
    class L3 decision
```

**Plain-English explanation:** The human picks a story and the agent checks whether it exists. If not, the setup interview builds it. Then the two of them play scenes, the agent turns those scenes into a chapter, a fresh Reader chat audits the draft, and the human decides what to fix. Only after approval is the chapter locked. Every few chapters the summaries are squeezed into one arc summary so the Reader does not run out of room.

## [TYPE: Visual-Reference-Loading] | Aliases: flowchart, on-demand loading
> **1-Line Summary:** Reference files are opened only when their own trigger fires, never at session start.

```mermaid
flowchart TD
    S["Session starts"] --> CORE["Read AGENTS.md, session-status.md, premise-and-tone.md, current-state-snapshot.md"]
    CORE --> T{"What is happening now?"}
    T -->|New main character| P["Load writing-guides/character-craft.md"]
    T -->|New story or new arc| SH["Load writing-guides/story-architecture.md"]
    T -->|Political or economic scheme| HI["Load writing-guides/hipremise-and-tone.md"]
    T -->|Compiling a chapter| SC["Load writing-guides/scene-craft.md"]
    T -->|Human asks for a book or pattern| LIB["Load one reference-novels/ file"]
    P --> W["Write the scene"]
    SH --> W
    HI --> W
    SC --> W
    LIB --> W

    classDef always fill:#E8F1FF,stroke:#2F6FED,color:#10243E
    classDef trigger fill:#EAF7EE,stroke:#2E8B57,color:#123B23
    classDef work fill:#FFF4E5,stroke:#D98719,color:#4A2F00

    class S,CORE always
    class P,SH,HI,SC,LIB trigger
    class W work

    subgraph Legend["Legend"]
        M1["Blue = Always read at session start"]
        M2["Green = Loaded only on a specific trigger"]
        M3["Orange = Writing work"]
    end
    class M1 always
    class M2 trigger
    class M3 work
```

**Plain-English explanation:** At the start of a session the agent reads only the standing rules and the live story state. Everything else stays closed until the task actually needs it: introducing a character, stepping back between arcs, stress-testing a scheme, compiling a chapter, or following the human's request to borrow from a published book. This keeps the active story in the foreground.

## [TYPE: Visual-Log-Migration] | Aliases: repository rename, migration
> **1-Line Summary:** The repository was renamed and repopulated while keeping its Git history.

GitHub renamed `novel-writing` to `novel-manager`. A single commit deleted the old framework files and added this engine, so earlier commits remain reachable and the old URL redirects. No version tag or release was created.
