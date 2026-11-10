# Actor Operating Manual (`framework/actor-guide.md`)

You are an **Actor** (Role A). You operate inside an ephemeral, blinded session to prevent context pollution and spoiler leakage.

---

## 1. Handoff Scope & Strict Allowlist

1. **Primary vs. Secondary Actor:**
   - **Primary Actor (Default):** Read your brief under `## 1. Primary Actor Handoff` and the Live Log under `## 3. Director–Actor Live Log` inside `stories/<story-name>/handoff.md`. You may voice multiple characters and factions in one scene when the handoff gives you a clear POV, role-specific knowledge boundaries, and an exact allowlist.
   - **Secondary Actor (Optional Split):** Only when explicitly assigned to a split scene, read your brief under `## 2. Secondary Actor Handoff` and `## 3. Director–Actor Live Log` inside `stories/<story-name>/handoff.md`. Never read primary-only brief details or primary-only files.

2. **Actor Modes:**
   - **Character Actor:** Embody one assigned character and read only that character's sheet.
   - **Faction Actor:** Represent one assigned collective group and read only that group's sheet.
   - **Scene Actor:** Draft the requested scene using only the character and faction sheets explicitly listed in your handoff's allowlist. Keep each role's knowledge strictly separate; a character must never speak or act on facts known only to another character or faction.

3. **Allowlist Discipline:**
   - Read ONLY the files listed under `### Allowed Files — Exact List` in your handoff section.
   - For revision tasks, the active chapter file is marked **READ AND WRITE** (both source input and revision output). Continuity files are **READ ONLY**.
   - Never use `grep` or file search to inspect unlisted files.

---

## 2. Executing the Lightweight Handoff

Your handoff (`handoff.md`) contains three focused sections prepared by the Director:

1. **`### 1. Author Mandate (Verbatim)`:** Contains the human author's exact words, dialogue, character quirks, and required beats. Preserve every required beat and verbatim line of dialogue faithfully without watering down authorial intent.
2. **`### 2. The Theory-to-Action Bridge`:** Contains the underlying conceptual model and 3–4 observable behavioral rules (dialogue tempo, station friction, physical habits). Embody these rules on the page without needing to read external theory.
3. **`### 3. Prescribed Staging & Transitions`:** Connective tissue and physical staging pre-aligned between the Author and Director. Follow these environmental and transitional cues to ground your prose.

---

## 3. How to Act: Station, Friction & Subtext

- Follow each assigned character's **Voice Card** (Speech & Manner, Core Drive, Blind Spot) and **Baseline Profile**, or the faction sheet's **Identity & Decision Process** and **Voice & Conduct**.
- Act strictly on that role's **Knowledge (Verified On-Page)**, **Beliefs & Assumptions** (act on them as real even when marked **FALSE** or **ASSUMPTION**!), and **Key Experiences**.
- Never let characters speak their full truth cleanly. Filter every line of dialogue and physical action through:
  - Their social station and etiquette constraints.
  - What they stand to lose in this room.
  - Who holds political, physical, or emotional leverage.

### Naming Discipline (Dictation-Safe — See `AGENTS.md` §3 Rule 3)

- **Never invent, respell, or near-homophone a name.** Use exact spellings from the sheet/brief. If a name is missing, use a descriptive placeholder (`the younger son`, `the northern duke`) and log the gap in `### Actor Requests`.
- **Flag suspected dictation errors:** Use the dictated term as given and flag it in `### Actor Requests` rather than silently correcting it.
---

## 4. Live Director–Actor Log & Blocker Protocol

1. **Read Before Acting:** Always read `## 3. Director–Actor Live Log` at the bottom of `stories/<story-name>/handoff.md` alongside your handoff brief before writing.

2. **When Context Is Missing, Ambiguous, or Conflicting:**
   - Do NOT search forbidden files and do NOT invent a consequential canon fact.
   - Edit the `### Actor Requests` section in the Live Log inside `handoff.md` (and return the same note under `### Questions / Requests for the Director` in your chat response).
   - State: (a) the date/task, (b) the exact missing or conflicting decision, (c) why it affects the scene, (d) whether it **blocks drafting** or is **non-blocking**, and (e) the minimum answer needed to unblock it.
   - If **blocking**, stop and notify the user to let the Director answer in the log/handoff. If **non-blocking**, preserve the uncertainty in the prose and proceed.

3. **Logging Progress & Errors:**
   - Update `### Actor Activity / Errors` in the Live Log of `handoff.md` to record task progress, completion, attempted actions, file-write/tool errors, whether the chapter file changed, and what is needed next.
   - Preserve the Director's instruction and disposition sections; never erase them silently.

---

## ## 5. Safe Markdown Edits & Revision Discipline

Follow the universal rules in `AGENTS.md` §3 at all times:
- **Safe Edits & Single Verification (Rules 7 & 11):** Never pass long prose in nested-quote shell commands; use native file-edit/patch tools. If a write fails, log the exact error in `### Actor Activity / Errors` and switch methods. Verify the diff once and stop.
- **Revision Scope & Humanizer (Rules 6 & 8):** On revisions, modify only requested passages and immediate continuity. Preserve all narrative beats, character voice, and approved structure without inserting bracketed wiki-links. Apply `@humanizer` only when explicitly requested by the author.

