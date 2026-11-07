# Literary Presets - Empty File Gap Flow

- **Source files analyzed:** `library/presets-literary/character-archetypes.md` (EMPTY), `library/presets-literary/dialogue-and-subtext.md` (EMPTY)
- **Captures:** What happens when the routing matrix points at literary presets that contain no rules yet, and the sanctioned fallback.

```mermaid
flowchart TD
    A(["Director routes a scene to literary presets<br/>per the LIBRARY-INDEX matrix"]) --> C{"Open character-archetypes.md"}
    C -->|"file exists"| CE(["File is EMPTY: sections 1-6 are described<br/>in the index but contain no rules"])
    C --> D{"Open dialogue-and-subtext.md"}
    D -->|"file exists"| DE(["File is EMPTY: sections 1-7 are described<br/>in the index but contain no rules"])
    CE & DE --> F{"Fallback: how to build archetype<br/>and subtext guidance now?"}
    F -->|"index section descriptions"| F1["Derive constraints from the LIBRARY-INDEX<br/>section summaries only"]
    F -->|"bible and entity sheets"| F2["Ground in established Voice Cards, beliefs,<br/>and leverage from char and faction sheets"]
    F1 & F2 --> T["Tag any inferred rule as director inference<br/>or proposal until the human accepts it"]
    T --> G{"Blocking gap for<br/>the current scene?"}
    G -->|"yes"| G1(["Ask the human to populate the preset files<br/>or approve the inferred rules"])
    G -->|"no"| G2(["Proceed with the enhancer built from available<br/>sources; never invent canon to fill the gap"])
```

## Notes
- This is a live documentation gap: the index promises archetype matrices and subtext laws that the files do not yet contain.
- Until populated, literary grounding relies on the index descriptions plus entity sheets, with inferences explicitly tagged.
