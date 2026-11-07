# Policy - Actor Blocker Protocol

- **Source:** framework/actor-guide.md section 4, handoff template Questions section
- **Captures:** How an Actor handles missing, ambiguous, or conflicting context without breaking the firewall.

```mermaid
flowchart TD
    A(["Actor hits missing, ambiguous,<br/>or conflicting context"]) --> R{"Is the answer perhaps in a<br/>forbidden file?"}
    R -->|"yes or unknown"| R1(["Never open it; never invent<br/>a consequential canon fact"])
    R -->|"no - truly absent"| R1
    R1 --> L["Log Actor Requests in the Live Log:<br/>date and task, exact decision needed,<br/>why it matters, blocking or non-blocking,<br/>minimum answer to unblock"]
    L --> Q{"Blocking?"}
    Q -->|"yes"| S(["Stop drafting; notify the user;<br/>wait for the Director"])
    Q -->|"no"| P(["Preserve uncertainty in the prose;<br/>continue drafting"])
    S --> D["Director evaluates against canon"]
    P --> D2(["Prose returned with the request noted"])
    D --> O1{"Decision source"}
    O1 -->|"established canon"| A1(["Answer recorded in the log"])
    O1 -->|"human decision needed"| A2(["Director asks the human"])
    O1 -->|"genuinely open"| A3(["Director instructs Actor<br/>to preserve uncertainty"])
    A1 & A2 & A3 --> H(["Handoff revised or log updated;<br/>Actor resumes"])
```

## Notes
- The same request is returned in the chat response under Questions or Requests for the Director.
- The Director never erases the Actor's request entries silently.
