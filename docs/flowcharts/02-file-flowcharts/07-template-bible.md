# Template bible.md - Fact Placement Algorithm

- **Source file analyzed:** `framework/templates/bible.md`
- **Captures:** Where established facts land in the Bible, and what must be routed elsewhere (lore triad boundary).

```mermaid
flowchart TD
    Q{"New established fact arrives:<br/>does it belong in bible.md?"}
    Q -->|"secret truth or future direction"| PLOT(["NO - plot.md Secret Lore<br/>behind a reveal gate"])
    Q -->|"public entity reputation or place"| ROSTER(["NO - public-roster.md"])
    Q -->|"private character or faction knowledge"| SHEET(["NO - chars/ or factions/ sheet"])
    Q -->|"public world rule, lore, belief,<br/>historical baseline"| B1["Section 1 Core World Rules<br/>and Narration Baseline"]
    B1 --> B2{"Common in-world knowledge<br/>or disputed belief?"}
    B2 -->|"common lore, doctrine, myth"| B2A["Section 2 In-World Lore, Common Beliefs<br/>and Public History with provenance and status:<br/>confirmed, disputed, legendary, propaganda"]
    B2 -->|"research model, era, institutions"| B3["Section 3 Historical Grounding: preset status,<br/>active packs, practical baselines,<br/>adaptation ledger"]
    B2A --> B4
    B3 --> B4{"Materially affects story<br/>only when triggered?"}
    B4 -->|"yes"| B4A["Section 4 Open World Questions - deferred"]
    B4 -->|"no"| B5["Section 5 History: dated,<br/>chapter-linked change record"]
    B4A --> B5
    B5 --> B6{"Superseded or retired?"}
    B6 -->|"yes"| B6A(["Section 6 Archive with chapter,<br/>date, and reason - never deleted"])
    B6 -->|"no"| O(["Stable file: changes only<br/>with human sign-off"])
```

## Notes
- The Bible is Actor-safe: it holds public rules and common beliefs, never secret truths.
- Secret ancient history lives in plot.md until its reveal gate fires.
