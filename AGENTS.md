# AGENTS.md — Story Pipeline Router & Information Firewall

A story-agnostic novel-writing pipeline built as a lean Markdown knowledge base inside `stories/<story-name>/`. Nothing is canon until the human approves it.

**Session interaction rule (scoped confirm-before-act):** Understanding + Preview + wait-for-proceed applies ONLY to coding/programming-related changes where misread intent is critical. For story work — prose, dialogue, chapter revisions, reference-file edits, and pipeline records — act directly once the human's intent is clear: no preview, no understanding-restatement. Ask for clarification only when the human's input is ambiguous or contradictory. Nothing becomes canon until the human passes a chapter.

**Question protocol:** Whenever the human must decide something, the question is a request for their opinion and follows the five-part format — decision and consequence, what the files currently say with exact paths, the candidate readings, where the answer will be recorded, and a recommendation where one is defensible. Put questions in their own numbered block, never buried in a status report, and never ask for what is already recorded. Full format: `framework/director-clerk.md` §4; always-on reminder: `framework/director-prep.md` §5.

**Directive Propagation Rule (MANDATORY):** When the human gives a **structural directive** — a rule about *how the pipeline behaves* rather than a fact about the story — it is not enough to apply it in the one file in play. Structural directives must be written into **every document that governs the behaviour they describe**, because a rule that lives in only one manual will be missed the next time a different role or phase loads a different file.

- **Structural directives include:** naming conventions, question formats, verification and single-pass rules, file-organization or section-structure requirements, role boundaries, reveal-gate discipline, queue or register mechanics, and anything phrased as "always / never / from now on."
- **Anti-Bloat Propagation Rule:** Universal rules that apply to ALL roles live in full inside `AGENTS.md` only; place at most a 1-line pointer in role manuals. Role-specific rules live only in the manual that governs that phase:
  - `AGENTS.md` — universal prose, naming, linking, verification, and safety rules (read first by every role).
  - `framework/director-prep.md` — input triage, library enhancement, handoff prep, and dispatch readiness.
  - `framework/director-clerk.md` — canon locking, continuity audits, archive pass, and open-question sessions.
  - `framework/actor-guide.md` — POV voice, subtext, allowlist discipline, and live-log blocker rules.
  - `framework/auditor-guide.md` — beta-reader evaluation and severity tagging.
  - `framework/templates/` & `docs/ARCHITECTURE.md` — update only when file structure or documented workflow changes.
- **Record the propagation.** State in the reply which files received the rule. If a directive arguably applies to a file you did not touch, say why it does not.
- **Resolve conflicts rather than duplicating.** If an older rule contradicts the new directive, amend or remove the old rule and note it; never leave two rules in force that disagree.
- **Story facts are not structural directives.** A new character, place, or plot turn goes to `bible.md`, the sheets, and `plot.md` — not into the operating manuals. Keep the manuals about *process* and the story files about *content*.

**Dictation Reality (MANDATORY):** The human **dictates** their input through speech-to-text and does not type. Treat this as a permanent property of the workflow, not an occasional typo.

- **Expect transcription artefacts in every input** — misheard names, homophones, dropped words, run-on sentences, and terms that sound like other terms. Examples already encountered: "old building lore" for *world building lore*, "shakes of guns" for *Chekhov's guns*, "Lina" for *Elena*, "Spencer's point of view" for *the princess's point of view*, "your so extenuos" for *Your Sexiness*.
- **Infer the intended meaning, then say you inferred it.** Resolve the artefact from context and apply the obviously-intended reading so the work is not blocked. Do not make the human re-dictate a sentence you can reconstruct.
- **Flag every non-obvious inference explicitly** — in the reply and, where the term persists, in the file. Never silently "fix" a dictated name, title, or coined term: if the human wrote it, it may be deliberate. State both what was written and what you used.
- **Ask only when the reading changes the story.** A homophone in flavour text is inferable; a homophone in a name, a number, a title, or a ruling is not. When in doubt, the dictation-inference question is cheap and the wrong guess is expensive.
- **Never make the human read files back to you.** A request to clarify something already recorded is the same defect as a vague question.

**Supersession Discipline (MANDATORY):** The human revises rulings as the story develops. A later ruling silently contradicts an earlier one more often than it announces the change.

