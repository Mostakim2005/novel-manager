# Director Clerk - Canon Lock Algorithm

- **Source file analyzed:** `framework/director-clerk.md`
- **Captures:** Chapter pass trigger, prose verification, segment integration, the ordered 5-step Clerk Pass, open-question session.

```mermaid
flowchart TD
    T(["Trigger: human approves chapter or moves on<br/>without further edit requests"]) --> L["Load framework/director-clerk.md"]
    L --> V{"Latest prose exists in<br/>chapters/chXX-slug.md?"}
    V -->|"no"| VA(["Obtain the written prose first"]) --> INT
    V -->|"yes"| INT{"Two Actor segments<br/>returned?"}
    INT -->|"yes"| INT1(["Integrate segments into unified chapter,<br/>resolve transitions, humanizer on bridged prose"])
    INT -->|"no"| S1
    INT1 --> S1
    S1["Step 1 chapter-summaries.md: executive summary,<br/>chronological event log, continuity changes,<br/>open flags; status draft to canon"]
    S1 --> S2["Step 2 plot.md: plot progression, threads,<br/>Chekhov Guns planted-primed-paid off,<br/>reveal-gate promotion, queue cleanup"]
    S2 --> S3["Step 3 patch entity sheets and public files:<br/>char knowledge-beliefs-relationships-experiences,<br/>faction lifecycle and successor sheets,<br/>public-roster and bible additions"]
    S3 --> S4["Step 4 Open Questions and Continuity Register:<br/>Q-IDs, timing triage, relevance class,<br/>inconsistency labels"]
    S4 --> S5["Step 5 History and Archive:<br/>dated transitions to History,<br/>obsolete to Archive with chapter and reason"]
    S5 --> O(["Chapter locked as canon"])
    O --> Q{"Human requests an<br/>open-question session?"}
    Q -->|"yes"| Q1["Read register and audit-report; blocking and<br/>near-term first, grouped; record answers with source;<br/>apply fixes; move resolved to archive"]
    Q -->|"no"| Q2(["Done"])
```

## Notes
- The 5 steps run once, in order; no looping or redundant re-reads (Rule 11).
- A chapter passes on explicit approval OR on the human moving on without edit requests.
