# Policy - Chapter Slug and Heading Sync

- **Source:** AGENTS.md rule 4, chapter.md template
- **Captures:** Topic-based chapter definition, filename slug construction, and heading synchronization.

```mermaid
flowchart TD
    A(["Chapter covers one coherent topic<br/>or dramatic movement"]) --> T["Set the title: Chapter N - Topic Title"]
    T --> S["Build the slug: lowercase title,<br/>spaces to single hyphens"]
    S --> P{"Slug contains punctuation<br/>or apostrophes?"}
    P -->|"yes"| P1["Strip them; keep letters and numbers only"]
    P -->|"no"| P2(["Slug already clean"])
    P1 --> Z
    P2 --> Z["Zero-pad the chapter number: chNN"]
    Z --> F["Filename: chapters/chNN-slug.md"]
    F --> Y{"Heading line 1 matches<br/>the filename number and title?"}
    Y -->|"no"| Y1(["Sync them before saving"])
    Y -->|"yes"| L(["Links and references updated<br/>on any later rename"])
    Y1 --> L
```

## Notes
- A number-only filename is not allowed; the slug must carry the title.
- Chapter size follows the topic, not a word-count target.
