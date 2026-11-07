# Policy - Lore Triad Placement

- **Source:** docs/ARCHITECTURE.md section 2, templates for public-roster, bible, plot
- **Captures:** The fact-placement decision that keeps the Actor-safe triad clean.

```mermaid
flowchart TD
    Q{"New fact: which file owns it?"}
    Q -->|"WHO or WHERE:<br/>public person, collective, place"| A["public-roster.md<br/>public snapshot only"]
    Q -->|"HOW or commonly believed:<br/>world rules, magic limits, lore, myths"| B["bible.md<br/>separate confirmed fact from belief"]
    Q -->|"hidden truth, future direction,<br/>secret history"| C["plot.md Secret Lore<br/>with reveal gate"]
    Q -->|"private to one character or faction"| D["chars/ or factions/ sheet<br/>Knowledge and Beliefs sections"]
    A & B & C & D --> F{"Firewall test:<br/>would this leak to an Actor<br/>who should not know it?"}
    F -->|"yes"| F1(["Route to a Director-only file<br/>or strip from the handoff"])
    F -->|"no"| F2(["Placement valid"])
```

## Notes
- public-roster = who and where; bible = how and what is commonly believed; plot = the hidden truth and timeline.
- Secret history in bible.md is the classic leak this policy prevents (DEF-003).
