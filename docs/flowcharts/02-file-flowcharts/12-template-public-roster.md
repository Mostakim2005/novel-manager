# Template public-roster.md - Public Knowledge Filter

- **Source file analyzed:** `framework/templates/public-roster.md`
- **Captures:** The public-knowledge filter deciding what may enter the roster, and roster maintenance.

```mermaid
flowchart TD
    Q{"New entity appears on-page<br/>or is referenced"} --> F{"Could any person, traveler,<br/>or faction in the world know it?"}
    F -->|"public facts, visible reputation,<br/>station, place"| ADD["Add to public-roster.md"]
    F -->|"private motives, secrets,<br/>personal baselines"| NO(["NO - route to char or faction sheet,<br/>or plot.md Secret Lore if unrevealed"])
    ADD --> C1["Section 1 Characters: Name, the Alias<br/>plus sheet link, 2-4 sentence public snapshot"]
    ADD --> C2["Section 2 Active Collectives and Factions:<br/>public identity, reach, visible leadership, aims"]
    ADD --> C3["Section 3 Named Places and Settings:<br/>geography, atmosphere, control, public history"]
    C1 & C2 & C3 --> H["History: chapter-linked changes to<br/>reputations and visible status"]
    H --> AR{"Entity deceased, dissolved,<br/>or left behind?"}
    AR -->|"yes"| AR1(["Move to Archive - Ignore"])
    AR -->|"no"| O(["Roster stays current public knowledge"])
    NO --> O2(["Entity tracked in private sheet<br/>or behind a reveal gate"])
```

## Notes
- The roster is the WHO and WHERE of the lore triad; private truth belongs to sheets or plot.md.
- Entries are added lazily, only when entities appear or are referenced on-page.
