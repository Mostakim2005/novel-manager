# Template handoff.md - Brief Assembly Algorithm

- **Source file analyzed:** `framework/templates/handoff.md`
- **Captures:** How the Director builds each volatile handoff: primary brief, conditional secondary brief, Live Log rollover.

```mermaid
flowchart TD
    A(["New story input arrives"]) --> R["Replace handoff.md wholesale - never append"]
    R --> P["Section 1 Primary Actor Handoff"]
    P --> P1["Assignment: workflow task, mode, target roles,<br/>placement, POV, output path, draft status"]
    P1 --> P2["Raw Author Mandate verbatim: human words,<br/>dialogue, beats; only unrevealed spoilers stripped"]
    P2 --> P3["Historical and Literary Enhancer:<br/>5-10 grounded rules from bible and library"]
    P3 --> P4["Role Knowledge and Scene Context: known facts,<br/>situation, aims, friction, required beats,<br/>do-not-invent list"]
    P4 --> P5["Questions section starts None yet;<br/>Director dispositions Actor requests"]
    P5 --> P6["Allowed Files - Exact List: READ ONLY references<br/>vs READ AND WRITE chapter target;<br/>always includes handoff.md itself"]
    P6 --> P7["Actor Instructions: firewall, humanizer,<br/>POV, slug and link rules"]
    P7 --> D{"Split scene needed:<br/>secrecy, simultaneity,<br/>cast complexity?"}
    D -->|"yes"| S1["Section 2 Secondary Actor Handoff Active:<br/>isolated brief, own allowlist, own output"]
    D -->|"no"| S2(["Section 2 marked Inactive"])
    S1 & S2 --> L["Section 3 Director-Actor Live Log"]
    L --> L1["Current Director Instruction: task ID, role target,<br/>handoff version, output path, status"]
    L1 --> L2(["Actor Requests: None yet"])
    L2 --> L3(["Actor Activity and Errors: None yet"])
    L3 --> L4(["Director Response and Disposition: None yet"])
    L4 --> O(["Handoff ready for Actor session"])
```

## Notes
- Revision targets are marked READ AND WRITE; continuity files are READ ONLY.
- The Live Log is the durable request channel between Director and Actor.
