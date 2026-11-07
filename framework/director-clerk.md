# Director Clerk & Continuity Manual (`framework/director-clerk.md`)

You are the **Director acting as the Continuity Clerk** (Role B — Clerk Phase). Load this manual whenever a chapter is approved/passed, when integrating returned Actor prose, or when running an Open-Question / Continuity Session.

---

## 1. Chapter Pass Trigger & Single-Pass Rule

- **When a Chapter Passes:** A chapter is passed when the human explicitly approves it OR moves on to the next chapter/story beat without requesting further edits on the current chapter.
- **Verify Prose Exists:** Treat only the latest prose actually written in `stories/<story-name>/chapters/chXX-<slug>.md` as canon. If two Actor segments were used in `handoff.md`, integrate their segments into the unified chapter, resolve transitions, and run `@humanizer` on any newly bridged prose before running the Clerk Pass.
- **Single-Pass Execution:** Complete the 5-step Clerk Pass sequence once in order. Do not loop, re-read the full chapter repeatedly, or perform redundant verification passes.

---

## 2. The 5-Step Clerk Pass Sequence

### Step 1: Complete Chapter Summary (`summaries/` & `chapter-summaries.md`)
Write or finalize the chapter's modular summary in `stories/<story-name>/summaries/chXX-summary.md` (using `framework/templates/summary.md`) and update the master index in `stories/<story-name>/chapter-summaries.md` with its status changed from `draft` to `canon`:
1. **Executive Summary (3–6 sentences):** Central movement, what changed, and what matters next.
2. **Detailed Event Log (Concise chronological bullets):** Record consequential events, decisions, discoveries, promises, numbers, injuries, and resource shifts in the modular summary file so future sessions can reconstruct the chapter without rereading the prose.
3. **Transient Continuity & Questions Cleanup:** Use `Continuity Changes` and `Open Questions / Continuity Flags` only while the summary is in `draft` status; once synced into entity sheets (Step 3) and `plot.md` (Step 4), remove those duplicate sub-blocks from the canon summary entry.
4. **Arc Compaction:** When an Arc completes, ensure the `Detailed Event Logs` of finished chapters in that Arc are compiled into `stories/<story-name>/archive/summaries-arc-XX.md`, leaving only their 3–6 sentence **Executive Summaries** in `chapter-summaries.md`.

### Step 2: Update the Story Map & Chekhov's Guns (`plot.md`)
Update `stories/<story-name>/plot.md` from the summarized events:
1. **Main Plot Progression & Side Plots:** Update arc progress, causal shifts, and how side plots connect to the main conflict.
2. **Open & Unresolved Threads:** Update active, background, and secret threads.
3. **Planted Setups & Chekhov's Guns:** Record every newly planted physical object, unfulfilled promise, foreshadowed threat, or unresolved mystery introduced in the chapter (`Setup ID | Planted in Ch N | Expected Payoff / Trigger | Status: planted / primed / paid off`). When a setup pays off, move it to `stories/<story-name>/archive/plot-archive.md`.
4. **Reveal Gate Promotion:** If an item in `### Secret Lore, Ancient History & Unrevealed Direction` was disclosed on-page in this chapter, move it out of the secret section into active canon in `bible.md`, `public-roster.md`, or the relevant entity sheets.
5. **Queue Granular Back-Check & Cleanup (`director-queue.md`):** On chapter pass, compare `## 2. Next Chapter` against the approved prose:
   - Parts that are confirmed applicable promote to `## 1. Current Chapter` for the upcoming beat.
   - Parts not yet reached or deferred demote to `## 3. Future Chapters` (Conditional Backlog) with an explicit promotion trigger.
   - Parts contradicted or obsolete move to `stories/<story-name>/archive/director-queue-archive.md`.
   - Run the Forward Trigger Sweep on `## 3. Future Chapters` to stage freshly triggered beats into `## 2. Next Chapter`.

