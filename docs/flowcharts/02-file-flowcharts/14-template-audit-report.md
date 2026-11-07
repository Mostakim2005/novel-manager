# Template audit-report.md - Critique Structure Algorithm

- **Source file analyzed:** `framework/templates/audit-report.md`
- **Captures:** Audit report assembly: header, verdict, four severity sections, formatting check, replacement rule.

```mermaid
flowchart TD
    A(["Auditor completes the single-pass read"]) --> H["Header: chapter path, active POVs,<br/>overall verdict, reader snapshot"]
    H --> C{"Any POV breach, unverified-knowledge<br/>action, or canon contradiction?"}
    C -->|"yes"| C1["Section 1 CRITICAL BLOCKER: exact issue,<br/>violated sheet, concrete fix;<br/>must fix before approval"]
    C -->|"no"| C1X["Section 1: None found"]
    C1 & C1X --> L{"Causal gap, OOC shift, implausible<br/>politics, tactics, or history?"}
    L -->|"yes"| L1["Section 2 LOGIC-MOTIVE FLAW with label:<br/>confirmed, possible, causal gap"]
    L -->|"no"| L1X["Section 2: None found"]
    L1 & L1X --> R{"Confusing lore, flat dialogue,<br/>pacing drag, surviving AI tells?"}
    R -->|"yes"| R1["Section 3 READER CLARITY and SUBTEXT<br/>with line citations and craft fix"]
    R -->|"no"| R1X["Section 3: None found"]
    R1 & R1X --> K["Section 4 CHEKHOV GUNS: newly planted<br/>setups, forgotten or overdue setups,<br/>new continuity questions for plot.md"]
    K --> FC["Section 5 Formatting and Link Check:<br/>character and pronoun wiki links,<br/>heading and filename slug sync"]
    FC --> W(["Report replaces prior audit-report.md;<br/>human and Director triage fixes into<br/>director-queue and the next handoff"])
```

## Notes
- Verdicts: Ready to Pass, Minor Polish Needed, or Needs Revision - Critical Blockers Found.
- The Auditor judges only what is earned on the page.
