# Template faction-sheet.md - Collective Sheet Algorithm

- **Source file analyzed:** `framework/templates/faction-sheet.md`
- **Captures:** Faction sheet construction, lifecycle transitions, successor-sheet lineage rule.

```mermaid
flowchart TD
    A(["New collective matters to the story"]) --> Y["YAML: group_type free-form polity, class,<br/>guild, organization, coalition; aliases"]
    Y --> I["Identity and Decision Process:<br/>kind of collective, leader if any, how it decides"]
    I --> M["Membership, Scope and Structure:<br/>who belongs, reach, subgroups, overlaps"]
    M --> F["Formation and Lifecycle: formed when and why,<br/>status forming-active-divided-merged-dissolved"]
    F --> C["Current State: location, reach, pressures, resources"]
    C --> G["Historical Grounding and Story Variation:<br/>counterpart, plausible structures, internal<br/>variation, open grounding choices"]
    G --> CB["Collective Baseline, evidence-tagged:<br/>competence, resources, information channels,<br/>leadership vs member knowledge, incentives"]
    CB --> VC["Voice and Conduct: norms, rhetoric,<br/>whose voice represents the faction"]
    VC --> OB["Objectives and Current Plan: facts vs proposals"]
    OB --> K["Knowledge Verified Within the Faction"]
    K --> PP["Public Position, Beliefs and Assumptions"]
    PP --> FR["Internal Friction: disagreements, rival interests"]
    FR --> RL["Relationships and Leverage"]
    RL --> H["History: chapter-linked actions and transitions"]
    H --> TR{"Split, merger, rename,<br/>or dissolution on-page?"}
    TR -->|"split with distinct goals"| TR1["Create successor sheet from template,<br/>link lineage both ways"]
    TR -->|"dissolved"| TR2(["Archive status; never delete the sheet"])
    TR -->|"no change"| OQ
    TR1 --> OQ["Open Questions and Archive section"]
    TR2 --> OQ
    OQ --> O(["Sheet updated in Clerk Pass Step 3"])
```

## Notes
- A faction is any collective with shared identity or interest, not just military forces.
- Diverse collectives are never treated as a single mind; leadership knowledge is separated from member knowledge.
