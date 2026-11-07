# Policy - Open Questions and Continuity Triage

- **Source:** framework/director-clerk.md step 4, plot.md template section 3
- **Captures:** Question intake: stable IDs, timing triage, relevance classification, finding labels, resolution path.

```mermaid
flowchart TD
    A(["Unresolved question or continuity flag<br/>surfaced from input, chapter, or audit"]) --> I["Assign stable Q-ID with concise question,<br/>source link, affected files"]
    I --> T{"Timing triage"}
    T -->|"blocks current beat"| T1(["Blocking - answer now"])
    T -->|"needed before named future beat"| T2(["Schedule to that beat"])
    T -->|"revisit when triggered"| T3(["Defer until trigger"])
    T -->|"optional depth"| T4(["Optional reference detail"])
    T1 & T2 & T3 & T4 --> C{"Plot relevance class"}
    C -->|"changes central conflict"| C1(["Open - Main Plot"])
    C -->|"advances relationship or subplot"| C2(["Open - Side Plots"])
    C -->|"clarifies facts or logic"| C3(["Open - Continuity and Worldbuilding"])
    C1 & C2 & C3 --> L{"Finding label"}
    L --> C4["confirmed inconsistency, possible inconsistency,<br/>causal gap, intentional change, not a conflict"]
    C4 --> R{"Human answers or<br/>on-page cause appears?"}
    R -->|"yes"| R1(["Apply across files; move to Answered-<br/>Pending-Application, then Resolved or Archive"])
    R -->|"no"| R2(["Keep open; never silently retcon"])
```

## Notes
- Change alone is not a contradiction: intentional evolution needs an on-page cause.
- Deferred items never stall current writing.
