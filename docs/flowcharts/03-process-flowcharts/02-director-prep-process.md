# Director Prep Process - Recurring Preparation Cycle

- **Source:** framework/director-prep.md
- **Captures:** The Director preparation process type as a recurring cycle per human input, including carry-forward merge.

```mermaid
flowchart TD
    A(["Human story input received"]) --> B{"Approval or move-on<br/>detected in the input?"}
    B -->|"yes"| C(["First gate: run Clerk Pass<br/>on the finished chapter first"]) --> D
    B -->|"no"| D["Load context slices in pyramid order:<br/>plot, recent summary, queue, audit report,<br/>bible plus library index, roster and sheets,<br/>chapter prose only when needed"]
    D --> E["Split input into the 5 classifier buckets"]
    E --> M{"Carry-forward notes due<br/>for this beat?"}
    M -->|"yes"| M1["Merge queued notes whose reveal gate<br/>has fired into the current mandate"]
    M -->|"no"| M2(["Leave future notes queued"])
    M1 & M2 --> F["Update durable records: plot, queue,<br/>bible, roster, entity sheets"]
    F --> G["Build enhancer: bible baseline plus<br/>library routing, 5-10 extracted rules,<br/>firewall check"]
    G --> H["Assemble and replace handoff.md;<br/>roll over the Live Log"]
    H --> I(["Handoff ready for Actor session"])
```

## Notes
- The cycle repeats for every story input; old briefs are never appended.
- Revision tasks route through the same cycle with the chapter marked READ AND WRITE.
