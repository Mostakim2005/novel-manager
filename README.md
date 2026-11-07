# Novel-Writing Pipeline & Engine

A story-agnostic, multi-agent novel writing engine and structured knowledge-base pipeline designed for Obsidian and autonomous coding agents.

---

## 1. System Architecture

The pipeline enforces a strict **Three-Role Information Firewall**:

```
                              ┌────────────────────────┐
                              │  Human Author/Director │
                              └───────────┬────────────┘
                                          │
                  ┌───────────────────────┴───────────────────────┐
                  ▼                                               ▼
      ┌─────────────────────────┐                     ┌─────────────────────────┐
      │   Role B: Director      │                     │   Role C: Auditor       │
      │   (Intake & Canon Clerk)│                     │   (Independent Beta)    │
      └───────────┬─────────────┘                     └───────────┬─────────────┘
                  │                                               │
                  │ Handoff Brief (Allowlist & Live Log)          │ Audit Report
                  ▼                                               ▼
      ┌─────────────────────────┐                                 │
      │   Role A: Actor         ├─────────────────────────────────┘
      │   (POV Prose Drafter)   │
      └─────────────────────────┘
```

* **Role A: Actor (Default):** Ephemeral character/scene POV drafting. Constrained strictly to handoff allowlist files and POV limited narrative voice.
* **Role B: Director & Clerk:** Human intake triage, reveal gate management, handoff briefing, and canon locking via back-checks.
* **Role C: Auditor:** Fresh reader continuity critique testing logic, motives, and Chekhov's guns without reading ahead.

---

## 2. Directory Layout: Engine vs Stories

```
Novel-Writing/
│
├── [STORY-AGNOSTIC ENGINE]
│   ├── AGENTS.md                  # Root operating router, dictation protocol & role firewalls
│   ├── setup-pipeline.bat         # Bootstrap script for scaffolding new story environments
│   ├── sync.ps1 / sync.bat        # Automated two-way GitHub sync engine
│   ├── .commandcode/skills/       # Agent skills (humanizer prose-polishing pass)
│   ├── framework/                 # Role manuals & archetypal markdown templates
│   │   ├── actor-guide.md         # Actor operating manual
│   │   ├── director-prep.md       # Director phase 1 manual (intake & staging)
│   │   ├── director-clerk.md      # Director phase 2 manual (canon-locking & audits)
│   │   ├── auditor-guide.md       # Beta-reader critique manual
│   │   └── templates/             # Canon templates (bible, plot, handoff, sheets)
│   ├── library/                   # Literary & historical tropes and presets
│   │   ├── presets-historical/    # Court politics, warfare, logistics
│   │   └── presets-literary/      # Character archetypes, dialogue subtext, twists
│   └── docs/                      # Technical documentation & architecture
│       ├── ARCHITECTURE.md        # System architecture & role boundaries
│       └── flowcharts/            # Visual process flowcharts & draw.io diagrams
│
└── [STORY INSTANCES]
    └── stories/awakening-in-the-blackwood/   # Active novel instance
        ├── chapters/              # Drafted manuscript chapters (ch01 - ch14)
        ├── chars/                 # Character dossiers
        ├── factions/              # In-world factions and houses
        ├── summaries/             # Modular per-chapter & arc summaries
        ├── archive/               # Resolved audits & retired planning
        ├── bible.md               # Locked world canon
        ├── plot.md                # Arc pacing & reveal gates
        └── handoff.md             # Active actor brief & live log
```

---

## 3. Automated Syncing

To synchronize local edits (prose, character sheets, engine rules) with the private GitHub repository:

* **From Windows Explorer:** Double-click [`sync.bat`](file:///C:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/sync.bat).
* **From PowerShell:**
  ```powershell
  .\sync.ps1 -Message "Completed chapter 14 revision"
  ```
The sync script auto-fetches, rebases with auto-stash, stages changes, commits with a timestamp, and pushes to `origin/main`.

---

## 4. Bootstrapping a New Story

To start a new isolated story within the engine:
```cmd
setup-pipeline.bat <story-slug>
```
This scaffolds a clean `stories/<story-slug>/` directory with all canon templates pre-populated and ready for Director intake.
