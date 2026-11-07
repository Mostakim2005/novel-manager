# Policy - Story Selection and Auto-Initialization

- **Source:** AGENTS.md section 1, setup-pipeline.bat
- **Captures:** Story folder selection, the single-story shortcut, the multi-story question, and new-story initialization.

```mermaid
flowchart TD
    A(["Session starts"]) --> Q{"How many story folders<br/>exist under stories/?"}
    Q -->|"zero, or new story requested"| N["Run setup-pipeline.bat story-slug<br/>or copy blank templates from framework/templates"]
    N --> N1["Create story folder with empty<br/>chars, factions, chapters subfolders"]
    N1 --> N2(["Never pre-populate with speculation"])
    Q -->|"one"| U(["Use that story folder automatically"])
    Q -->|"several"| H{"Prompt names one?"}
    H -->|"yes"| U2(["Use the named story"])
    H -->|"no"| A1(["Ask one short question before<br/>any story file read or edit"])
    N2 & U & U2 & A1 --> ISO(["Multi-story isolation enforced:<br/>never mix facts, characters, or links<br/>between story folders"])
```

## Notes
- Initialization creates the 7 root files plus empty entity subfolders.
- Continuing an existing story preserves its files; only missing files are created.
