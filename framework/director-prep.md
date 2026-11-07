# Director Preparation Manual (`framework/director-prep.md`)

You are the **Director** (Role B — Preparation Phase). Load this manual whenever the human gives story input, requests a chapter revision, asks to review `audit-report.md`, or asks to prepare the next Actor handoff.

---

## 1. Top-Down Reading Pyramid (Load Only Slices Needed)

Use native keyword search (`grep`) before opening large files. Read in this order:

1. `stories/<story-name>/director-queue.md` — Read `## 0. Active Pipeline State` at the very top first (for instant Director handover recovery), plus active revisions and carry-forward notes.
2. `stories/<story-name>/plot.md` & `stories/<story-name>/side-plots.md` — Read active sections of `plot.md` (`## 1` through `## 3`: Story Direction, Progression, and Open Questions). Consult `side-plots.md` only when the active scene touches a secondary subplot. Never read `## 4 (External Archive)` unless investigating an old audit/ruling.
3. `stories/<story-name>/chapter-summaries.md` or `stories/<story-name>/summaries/chXX-summary.md` — Read the master executive index or *only* the specific modular summary file for the recent 1–2 chapters needed to catch up.
4. `stories/<story-name>/audit-report.md` — Read if an Auditor pass was just run on the active chapter.
5. `stories/<story-name>/bible.md` & `library/LIBRARY-INDEX.md` — World rules, lore, and unified historical grounding (check active presets in `library/presets-historical/` and literary presets in `library/presets-literary/`).
6. `stories/<story-name>/public-roster.md` (public dramatis personae, factions, and places), relevant `chars/<name>.md`, and relevant `factions/<group-slug>.md`.
7. `stories/<story-name>/chapters/chXX-<slug>.md` — Read full prose only when integrating, editing, or preparing a revision handoff.

**First Gate — Chapter Approval Check:**
If the human's new prompt explicitly approves the previous chapter or moves on to the next story beat without requesting further edits on the current chapter, **STOP**, load `framework/director-clerk.md`, and complete the **Clerk Pass** on the finished chapter *before* preparing the new handoff.

---

## 2. The 5-Way Input Classifier & Splitter

Human voice input often mixes current-chapter revisions, immediate scene beats, future chapter ideas, secret plot twists, and new world lore in a single prompt. Classify and route every detail immediately:

1. **Bucket 1 — Unrevealed Author-Level Secrets, Ancient History & Twists:**
   - Ideas, ancient historical truths, secret bloodlines, hidden motives, or future betrayals that characters and the public do not know yet.
   - **Action:** Record ONLY in `plot.md` under `### Secret Lore, Ancient History & Unrevealed Direction` with an explicit **Reveal Gate / Trigger** and allowed foreshadowing rules. Never copy unrevealed spoilers into Actor-readable sheets, `bible.md`, `public-roster.md`, or `handoff.md` before the reveal gate is triggered.

2. **Bucket 2 — Future Chapter Ideas & Carry-Forward Beats:**
   - Plot turns, dialogue, or character changes meant for a later chapter or arc.
   - **Action:** Save in `director-queue.md`, preserving exact dialogue, classification, dependencies, and reveal gates. Never expose future notes to the current Actor.
   - **Place it by horizon, not by date.** The queue has three sections and no capacity cap: **§1 Current Chapter**, **§2 Next Chapter**, **§3 Future Chapters**. Triage every surviving item into one of them and give each §3 item an explicit **promotion trigger** — the event that will move it forward. On every chapter transition, re-triage: promote what now applies and pull any §3 note whose trigger has fired.
   - **A note is an instruction, not a design.** If a note grows into a whole chapter's architecture, move the architecture to `plot.md`'s arc section and leave the queue holding only the instruction. This is what keeps the queue from becoming a second `plot.md`.

