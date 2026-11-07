# Template char-sheet.md - Character Sheet Algorithm

- **Source file analyzed:** `framework/templates/char-sheet.md`
- **Captures:** Character sheet construction and Clerk-Pass update flow with evidence tagging.

```mermaid
flowchart TD
    A(["New character introduced"]) --> Y["YAML frontmatter: aliases with name,<br/>titles, established bynames"]
    Y --> V["Voice Card: speech and manner, core drive,<br/>blind spot"]
    V --> G["Historical Grounding and Story Variation:<br/>counterpart from bible section 3, plausible<br/>pressures, individual variation, open choices"]
    G --> B["Baseline Profile, evidence-tagged:<br/>personality, domain reasoning, education, station,<br/>knowledge access vs verified knowledge, motives,<br/>capabilities - no global intelligence score"]
    B --> CS["Current State: physical, location, constraints"]
    CS --> KE{"Major event permanently changed<br/>how the character thinks or acts?"}
    KE -->|"yes"| KE1["Add 1 concise bullet to Key Experiences"]
    KE -->|"no"| K
    KE1 --> K["Knowledge: hard facts directly witnessed<br/>or confirmed on-page"]
    K --> BE["Beliefs and Assumptions: each tagged<br/>TRUE, FALSE, or ASSUMPTION with reason"]
    BE --> R["Relationships and Leverage per other entity"]
    R --> H["History: chapter-linked state changes"]
    H --> OQ["Open Questions: what the character<br/>must figure out or decide next"]
    OQ --> AR{"Belief disproven, question answered,<br/>state obsolete?"}
    AR -->|"yes"| AR1(["Move to Archive with reason;<br/>never strikethrough active sections"])
    AR -->|"no"| O(["Sheet maintained by Clerk Pass Step 3"])
```

## Notes
- Likely knowledge access is never treated as verified knowledge.
- Provenance tags: human-established, observed on-page, historical context, director inference, unknown.
