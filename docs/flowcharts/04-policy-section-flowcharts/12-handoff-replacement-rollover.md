# Policy - Handoff Replacement and Live Log Rollover

- **Source:** framework/director-prep.md section 4, handoff template
- **Captures:** Replace-never-append discipline and the Live Log rollover rules.

```mermaid
flowchart TD
    A(["Director prepares a new assignment"]) --> R["Replace handoff.md contents wholesale"]
    R --> N{"Never append:<br/>old briefs are erased"}
    N --> P["Build the primary brief with exact allowlist"]
    P --> S{"Secondary split active?"}
    S -->|"yes"| S1["Build the isolated secondary brief<br/>with its own allowlist"]
    S -->|"no"| S2(["Secondary section marked Inactive"])
    S1 & S2 --> L["Roll over the Live Log in the same pass"]
    L --> L1["Set task or revision ID, handoff date<br/>and version, expected output, status"]
    L1 --> L2["Carry forward ONLY unresolved Actor<br/>requests that still affect this assignment"]
    L2 --> L3(["Wipe completed routine exchanges"])
```

## Notes
- Primary-only and secondary-only allowlists stay strictly isolated.
- The handoff always includes itself in the Actor allowlist.
