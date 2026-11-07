# Policy - Mandatory Humanizer Pass

- **Source:** AGENTS.md rule 6, actor-guide section 5, director-prep, director-clerk
- **Captures:** The humanizer gate every piece of prose must clear, with the content-invariance check.

```mermaid
flowchart TD
    A(["Prose drafted or revised<br/>by any role"]) --> H(["Invoke the humanizer skill - mandatory"])
    H --> S1["Strip AI tells: not-X-but-Y contrasts,<br/>one-line closers, staged run-ups, forced triads,<br/>dash overuse, inflated significance, stock words,<br/>chatbot residue, decorative formatting,<br/>re-explaining what the reader knows"]
    S1 --> V{"What the prose says<br/>100 percent unchanged?"}
    V -->|"no - fact, beat, dialogue,<br/>POV, or link altered"| F(["Fix: restore the content;<br/>only style may change"])
    V -->|"yes"| P{"Protected structure intact:<br/>chapter heading, scene labels,<br/>YAML frontmatter, wiki links?"}
    P -->|"no"| F
    P -->|"yes"| O(["Prose cleared to write or return"])
```

## Notes
- Applies to Actor drafts, Director integration bridges, and any bridged secondary-segment prose.
- Humanizing pre-existing canon prose wholesale requires an explicit human request.
