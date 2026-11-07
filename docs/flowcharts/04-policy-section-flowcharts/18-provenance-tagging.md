# Policy - Provenance Tagging

- **Source:** framework/director-prep.md section 3, char-sheet and faction-sheet templates
- **Captures:** The evidence-tag decision for every meaningful entry in entity sheets.

```mermaid
flowchart TD
    A(["Director records a trait, fact,<br/>or inference in a sheet"]) --> Q1{"Stated by the human?"}
    Q1 -->|"yes"| T1(["Tag human-established"])
    Q1 -->|"no"| Q2{"Shown on-page<br/>in approved prose?"}
    Q2 -->|"yes"| T2(["Tag observed on-page"])
    Q2 -->|"no"| Q3{"Sourced from a selected<br/>historical preset?"}
    Q3 -->|"yes"| T3(["Tag historical context"])
    Q3 -->|"no"| Q4{"Director inference<br/>to fill a gap?"}
    Q4 -->|"yes"| Q5{"Consequential to motive,<br/>plot, or setting?"}
    Q5 -->|"yes"| T4(["Tag director inference - proposal;<br/>consult the human before canon"])
    Q5 -->|"no"| T5(["Tag director inference"])
    Q4 -->|"no"| T6(["Tag unknown - never invent"])
    T1 & T2 & T3 & T4 & T5 & T6 --> O(["Every meaningful entry carries<br/>a provenance tag"])
```

## Notes
- Reasoning ability is tracked by domain, never as a single global intelligence score.
- Historical analogy never silently replaces human-established canon.