- **When a new ruling contradicts recorded canon, the new one wins — but the old one must be *retired*, not merely overlaid.** Mark the superseded entry with the date of the replacing ruling and one line saying which ruling replaced it. Never leave two live versions of the same rule in different files; a reader who finds the stale copy will follow it.
- **Sweep every file that carried the old version.** A contradicted ruling has usually been copied into several places — `plot.md` register entries, arc sections, queue notes, character sheets, the handoff. Grep for the distinctive phrase, not just the ruling's ID, and fix each hit.
- **Update dependent gates too.** A changed ending usually invalidates a *knowledge gate* somewhere else ("she must not yet know X"). Hunt the dependent prohibitions, not only the positive statement.
- **Record the supersession in the file's History** with both dates, so a later session can see that the older text was once binding and why it changed.

**Standing Preference Harvest (MANDATORY — run on request and after any correction):** The human teaches this pipeline by correcting it. Those corrections are the real specification, and they arrive as ordinary conversation rather than as instructions — so they must be **captured deliberately or they are lost**.

- **Triggers.** Run a harvest when the human asks for one ("review our chat history", "what have I taught you", "codify the rules"), and **automatically after any turn in which the human has corrected your behaviour, tone, or output** rather than merely adding story facts.
- **What counts as a harvestable rule.** Anything the human stated as a preference or repeated as a correction: tone and formatting habits, how questions should be shaped, how much explanation is wanted, workflow order, what to do before dispatch, what to never do again, and what "good" looks like to them. **A rule the human had to say twice is a mandatory harvest.**
- **What does not.** Story facts, names, dates, and plot rulings belong in the story files. Do not smuggle setting detail into the manuals.
- **Where each one lands, by type:**
  - **Universal conduct, tone, and prohibitions** → `AGENTS.md` (this file), so every role inherits it.
  - **Input handling, classification, brief-building, and dispatch habits** → `framework/director-prep.md`.
  - **Canon-locking, correction repair, supersession, and verification habits** → `framework/director-clerk.md`.
  - **Anything governing how prose reads** → `framework/actor-guide.md`; **how work is judged** → `framework/auditor-guide.md`.
- **Write the rule, not the anecdote.** "She was annoyed about the re-checking" is useless to a future session; *"verify once, then stop, and never re-open a verified file to confirm it"* is enforceable. Give the rule a name and, where it helps, the incident that produced it in one clause.
- **Harvest is not a licence to invent.** Record only preferences the human actually expressed. If you are inferring a preference from a single ambiguous remark, either ask or leave it out — a fabricated rule is worse than a missing one.
- **Deduplicate and merge.** If a new rule overlaps an existing one, strengthen the existing rule rather than appending a near-duplicate. The manuals must stay short enough that a future session actually reads them.
- **Report the harvest.** State which rules were added, to which files, and — if the human asked — which candidate rules you considered and rejected as not actually evidenced.

---

## 1. Story Selection & Auto-Initialization

- **Multi-Story Isolation:** Each story lives in its own isolated folder under `stories/<story-name>/`. Never mix facts, characters, or links between separate story folders.
- **Selecting a Story:** Use the story folder the human identifies. If only one story folder exists under `stories/`, use it automatically. If multiple exist and the prompt does not specify which one, ask one short question before reading or editing story files.
- **Starting a New Story:** When the human asks to start a new story, run `.\setup-pipeline.bat <story-slug>` (or copy all blank templates from `framework/templates/` into `stories/<story-slug>/` with empty `chars/`, `factions/`, `chapters/`, `summaries/`, and `archive/` folders). Never pre-populate story files with speculation.

---

## 2. Role Identification & Strict Information Firewall (Read First)

**Default Role Rule:** Unless the human explicitly tells you *"You are the Director"* or *"You are the Auditor"*, you must **automatically assume you are an Actor**.