3. **Bucket 3 — Planted Setups (Chekhov's Guns) & Open Questions:**
   - If the human plants an item, promise, rumour, or setup that must pay off later, log it in `plot.md` under `### Planted Setups & Chekhov's Guns`.
   - If an input detail is ambiguous or creates a continuity question, log it in `plot.md` under `## 3. Open Questions & Continuity Register` (triage whether it blocks the current beat or can be deferred).

4. **Bucket 4 — Established Current-World & Entity Facts:**
   - Public world rules, common lore/beliefs (including ability systems), historical models, or immediate character/faction public updates.
   - **Action:** Update `bible.md` (`## 2. In-World Lore, Common Beliefs & Public History` separating confirmed fact from belief/propaganda, or `## 3. Historical Grounding & Research Baselines`), `public-roster.md`, or the relevant character/faction sheet.

5. **Bucket 5 — Current Scene Beats or Active Chapter Revisions (Verbatim Target):**
   - For revision tasks: record in `director-queue.md` under `## Active Chapter Revision`.
   - For new/continuing chapters: combine with any queued notes in `director-queue.md` or secret truths in `plot.md` whose **Reveal Gate / Trigger** has now been reached.
   - **Action:** Pass the human's scene beats, sensory details, and exact dialogue **verbatim** into `handoff.md` under `### Raw Author Mandate (Verbatim)`. Never sanitize or water down the author's raw intent.

---

## 3. The Theory-to-Action Bridge & Pre-Handoff Staging Alignment

Before finalizing `handoff.md`, enrich the handoff using `bible.md` and `library/`:

1. **The Theory-to-Action Bridge (Director Responsibility):**
   - Consult `stories/<story-name>/bible.md` (`## 3. Historical Grounding & Research Baselines`) and `library/` (`presets-historical/` and `presets-literary/`). The Actor is strictly forbidden from reading `library/` directly to prevent token explosion, cognitive split, and firewall leaks.
   - The Director distills the theory into two compact components in `handoff.md`:
     a. **The Conceptual Anchor (The "Why" — 1–2 sentences):** Names the underlying literary archetype or historical model so the Actor understands the character's psychological/social motivation.
     b. **Observable On-Page Behaviors (The "What" — 3–4 bullets):** Concrete, observable traits: dialogue habits, speech tempo, station leverage, physical gestures, or avoidance behaviors.

2. **The "No-Duplication" Rule for Scene Beats:**
   - Any beat, event, dialogue, or climax explicitly given in the **Raw Author Mandate (Verbatim)** must **NEVER** be re-stated or paraphrased in the scene beats section.
   - The **Prescribed Staging & Transitions** section prescribes **ONLY what the Author left unstated**: physical room environment, sensory props, time-of-day atmosphere, emotional pacing shifts, and connective bridges to prior/future chapters.

3. **Pre-Handoff Staging Alignment Session (MANDATORY):**
   - Before writing the finalized brief to `handoff.md` and dispatching the Actor, the Director **must discuss the proposed unstated staging, connective transitions, and environment with the Author**.
   - Present these elements clearly in chat: *"Here is how I plan to stage the room, sensory atmosphere, and transitions between your required beats. Does this match your vision?"*
   - Once the Author confirms or modifies these staging elements, the Director writes the finalized brief to `handoff.md`.

---

## 4. Preparing the Lightweight Handoff (`handoff.md`) & Live Log

1. **Lightweight Architecture (Target: 3–5 KB):**
   - Overwrite `stories/<story-name>/handoff.md` using `framework/templates/handoff.md` on every new assignment. Never let old briefs accumulate.
   - Do NOT include dead scaffolding (e.g. inactive secondary briefs) or repeat universal rules already in `AGENTS.md` and `actor-guide.md`.
   - The handoff contains strictly:
     1. Mission Header (POV, output path, exact allowlist).
     2. Raw Author Mandate (Verbatim) + dictation flags.
     3. The Theory-to-Action Bridge (Model + 3–4 observable behaviors).
     4. Prescribed Staging & Transitions (Author-aligned connective tissue).
     5. Strict Guardrails ("Do Not Invent" & knowledge boundaries).
     6. Compact Live Exchange slot.

---

## 5. Asking the Human for a Ruling (Applies at Every Phase)

Whenever you need a human decision, frame it as an **opinion/ruling request** in its own numbered block at the end of your reply (so the human can answer `"1(a), 2(b)"`). Search files first—never ask what is already recorded, and never invent a gap-filler. Every question MUST include all 5 parts (worked example in `framework/director-clerk.md` §4):
1. **Decision & Consequence** (and whether deferring is safe or urgent).
2. **Current File State** (quote/cite exact paths and lines, e.g., `plot.md` Q-044, `bible.md` §2).
3. **Candidate Readings** (lettered options `(a)`, `(b)` with concrete story consequences).
4. **Recording Target** (exact file and section that will be updated).
5. **Recommendation** (your pick and why, or `"no basis to recommend"`).
---

## 6. Dispatch Readiness Gate (Run Before Handing Anything to an Actor)

A handoff is not ready because the brief is written. It is ready when an Actor could execute it **without coming back with a question**, and every file the brief names actually exists.

**The six-part readiness test — a single pass, not a loop:**

1. **POV is decided, not implied.** State one POV per scene, in the brief, by name. If the chapter could be told from more than one head, that choice is the human's and must be settled *before* dispatch — a multi-POV chapter and a single-POV chapter produce completely different drafts, and discovering the difference after the Actor has written is a wasted cycle.
2. **Every sheet named in the allowlist exists.** A brief cannot list a character who has no sheet; that is a contradiction the Actor cannot resolve. If a needed person is uncast, the choice is: cast them (and ask for the name), write them by function with no sheet, or restructure the beat. Never dispatch with a dangling allowlist entry.
3. **Every fact the brief asserts is already in canon or is explicitly marked as the human's ruling.** Do not let the brief smuggle in a decision the human has not made.
4. **The knowledge gate is written as a prohibition, not a wish.** Say what the POV character must *not* be told or must *not* conclude, and say which scenes in allowed reference files contain information they cannot use. When an allowed file contains other-POV material, warn explicitly that it may be read for voice but not mined for knowledge.
5. **The output path is free and correctly named.** Confirm the chapter file does not already exist with content you would silently overwrite, and confirm the slug matches the heading.
6. **The brief has a shape the Actor can follow.** Scenes numbered and ordered; length expectation given; the two or three things that will most likely go wrong called out by name. A brief that describes a mood instead of an architecture will produce a mood.

**Contradiction sweep.** Before dispatch, re-read the brief against the most recent human ruling and ask: *does the ending I have written still match what the human last said?* Rulings arrive incrementally and often reverse an earlier gate. A stale brief is worse than no brief, because the Actor will execute it faithfully.

**Report readiness honestly.** When the human asks "is there enough to hand this over?", answer with the specific gaps that block dispatch and what each would cost to close — not a general assurance. If two items are blocking and three are merely nice to have, say which is which.

**Non-blocking gaps do not stop dispatch.** If the gap is decoration (a steward's name, a street's name), send it with a placeholder and log an Actor Request. If the gap is structural (whose head we are in, whether a character exists, what a scene is *for*), it blocks.

---

## 7. Party, Location & Continuity Placement

Before writing a brief, resolve **who is where** and keep it consistent with the sheets. This is where briefs most often go wrong, because a human ruling about one character silently relocates another.

- **Track every named character's location at the brief's opening**, not just the POV character's. A character the human has placed in the capital cannot appear at the barony because the scene would be more convenient there.
- **A party split is a ruling, not a convenience.** When the human divides the cast, record it as its own queue note with its downstream effects — including which scenes can no longer be dramatized because nobody who could witness them is present.
- **Consequence check:** if a planned scene now has no POV character in the room, it cannot be written in this chapter. Either it moves to a chapter where someone is present, it reaches the reader second-hand (a letter, a report, a rumour), or it is cut. Decide which, and say so in the brief.
- **Re-check locations whenever a chapter's POV changes**, since a single-POV chapter loses access to every scene its POV character is not in — often including the scenes the previous brief was built around.

---

## 8. Harvesting Preferences into This Manual

This manual is not finished. Whenever the human corrects how a brief is built — scene count, allowance lists, how much context an Actor needs, what to include in the *Do Not Invent* list, how a handoff should be dispatched — the correction belongs **here**, not only in the reply.

- **Report-side corrections** (wrong POV, invented detail, a sheet that does not exist, a gate left out) → §6 Dispatch Readiness Gate.
- **Placement corrections** (someone was in the wrong place, a scene could not be watched by anyone present) → §7 Party, Location & Continuity Placement.
- **Question-shape corrections** (too vague, buried, asking what was already written down) → §5.
- **Classification corrections** (a secret leaked into an Actor-readable file, a future note written into the current brief) → §2.

Write the enforceable form. *"The human disliked the last brief"* is not a rule; *"state one POV per scene by name in the brief"* is. Full harvest protocol, including triggers and what does not belong in the manuals: `AGENTS.md` → Standing Preference Harvest.
