# Policy - Open-Question Session Protocol

- **Source:** framework/director-clerk.md section 3
- **Captures:** The session algorithm when the human asks what needs deciding.

```mermaid
flowchart TD
    A(["Human requests an open-question session<br/>or asks what needs deciding"]) --> R1["Read the plot.md Open Questions<br/>and Continuity Register"]
    R1 --> R2["Read audit-report.md"]
    R2 --> O(["Present blocking and near-term items first"])
    O --> G["Group by Main Plot, Side Plots,<br/>Continuity and Worldbuilding"]
    G --> D(["Deferred items shown last"])
    D --> H{"Human answers"}
    H --> A1["Record the answer and its source"]
    A1 --> A2["Apply fixes across affected<br/>reference files and prose"]
    A2 --> A3["Move resolved entries to Resolved-<br/>Intentionally Deferred or Archive"]
```

## Notes
- Blocking items are those where drafting would otherwise require inventing a consequential fact.
- Never ask the human to settle optional lore prematurely.
