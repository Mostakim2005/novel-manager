# System Architecture & Template Design (`docs/ARCHITECTURE.md`)

## 1. System Overview
The Novel Writing Agentic Harness is a story-agnostic, multi-agent pipeline designed to draft, critique, and maintain continuity for long-form fiction. It isolates information across three core roles to prevent spoiler leaks and hallucinated retcons.

### Role Firewall
- **Actor (Role A):** Ephemeral, blinded writer. Reads only `handoff.md` and explicitly allowlisted entity sheets. Edits only the chapter prose and its own subsection in the live log.
- **Director & Clerk (Role B):** Omniscient coordinator. Triages user input, enhances briefs using historical/literary libraries, prepares `handoff.md`, integrates scenes, and locks canon during the 5-step Clerk Pass.
- **Auditor (Role C):** Independent beta-reader and critic. Evaluates on-page experience, checks logic/continuity against public reference sheets, and outputs findings strictly to `audit-report.md`.

### Role Write Boundaries

| Role | May write | May not write |
|---|---|---|
| Actor | Assigned chapter file; own two Live Log subsections in `handoff.md` | Any reference file, any brief, any other chapter |
| Director & Clerk | Every story file | Nothing is out of bounds |
| Auditor | `audit-report.md` only | Chapters, canon, briefs, queue |

The Auditor's narrow boundary creates a known lifecycle gap: an audit can issue findings that nobody is assigned to close out. See DEF-008 in `BUGS.md` and §7 below.

---

## 2. Template Architecture

The pipeline was refactored to a lean, modular architecture designed for progressive token conservation. There are **12 templates** in `framework/templates/`, each using `[Story Name]` as a placeholder — no template hardcodes a story name.

| Template | Scope | Volatility |
|---|---|---|
| `handoff.md` | Actor brief + Live Log | Volatile — replaced per assignment |
| `bible.md` | World rules, lore, historical grounding (lean active) | Durable |
| `plot.md` | Story map, reveal gates, Chekhov's guns, active questions | Durable |
| `side-plots.md` | Detailed subplot records, stakes, and progression | Durable modular |
| `public-roster.md` | Public dramatis personae, factions, places | Durable |
| `chapter-summaries.md` | Master index + executive catch-up overviews | Durable master index |
| `summary.md` | Single-chapter modular summary + event log | Per chapter in `summaries/` |
| `audit-report.md` | Auditor findings + disposition | Volatile — replaced per audit |
| `director-queue.md` | Active revision queue + immediate carry-forward beats | Volatile |
| `char-sheet.md` | Per-character profile | Per entity in `chars/` |
| `faction-sheet.md` | Per-faction profile | Per entity in `factions/` |
| `chapter.md` | Chapter prose scaffold | Per chapter in `chapters/` |

Note that `char-sheet.md`, `faction-sheet.md`, `chapter.md`, and `summary.md` are **item** templates copied into `chars/`, `factions/`, `chapters/`, and `summaries/` respectively; the other eight are **root** templates copied to the story root.

All historical audit logs, disproven beliefs, retired questions, completed queue items, and completed multi-arc detailed event logs are externalized into `stories/<story-name>/archive/` to keep active working files permanently de-bloated.

```mermaid
flowchart LR
    subgraph OLD ["Old Setup (14 Templates - High Sync Overhead)"]
        O1["draft.md"]
        O2["draft-secondary.md"]
        O3["director-actor-log.md"]
        O4["director-secondary-actor-log.md"]
        O5["bible.md"]
        O6["historical-grounding.md"]
        O7["plot.md"]
        O8["open-questions.md"]
    end

    subgraph NEW ["Consolidated Setup (Zero Sync Drift)"]
        N1["handoff.md<br/>Brief + Live Log"]
        N2["bible.md<br/>World Rules + Lore + Grounding"]
        N3["plot.md<br/>Story Map + Gates + Guns + Questions"]
    end

    O1 & O2 & O3 & O4 -->|"Merged into"| N1
    O5 & O6 -->|"Merged into"| N2
    O7 & O8 -->|"Merged into"| N3
```

### Consolidated File Roles & The Triad of World Lore
1. **`public-roster.md` (Public Knowledge):**
   - Public Dramatis Personae, visible ranks/titles, active public organizations/factions, and named settings.
   - Contains only facts, reputations, and outlooks that any person or traveler in the setting could know or find out.
   - **Trigger for a new entry:** a named person or place appears on-page. Deep interiority is not required to justify a sheet; being linkable is enough.
2. **`bible.md` (Public World Rules & Common Beliefs):**
   - Core world rules, physics/magic limitations, era, technology, social etiquette, and economic baselines.
   - Common setting lore, folklore, religious doctrine, and public myths (what common people believe or understand).
   - Practical institutional baselines and historical grounding adaptation ledgers.
   - Safe for Actors to read because it establishes cultural context without spoiling secret truths.
   - **Author-only lore lives here when an Actor must obey it without knowing it.** Example: the Blessed-sensing rules include the fact that Julian is undetectable while dormant — an Actor writing him near a Blessed One needs the constraint, even before the reader is told it.
