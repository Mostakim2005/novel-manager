# Auditor Process - Independent Review Cycle

- **Source:** framework/auditor-guide.md
- **Captures:** The Auditor process type: designation, scoped read, single-pass evaluation, severity-tagged report, triage handoff.

```mermaid
flowchart TD
    A(["Human designates the Auditor role"]) --> B["Load auditor-guide.md"]
    B --> C["Assemble the allowed read set:<br/>chapter, bible, public-roster, referenced sheets,<br/>chapter-summaries, plot Open Questions"]
    C --> D(["Single-pass unified evaluation"])
    D --> E["Tag findings by severity:<br/>CRITICAL BLOCKER, LOGIC-MOTIVE FLAW,<br/>READER CLARITY-SUBTEXT,<br/>CHEKHOV GUNS-NEW OPEN QUESTIONS"]
    E --> F["Replace audit-report.md"]
    F --> G{"Critical blockers found?"}
    G -->|"yes"| H(["Chapter cannot pass until fixed"])
    G -->|"no"| I(["Report feeds Director triage,<br/>director-queue, and the Clerk Pass"])
    H --> J(["Revision cycle resumes"])
    I --> K(["Audit cycle complete"])
```

## Notes
- The Auditor is a separate chat session to avoid Director confirmation bias.
- Secret foreshadowing is audited only when the human explicitly asks.
