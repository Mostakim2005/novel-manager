# Docs ARCHITECTURE.md - System Design Algorithm

- **Source file analyzed:** `docs/ARCHITECTURE.md`
- **Captures:** Role firewall, the 14-to-9 template consolidation, the lore triad, and the 5-stage data flow lifecycle.

```mermaid
flowchart TD
    A(["Story-agnostic multi-agent pipeline"]) --> F["Role Firewall"]
    F --> F1["Actor: blinded, reads handoff and allowlist<br/>only, writes chapter and own log sections"]
    F --> F2["Director and Clerk: omniscient triage,<br/>enhancer, integration, canon lock"]
    F --> F3["Auditor: independent beta reader,<br/>writes audit-report only"]
    A --> T["Consolidated Template Architecture"]
    T --> T1["14 legacy templates merged into 9:<br/>draft pair plus two logs become handoff.md;<br/>bible plus historical-grounding merge;<br/>plot plus open-questions merge"]
    T --> T2["Lore Triad placement"]
    T2 --> T2A["public-roster.md: WHO and WHERE - public knowledge"]
    T2 --> T2B["bible.md: HOW and commonly believed - public rules"]
    T2 --> T2C["plot.md: hidden truth and timeline - Director only"]
    A --> D["Data Flow and Lifecycle"]
    D --> D1["1 user story input"]
    D1 --> D2["2 Director triage into 5 buckets"]
    D2 --> D3["3 Actor execution via handoff"]
    D3 --> D4["4 Auditor review on request"]
    D4 --> D5["5 Clerk Pass locks canon"]
    D5 --> D1
```

## Notes
- Zero-sync-drift design: volatile handoff and durable canon live in separate files.
- The lifecycle loop returns to user input after every Clerk Pass.
