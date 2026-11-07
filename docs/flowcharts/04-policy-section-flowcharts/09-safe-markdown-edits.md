# Policy - Safe Markdown Edits and Write Failure

- **Source:** AGENTS.md rule 7, actor-guide section 5
- **Captures:** The safe-edit method selection and the write-failure protocol with method switching.

```mermaid
flowchart TD
    A(["Prose or reference edit needed"]) --> Q{"Edit method choice"}
    Q -->|"small targeted change"| M1["Native file-edit or patch tool<br/>with small context-checked hunks"]
    Q -->|"new or rewritten file"| M2["Direct file-writing tool<br/>passing literal text safely"]
    M1 & M2 --> X{"Write succeeded?"}
    X -->|"yes"| V(["Verify the changed section<br/>or diff once"])
    X -->|"no"| E1(["Stop retrying the same<br/>quoted command"])
    E1 --> E2["Inspect the exact error"]
    E2 --> E3["Record the failure and file state in the<br/>Live Log Actor Activity and Errors"]
    E3 --> E4(["Switch to a safer write method"])
    E4 --> X
    V --> O(["Report success;<br/>never nest a whole chapter<br/>inside shell quotes"])
```

## Notes
- Shell commands must never carry an entire chapter or long Markdown passage in nested quotes.
- After a successful write, verify the changed section once - then stop (Rule 11).
