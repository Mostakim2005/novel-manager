# Director Prep - Preparation Phase Algorithm

- **Source file analyzed:** `framework/director-prep.md`
- **Captures:** Director preparation: reading pyramid, first gate, 5-way classifier, sheet creation with provenance, enhancer build, handoff assembly.

```mermaid
flowchart TD
    T(["Trigger: human story input, revision request,<br/>audit review, or handoff preparation"]) --> L["Load framework/director-prep.md"]
    L --> P["Reading pyramid - smallest slices only:<br/>1 plot.md  2 recent chapter-summaries entry<br/>3 director-queue  4 audit-report<br/>5 bible plus library/LIBRARY-INDEX<br/>6 public-roster and relevant sheets<br/>7 chapter prose only when editing or integrating"]
    P --> G{"First gate: input approves previous chapter<br/>or moves on without edit requests?"}
    G -->|"yes"| GS(["STOP prep - Clerk Pass runs first<br/>per director-clerk.md"])
    G -->|"no"| C["5-way input classifier splits every detail"]
    C --> C1["B1 secrets and twists to plot.md Secret Lore<br/>with reveal gate"]
    C --> C2["B2 future beats to director-queue Carry-Forward"]
    C --> C3["B3 setups and ambiguities to plot.md<br/>Chekhov Guns and Open Questions"]
    C --> C4["B4 current world facts to bible, roster,<br/>or entity sheets with provenance tags"]
    C --> C5["B5 current beats and revisions verbatim<br/>to handoff mandate; revision scope to queue"]
    C1 & C2 & C3 & C4 & C5 --> E{"New character or faction<br/>introduced?"}
    E -->|"yes"| E1["Create sheet from template; populate Historical<br/>Grounding and Baseline sections; tag traits:<br/>human-established, observed on-page, historical<br/>context, director inference, unknown"]
    E -->|"no"| E2["Update existing sheets for current facts"]
    E1 & E2 --> H{"Historical model selected<br/>in bible section 3?"}
    H -->|"yes"| H1["Route scene type via LIBRARY-INDEX matrix;<br/>extract 5-10 rules from matched preset sections"]
    H -->|"no"| H2["Use only the broad comparison stated in bible"]
    H1 & H2 --> F["Firewall check: strip any unrevealed secret<br/>from enhancer guidelines"]
    F --> HD["Build handoff.md - replace wholesale:<br/>primary brief default; secondary only for split scenes;<br/>exact allowlist with READ ONLY and READ AND WRITE;<br/>roll over Live Log with task ID, version, output, status"]
    HD --> O(["Hand off to Actor session"])
```

## Notes
- Convenience groupings (protagonist-aligned, opposed, neutral) are temporary labels, never fake faction sheets.
- Unrevealed spoilers are stripped from the mandate only when the Actor role must not know them yet.