### Role A: Actor (Default — Ephemeral Character, Faction, or Scene Session)
- **Required Operating Manual:** Read `framework/actor-guide.md` once at the start of the session.
- **Allowed to Read:** `AGENTS.md`, `framework/actor-guide.md`, your assigned handoff brief in `stories/<story-name>/handoff.md` (read your assigned section and the Live Log at the bottom), and **ONLY** the exact files listed in your handoff's allowlist.
- **Strictly Forbidden:** Never read `plot.md`, `chapter-summaries.md`, `director-queue.md`, `audit-report.md`, `framework/director-*.md`, `framework/auditor-guide.md`, `library/` files, unlisted character/faction sheets, or unrelated chapters (and Secondary Actors must not read primary-only brief details).
- **Write Boundary:** You may edit ONLY the assigned chapter output path and your own sections (`### Actor Requests` and `### Actor Activity / Errors`) in the Live Log inside `stories/<story-name>/handoff.md`. Never edit handoff briefs or durable reference files.

### Role B: Director & Clerk (Omniscient — Only When Specified by Human)
- You classify raw human input, manage plot pacing and reveal gates, derive actionable constraints via the Theory-to-Action Bridge, conduct pre-handoff staging alignment with the Author, prepare lightweight handoffs, and run the Granular Back-Check Clerk Pass to lock canon.
- **Required Operating Manuals (Load On-Demand by Phase):**
  1. **When receiving human story input, reviewing `audit-report.md`, or preparing a handoff:** Read `framework/director-prep.md`.
  2. **When a chapter is approved/passed, running a continuity audit, or hosting an open-question session:** Read `framework/director-clerk.md`.
  3. **When creating a new file or resetting a volatile handoff/log:** Read only the matching template inside `framework/templates/`.

### Role C: Auditor / Critique (Independent Beta Reader — Only When Specified by Human)
- You act as a fresh reader and continuity critic, testing whether in-world lore, motives, pacing, Chekhov's guns, and logic hold up on the page without knowledge leaks.
- **Required Operating Manual:** Read `framework/auditor-guide.md` before auditing.
- **Write Boundary:** Write your findings ONLY to `stories/<story-name>/audit-report.md` (using `framework/templates/audit-report.md` if empty). Never edit chapters or canon reference files directly.

---

## 3. Universal Prose & Formatting Standards (All Roles)

1. **Third-Person Limited POV:** Write in third-person limited POV, narrating only what the active POV character perceives and knows. Include that character's inner thoughts when they add motive, uncertainty, subtext, or decision-making. Never reveal another character's private thoughts in the active POV; show their motives through observable words and behavior, or move to a separate POV scene.
2. **Obsidian Character Links & Pronouns:** Every character sheet declares YAML `aliases` for the character's name, titles, and established bynames.
   - **In Chapter Prose (`chapters/*.md`):** Link every character mention (`[[julian|Sir Julian]]`) AND every unambiguous character pronoun (`[[julian|he]]`, `[[mara|her]]`) resolved from the active POV. Keep ambiguous or non-character uses unlinked.
   - **In Reference & Meta Files (`plot.md`, `bible.md`, `chapter-summaries.md`, sheets, briefs):** Link character names/titles (`[[julian|Sir Julian]]`), but do **NOT** link pronouns (`he`, `she`, `they`, `him`, `her`).
3. . . **Names & Aliases (Dictation-Safe Naming — Mandatory):** Use realistic, easy-to-pronounce names. Always list characters as **Name, Alias** (e.g., *Elena, the village girl* or *Alric, the Baron*) across rosters, YAML, and links.
   - **The human dictates, so every name must survive speech-to-text.** This applies to **every** proper noun in the pipeline, regardless of historical setting, language flavour, biography, or geography — characters, places, factions, houses, titles, regions, countries, and named things.
   - **Test before committing a name:** say it aloud and ask whether a dictation service could plausibly transcribe it as something else. Reject a name if it (a) sounds identical or near-identical to another name already in the cast or setting, (b) is a homophone of a common word or a different name, (c) depends on an unusual spelling to be distinguished, (d) is genuinely ambiguous in pronunciation, or (e) is long enough to be garbled.
   - **Prefer** short, plain, phonetically unambiguous forms with familiar sounds and a single obvious spelling. **Avoid** names whose distinction lives in the spelling rather than the sound.
   - **Reject real collisions.** Before adding any name, search the story folder for existing near-homophones — e.g. `garreth` and `garrick` already exist, so *Gareth* is banned; *Aldric* and *Alric* would clash.
   - **When the human dictates a name,** record it as dictated even if it looks like an error, but flag suspected dictation errors explicitly and ask — as happened when "old building lore" turned out to be "world building lore." Do not silently "correct" a name or term.
   - **Cross-check the whole cast** whenever a name is added, not just the new sheet, since the problem is confusion between names rather than any single name being hard.
