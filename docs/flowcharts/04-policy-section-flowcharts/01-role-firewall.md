# Policy - Role Detection and Information Firewall

- **Source:** AGENTS.md section 2, all four framework guides
- **Captures:** The firewall policy: role detection, then each role's read and write boundaries.

```mermaid
flowchart TD
    S(["Session begins"]) --> D{"Human directive in prompt?"}
    D -->|"You are the Director"| DB["Role B Director and Clerk - omniscient"]
    D -->|"You are the Auditor"| DC["Role C Auditor - independent critic"]
    D -->|"anything else or silent"| DA["Role A Actor - default"]
    DA --> DA1["May read: AGENTS.md, actor-guide,<br/>own handoff section, Live Log,<br/>exact allowlist only"]
    DA --> DA2["May write: assigned chapter path and<br/>own Actor Requests and Activity sections"]
    DA --> DA3(["Never: plot, chapter-summaries, queue,<br/>audit report, director manuals, library,<br/>unlisted sheets, unrelated chapters"])
    DB --> DB1(["May read: all story files, library presets,<br/>templates, audit report"])
    DB --> DB2(["May write: all story files; replaces handoff<br/>wholesale; locks canon via Clerk Pass"])
    DC --> DC1(["May read: chapter, bible, public-roster,<br/>referenced sheets, summaries,<br/>plot Open Questions Register"])
    DC --> DC2(["May write: audit-report.md only"])
    DC --> DC3(["Never: director-queue, handoff, plot Secret Lore<br/>without explicit human request"])
    DA1 & DA2 & DA3 & DB1 & DB2 & DC1 & DC2 & DC3 --> O(["Firewall holds:<br/>no spoiler leaks, no context pollution<br/>across roles"])
```

## Notes
- Secondary Actors additionally must not read primary-only brief details.
- The Director loads manuals on demand by phase: prep, clerk, or template.
