# Template chapter.md - Chapter Naming and Prose Rules

- **Source file analyzed:** `framework/templates/chapter.md`
- **Captures:** Topic-based chapter definition, filename slug construction, heading sync, prose constraints.

```mermaid
flowchart TD
    A(["Director assigns a chapter"]) --> T{"One coherent topic<br/>or dramatic movement?"}
    T -->|"split or merge until true"| T1(["Define the chapter topic boundary;<br/>no fixed word-count target"])
    T -->|"yes"| N
    T1 --> N["Number it zero-padded: chNN"]
    N --> SL["Build slug from title: lowercase,<br/>spaces to single hyphens"]
    SL --> P{"Slug contains punctuation<br/>or apostrophes?"}
    P -->|"yes"| P1["Strip them; keep letters and numbers only"]
    P -->|"no"| P2(["Slug already clean"])
    P1 --> Z
    P2 --> Z["Filename: chapters/chNN-slug.md"]
    Z --> HD["Heading line 1: Chapter N - Topic Title<br/>kept in sync with the slug"]
    HD --> SC["Scenes as Scene blocks with optional labels"]
    SC --> PR["Prose: third-person limited, one POV per scene,<br/>wiki-linked names and pronouns, role knowledge<br/>only, humanizer pass applied"]
    PR --> ST{"Human passes it?"}
    ST -->|"no"| REV(["Stays draft; revision handoff required"])
    ST -->|"yes"| CAN(["Clerk Pass sets canon<br/>via chapter-summaries"])
    REV --> REN{"Title changes later?"}
    CAN --> REN
    REN -->|"yes"| REN1(["Rename file and heading together;<br/>update all references and links"])
    REN -->|"no"| O(["Chapter complete"])
```

## Notes
- A number-only filename is not allowed; the slug must carry the title.
- The slug and the H1 heading must always agree.
