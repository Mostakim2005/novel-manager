# Policy - Secondary Actor Split

- **Source:** framework/director-prep.md section 4, handoff template section 2
- **Captures:** When to split a scene into a secondary Actor session and how isolation is enforced.

```mermaid
flowchart TD
    A(["Scene too complex for one handoff?"]) --> C{"Risk of knowledge leakage<br/>from simultaneity, secrecy,<br/>or cast complexity?"}
    C -->|"no"| N(["Default: one Primary Actor handles<br/>multiple roles with clear POV<br/>and a manageable allowlist"])
    C -->|"yes"| S["Activate Section 2 Secondary Actor Handoff"]
    S --> S1["Divide work by scene, POV,<br/>or knowledge boundary"]
    S1 --> S2["Secondary gets its own brief,<br/>own allowlist, own output path<br/>or return channel"]
    S2 --> I["Isolation enforced:<br/>primary never reads the secondary brief,<br/>secondary never reads primary-only material"]
    I --> D["Director integrates both segments,<br/>resolves transitions, humanizes bridges,<br/>then runs the Clerk Pass"]
```

## Notes
- The secondary section is marked Inactive when unused.
- Temporary convenience groupings (protagonist-aligned, opposed, neutral) never become fake faction sheets.
