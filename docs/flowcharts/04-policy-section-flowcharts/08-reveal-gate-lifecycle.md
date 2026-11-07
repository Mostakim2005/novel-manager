# Policy - Reveal Gate and Secret Lore Lifecycle

- **Source:** framework/director-prep.md section 2 bucket 1, director-clerk.md step 2, plot.md template
- **Captures:** How author-level secrets are planted, gated, promoted to canon, and archived.

```mermaid
flowchart TD
    A(["Human reveals a secret truth,<br/>ancient history, or future twist"]) --> R["Record in plot.md Secret Lore:<br/>the truth, who secretly knows,<br/>allowed foreshadowing, explicit reveal trigger"]
    R --> G{"Trigger fired:<br/>disclosed on-page<br/>in a chapter?"}
    G -->|"no"| K(["Keep Director-only; never in bible,<br/>roster, sheets, summaries, or handoff"])
    G -->|"yes"| P["Clerk Pass Step 2 promotion"]
    P --> M["Move truth into active canon:<br/>bible.md, public-roster.md,<br/>or affected entity sheets"]
    M --> C["Remove from Secret Lore section;<br/>leave dated audit trail in History"]
    C --> O(["Secret is now public canon"])
    K --> N(["Re-check the trigger on every Clerk Pass"])
```

## Notes
- A character sheet may hold a secret only if the current Actor cannot read that sheet.
- Foreshadowing rules travel with the secret so hints stay fair-play.
