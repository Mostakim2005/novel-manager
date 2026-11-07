# Novel Writing Agentic Harness — Documentation Index

Welcome to the documentation for the story-agnostic novel-writing pipeline.

## Progressive Information Architecture (PIA) Layers

| Level | Document | Description |
|---|---|---|
| **Level 0** | [INDEX.md](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/docs/INDEX.md) | Layered Table of Contents & Navigation Map |
| **Level 1–2** | [ARCHITECTURE.md](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/docs/ARCHITECTURE.md) | System Design, Information Firewall, Consolidated Template Architecture & Data Flows |
| **Level 2–3** | [FEATURES.md](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/docs/FEATURES.md) | Feature Catalog with Direct File & Line Anchors |
| **Level 2–3** | [BUGS.md](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/docs/BUGS.md) | Defect, RCA, and Template Refactor Resolution Log |

## Key Entry Points
- Router & Firewall: [`AGENTS.md`](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/AGENTS.md)
- Workspace Setup Script: [`setup-pipeline.bat`](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/setup-pipeline.bat)
- Operational Framework Guides: `framework/`
- Reusable Templates: `framework/templates/`

## Canon Status

| Item | State |
|---|---|
| Story | *Awakening in the Blackwood* — `stories/awakening-in-the-blackwood/` |
| Chapters | **1–13 canon** (as of 2026-11-02). Chapter 14 not started. |
| Chapters rewritten after audit | 7, 8, 9, 12 |
| Character sheets | 18 |
| Faction sheets | 9 |
| Root story files | 7 (`audit-report`, `bible`, `chapter-summaries`, `director-queue`, `handoff`, `plot`, `public-roster`) |
| Templates | 10 |

## Defect Log Summary

| ID | Subject | State |
|---|---|---|
| DEF-001 | Template consolidation & broken reference sync | Resolved |
| DEF-002 | Batch pipeline streamlining & subfolder routing | Resolved |
| DEF-003 | Public roster renaming & Lore Triad | Resolved |
| DEF-004 | Single-pass verification & loop removal | Resolved |
| DEF-005 | Story rename left dangling references | Resolved (one accepted dead anchor) |
| DEF-006 | Batched string replacement corrupted UTF-8 prose | Resolved; sweep added |
| DEF-007 | `Get-Content` round-trip double-encoded `plot.md` | Resolved; rule adopted |
| DEF-008 | Stale audit report contradicted current canon | Resolved; report rewritten as disposition |
| DEF-009 | Summaries and rosters lagged rewritten prose | Resolved; 5 sheets created |

## Known Remaining Work

Not defects — catalogued craft debt. Full list in `audit-report.md` §6.4.

1. Humanizer pass, sentence level, on Ch 1–4 (punctuation pass is complete).
2. Modern similes in the narrator's voice (guillotine, Persian rugs, freight train, rifle rounds, industrial-grade).
3. Ch 12 line 119 is a broken line with no antecedent.
4. Ch 11's H1 contains a wiki link, violating the plain-heading rule in `AGENTS.md` §3.4.
5. Ch 2's "marched at knifepoint for two miles" contradicts Ch 1's staging.

## Naming Authority

The story is **Awakening in the Blackwood**. It was briefly *Julian-Medieval* in the pre-consolidation pipeline; that name survives only as a historical record in `BUGS.md` DEF-001's anchor and in the History sections that note the rename. Nothing live uses it.
