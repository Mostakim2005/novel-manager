# Policy - First Gate Chapter Approval Check

- **Source:** framework/director-prep.md section 1
- **Captures:** The stop condition that forces a Clerk Pass before any new handoff preparation.

```mermaid
flowchart TD
    A(["New human input arrives"]) --> G{"Does the input explicitly approve<br/>the previous chapter, or move to the next<br/>beat with no edit requests?"}
    G -->|"yes"| S(["STOP preparation"]) --> C["Load framework/director-clerk.md"] --> CP(["Run the full 5-step Clerk Pass<br/>on the finished chapter first"])
    G -->|"no"| P(["Continue normal preparation:<br/>classifier, enhancer, handoff"])
    CP --> N(["Then prepare the next handoff"])
    P --> N
```

## Notes
- The gate prevents new scenes from being drafted on top of unrecorded canon.
- If no prose exists for the passed chapter, obtain it before locking canon.
