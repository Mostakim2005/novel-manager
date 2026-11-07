# Docs legacy-agents-monolith-v1.md - Migration Mapping

- **Source file analyzed:** `docs/legacy-agents-monolith-v1.md`
- **Captures:** Legacy v1 14-template artifacts mapped to their v2 consolidated homes; retirement rules.

```mermaid
flowchart TD
    A(["Legacy v1 monolith AGENTS.md<br/>kept for history only"]) --> M{"Which legacy artifact<br/>is referenced?"}
    M -->|"draft.md and draft-secondary.md<br/>plus the two log files"| M1["Merged into handoff.md:<br/>primary brief, secondary brief,<br/>embedded Director-Actor Live Log"]
    M -->|"historical-grounding.md"| M2["Merged into bible.md section 3<br/>Historical Grounding and Research Baselines"]
    M -->|"open-questions.md"| M3["Merged into plot.md section 3<br/>Open Questions and Continuity Register"]
    M -->|"world-roster.md"| M4["Renamed public-roster.md:<br/>strictly public knowledge"]
    M -->|"director-queue.md"| M5(["Retained as Director-only task record;<br/>Actors forbidden"])
    M1 & M2 & M3 & M4 & M5 --> R{"Legacy rule still<br/>relevant in v2?"}
    R -->|"yes: verbatim mandate, allowlists,<br/>reveal gates, Clerk Pass"| R1(["Mapping preserved under v2 file paths<br/>in current AGENTS.md and framework guides"])
    R -->|"no: 14-template layout,<br/>separate log files"| R2(["Retired; documented in BUGS.md DEF-001"])
    R1 & R2 --> O(["Use current framework only;<br/>the legacy file is reference history"])
```

## Notes
- The legacy monolith is the pre-consolidation design; nothing in it overrides the current framework.
- Story approval gates and the humanizer mandate survived the refactor unchanged.
