# Docs BUGS.md - Defect Resolution Flow

- **Source file analyzed:** `docs/BUGS.md`
- **Captures:** The defect log pattern (symptom, RCA, resolution, anchors) and the four logged defects DEF-001 to DEF-004.

```mermaid
flowchart TD
    A(["Defect or refactor logged in harness"]) --> D1{"Which defect?"}
    D1 -->|"DEF-001 template consolidation<br/>and broken references"| B1["Symptom: 14-template merge left duplicate headers,<br/>manuals pointed at obsolete paths<br/>RCA: merge without hierarchy refactor<br/>Fix: unified handoff, bible, plot structures;<br/>resynchronized manuals, templates, stories"]
    D1 -->|"DEF-002 bloated setup script"| B2["Symptom: 100-plus line bat creating root stubs,<br/>item templates placed in story root<br/>RCA: redundant checks, wrong routing,<br/>folder nesting friction<br/>Fix: lean script, item templates into chars/ factions/<br/>chapters/, flattened story root"]
    D1 -->|"DEF-003 roster naming confusion"| B3["Symptom: world-roster blurred public vs private,<br/>secret history risked leaking into bible<br/>RCA: two entity representations, no lore triad<br/>Fix: rename to public-roster, formalize<br/>roster-bible-plot triad"]
    D1 -->|"DEF-004 redundant re-read loops"| B4["Symptom: agents looped re-reading chapters,<br/>two-pass audit, Clerk Pass step 1.5 re-read<br/>RCA: procedural guidance split into passes<br/>Fix: unified single-pass audit, removed step 1.5,<br/>added universal Rule 11"]
    B1 & B2 & B3 & B4 --> V["Verify anchors modified across the workspace<br/>and the Obsidian vault copy"]
    V --> O(["Defect closed; symptom, RCA, resolution,<br/>and anchors retained in the log"])
```

## Notes
- Every defect entry preserves the audit trail: symptom, root cause, resolution strategy, modified anchors.
- DEF-004 established the single-pass verification rule now enforced in the audit and clerk phases.
