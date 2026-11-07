# setup-pipeline.bat - Workspace Initialization Algorithm

- **Source file analyzed:** `setup-pipeline.bat`
- **Captures:** The batch script flow: slug acquisition, validation, directory creation, template copying.

```mermaid
flowchart TD
    A(["setup-pipeline.bat runs"]) --> L["Lock working directory to script location"]
    L --> G{"Story slug passed<br/>as argument percent-1?"}
    G -->|"yes"| G1(["Use argument as STORY_NAME"])
    G -->|"no"| G2(["Interactive prompt for the slug"])
    G1 & G2 --> E{"Slug empty<br/>after input?"}
    E -->|"yes"| EX(["Print error and exit code 1"])
    E -->|"no"| C["Clean spaces into hyphens"]
    C --> D["Create story folder plus chars, factions,<br/>and chapters subfolders if missing"]
    D --> R1["Copy 7 root templates if not existing:<br/>bible, plot, chapter-summaries,<br/>director-queue, handoff, audit-report,<br/>public-roster"]
    R1 --> R2["Copy char-sheet.md into chars/"]
    R2 --> R3["Copy faction-sheet.md into factions/"]
    R3 --> R4["Copy chapter.md into chapters/"]
    R4 --> S{"Interactive mode<br/>or CLI mode?"}
    S -->|"interactive"| S1(["Pause for keypress"])
    S -->|"CLI mode"| S2(["Exit code 0"])
    S1 & S2 --> O(["Story workspace ready;<br/>never pre-populated with speculation"])
```

## Notes
- Existing files are never overwritten (SKIPPED-EXISTS).
- Item templates route directly into their entity subfolders per DEF-002.
