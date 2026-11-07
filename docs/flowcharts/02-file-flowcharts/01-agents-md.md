# AGENTS.md - Router and Firewall Algorithm

- **Source file analyzed:** `AGENTS.md`
- **Captures:** Session-start routing: story selection, role detection, firewall enforcement, universal standards, canon gate.

```mermaid
flowchart TD
    S(["Session starts with human input"]) --> SEL{"Story folder identified?"}
    SEL -->|"new story"| INIT["Run setup-pipeline.bat story-slug<br/>or copy framework/templates into stories/story-name/<br/>with empty chars/ factions/ chapters/"]
    SEL -->|"only one story exists"| AUTO["Use that story folder automatically"]
    SEL -->|"several exist, none named"| ASK["Ask one short question before<br/>reading or editing story files"]
    INIT --> ROUTE
    AUTO --> ROUTE
    ASK --> ROUTE
    ROUTE{"Explicit role directive in the prompt?"}
    ROUTE -->|"You are the Director"| DIR["Role B Director and Clerk: omniscient;<br/>load director-prep.md or director-clerk.md by phase"]
    ROUTE -->|"You are the Auditor"| AUD["Role C Auditor: independent critic;<br/>load auditor-guide.md"]
    ROUTE -->|"none - default"| ACT["Role A Actor: ephemeral blinded session;<br/>load actor-guide.md once"]
    DIR --> FIRE
    AUD --> FIRE
    ACT --> FIRE
    FIRE{"Enforce information firewall"}
    FIRE --> READ{"Read boundary"}
    READ -->|"Actor"| R1["AGENTS.md, actor-guide, own handoff section,<br/>Live Log, exact allowlist only"]
    READ -->|"Director"| R2["All story files, library presets, templates,<br/>audit report"]
    READ -->|"Auditor"| R3["Chapter, bible, public-roster, referenced sheets,<br/>summaries, plot Open Questions only"]
    R1 --> WRITE
    R2 --> WRITE
    R3 --> WRITE
    WRITE{"Write boundary"}
    WRITE -->|"Actor"| W1["Assigned chapter path and own Live Log<br/>sections only"]
    WRITE -->|"Director"| W2["All story files; replaces handoff wholesale;<br/>locks canon via Clerk Pass"]
    WRITE -->|"Auditor"| W3["audit-report.md only"]
    W1 --> STD
    W2 --> STD
    W3 --> STD
    STD["Apply the 11 universal standards:<br/>third-person limited POV, wiki-linked names and pronouns,<br/>Name-Alias format, topic chapters with synced slugs,<br/>mature novelist grade, mandatory humanizer pass,<br/>safe markdown edits, revision scope discipline,<br/>reference sufficiency, human input as story material,<br/>single-pass verification"]
    STD --> CANON{"Human passed the chapter?"}
    CANON -->|"no"| DRAFT(["Work remains draft - never canon"])
    CANON -->|"yes"| LOCK(["Clerk Pass locks canon"])
```

## Notes
- Story work acts directly once intent is clear; the confirm-before-act preview rule applies only to coding changes.
- Multi-story isolation: facts, characters, and links never mix between story folders.
