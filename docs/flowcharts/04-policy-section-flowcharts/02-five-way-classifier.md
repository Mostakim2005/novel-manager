# Policy - 5-Way Input Classifier and Splitter

- **Source:** framework/director-prep.md section 2
- **Captures:** The triage decision tree routing every atomic detail of human input to exactly one bucket.

```mermaid
flowchart TD
    A(["Human input arrives, often mixed"]) --> L["Director splits input into atomic details"]
    L --> Q1{"Secret truth, ancient history,<br/>or future twist characters<br/>do not know?"}
    Q1 -->|"yes"| B1["Bucket 1: plot.md Secret Lore<br/>with reveal gate and trigger"]
    Q1 -->|"no"| Q2{"Meant for a later<br/>chapter or arc?"}
    Q2 -->|"yes"| B2["Bucket 2: director-queue Carry-Forward<br/>with verbatim text and gate"]
    Q2 -->|"no"| Q3{"Planted setup, promise,<br/>or ambiguous detail?"}
    Q3 -->|"setup"| B3A["Bucket 3a: plot.md Chekhov Guns"]
    Q3 -->|"ambiguous"| B3B["Bucket 3b: plot.md Open Questions Register<br/>with blocking vs deferred triage"]
    Q3 -->|"no"| Q4{"Established current world<br/>or entity fact?"}
    Q4 -->|"yes"| B4["Bucket 4: bible, public-roster,<br/>or entity sheet with provenance tag"]
    Q4 -->|"no"| B5["Bucket 5: current scene beats or revision<br/>to handoff mandate verbatim;<br/>revision scope to queue Active Revision"]
    B1 & B2 & B3A & B3B & B4 & B5 --> O(["Every detail routed exactly once;<br/>nothing dropped, nothing leaked early"])
```

## Notes
- Future beats never enter the current handoff; only buckets 4 and 5 touch Actor-readable material.
- Reveal gates in buckets 1 and 2 control when secrets may surface.
