# Defect & Refactor Log (`docs/BUGS.md`)

## DEF-001: Template Consolidation & Broken Reference Synchronization

### Issue Symptom
The framework previously utilized a 14-template setup (`draft.md`, `draft-secondary.md`, `director-actor-log.md`, `director-secondary-actor-log.md`, `historical-grounding.md`, `open-questions.md`, etc.). When template files were merged into 9 core files, the merged files contained raw copy-paste duplicates (multiple H1 headings, repeated History/Archive sections), and all guidance documents (`AGENTS.md`, `actor-guide.md`, `director-prep.md`, `director-clerk.md`, `auditor-guide.md`, `setup-pipeline.bat`) pointed to obsolete file paths.

### Root Cause Analysis (RCA)
1. Merging templates without refactoring their internal markdown hierarchy caused structural collision (e.g., duplicate top-level headers and repeated archive sections in `handoff.md`, `bible.md`, and `plot.md`).
2. Operating manuals retained hardcoded references to deprecated files like `draft.md`, `director-actor-log.md`, `historical-grounding.md`, and `open-questions.md`.
3. `setup-pipeline.bat` attempted to initialize deleted template files and retained obsolete template mapping subroutines.

### Resolution Strategy
1. **Clean Structural Consolidation:**
   - Unified `handoff.md` with hierarchical sections: `## 1. Primary Actor Handoff`, `## 2. Secondary Actor Handoff`, and `## 3. Director–Actor Live Log`.
   - Unified `bible.md` into: `## 1. Core World Rules`, `## 2. In-World Lore & Beliefs`, `## 3. Historical Grounding & Research Baselines`, `## 4. Open World Questions`, with unified `History` and `Archive`.
   - Unified `plot.md` into: `## 1. Story Direction & Progression`, `## 2. Threads & Reveal Gates`, `## 3. Open Questions & Continuity Register`, with unified `Continuity Audit & History` and `Archive`.
2. **Synchronize All References Across Pipeline:**
   - Updated `AGENTS.md` role permissions and read/write boundaries.
   - Updated `framework/actor-guide.md` allowlist and blocker protocols.
   - Updated `framework/director-prep.md` reading pyramid (7 steps), 5-way classifier, and enhancer instructions.
   - Updated `framework/director-clerk.md` 5-step Clerk Pass sequence and open-question session steps.
   - Updated `framework/auditor-guide.md` file boundaries and review targets.
   - Updated `setup-pipeline.bat` root file check and story initialization loops.
3. **Synchronize Template Files Across Story Workspace:**
   - Mirrored updated templates to `stories/julian-medieval/`.

