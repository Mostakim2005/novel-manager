# Policy - Historical and Literary Enhancer Construction

- **Source:** framework/director-prep.md section 3, library/LIBRARY-INDEX.md section 4
- **Captures:** The enhancer build checklist: baseline check, extraction quotas, tailoring, stereotype guard, firewall verify.

```mermaid
flowchart TD
    A(["Enhancer block needed for a scene"]) --> B["Check bible section 3: selected preset(s),<br/>active packs, scope, deliberate deviations"]
    B --> C{"Precise historical model<br/>selected?"}
    C -->|"yes"| D["Route scene type via<br/>LIBRARY-INDEX quick-routing matrix"]
    C -->|"no"| E(["Use only the broad comparison<br/>stated in the bible"])
    D --> F["Extract 3-5 historical constraints:<br/>etiquette, logistics, institutional incentives,<br/>converted to concrete scene details"]
    E --> G
    F --> G["Extract 3-5 literary constraints:<br/>leverage shift, proxy argument,<br/>physical task anchoring dialogue"]
    G --> H["Present rules as grounded possibilities<br/>and environmental constraints"]
    H --> I{"Rule overrides human canon<br/>or flattens a stereotype?"}
    I -->|"yes"| I1(["Discard or rework the rule"])
    I -->|"no"| J["Firewall verify: no unrevealed secret,<br/>no future spoiler in the block"]
    I1 --> J
    J --> K(["Paste 5-10 tailored rules into the<br/>handoff enhancer block"])
```

## Notes
- New characters and factions get Historical Grounding sections referencing the same bible baseline.
- Traits are tagged with provenance: human-established, observed on-page, historical context, director inference, unknown.