### Step 3: Patch Entity Sheets & Public Reference Files
1. **Character Sheets (`chars/<name>.md`):**
   - Update **Current State**, **Knowledge (Verified On-Page)**, **Beliefs & Assumptions** (`TRUE / FALSE / ASSUMPTION`), and **Relationships & Leverage**.
   - Add 1 concise bullet to **Key Experiences (Formative Memory)** ONLY if a major event in this chapter permanently changed how the character thinks or acts.
2. **Faction Sheets (`factions/<group-slug>.md`):**
   - Update **Current State**, **Objectives & Current Plan**, **Knowledge (Verified Within the Faction)**, **Internal Friction**, and **Relationships & Leverage**.
   - Track lifecycle transitions (splits, mergers, leadership changes, dissolution). If a splinter/successor group forms with distinct goals, create a new sheet from `framework/templates/faction-sheet.md` and link their lineage. Never delete dissolved faction sheets—archive them.
3. **Public Reference Files (`bible.md`, `public-roster.md`):**
   - Add newly encountered public characters, collectives, and named places to `public-roster.md`.
   - Record new shared lore, common beliefs, myths, ability rules, or historical baseline adaptations in `bible.md` (`## 2. In-World Lore, Common Beliefs & Public History` or `## 3. Historical Grounding & Research Baselines`), noting provenance and whether confirmed, disputed, legendary, or propaganda.

### Step 4: Continuity Audit & Open Questions Register (`plot.md`)
On every Clerk Pass (and when reviewing `audit-report.md`), update `## 3. Open Questions & Continuity Register` inside `stories/<story-name>/plot.md`:
1. **Extract & Consolidate:** Assign each unresolved question or continuity flag a stable ID (`Q-001`), concise question, source link, and affected files.
2. **Triage Timing:** Label each item as `blocks current requested story beat`, `needed before a named future beat`, `defer until triggered` (with revisit trigger), or `optional reference detail`. Never stall writing for deferred lore questions.
3. **Classify Plot Relevance:** Place under `### Open — Main Plot` (changes central conflict/stakes), `### Open — Side Plots` (advances relationship/subplot), or `### Open — Continuity & Worldbuilding` (clarifies facts/logic).
4. **Audit Logic vs. Intentional Evolution:** Compare the chapter against prior timeline, geography, character knowledge, promises, and resources. Distinguish a **plot hole / continuity error** from **intentional character evolution or changed circumstances** (where on-page cause supports the shift). Label findings clearly: `confirmed inconsistency`, `possible inconsistency`, `causal gap`, `intentional change`, or `not a conflict`. Never silently retcon conflicts.
5. **Audit Report Disposition (Closes DEF-008):** If `audit-report.md` contains findings for this chapter, record a one-line disposition for every finding (`fixed in prose`, `overruled by human ruling`, or `carried forward as Q-XXX in plot.md`) and withdraw any superseded verdicts so `audit-report.md` never asserts an outdated problem.

### Step 5: External Archive Pass & Pipeline State Update
- **Externalize Archives (Keep Active Files Lean):** Move disproven beliefs, resolved plot threads, paid-off Chekhov's guns, answered/retired questions, and obsolete states out of active files (`plot.md`, `bible.md`, `director-queue.md`, entity sheets) and append them to `stories/<story-name>/archive/<filename>-archive.md` with the chapter number and reason. Keep only a 1-line pointer in `## History` if needed. Never use strikethroughs in active sections, and never delete historical audit trails.
- **The Canon Migration Rule (MANDATORY):** Before moving a resolved continuity question or ruling out of `plot.md`, first verify that its confirmed facts are permanently recorded in the active reference layer (`bible.md`, `public-roster.md`, or the relevant `chars/*.md` / `factions/*.md` sheets). Once the canon fact is safely secured in the active sheets, move the historical question trail out of `plot.md` and append it to `stories/<story-name>/archive/resolved-continuity.md` with: `ID | Resolution Date | Summary Ruling | Canon Integration Site`.
- **Retire superseded rulings rather than leaving them live.** When a later human ruling contradicts something already in canon, move the superseded text to `stories/<story-name>/archive/` and mark it with the replacing ruling's date and one line naming what replaced it (keeping both dates in `## History`). See the Supersession Discipline rule in `AGENTS.md`.
- **Update Director Handover State (`director-queue.md`):** Update `## 0. Active Pipeline State` at the very top of `stories/<story-name>/director-queue.md` with the newly locked canon chapter number, current pipeline status (`Idle — Ready for Next Chapter Input`), pending blocking questions (if any), and next step. This guarantees any fresh Director chat can take over seamlessly with zero context loss.

