# Preset warfare-and-logistics.md - Section Routing

- **Source file analyzed:** `library/presets-historical/warfare-and-logistics.md`
- **Captures:** Military baseline selection, campaign-phase routing, rule extraction for conflict scenes.

```mermaid
flowchart TD
    A(["Scene involves war, campaign, or violence"]) --> S{"Which military baseline<br/>does bible section 3 select?"}
    S -->|"classical"| A1["Section 1A: professional legions, auxiliaries,<br/>state fabricae, fortified marching camps"]
    S -->|"feudal medieval"| A2["Section 1B: 40-day service window, household<br/>retinues, mercenary free companies"]
    S -->|"imperial Chinese and steppe"| A3["Section 1C: conscription, tuntian colonies,<br/>riverine power, feigned retreats"]
    S -->|"early modern colonial"| A4["Section 1D: pike and shot, military contractors,<br/>scurvy and tropical attrition"]
    A1 & A2 & A3 & A4 --> P{"What phase of the campaign<br/>is the scene in?"}
    P -->|"march and camp life"| P1["Section 2: calorie and fodder math, march speeds,<br/>foraging radius, camp disease"]
    P -->|"intelligence and signals"| P2["Section 3: blind commander, courier relay,<br/>control collapse once battle starts"]
    P -->|"siege or urban fighting"| P3["Section 4: starvation clock, mining, storming<br/>casualties, laws of surrender"]
    P -->|"pitched battle"| P4["Section 5: armor reality, exhaustion, horse<br/>behavior, morale, rout causes most casualties"]
    P -->|"naval or riverine"| P5["Section 6: oars vs sails, choke points, weather windows"]
    P -->|"aftermath"| P6["Section 7: infection timelines, ransom economy,<br/>mutiny over unpaid arrears"]
    P1 & P2 & P3 & P4 & P5 & P6 --> E["Select 3-5 concrete rules and convert them<br/>into scene-specific constraints"]
    E --> O(["Feed the handoff enhancer block"])
```

## Notes
- Logistics friction (fodder, march speed, disease) is the default grounding for any military scene.
- Eighty percent of casualties happen during the rout - morale, not armor, decides battles.
