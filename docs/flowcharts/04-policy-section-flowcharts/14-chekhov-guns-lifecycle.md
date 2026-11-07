# Policy - Chekhov Guns Lifecycle

- **Source:** framework/director-clerk.md step 2, plot.md template, auditor-guide
- **Captures:** The planted-primed-overdue-paid-off state machine for setups, promises, and hooks.

```mermaid
flowchart TD
    A(["Setup planted on-page:<br/>object, promise, rumor, debt,<br/>foreshadowed threat, mystery"]) --> R["Log in plot.md Chekhov Guns:<br/>Setup ID, planted chapter, expected payoff<br/>or trigger, status planted"]
    R --> S{"Chapter advances<br/>toward the trigger?"}
    S -->|"yes"| P(["Status primed"])
    S -->|"no"| W{"Past its expected<br/>payoff chapter?"}
    W -->|"yes"| OD(["Status overdue - flag in audit<br/>and Clerk Pass"])
    W -->|"no"| R2(["Remains planted"])
    P --> F{"Payoff occurs on-page?"}
    OD --> F
    F -->|"yes"| F1["Mark paid off; move entry to Archive"]
    F -->|"no"| K(["Keep tracking; never drop silently"])
    F1 --> O(["Clerk Pass Step 2 records<br/>the full lifecycle"])
```

## Notes
- The Auditor checks for forgotten or overdue setups during the single-pass read.
- Paid-off setups keep their audit trail in the Archive section.
