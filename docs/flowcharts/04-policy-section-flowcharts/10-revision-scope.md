# Policy - Revision Scope Discipline

- **Source:** AGENTS.md rule 8, actor-guide section 5
- **Captures:** The bounded-change algorithm for current-chapter revisions.

```mermaid
flowchart TD
    A(["Revision request on the current chapter"]) --> I["Identify exactly the requested passages"]
    I --> S["Change only those passages"]
    S --> C["Update continuity immediately around them"]
    C --> P{"Everything unspecified preserved:<br/>events, approved dialogue,<br/>scene structure, wiki links?"}
    P -->|"no"| R(["Restore the preserved material"])
    R --> V
    P -->|"yes"| V(["Verify the changed section once"])
    V --> O(["Revision returned;<br/>no queued future beat is drafted<br/>unless explicitly assigned"])
```

## Notes
- Revision targets are marked READ AND WRITE in the handoff allowlist.
- The requested changes and the continuity immediately around them are the only edit zone.