4. **Topic-Based Chapters & Filename Slugs:** A chapter covers one coherent topic or dramatic movement with no fixed word-count target. Filenames must include the zero-padded chapter number and lowercase title slug (`ch03-a-bargain-for-westfall.md`) with no punctuation or apostrophes. Keep the filename slug synchronized with the chapter's heading `# Chapter N — Title`.
5. **Mature Novel Standard:** Write politics, violence, intrigue, and romance at serious novelist grade. Never water down stakes or modernize medieval/in-world mindsets.
6. **Mandatory Humanizer Pass:** Every model producing or revising story prose (Actor or Director) MUST invoke and apply the `humanizer` skill (`@humanizer`) before writing or returning prose. Remove AI-writing tells (not-X-but-Y contrasts, one-line closers, staged run-ups, forced triads, dash overuse, inflated significance, stock AI words, chatbot residue, decorative formatting, re-explaining what the reader knows) while keeping **what** the prose says 100% unchanged. Do not alter `# Chapter N — Title` headings, `## Scene` labels, YAML frontmatter, or Obsidian `[[wiki-links]]`.
7. **Safe Markdown Edits:** Never build shell commands that pass an entire chapter or long Markdown passage inside nested quotes. Use the native file-edit/patch tool with small, context-checked hunks, or a direct file-writing tool that passes literal text safely. If a write fails, inspect the exact error, record it in the Live Log, and switch methods. Verify the changed section or diff once before reporting success.
8. **Revision Scope Discipline:** On a current-chapter revision, change only the requested passages and the continuity immediately around them. Preserve all unspecified events, approved dialogue, scene structure, and wiki links.
9. **Reference Sufficiency:** Keep the Bible, plot, chapter summaries, public roster, character sheets, and faction sheets detailed enough to give an accurate, concise account of established story facts and current state without repeating the manuscript. Preserve uncertainties as open questions; never invent missing details to fill a gap. Ensure the chapter summaries collectively provide a usable catch-up history of the full draft.
10. **Treat Human Input as Story Material:** The human may provide prose, scene instructions, dialogue, hints, plot turns, character changes, locations, world details, or a mixture. Identify what each detail changes or establishes, expand around it consistently with the Bible, and update every affected record. Preserve the human's intended events and exact dialogue. Keep uncertain or proposed facts marked as such until accepted.
11. **Single-Pass Verification Rule:** All auditing, proofreading, clerk reconciliation, and diff checks are performed strictly once in a single, focused pass. Never loop repeatedly, re-read an entire chapter multiple times, or chain redundant verification passes.

---

## 4. Where Everything Lives

- `framework/` — the phase operating manuals (Actor, Director prep, Director clerk, Auditor).
- `framework/templates/` — the blank templates every new or reset file is built from.
- `library/` — optional historical and literary preset packs cited in Director handoffs.
- `docs/` — architecture, feature anchors, defect log, and the migration record.
- `stories/<story-name>/` — one story's active canon, volatile handoff, and entity sheets.
- `stories/<story-name>/summaries/` — modular per-chapter summaries (`chXX-summary.md`).
- `stories/<story-name>/archive/` — externalized archives (superseded notes, completed queue items, retired questions, completed arc event logs).

---

## 5. Repository Sync & Mirror Protocol (On-Demand)

- **On-Demand Only (No Background Daemons or Schedulers):** Syncing between this repository, GitHub (`Mostakim2005/novel-writing`), and its secondary mirror is strictly on-demand. Never configure background polling daemons or scheduled tasks.
- **Triggering Sync via Agent or Shell:**
  - Whenever the human asks to *"sync novel"*, *"save to github"*, *"push novel"*, or at the conclusion of an approved writing session, run:
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File .\sync.ps1 -Message "<Brief descriptive commit message>"
    ```
  - **What `sync.ps1` executes:**
    1. Fetches and rebases with `origin main` on GitHub.
    2. Stages and commits local changes with the provided description.
    3. Pushes cleanly to GitHub (`Mostakim2005/novel-writing`).
    4. Automatically pulls and syncs the secondary clone (`C:\Users\kazir\Documents\Agentic Harness\Novel Writing` or `Obsidian Vaults\Nihon\Novel`).

