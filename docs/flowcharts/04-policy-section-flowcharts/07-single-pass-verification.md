# Policy - Single-Pass Verification Rule

- **Source:** AGENTS.md rule 11, auditor-guide section 2, director-clerk section 1, actor-guide section 5
- **Captures:** The universal loop-guard applied to every audit, clerk reconciliation, and diff check.

```mermaid
flowchart TD
    A(["Verification task starts:<br/>audit, clerk reconciliation,<br/>proofread, or diff check"]) --> P(["Plan one focused pass"])
    P --> E(["Execute the pass once<br/>across all criteria"])
    E --> R{"Findings recorded<br/>with citations?"}
    R -->|"yes"| D(["Done - report and stop"])
    R -->|"no"| F(["Record the gaps, then stop"])
    D --> G{"Tempted to re-read,<br/>loop, or re-verify?"}
    F --> G
    G -->|"yes"| X(["No - Rule 11 forbids<br/>repeated or chained passes"])
    G -->|"no"| O(["Single-pass discipline maintained"])
```

## Notes
- Origin: DEF-004 - split passes and a redundant Clerk Pass re-read caused agent looping.
- Verification is performed strictly once in a single focused pass.