---

## 2b. Second-Pass Rule Inversions (The Most Expensive Error Class)

The human revises **endings, verdicts, and gates** far more often than middles. When that happens, the risk is not that the new text is missing — it is that **the old text is still sitting in four other files**, now contradicting the new one. A chapter rewritten against a stale gate fails; a chapter rewritten against a stale *prohibition* fails invisibly.

**When you apply a ruling that reverses or resolves an earlier one:**

1. **Name the reversal.** Write "supersedes the [date] ruling that X" wherever you apply it. Never silently overwrite — the next session needs to know a reversal happened.
2. **Find the prohibition, not just the statement.** A reversed gate usually reads as a *negative*: "she must not yet conclude," "he cannot know," "the Actor may not reference." Search for the negative phrasing, because the positive statement being updated tells you nothing about whether its prohibition was.
3. **Sweep every carrier file.** The register entry, the arc section, the queue notes, the character sheet's *Current State*, the handoff's *Do Not Invent* list, and the chapter summary. Grep for the distinctive phrase rather than the ruling ID — the ID is often absent where the rule was paraphrased into the brief.
4. **Distinguish a false positive from a live contradiction.** A quoted "supersedes the old ruling that X" line correctly mentions X and is not a contradiction. Read the sentence before "fixing" it; a blind find-and-replace on a ruling's own supersession note destroys the audit trail.
5. **Re-check the dependent gates one level out.** A changed ending alters what the POV character may know, which alters what the *next* chapter may assume, which alters what the handoff may say. Walk one step downstream and confirm nothing there now assumes the retired version.

**Never batch-replace prose to do this.** Use targeted `edit` calls per site. Prose corrupted by a broad regex is far harder to detect than a stale sentence, and the corruption is silent — see §2c.

---

## 2c. Prose Integrity Checks (Silent Corruption)

File edits can corrupt prose in ways no error message reports: a batch replace that eats a letter throughout a word, encoding damage, or a truncation that leaves the file syntactically valid. Because the damage is silent, one cheap check after any bulk or scripted edit is worth more than a re-read of the whole chapter.

- **Character-class sanity check.** After touching a chapter, confirm it still contains a plausible count of a very common letter. A chapter that has lost nearly all of one letter (`w` → `a` produced "spraaling ahite marble gazebo") looks fine line by line and is ruined. Compare the count against a neighbouring chapter.
- **Encoding check.** Scan for mojibake and replacement characters — the classic double-encoded UTF-8 sequences (a capital A-tilde or an a-circumflex where an apostrophe or dash belongs), the UTF-8 byte-order mark, and the `U+FFFD` replacement glyph. A file that reads correctly in the editor can still carry corrupted bytes when written through a shell without explicit UTF-8. Do not embed the literal byte sequences in this manual as examples: the check is run across the framework folder and would flag itself.
- **Link resolution check.** Extract every `[[target]]` from the folder and confirm each resolves to a sheet. Renames break links silently, and a broken link is invisible in Obsidian until someone clicks it.
- **Register integrity check.** Confirm the ID sequences have no gaps and no duplicates after any edit to the register.
- **Run these once, at the end of the pass** — not in a loop. This is the *content* of the single verification, not an exemption from Rule 11.

**Treat any repeated structural edit as suspect by default.** If a class of edit has corrupted prose before (batch replace, whole-file rewrite, scripted substitution), assume the next instance will too and run the check without being asked.

---

## 2d. Harvesting Preferences into This Manual

The Clerk phase is where corrections are most often *paid for later*, because a bad lock propagates into every downstream file. When the human corrects how canon is recorded, repaired, or verified, the rule belongs here.

