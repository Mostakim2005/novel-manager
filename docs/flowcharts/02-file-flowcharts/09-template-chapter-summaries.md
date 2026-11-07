# Template chapter-summaries.md - Entry and Canon Algorithm

- **Source file analyzed:** `framework/templates/chapter-summaries.md`
- **Captures:** Per-chapter summary structure, draft-to-canon status transition, archive discipline.

```mermaid
flowchart TD
    T(["Chapter drafted and returned"]) --> W{"Clerk Pass Step 1:<br/>write or finalize the chapter entry"}
    W --> E["Executive Summary: 3-6 sentences covering<br/>central movement, what changed, what matters next"]
    E --> L["Detailed Event Log: chronological bullets with every<br/>consequential event, decision, discovery, promise,<br/>conflict, outcome, exact terms and numbers"]
    L --> C["Continuity Changes: before to after state changes<br/>with wiki-links to affected entity sheets"]
    C --> OQ["Open Questions and Continuity Flags:<br/>chapter-local contradictions cross-linked<br/>by Q-ID to the plot.md register"]
    OQ --> S{"Human passed the chapter?"}
    S -->|"no"| D(["Status stays draft"])
    S -->|"yes"| CAN(["Status changed to canon"])
    D --> H["History section keeps approved entries;<br/>superseded notes move to Archive with chapter<br/>and reason - the historical event is never deleted"]
    CAN --> H
```

## Notes
- Directors read only the recent entry needed to catch up; Actors never read this file.
- The Event Log must let a future session reconstruct the chapter without rereading prose.
