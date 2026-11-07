# Docs INDEX.md - Documentation Navigation Algorithm

- **Source file analyzed:** `docs/INDEX.md`
- **Captures:** The Progressive Information Architecture layers and entry-point routing for readers.

```mermaid
flowchart TD
    A(["Reader opens docs/INDEX.md"]) --> L0["Level 0: INDEX.md - layered table of contents<br/>and navigation map"]
    L0 --> Q{"What does the reader need?"}
    Q -->|"system design"| L1["Level 1-2: ARCHITECTURE.md - role firewall,<br/>consolidated template architecture, data flows"]
    Q -->|"capability anchors"| L2["Level 2-3: FEATURES.md - feature catalog with<br/>exact file and line anchors"]
    Q -->|"defect history"| L3["Level 2-3: BUGS.md - defect, RCA,<br/>and refactor resolution log"]
    L1 & L2 & L3 --> E["Key entry points:<br/>AGENTS.md router, setup-pipeline.bat,<br/>framework/ guides, framework/templates/"]
    E --> O(["Navigate to the exact file and section needed"])
```

## Notes
- The PIA layering lets a reader stop at the depth they need instead of reading everything.
