# Docs FEATURES.md - Capability Anchor Lookup

- **Source file analyzed:** `docs/FEATURES.md`
- **Captures:** Feature-area routing to exact file and line anchors.

```mermaid
flowchart TD
    A(["Locate a pipeline capability"]) --> Q{"Which feature area?"}
    Q -->|"information firewall and router"| F1["AGENTS.md: role detection and boundaries,<br/>prose standards, humanizer protocol"]
    Q -->|"ephemeral actor engine"| F2["actor-guide.md: allowlist control,<br/>mandate execution, blocker protocol"]
    Q -->|"director preparation and triage"| F3["director-prep.md: reading pyramid,<br/>classifier, library integration, handoff"]
    Q -->|"continuity clerk and canon lock"| F4["director-clerk.md: 5-step Clerk Pass,<br/>open-question session protocol"]
    Q -->|"auditor beta-reader engine"| F5["auditor-guide.md: boundaries, single-pass<br/>audit, severity tagging"]
    Q -->|"workspace automation"| F6["setup-pipeline.bat: batch generator<br/>and template initializer"]
    F1 & F2 & F3 & F4 & F5 & F6 --> J["Jump to the exact file and line anchor<br/>listed in FEATURES.md"]
    J --> O(["Read only the slice needed"])
```

## Notes
- The catalog is the index of record for where each capability lives; anchors were resynchronized after DEF-001.
