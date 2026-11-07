# Human Review Loop - Draft to Canon

- **Source:** AGENTS.md sections 2 and 3, director-clerk.md section 1
- **Captures:** The approval loop process type connecting Actor output to the Clerk Pass.

```mermaid
flowchart TD
    A(["Actor returns draft prose"]) --> H["Human reviews the chapter"]
    H --> Q{"Pass or revise?"}
    Q -->|"requests changes"| R["Director logs verbatim changes in<br/>director-queue Active Chapter Revision"]
    R --> R1["Revision handoff built with the chapter<br/>marked READ AND WRITE"]
    R1 --> R2(["Actor revises only the requested scope"])
    R2 --> H
    Q -->|"approves or moves on"| G(["Chapter pass trigger fires"])
    G --> C(["Clerk Pass locks canon"])
    C --> N(["Next input starts the cycle again"])
```

## Notes
- Passing is explicit approval OR moving on without edit requests.
- Unreturned edits are never assumed applied; only written prose becomes canon.
