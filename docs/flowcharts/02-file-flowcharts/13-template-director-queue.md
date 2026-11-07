# Template director-queue.md - Input Queue Lifecycle

- **Source file analyzed:** `framework/templates/director-queue.md`
- **Captures:** Active revision entries vs carry-forward notes, status lifecycles, audit-trail preservation.

```mermaid
flowchart TD
    A(["Mixed human input arrives"]) --> C{"Detail belongs to the current<br/>chapter or a future beat?"}
    C -->|"current chapter revision"| AR["Active Chapter Revision entry:<br/>Revision ID R-NNN, chapter path, verbatim<br/>requested changes, audit fixes included,<br/>status queued-being revised-ready-passed-superseded"]
    C -->|"future beat idea"| CF["Carry-Forward Note F-NNN: target beat,<br/>verbatim input, classification, dependencies,<br/>knowledge and reveal gate, status lifecycle"]
    AR --> TR{"Revision handed off<br/>and applied?"}
    CF --> TF{"Note reached its target beat<br/>and entered a handoff?"}
    TR -->|"yes"| ARC["Mark applied with chapter number;<br/>move to Archive with disposition"]
    TR -->|"no"| TR2(["Stays active until superseded"])
    TF -->|"yes"| CFC["Mark handed off then applied;<br/>move to Archive"]
    TF -->|"no"| TF2(["Stays queued; never dropped,<br/>never exposed to Actors prematurely"])
    ARC & CFC & TR2 & TF2 --> H["Queue History preserves the audit trail;<br/>never erase prior entries"]
```

## Notes
- The queue is Director-only bookkeeping; Actors must never read it.
- Future notes are merged into a handoff only when their reveal gate has fired.
