# Actor Process - Cross-Session Lifecycle

- **Source:** framework/actor-guide.md + handoff template
- **Captures:** The Actor process type as a reusable lifecycle: session open, drafting loop, blocker detour, return, and integration.

```mermaid
flowchart TD
    A(["Director replaces handoff.md<br/>and activates the Live Log"]) --> B(["Actor session opens:<br/>primary or secondary"])
    B --> C["Load actor-guide once; read brief,<br/>Live Log, and exact allowlist only"]
    C --> D["Draft: verbatim mandate plus enhancer,<br/>voice and station discipline, role knowledge separation"]
    D --> E{"Blocked by missing,<br/>ambiguous, conflicting context?"}
    E -->|"blocking"| E1(["Log Actor Requests; stop; notify user"])
    E1 --> E2(["Director dispositions from canon,<br/>asks the human, or revises the handoff"]) --> D
    E -->|"non-blocking"| E3(["Preserve uncertainty in prose; proceed"]) --> F
    E -->|"no"| F["Mandatory humanizer pass"]
    F --> G["Safe write to the chapter path or return prose;<br/>record Activity and Errors in the Live Log"]
    G --> H{"Secondary Actor<br/>split was active?"}
    H -->|"yes"| H1(["Director integrates both segments,<br/>resolves transitions, humanizes bridges"])
    H -->|"no"| H2(["Chapter draft complete"])
    H1 --> H2
    H2 --> I(["Human review gate"])
```

## Notes
- The Actor never coordinates with the other Actor by reading their handoff; integration is the Director's job.
- Revision assignments mark the chapter file READ AND WRITE; continuity files stay READ ONLY.
