# Feature Catalog & Code Anchors (`docs/FEATURES.md`)

This catalog anchors all pipeline capabilities to exact files and structural sections.

*All anchors verified against the on-disk files on 2026-11-02. Line numbers refer to the current workspace at `C:\Users\kazir\Documents\Obsidian Vaults\Nihon\Novel`.*

## 1. Information Firewall & Router

**File:** `AGENTS.md` — 63 lines.

| Capability | Section | Lines |
|---|---|---|
| Story selection & auto-initialization | `## 1` | 9–15 |
| Role identification & firewall | `## 2` | 17–39 |
| — Actor (Role A) | `### Role A` | 21–25 |
| — Director & Clerk (Role B) | `### Role B` | 27–32 |
| — Auditor (Role C) | `### Role C` | 34–39 |
| Universal prose & formatting standards | `## 3` | 41–55 |
| — Third-person limited POV | Rule 1 | 43 |
| — Character links & pronouns | Rule 2 | 44 |
| — Names & aliases | Rule 3 | 45 |
| — Topic-based chapters & filename slugs | Rule 4 | 46 |
| — Mature novel standard | Rule 5 | 47 |
| — Mandatory humanizer pass | Rule 6 | 48 |
| — Safe Markdown edits | Rule 7 | 49 |
| — Revision scope discipline | Rule 8 | 50 |
| — Reference sufficiency | Rule 9 | 51 |
| — Treat human input as story material | Rule 10 | 52 |
| — Single-pass verification rule | Rule 11 | 53 |
| Where everything lives | `## 4` | 57–63 |

## 2. Ephemeral Actor Engine

**File:** `framework/actor-guide.md` — 70 lines.

| Capability | Section | Lines |
|---|---|---|
| Handoff scope & strict allowlist | `## 1` | 7–23 |
| Executing the verbatim mandate & enhancer block | `## 2` | 25–33 |
| How to act: station, friction & subtext | `## 3` | 35–44 |
| Live Director–Actor log & blocker protocol | `## 4` | 46–60 |
| Safe Markdown edits & revision discipline | `## 5` | 62–70 |

## 3. Director Preparation & Input Triage

**File:** `framework/director-prep.md` — 82 lines.

| Capability | Section | Lines |
|---|---|---|
| Top-down reading pyramid (7 steps) | `## 1` | 7–22 |
| 5-way input classifier & splitter | `## 2` | 24–49 |
| Historical grounding & library enhancer | `## 3` | 51–67 |
| Preparing the handoff & Live Log | `## 4` | 69–82 |

## 4. Director Continuity Clerk & Canon Lock

**File:** `framework/director-clerk.md` — 61 lines.

| Capability | Section | Lines |
|---|---|---|
| Chapter pass trigger & single-pass rule | `## 1` | 7–13 |
| The 5-step Clerk Pass sequence | `## 2` | 15–54 |
| — Step 1: chapter summary | `### Step 1` | 17–22 |
| — Step 2: story map & Chekhov's guns | `### Step 2` | 24–30 |
| — Step 3: entity sheets & public reference files | `### Step 3` | 32–41 |
| — Step 4: continuity audit & open questions | `### Step 4` | 43–48 |
| — Step 5: History & Archive pass | `### Step 5` | 50–54 |
| Running an open-question session | `## 3` | 56–61 |

## 5. Auditor / Critic Beta-Reader Engine

**File:** `framework/auditor-guide.md` — 46 lines.

| Capability | Section | Lines |
|---|---|---|
| File access & output boundary | `## 1` | 7–17 |
| Single-pass unified evaluation | `## 2` | 19–37 |
| — reader experience & subtext | | 25–29 |
| — continuity, firewall & setup tracking | | 31–37 |
| Severity tags for `audit-report.md` | `## 3` | 39–46 |

**Known boundary weakness:** the Auditor may write only `audit-report.md`, and no role is assigned the task of closing an audit's findings out after the human rules on them. See `docs/ARCHITECTURE.md` §7 and `BUGS.md` DEF-008.

## 6. Workspace Automation

- **Batch pipeline generator & template initializer:** [`setup-pipeline.bat`](file:///c:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/setup-pipeline.bat) — 85 lines.
  - Root templates → story root; item templates → `chars/`, `factions/`, `chapters/`, `summaries/`.
  - Directories created: `chars/`, `factions/`, `chapters/`, `summaries/`, `archive/`.
  - Templates: 12 total, all using `[Story Name]` as placeholder.

## 7. Template Inventory

**Directory:** `framework/templates/` — 12 files.

| Template | Destination | Scope |
|---|---|---|
| `handoff.md` | story root | Actor brief + Live Log (volatile) |
| `bible.md` | story root | World rules, lore, grounding (lean active) |
| `plot.md` | story root | Story map, gates, guns, question register |
| `side-plots.md` | story root | Detailed subplot records, stakes, and progression |
| `public-roster.md` | story root | Public personae, factions, places |
| `chapter-summaries.md` | story root | Master chapter index + executive summaries |
| `summary.md` | `summaries/` | Single-chapter modular summary + event log |
| `audit-report.md` | story root | Auditor findings + disposition |
| `director-queue.md` | story root | Revision queue + carry-forward beats |
| `char-sheet.md` | `chars/` | Per-character profile |
| `faction-sheet.md` | `factions/` | Per-faction profile |
| `chapter.md` | `chapters/` | Chapter prose scaffold |

## 8. Reference-Layer Sync Features

These are the mechanisms that keep prose, reference and meta layers agreeing. Each exists because of a logged defect.

| Feature | Where | Origin |
|---|---|---|
| Chapter-summary rewrite on prose change | `director-clerk.md` Step 1 | DEF-009 |
| Question closure with retained ruling text | `plot.md` register convention | DEF-008 |
| Character sheet on first on-page appearance | `public-roster.md` header rule | DEF-009 |
| Roster Archive for the deceased | `public-roster.md` §Archive | DEF-009 |
| Audit disposition record | `audit-report.md` §6 convention | DEF-008 |
| Explicit encoding on all file reads | `AGENTS.md` Rule 7; `actor-guide.md` §5 | DEF-006, DEF-007 |
| Corruption sweep after bulk edits | ad hoc, should be a rule | DEF-006 |
| Single-pass verification | `AGENTS.md` Rule 11 | DEF-004 |
