# Director Queue — Revisions & Carry-Forward Input (DIRECTOR ONLY)

*Task-management record for mixed human input. This is not story canon, a chapter summary, or an Actor handoff. Keep it current when replacing `handoff.md`; Actors must never read it.*

## 0. The Triage Pipeline

There is **no capacity limit**, but this file must not become a second `plot.md`. Its discipline is **placement, not deletion**. On every human input:

1. **Split** the input into revisions / lore facts / future beats / open questions / planted setups (see `framework/director-prep.md` §2).
2. **Route the non-queue buckets first** — lore to `bible.md` and sheets, questions to `plot.md`'s register, setups to `plot.md`'s Chekhov section. Only scheduled material stays here.
3. **Triage each remaining item by horizon** into §1, §2, or §3.
4. **Re-triage at every chapter transition**, promoting §2 upward and pulling any §3 item whose trigger fired.
5. **Merge duplicates** and record the merge in Queue History.
6. **Archive what is applied**, with the chapter number where its canon now lives.

**Every §3 item must name a promotion trigger.** A note that survives two chapter transitions without its trigger firing means the trigger is wrong or the note belongs in `plot.md` as an arc beat.

---

## 1. Current Chapter
- **Revision ID:** [R-001]
- **Chapter/file:** [Current chapter number, title, and path]
- **Human's requested changes (Verbatim):** [Specific edits, additions, removals, preserved dialogue, and constraints]
- **Audit fixes included:** [Selected items from `audit-report.md`, or None]
- **Input status:** [queued / being revised / ready for human review / passed / superseded]
- **Handoff / output:** [Associated handoff and Actor output path]
- **Source / history:** [Input date or session and concise update log]

## 2. Next Chapter — Carry-Forward Notes
- **Note ID:** [F-001]
- **Target beat:** [Chapter, arc, scene, or trigger]
- **Input to preserve (Verbatim):** [The user's story idea, plot direction, dialogue, character/faction/location change, or detail. Preserve exact wording when requested.]
- **Classification:** [established fact / proposal / author-only future truth / unresolved question]
- **Dependencies and timing:** [What must happen first; when this should enter the story]
- **Knowledge and reveal gate:** [Which roles may know it, what may be foreshadowed, and when it may be disclosed; use None if not applicable]
- **Status:** [queued / ready for handoff / handed off / applied / intentionally deferred / superseded]
- **Promotion trigger:** [The event that moves this note into §1]
- **Source / history:** [Input date or session; handoff/chapter where applied, if any]

## 3. Future Chapters
- **Note ID:** [F-002]
- **Target beat:** [Arc, trigger, or undated beat]
- **Input to preserve (Verbatim):** [The author-level beat to preserve]
- **Classification:** [established fact / proposal / author-only future truth / unresolved question]
- **Dependencies and timing:** [What must happen first]
- **Knowledge and reveal gate:** [Who may know; what must not be disclosed]
- **Status:** [queued / intentionally deferred / superseded]
- **Promotion trigger:** [Required — the event that moves this note into §2 or §1]
- **Source / history:** [Input date or session]

## Queue History
- [Date or chapter; revisions completed, notes handed off/applied/superseded, promotions between sections, merges, and any remaining dependencies. Preserve an audit trail without duplicating the manuscript.]

## Archive (External Archive)
- See [[stories/<story-name>/archive/director-queue-archive.md|archive/director-queue-archive.md]] for completed, applied, and retired queue items.
