# Auditor Guide - Independent Critique Algorithm

- **Source file analyzed:** `framework/auditor-guide.md`
- **Captures:** Auditor read boundary, forbidden files, single-pass unified evaluation, four severity tag groups, write boundary.

```mermaid
flowchart TD
    T(["Human designates Auditor role"]) --> L["Load framework/auditor-guide.md"]
    L --> R["Read allowed set: target chapter, bible,<br/>public-roster, referenced char and faction sheets,<br/>chapter-summaries, plot Open Questions Register"]
    R --> X{"Audit requested for secret<br/>foreshadowing specifically?"}
    X -->|"no"| X1(["Never read director-queue, handoff,<br/>or plot Secret Lore"])
    X -->|"yes"| X2(["Human explicitly grants access to<br/>secret foreshadowing material"])
    X1 & X2 --> E["Single-pass unified evaluation, performed once:<br/>reader experience, voice and subtext, motive logic,<br/>pacing and polish, POV firewall, timeline and world logic,<br/>Chekhov tracking, wiki links and slug sync"]
    E --> T1["Tag CRITICAL BLOCKER:<br/>knowledge leak or canon contradiction"]
    E --> T2["Tag LOGIC-MOTIVE FLAW:<br/>confirmed, possible, causal gap"]
    E --> T3["Tag READER CLARITY and SUBTEXT:<br/>confusion, on-the-nose dialogue, AI tells"]
    E --> T4["Tag CHEKHOV GUNS and NEW OPEN QUESTIONS:<br/>planted hooks, overdue setups, new questions"]
    T1 & T2 & T3 & T4 --> W["Write complete critique to audit-report.md only,<br/>replacing the prior report; never edit<br/>chapter or canon files directly"]
    W --> O(["Findings triaged by human and Director<br/>into director-queue and handoff"])
```

## Notes
- The Auditor judges the chapter by what is earned on the page, without Director confirmation bias.
- Findings are grouped so the human and Director can triage fixes immediately.
