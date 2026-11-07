# Library Index - Scene Routing Algorithm

- **Source file analyzed:** `library/LIBRARY-INDEX.md`
- **Captures:** The Quick-Routing Matrix as a decision flow, extraction limits, enhancer placement, firewall check.

```mermaid
flowchart TD
    A(["Director prepares a scene handoff"]) --> I["Identify the primary dramatic mode<br/>of the scene or chapter"]
    I --> M{"Match scene type to a<br/>Quick-Routing Matrix row"}
    M -->|"throne room, senate, audience"| R1["Primary court-and-faction-politics sections 1 and 3<br/>Secondary dialogue-and-subtext sections 1 and 2"]
    M -->|"conspiracy, blackmail, spycraft"| R2["Primary court section 4; secondary dialogue section 3"]
    M -->|"tax, trade, debt, famine"| R3["Primary court section 5; secondary archetypes sections 1-2"]
    M -->|"religious schism, oaths"| R4["Primary court section 6; secondary archetypes section 3"]
    M -->|"march, supply crisis, mutiny"| R5["Primary warfare sections 1-2; secondary archetypes section 2"]
    M -->|"siege, blockade, ambush"| R6["Primary warfare sections 3-4; secondary dialogue section 5"]
    M -->|"pitched battle, melee, volley"| R7["Primary warfare section 5; secondary warfare section 6"]
    M -->|"new character or faction"| R8["Primary archetypes sections 1-5; secondary court section 2"]
    M -->|"romance, marriage, betrayal"| R9["Primary archetypes section 4; secondary dialogue section 4"]
    M -->|"arcs, twists, reveal gates"| R10["Primary dialogue sections 5-6; secondary archetypes section 6"]
    R1 & R2 & R3 & R4 & R5 & R6 & R7 & R8 & R9 & R10 --> X["Open matched preset files at the listed<br/>sections only"]
    X --> E["Extract 5-10 concrete scene-specific rules"]
    E --> T["Tailor to the active story bible:<br/>grounded possibilities, never stereotypes,<br/>never override human canon"]
    T --> F{"Firewall: did any unrevealed<br/>secret leak in?"}
    F -->|"yes"| F1(["Strip it"]) --> DONE
    F -->|"no"| DONE["Paste into handoff Historical and Literary<br/>Enhancer block"]
    DONE --> O(["Handoff enriched"])
```

## Notes
- Adding a new preset: place the file in the right presets folder, number its sections, then register it in the routing matrix and directory.
- Directors never copy-paste entire library files into handoff.md.
