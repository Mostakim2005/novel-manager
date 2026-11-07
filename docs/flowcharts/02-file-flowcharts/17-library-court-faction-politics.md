# Preset court-and-faction-politics.md - Section Routing

- **Source file analyzed:** `library/presets-historical/court-and-faction-politics.md`
- **Captures:** Era model selection, pressure-driven section routing, rule extraction for political scenes.

```mermaid
flowchart TD
    A(["Scene involves power, law, money, or status"]) --> S{"Which governance era model<br/>does bible section 3 select?"}
    S -->|"classical Roman"| A1["Section 1A: Senate vs Princeps, clientela,<br/>grain supply volatility, military kingmaking"]
    S -->|"feudal medieval"| A2["Section 1B: vassalage and 40-day service,<br/>liege friction, itinerant courts, castle autonomy"]
    S -->|"imperial Chinese"| A3["Section 1C: Mandate of Heaven, four-way struggle,<br/>censorate, memorials, collective punishment"]
    S -->|"Japanese shogunate"| A4["Section 1D: dual sovereignty, koku, sankin-kotai,<br/>giri vs ninjo, gekokujo"]
    S -->|"early modern colonial"| A5["Section 1E: palace cages, merchant republics,<br/>chartered companies, print propaganda"]
    A1 & A2 & A3 & A4 & A5 --> P{"What pressure drives the scene?"}
    P -->|"rank and etiquette"| P1["Section 2 hierarchies and legal privilege;<br/>Section 3 court etiquette, spatial power, optics"]
    P -->|"intrigue and espionage"| P2["Section 4 faction anatomy, spycraft,<br/>canary traps, poison realism, cutouts"]
    P -->|"cash-flow crisis"| P3["Section 5 agrarian clock, tax farming, monopolies,<br/>smuggling, debasement, sovereign debt leverage"]
    P -->|"religious legitimacy"| P4["Section 6 throne-altar bargain, temple wealth,<br/>sanctuary, omens as weapons"]
    P -->|"succession crisis"| P5["Section 7 information lockdown, regencies,<br/>competing succession laws, treason theater"]
    P1 & P2 & P3 & P4 & P5 --> E["Select 3-5 concrete rules and convert them<br/>into scene-specific constraints"]
    E --> O(["Feed the handoff enhancer block"])
```

## Notes
- If no precise era model is selected, only the broad comparison in bible.md may be used.
- Rules are grounded possibilities, never deterministic personality templates.
