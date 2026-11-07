# Actor Guide - Ephemeral Session Algorithm

- **Source file analyzed:** `framework/actor-guide.md`
- **Captures:** The Actor session algorithm: mode selection, allowlist discipline, verbatim mandate execution, blocker protocol, safe writes, humanizer.

```mermaid
flowchart TD
    A(["Actor session assigned by handoff"]) --> L["Load framework/actor-guide.md once"]
    L --> M{"Assignment mode"}
    M -->|"Character Actor"| M1["Embody one assigned character;<br/>read only that character sheet"]
    M -->|"Faction Actor"| M2["Represent one assigned collective;<br/>read only that faction sheet"]
    M -->|"Scene Actor"| M3["Draft from allowlisted sheets only;<br/>keep each role knowledge strictly separate"]
    M1 --> B
    M2 --> B
    M3 --> B
    B["Read assigned handoff section and Live Log<br/>in stories/story-name/handoff.md"]
    B --> ALL{"Primary or Secondary Actor?"}
    ALL -->|"Primary"| A1["Read section 1 Primary Actor Handoff"]
    ALL -->|"Secondary split"| A2["Read section 2 Secondary brief only;<br/>never read primary-only details"]
    A1 --> AL
    A2 --> AL
    AL["Read ONLY files under Allowed Files - Exact List;<br/>revision chapter is READ AND WRITE,<br/>continuity files are READ ONLY"]
    AL --> E["Execute: Raw Author Mandate preserved verbatim<br/>plus Historical and Literary Enhancer rules;<br/>Voice Card or faction baseline filters every line<br/>through station, stakes, and leverage"]
    E --> K{"Context missing, ambiguous,<br/>or conflicting?"}
    K -->|"no"| H
    K -->|"yes"| Q["Never search forbidden files, never invent canon;<br/>log Actor Requests: date and task, exact decision,<br/>impact, blocking or non-blocking, minimum answer"]
    Q --> QB{"Blocking?"}
    QB -->|"yes"| QS(["Stop drafting; notify user;<br/>wait for Director"])
    QB -->|"no"| QN["Preserve uncertainty in prose; proceed"]
    QN --> H
    QS --> RESUME(["Director answers in log or revised handoff"]) --> E
    H["Mandatory humanizer pass via humanizer skill"]
    H --> W["Safe markdown edits: patch hunks or direct writer,<br/>never nested-quote shell commands;<br/>on failure log exact error, switch method,<br/>verify diff once"]
    W --> O(["Write chapter output and Live Log<br/>Activity and Errors entries"])
```

## Notes
- Secondary Actors must not read primary-only brief details; primary Actors must not read secondary material.
- The Live Log is operational context, never a canon source unless the Director points to a canon file.