3. **`plot.md` (Director's Secret Vault):**
   - Running story map, plot progression, open threads, and Chekhov's guns tracker.
   - **Secret Lore, Ancient History & Unrevealed Direction**: The objective truth behind myths, secret bloodlines, ancient conspiracies, and future plot direction, paired with explicit Reveal Triggers.
   - Integrated Open Questions & Continuity Register with priority categorization (`Main Plot`, `Side Plots`, `Continuity & Worldbuilding`).
   - **Question states are explicit.** Every question is one of: open, deferred, answered-pending-application, or closed-with-a-ruling. A closed question keeps its ruling text; it is not deleted, because future sessions need to know a thing was decided and why.
4. **`handoff.md` (Lightweight Volatile Brief ~3–5 KB):**
   - Header: Active POV, output path, exact allowlist.
   - Section 1: Raw Author Mandate (Verbatim) + dictation flags.
   - Section 2: The Theory-to-Action Bridge (Model + 3–4 observable behaviors).
   - Section 3: Prescribed Staging & Transitions (Author-aligned unstated connective tissue).
   - Section 4: Strict Guardrails & Knowledge Boundaries ("Do Not Invent").
   - Section 5: Compact Live Exchange.

---

## 3. Data Flow & Lifecycle
1. **User Story Input:** Human provides raw directions, dialogue, or scene ideas.
2. **Director Triage & Theory-to-Action Bridge:** Directs details into 5 buckets (secrets -> `plot.md`, future beats -> `director-queue.md`, setups -> `plot.md`, world facts -> `bible.md`, current scene -> staging prep). Derives observable behavioral rules from `library/` and `bible.md`.
3. **Pre-Handoff Staging Alignment:** Director discusses unstated staging, transitions, and environment with the Author in chat before handoff.
4. **Lightweight Handoff:** Finalized brief written to `handoff.md`.
5. **Actor Execution:** Actor receives `handoff.md`, drafts chapter in `chapters/chXX-<slug>.md`, logs any blockers in `handoff.md`.
6. **Auditor Review:** Auditor generates `audit-report.md`.
7. **Granular Back-Check Clerk Pass:** Director verifies chapter, updates modular summaries (`summaries/`), patches entity sheets, runs the Granular Back-Check Filter on `director-queue.md`, and externalizes settled elements to `archive/` under the Canon Migration Rule.

### State Transitions That Must Stay in Lockstep

A change is not finished when the prose changes. These moves must happen together or the workspace drifts:

| Trigger | Must also update | If skipped |
|---|---|---|
| A chapter is rewritten | `chapter-summaries.md` entry; any `plot.md` setup whose planted text changed | Summary describes prose that no longer exists (DEF-009) |
| The human rules on a question | `plot.md` register (close it with the ruling); affected `bible.md` / sheet entries | Stale answer contradicts new prose |
| A named person appears | `chars/<slug>.md`; `public-roster.md` entry | Prose contains a name with no link target (DEF-009) |
| A character dies | Sheet keeps the record; roster entry moves to Archive | Roster implies a dead person is active |
| An audit is acted on | `audit-report.md` disposition | Report keeps asserting a verdict canon has moved past (DEF-008) |
| A file is edited in bulk | Verify content, not only counts | Silent character corruption (DEF-006) |

---

## 4. Documentation Sync Obligations

Three layers exist and they decay independently:

1. **Prose** (`chapters/`) — the story as written.
2. **Reference layer** (`bible.md`, `plot.md`, `chapter-summaries.md`, `public-roster.md`, `chars/`, `factions/`) — the story as known.
3. **Meta layer** (`docs/`, `audit-report.md`, `director-queue.md`, `handoff.md`) — the story as managed.

The failure mode is that layers 1 and 2 get synced while layer 3 is forgotten, leaving documentation that confidently describes a superseded state. `docs/BUGS.md` DEF-008 is exactly this. When closing a work item, ask which of the three layers it touched and whether the other two are still true.

---

## 5. Story Naming

- Each story is one folder: `stories/<story-slug>/`. The slug is lowercase, hyphenated, no punctuation.
- The human-readable title lives in prose and in the reference files, and may differ from the slug.
- Renaming a story is a **metadata** operation: folder, slug, and title references. It must not change canon. Perform it as a deliberate sweep and record it in every affected History section, because there is no centralized story-name variable (DEF-005).
- Templates must never contain a real story name. `[Story Name]` is the placeholder.

---

## 6. Current Workspace State

| Item | Value |
|---|---|
| Story | *Awakening in the Blackwood* |
| Folder | `stories/awakening-in-the-blackwood/` |
| Chapters | 13, all canon as of 2026-11-02 |
| Chapters rewritten post-audit | 7, 8, 9, 12 |
| Character sheets | 18 |
| Faction sheets | 9 |
| Root story files | 7 |
| Templates | 10 |
| Active revision | None |
| Handoff | Dormant |
| Next chapter | 14, not started |

---

## 7. Known Structural Weakness: The Disposition Gap

The Auditor may write only `audit-report.md`. The Director is not assigned any step that closes an audit's findings out. When the human rules on an audit rather than simply fixing it, nothing in the pipeline state forces the report to reconcile.

Mitigation currently in force: when the human issues rulings on audit findings, the Director rewrites `audit-report.md` as a disposition record — mapping every finding to overruled, fixed, rejected, carried forward, or still open — and explicitly withdraws any superseded verdict. This was done on 2026-11-02 and is the model for future passes.
