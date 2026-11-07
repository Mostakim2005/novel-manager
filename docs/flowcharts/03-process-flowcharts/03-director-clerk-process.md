# Director Clerk Process - Canon Maintenance Cycle

- **Source:** framework/director-clerk.md
- **Captures:** The Clerk process type: pass trigger, prose verification, integration, ordered 5 steps, open-question follow-up.

```mermaid
flowchart TD
    A(["Chapter pass trigger: human approval<br/>or moving on without edit requests"]) --> B{"Latest prose exists<br/>in the chapter file?"}
    B -->|"no"| B1(["Obtain the written prose first"])
    B -->|"yes"| C{"Secondary Actor<br/>segment to integrate?"}
    B1 --> C
    C -->|"yes"| C1(["Integrate segments, resolve transitions,<br/>humanizer on bridged prose"])
    C -->|"no"| D
    C1 --> D
    D["Step 1: chapter-summaries entry,<br/>status draft to canon"] --> E["Step 2: plot.md progression, threads,<br/>Chekhov Guns, reveal-gate promotion,<br/>queue cleanup"]
    E --> F["Step 3: patch entity sheets and<br/>public reference files"]
    F --> G["Step 4: Open Questions and<br/>Continuity Register update"]
    G --> H["Step 5: History and Archive pass"]
    H --> I(["Canon locked for the chapter"])
    I --> J{"Open-question session<br/>requested?"}
    J -->|"yes"| K(["Run session protocol:<br/>blocking first, apply answers, archive"]) --> L(["Cycle complete"])
    J -->|"no"| L
```

## Notes
- Steps run once, in order; no re-read loops (Rule 11).
- Only the latest prose actually written counts as canon.