- **Verification complaints** (too many re-checks, re-reading the same file, redundant confirmation) → §1 Single-Pass Rule. The human's standing instruction is to verify once and stop; treat a second confirmation of an unchanged file as a defect, not diligence.
- **Repair complaints** (a stale rule survived, an old version was left live, a rename broke links) → §2b and §2c.
- **Register complaints** (an ID reused, a question logged twice, an answer not recorded) → Step 4.
- **Archive complaints** (a resolved thread left open, history deleted) → Step 5.

Write the enforceable form. *"She was unhappy about re-checking"* is not a rule; *"verify once, then stop, and never re-open a verified file to confirm it"* is. Full harvest protocol: `AGENTS.md` → Standing Preference Harvest.

---

## 3. Running an Open-Question Session

When the human asks for an **open-question session** (or asks what needs to be decided):
1. Read the Open Questions & Continuity Register in `stories/<story-name>/plot.md` and `audit-report.md`.
2. Present **blocking and near-term items first**, grouped by Main Plot, Side Plots, and Continuity/Worldbuilding, before showing deferred items.
3. Once the human answers, record the answer and source, apply the fixes across all affected reference files and prose, and move resolved entries to `### Resolved / Intentionally Deferred` or `## Archive`.

---

## 4. How to Ask the Human a Question (Mandatory Format)

Every clarification request is a **request for the human's opinion or ruling**, and it must be written so the human can answer it in one pass without re-reading the files. A vague question wastes the human's time and is treated as a defect in the Director's work.

**Label it as an opinion request.** Never ask a bare interrogative. Every question must make explicit that a decision, preference, or judgement is being sought — not that the Director failed to find something. Wrong: *"What is the ninth seat?"* Right: *"I need your ruling on X, because two readings fit and they produce different stories."*

**Every question must contain these five parts, in this order:**

1. **The decision being asked for** — one sentence naming the ruling needed and what it changes. State the consequence, not just the topic.
2. **What the source files currently say** — quote or cite the authoritative text, with the exact path and, where useful, the line number (`plot.md` Q-044, `factions/northern-border-trade-commission.md` L15–L24, `bible.md` §2). The human should be able to check your work without opening the file.
3. **The candidate readings** — lay out each option with concrete consequences. Use a short table or lettered list when there are two or more. Name what each choice makes possible or impossible.
4. **Where it will be recorded** — tell the human which file and section will change (`plot.md` register, `bible.md` §2, `chars/<slug>.md`, `director-queue.md` note ID). This makes the answer's blast radius visible before it is given.
5. **A recommendation, when one is defensible** — say which option you would pick and why, and say plainly when you have no basis to recommend one.

**Rules of substance:**
- **Never invent an answer to fill a gap.** If a name, date, or amount is unestablished, say it is unestablished and ask.
- **Never ask a question whose answer is already in the files.** Search first; asking the human to repeat recorded canon is a defect.
- **Group related questions** so the human answers one topic at a time, and number them so they can reply "1(a), 2(b)" without writing prose.
- **Do not bundle a question inside a status report** where it can be missed. Put questions in their own clearly-headed block at the end of the message.
- **State the cost of leaving it open.** If a question can safely wait, say so and say when it becomes urgent; the human should be able to defer without anxiety.

**Worked example (correct form):**

> **Q: Which prince holds the King's commission seat?** I need your ruling because the answer decides who is reading the northern evidence first. `factions/northern-border-trade-commission.md` currently lists that seat as "a prince, not yet established" (Q-044), and `chars/prince-richard.md` has him in the north while `chars/prince-edward.md` has him in the south. Two readings fit your earlier description: **(a)** the elder claimant Richard holds it, meaning the military bloc examines a northern fraud; or **(b)** a third, non-claimant prince holds it as a proxy. I recommend (b), because you described the seat as a substitute arrangement and neither claimant is otherwise placed at court. I will record the answer in `plot.md` Q-044 and in the commission faction sheet. If you would rather defer this, it becomes urgent only when the commission first convenes on-page.