### Anchors Modified
- [`AGENTS.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/AGENTS.md)
- [`setup-pipeline.bat`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/setup-pipeline.bat)
- [`framework/templates/handoff.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/handoff.md)
- [`framework/templates/bible.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/bible.md)
- [`framework/templates/plot.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/plot.md)
- [`framework/templates/audit-report.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/audit-report.md)
- [`framework/templates/chapter-summaries.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/chapter-summaries.md)
- [`framework/templates/char-sheet.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/char-sheet.md)
- [`framework/templates/director-queue.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/director-queue.md)
- [`framework/templates/faction-sheet.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/faction-sheet.md)
- [`framework/actor-guide.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/actor-guide.md)
- [`framework/director-prep.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/director-prep.md)
- [`framework/director-clerk.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/director-clerk.md)
- [`framework/auditor-guide.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/auditor-guide.md)
- [`stories/julian-medieval/*`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/stories/julian-medieval/)

---

## DEF-002: Batch Pipeline Streamlining & Subfolder Template Routing

### Issue Symptom
`setup-pipeline.bat` contained 100+ lines of redundant defensive checks creating empty root stubs, and placed item templates (`char-sheet.md`, `faction-sheet.md`, `chapter.md`) in the story root rather than in their dedicated subdirectories (`chars/`, `factions/`, `chapters/`). In addition, experimental folder nesting in `stories/my-story/` (`director/`, `auditor/`) caused path friction.

### Root Cause Analysis (RCA)
1. Root framework files are already tracked in git and never need empty-file stubbing.
2. Character, faction, and chapter templates belong inside their respective entity subfolders to keep the story root clean.
3. Story isolation in multi-agent LLM harnesses is governed by `AGENTS.md` and `handoff.md` allowlists rather than folder nesting.

### Resolution Strategy
1. Streamlined `setup-pipeline.bat` to a lean ~60-line script that creates directory structures and copies root templates to story root and item templates to `chars/`, `factions/`, and `chapters/`.
2. Flattened `stories/my-story/` to the approved 7-file root structure.

### Anchors Modified
- [`setup-pipeline.bat`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/setup-pipeline.bat)
- [`stories/my-story/*`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/stories/my-story/)

---

## DEF-003: Public Roster Renaming & Setting Lore Triad Formalization

### Issue Symptom
The filename `world-roster.md` created confusion between individual character/faction truth sheets and publicly known entity facts. In addition, there was ambiguity regarding where secret ancient history and unrevealed truths should live versus public world rules and common folklore.

### Root Cause Analysis (RCA)
1. Entities have two representations: full canonical profiles in `chars/<name>.md` and `factions/<slug>.md`, and public reputation facts that any character could know. The name `world-roster.md` failed to emphasize that it represents strictly public knowledge.
2. Placing secret ancient history into `bible.md` risked knowledge leaks to Actor agents.

### Resolution Strategy
1. Renamed `world-roster.md` to `public-roster.md` across templates, stories, operational guides, and setup scripts.
2. Formalized the Lore Triad:
   - `public-roster.md`: Public entities, visible ranks, reputations, and locations (WHO & WHERE).
   - `bible.md`: Public world rules, physics/magic limits, social etiquette, and common folklore/beliefs (HOW & WHAT IS COMMONLY BELIEVED).
   - `plot.md`: Secret ancient history, unrevealed author direction, and plot progression with reveal triggers (THE HIDDEN TRUTH & TIMELINE).

### Anchors Modified
- [`framework/templates/public-roster.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/public-roster.md)
- [`framework/templates/bible.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/bible.md)
- [`framework/templates/plot.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/plot.md)
- [`framework/templates/handoff.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/templates/handoff.md)
- [`framework/director-prep.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/director-prep.md)
- [`framework/director-clerk.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/director-clerk.md)
- [`framework/auditor-guide.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/auditor-guide.md)
- [`setup-pipeline.bat`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/setup-pipeline.bat)
- [`stories/my-story/public-roster.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/stories/my-story/public-roster.md)

---

## DEF-004: Single-Pass Verification Directives & Redundant Loop Removal

### Issue Symptom
AI agents exhibited excessive re-reading and repetitive auditing behavior due to procedural guidance splitting the audit process into multiple explicit passes (`Pass 1` and `Pass 2` in `auditor-guide.md`) and enforcing a redundant end-to-end full chapter re-read in the Clerk Pass (`Step 1.5` in `director-clerk.md`).

### Root Cause Analysis (RCA)
1. Dividing criteria into "Pass 1" (reader experience) and "Pass 2" (logic/firewall) prompted LLM agents to execute two independent, sequential read-throughs of chapter text.
2. Step 1.5 in `director-clerk.md` commanded the agent to compare the summary against the full chapter from start to finish immediately after already writing the summary.
3. The pipeline lacked a universal directive enforcing single-pass verification across all roles.

### Resolution Strategy
1. Consolidated `framework/auditor-guide.md` into a single unified evaluation pass (`## 2. Single-Pass Unified Evaluation`).
2. Removed redundant Step 1.5 from `framework/director-clerk.md` and added explicit single-pass execution rules.
3. Updated `framework/actor-guide.md` to specify verifying diffs once.
4. Added Universal Rule 11 (**Single-Pass Verification Rule**) to `AGENTS.md`.
5. Synchronized all updates across both workspace and Obsidian Vault (`C:\Users\kazir\Documents\Obsidian Vaults\Nihon\Novel`).

### Anchors Modified
- [`AGENTS.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/AGENTS.md#L53)
- [`framework/auditor-guide.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/auditor-guide.md#L19-L38)
- [`framework/director-clerk.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/director-clerk.md#L11-L24)
- [`framework/actor-guide.md`](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Writing/framework/actor-guide.md#L66)
- [`C:\Users\kazir\Documents\Obsidian Vaults\Nihon\Novel\*`](file:///C:/Users/kazir/Documents/Obsidian%20Vaults/Nihon/Novel/)

---

## DEF-005: Story Rename Left Dangling References

### Issue Symptom
The story folder and all live references were renamed from `julian-medieval` to `awakening-in-the-blackwood` (title change to *Awakening in the Blackwood*). Several records still carried the old slug in prose, and `docs/BUGS.md` DEF-001's anchor list still points at `stories/julian-medieval/`, which no longer exists.

### Root Cause Analysis (RCA)
1. The rename was performed on the folder and the story title, but the historical defect log was written earlier and was not revisited.
2. Story-name references inside live reference files are not centralized; each file names the story independently, so a rename is a manual sweep rather than a single edit.

### Resolution Strategy
1. Recorded the rename in `public-roster.md`, `bible.md`, `chapter-summaries.md` and `plot.md` History sections, each explicitly noting that the rename is metadata only and changed no canon.
2. Left the DEF-001 anchor as a historical record of the path at the time the defect was filed. It is annotated here rather than rewritten, because rewriting a defect log to match present paths destroys the record of where the defect actually occurred.

### Anchors Modified
- `stories/awakening-in-the-blackwood/public-roster.md` (History)
- `stories/awakening-in-the-blackwood/bible.md` (History)
- `stories/awakening-in-the-blackwood/chapter-summaries.md` (History)
- `stories/awakening-in-the-blackwood/plot.md` (History)

### Known Dangling Reference (accepted, not fixed)
- DEF-001's `[stories/julian-medieval/*]` anchor above is dead. It documents a path that existed when the defect was filed.

---

## DEF-006: Batched String Replacement Corrupted UTF-8 Prose

### Issue Symptom
A humanizer pass performed with PowerShell batch string replacement silently corrupted character data in five chapter files. Observed forms:
- `f` → `e`: "Heavy" became `eeavy`, "faces" became `aaces`, "front" became `aront`.
- `H` → `ee`: "He" became `ee`, "How" became `eow`.
- `Th` → `hhe`: "The" became `hhe`, "that" became `hhat`, "their" became `hheir`.

Affected files: `ch05`, `ch06`, `ch07`, `ch09` (rewritten from scratch to clear it), and one line of `ch04`. Roughly 70 tokens were damaged. No corruption was visible in the diff output; it surfaced only when reading the affected lines afterward.

### Root Cause Analysis (RCA)
1. **The replacement pairs were built as PowerShell `@()` arrays of two-element arrays, and single-element cases were flattened.** A one-pair array was unrolled to a string, so `$p[0]` became the first *character* of the search string instead of the search string itself. `Fix(file, @(@(a,b)))` therefore replaced every `T` with `h`, then every `h` with `e`, producing `hhe` from `The`.
2. **Replacement ran unguarded over whole-file text.** Each substitution applied to the entire document without confirming the match was a whole word or inside prose rather than a link target.
3. **Verification was measurement-based, not content-based.** The pass counted em dashes and bold spans before and after, which were all correct, so the run reported success while the words themselves were mangled.

### Resolution Strategy
1. Rewrote `ch09` in full from a known-good source rather than patching it, because the damage was too dense to trust a patch.
2. Repaired `ch05`/`ch06` (45 tokens) with word-boundary regex substitution and explicit case handling for sentence starts.
3. Repaired `ch07` and `ch04` token by token against a targeted search for the specific broken words.
4. Added a corruption sweep as a standing check: scan every file for the artifact patterns (`\bee\b`, `\bhhe\b`, `aaces`, `eeavy`, `eow`) plus U+FFFD and mojibake sequences. The sweep now returns clean across the whole story folder.
5. **Rule adopted:** never batch-replace prose with a flattenable array structure. For any Markdown prose edit, use the native `edit` tool with small context-checked hunks, per `AGENTS.md` §3.7, which already prohibited exactly this.

### Anchors Modified
- `stories/awakening-in-the-blackwood/chapters/ch04-the-barons-gamble.md`
- `stories/awakening-in-the-blackwood/chapters/ch05-a-distant-relation-by-decree.md`
- `stories/awakening-in-the-blackwood/chapters/ch06-intellectual-courtship.md`
- `stories/awakening-in-the-blackwood/chapters/ch07-the-blackwood-campaign.md`
- `stories/awakening-in-the-blackwood/chapters/ch09-before-the-royal-court.md`

---

## DEF-007: PowerShell `Get-Content` Round-Trip Double-Encoded `plot.md`

### Issue Symptom
A blank-line cleanup pass on `plot.md` replaced every em dash with the mojibake sequence `â€"` (314 occurrences). Accented and punctuation characters throughout the file were destroyed.

### Root Cause Analysis (RCA)
PowerShell 5.1's `Get-Content` without an explicit `-Encoding` parameter reads UTF-8 as Windows-1252. Writing that content back with `WriteAllLines` then re-encoded the already-corrupted bytes, producing double-encoded output.

### Resolution Strategy
1. Recovered the original text by reversing the transform: read as UTF-8, re-encode via Windows-1252, decode as UTF-8.
2. Hand-repaired the five positions where Windows-1252 has undefined byte slots and the round-trip could not resolve them.
3. Verified the result by character census: 78 em dashes, 28 en dashes, zero mojibake, zero U+FFFD, 25 headings intact.
4. **Rule adopted:** never round-trip a file through `Get-Content`/`WriteAllLines`. Use `System.IO.File` APIs with explicit `UTF8Encoding`, the native `edit`/`write` tools, or `-Encoding utf8` on every read.

### Anchors Modified
- `stories/awakening-in-the-blackwood/plot.md`

---

## DEF-008: Stale Audit Report Contradicted Current Canon

### Issue Symptom
After the human's rulings of 2026-11-02 and the resulting chapter repairs, `audit-report.md` still opened with a live verdict of *"Needs Revision — Critical Blockers Found"* and closed with *"Do not pass Ch 9 to canon in its current state, and do not treat Ch 1–11 as final prose."* Both statements were false: Chapters 1–13 were canon, Ch 9 had been rewritten, and six of the report's nine critical blockers had been overruled by the human or fixed. A fresh reader or a later Director session would have acted on a stale verdict.

### Root Cause Analysis (RCA)
`audit-report.md` is defined as volatile — "replaced on each new audit pass" — but no pass occurred after the rulings. The report recorded findings, not dispositions, so nothing in the pipeline state forced it to reconcile with the repairs it prompted. The Auditor's write boundary (it may write only `audit-report.md`) meant nobody else had a defined responsibility for closing its findings out.

### Resolution Strategy
1. Rewrote `audit-report.md` as a **disposition record** rather than a live verdict: added §6 mapping every original finding to its outcome (overruled / fixed / rejected / carried forward / still open), and marked the original sections as retained-for-the-record.
2. Explicitly withdrew the two false closing statements at the top of the file.
3. Recorded the auditor's factual error at C-01: it recommended keeping lines 101–169 on the grounds that they matched canon, and the human overruled that, keeping 175–275.
4. Left an honest remaining-work list (§6.4) rather than declaring the draft clean.

### Anchors Modified
- `stories/awakening-in-the-blackwood/audit-report.md`

---

## DEF-009: Chapter Summaries and Rosters Lagged the Rewritten Prose

### Issue Symptom
After Chapters 7, 8, 9 and 12 were rewritten, `chapter-summaries.md` still described the discarded stagings: Ch 8 was summarised as a "staged attacks" chapter, Ch 9 as an inquiry into fabricated figures with a dossier beat and a "next stop: the Central Empire" closer, and Ch 12 as opening with a replay of Ch 11's ending. Separately, five named characters who appear on-page (Bram, Joric, Old Caleb, Duke Vaelen, Lord Garrick) had no sheet and no roster entry, violating the roster's own "add entries lazily, only when they appear" rule.

### Root Cause Analysis (RCA)
1. Chapter prose was revised before the reference layer was synced; the Clerk Pass that normally keeps them in lockstep had not been run for the revised chapters.
2. Character sheets were created only when a character needed deep interiority, not when they were named on-page and needed link targets. Those are two different triggers and only the first had been honoured.

### Resolution Strategy
1. Rewrote the Ch 8, 9 and 12 summary entries against the current on-disk prose, including a note in Ch 12 recording why its opening was trimmed.
2. Created five character sheets from on-page evidence only, each tagged with provenance and each recording what is *unknown* rather than inventing it.
3. Added all five to `public-roster.md`; moved Garrick and Reeve Vane to the Archive section as deceased.
4. Rewrote `chars/reeve-vane.md` as a purged, deceased official, which is what closed S-001 and Q-016.
5. Added History entries to `chapter-summaries.md` and `public-roster.md`.

### Anchors Modified
- `stories/awakening-in-the-blackwood/chapter-summaries.md`
- `stories/awakening-in-the-blackwood/public-roster.md`
- `stories/awakening-in-the-blackwood/chars/bram.md` (new)
- `stories/awakening-in-the-blackwood/chars/joric.md` (new)
- `stories/awakening-in-the-blackwood/chars/old-caleb.md` (new)
- `stories/awakening-in-the-blackwood/chars/vaelen.md` (new)
- `stories/awakening-in-the-blackwood/chars/garrick.md` (new)
- `stories/awakening-in-the-blackwood/chars/reeve-vane.md`
