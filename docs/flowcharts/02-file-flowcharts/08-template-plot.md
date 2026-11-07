# Template plot.md - Secret Lore and Reveal Gate Algorithm

- **Source file analyzed:** `framework/templates/plot.md`
- **Captures:** The Director-only story map: threads, Chekhov guns, secret lore gating, open questions register, archive.

```mermaid
flowchart TD
    A(["Director-only running story map"]) --> S1["Section 1 Story Direction and Plot Progression:<br/>premise, main plot arc, side plots"]
    S1 --> S2["Section 2 Story Threads and Reveal Gates"]
    S2 --> T1["Open Threads: active, background, secret"]
    S2 --> T2["Planted Setups and Chekhov Guns:<br/>Setup ID, planted chapter, state<br/>planted-primed-overdue, payoff trigger"]
    S2 --> T3["Secret Lore, Ancient History,<br/>Unrevealed Direction"]
    T3 --> G{"Disclosed on-page<br/>in a chapter?"}
    G -->|"no"| G1(["Stay in Secret Lore with: the truth,<br/>who secretly knows, allowed foreshadowing,<br/>explicit reveal trigger"])
    G -->|"yes"| G2["Promote to active canon:<br/>bible.md, public-roster.md,<br/>or affected entity sheets"]
    G1 --> S3
    G2 --> S3["Section 3 Open Questions and Continuity Register:<br/>stable Q-IDs with source, affected files, status,<br/>timing, revisit trigger; grouped main, side, continuity"]
    S3 --> S4["Section 4 Continuity Audit and History:<br/>active inconsistencies, audit trail"]
    S4 --> S5{"Resolved, paid off,<br/>or obsolete?"}
    S5 -->|"yes"| S5A(["Section 5 Archive with chapter,<br/>date, resolution link - audit trail preserved"])
    S5 -->|"no"| O(["Remains active Director-only canon map"])
```

## Notes
- Actors are strictly forbidden from reading plot.md.
- Reveal-gate promotion happens during Clerk Pass Step 2.
