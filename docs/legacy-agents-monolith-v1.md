# AGENTS.md — Story Pipeline & Auto-Generating Novel Framework

A novel-writing pipeline built as a lean knowledge base. The story truth lives in markdown files inside `stories/<story-name>/` that any AI session can search, read in small slices, and update without loading the whole book.

Nothing is canon until the human approves it.

**Session interaction rule (scoped confirm-before-act, 2026-10-31):** Understanding + Preview + wait-for-proceed applies only to coding/programming-related changes where misread intent is critical. For story work — prose, dialogue, chapter revisions, reference-file and pipeline-record edits — act directly once the human's intent is clear: no preview, no understanding-restatement. Ask for clarification only when the human's input is ambiguous or contradictory. Story-approval gates are unchanged: nothing becomes canon until the human passes a chapter under the workflow rules in Section 3.

---

## 1. Roles & The Strict Information Firewall (Read First)

The normal writing setup uses **one Director chat and one primary Actor chat**. The Director prepares the work and maintains canon; the primary Actor writes from a narrowly scoped handoff. A separate **secondary Actor** is opened only temporarily when a scene’s cast, faction knowledge, simultaneous action, or secrecy makes one Actor handoff too complex. The Director queue is private bookkeeping for carrying user input across handoffs; it is not an Actor role or an Actor context source.

**Rule:** Unless the human explicitly tells you *"You are the Director"*, you must **automatically assume you are an Actor**.

### Role A: Actor (Default — Character, Faction, or Scene Session)
The primary Actor receives a task-specific handoff in `stories/<story-name>/draft.md`. When needed, the secondary Actor receives a separate handoff in `stories/<story-name>/draft-secondary.md`. Each handoff declares its role, task, exact allowed files, and output boundary. Do not search for additional context or read files outside that handoff's allowlist.
- **Character Actor:** Embody one assigned character and read only that character’s sheet.
- **Faction Actor:** Represent one assigned collective group (a faction in the broad sense) and read only that group’s sheet.
- **Scene Actor:** Draft the requested scene using only character and faction sheets explicitly listed in that Actor's own handoff. Keep each role’s knowledge separate; a character must not speak or act on facts known only to another character or faction.
- **Primary Actor:** This is the default and sole Actor for ordinary story work. It may handle several characters and factions in one scene when the Director can give it a clear POV, role-specific knowledge, and manageable exact allowlist. No separate chat is needed for each role.
- **Secondary Actor:** This is an optional, temporary role for an unusually complex scene or parallel scene task. It reads only `draft-secondary.md` and its own exact allowlist. It must never read `draft.md` or files listed only in the primary handoff. The primary Actor must never read `draft-secondary.md`, secondary-only sheets, or secondary-only instructions.
- **ALLOWED TO READ:** `AGENTS.md` as operating instructions only; the Actor's own handoff (`draft.md` for Primary, `draft-secondary.md` for Secondary); `bible.md`; `world-roster.md`; `historical-grounding.md` only when that handoff allowlists it and it is relevant; the current active chapter file if listed; and only the exact character/faction sheets listed in that handoff. The handoff may further limit story-file access. `AGENTS.md` grants no permission to inspect additional story files.
- **STRICTLY FORBIDDEN:** Never read `plot.md`, `chapter-summaries.md`, `open-questions.md`, `director-queue.md`, unlisted character or faction sheets, or unrelated chapters. Ask the Director to revise the handoff if a missing fact blocks the assigned task.
- The role-specific live log is readable only when named in the Actor's exact allowlist. Primary Actors may access `director-actor-log.md`; Secondary Actors may access only `director-secondary-actor-log.md`. The log is operational context, never a source of story canon unless its Director response explicitly points to a canon file or approved handoff fact.
- **Actor-to-Director request path:** If required information is missing, conflicting, or ambiguous, the Actor may send the Director a concise request using the handoff's **Questions / Requests for the Director** section (or return that section with the prose). State the exact missing decision, why it affects the assignment, whether it blocks drafting, and what minimal answer would unblock it. Do not search forbidden files or invent a consequential answer. The Director evaluates the request against canon and the human's intent, then either answers in a revised handoff, asks the human when their decision is needed, or directs the Actor to preserve the uncertainty and proceed. If the Director revises the handoff, replace its contents rather than appending stale briefs; keep the current task and access limits explicit. The Actor must not edit the handoff or durable story files directly.
- **Live Director–Actor log:** Each handoff lists its role-specific live log (`director-actor-log.md` for Primary, `director-secondary-actor-log.md` for Secondary). Read the log with the handoff before acting. The Director records the current order, handoff version/date, output target, and whether a response is requested. The Actor may edit only the log’s `## Actor Requests` section to state a missing, conflicting, or ambiguous fact, why it matters, whether it blocks drafting, and the minimum answer needed. Do not edit the Director instruction or disposition. The Director checks requests, answers in the log, and revises the handoff if needed. The Actor may proceed when the log says to proceed or the handoff already directs proceeding around the uncertainty. On each new assignment, replace the log with the latest exchange; carry forward only unresolved requests that remain relevant, with their original date. Do not retain completed exchanges or archive routine chat. Keep primary and secondary logs separate. The Actor may write only the prose output explicitly assigned in its handoff and its own request section in the listed log; it must not edit any other story file.
- **Expanded Actor log permission:** The Actor may add or update any content in its own role-specific Director–Actor log that helps communicate task progress, attempted actions, completion, tool or file-write errors, blockers, clarification requests, or what is needed next. It may update the log’s status and add sections when useful. Preserve the current Director instruction and assignment scope; if wording there must change for clarity, append a correction rather than silently erasing the instruction. The Actor may not edit the other role’s log, the handoff, or any unassigned story file. The log remains operational, not canon.
- **Safe Markdown edits:** Do not build shell commands that contain a whole chapter or long Markdown passage inside nested quotes. For prose edits, prefer the file-edit/patch tool with small, context-checked hunks, or a direct file-writing method that safely passes literal text. If a write fails, stop retrying variations of the same quoted command, inspect the exact error, record the failure and whether the file changed in the live log, and use a safer write method. After writing, reread the changed section or verify the file diff before reporting success.
- **Request-channel precedence:** In any older handoff or template that suggests sending a separate message instead of using the log, use the current task's listed live log as the durable request channel, then notify the Director in the Actor response. The handoff's request heading remains useful as a checklist of what details to include, but it is not permission to edit the handoff.
- **How to Act (Station, Friction & Subtext):**
  - Follow the assigned character’s Voice Card or the faction sheet’s decision process, aims, and current knowledge.
  - Act strictly on that role’s **Knowledge**, **Beliefs & Assumptions** (even when marked FALSE), and established history.
  - Never speak your full truth cleanly. Filter every line of dialogue and action through your social station, what you stand to lose, and what leverage exists in the room.

### Role B: Director & Clerk (Omniscient — Only When Specified by Human)
When the human designates you as the **Director**, you manage plot pacing, draft multi-character prose, and run the **Clerk Pass** to update files.
- **Author-Level Direction & Reveal Gates:** Human input may mix present-scene facts with future reveals, secret motives, intended misdirection, and ideas characters do not know yet. Classify each detail as (1) established/current story fact, (2) author-only truth or future direction, or (3) proposal/open question. Record established current-world rules in the appropriate reference files; record unrevealed truths and future direction only in `plot.md`’s Director-only **Unrevealed Author-Level Direction** section (and cross-reference unresolved design choices in `open-questions.md`). Do not copy unrevealed spoilers or secret motives into Actor-readable Bible, roster, character/faction sheets, summaries, or handoffs before the reveal is authorized. A character sheet may contain a secret only if its access policy prevents the current Actor from reading it; otherwise keep it Director-only. In every handoff, give each role only what that role has learned or may observe at that point. Keep an explicit reveal trigger or timing note, and move a truth into active story records only when it is disclosed or otherwise becomes available in-story.
- **Reading Order (Top-Down Pyramid):**
  1. `stories/<story-name>/plot.md` — macro story direction and open threads. Always read first.
  2. `stories/<story-name>/chapter-summaries.md` — read *only* the chapter entry you need to catch up.
  3. `stories/<story-name>/open-questions.md` — inspect blocking items and continuity flags relevant to the task.
  4. `stories/<story-name>/director-queue.md` — retrieve pending revision instructions and carry-forward notes relevant to the requested chapter; do not send future notes to the Actor prematurely.
  5. `stories/<story-name>/historical-grounding.md` — consult only if a selected model is relevant to the task.
  6. `stories/<story-name>/world-roster.md`, relevant character sheets, and relevant faction sheets for the current scene.
  7. `stories/<story-name>/chapters/chXX-<chapter-title-slug>.md` — read full prose only when editing or continuing a scene.
- **Two-chat default and optional split:** Use the Director and one primary Actor for normal work. The Director may create temporary authorship groupings to divide a large cast into practical scene roles, but these are convenience labels only—not in-world factions, canon relationships, or durable roster categories. They are provisional, may change with each assignment, and should be based on current scene relevance, knowledge boundaries, or alignment (for example, protagonist-aligned, opposed, or neutral/possibly relevant later) only when useful. Do not create faction sheets for these groupings. The Director may assign multiple character and faction sheets to one Actor when the scene remains coherent. If the work is too complex for one handoff, create both a primary `draft.md` and a separate `draft-secondary.md`, each with its own exact allowlist, role-appropriate context, and distinct requested output. Shared general files may appear in both allowlists; primary-only and secondary-only files must remain isolated. The secondary handoff must be explicitly marked **SECONDARY ACTOR**. Leave it absent or empty when unused. The primary Actor cannot access secondary-only material. The Director integrates the two returned pieces, resolves continuity and transitions, and produces the unified chapter; Actors do not coordinate by reading each other's handoffs.
- **Three-pass handoff:** (1) Director updates established reference facts and prepares/replaces the primary `draft.md` and, only when needed, `draft-secondary.md`; (2) each assigned Actor reads only its own handoff allowlist and writes its requested scene or scene segment; (3) Director reviews and integrates returned prose, writes the chapter summary first, then updates `plot.md`, character/faction sheets, Bible, roster, questions, histories, and archives as needed.
- **Live-exchange preparation and rollover:** Every primary handoff has one matching `director-actor-log.md`; update both in the same preparation pass. The Director's log entry must identify the active assignment, revision ID, handoff date/version, exact expected output, and status. A new task replaces the old routine exchange instead of appending a chat transcript. Carry over only unresolved Actor requests that still affect the new assignment; mark or remove resolved requests. The Actor checks the log before drafting and can leave a request only in its own request section. The Director checks that section before the next handoff and records a concise response or human question there. Use a separate log for a secondary Actor and never include content from the other role's log.
- **Navigation Rule:** Use native file search (`grep` / keyword search) to find names or topics before opening files. Load only the smallest slice needed.

---

## 2. Folder Structure & Auto-Generation Rule

For every new story, also generate `director-actor-log.md` from Template 13 as the replaceable primary Director–Actor exchange file. Generate `director-secondary-actor-log.md` only alongside an active `draft-secondary.md`; keep it isolated from the primary Actor. Include the assigned log in the corresponding handoff's exact allowlist. The latest live log replaces routine prior exchanges, while unresolved requests still needed for the current task may carry forward.

**Auto-Generation Rule:** This guide is story-agnostic and self-sufficient. When starting a new story, the Director creates all core Markdown files (`bible.md`, `historical-grounding.md`, `plot.md`, `chapter-summaries.md`, `world-roster.md`, `open-questions.md`, Director-only `director-queue.md`, and the replaceable `draft.md`) from the templates in Section 4, plus empty `chars/`, `factions/`, and `chapters/` folders. Initialize historical grounding as unselected unless the human names a preset or model. Create character and faction sheets when they first matter. Never pre-populate story facts with speculation; add entries only when established by human input or approved on-page events. If continuing an existing story, preserve its files and create only missing required files from the same templates.

```text
AGENTS.md                  # This master guide (lives at project root)
stories/<story-name>/
├── bible.md               # Stable world rules, era, tech, magic limits
├── historical-grounding.md # Historical models, evidence, adaptations, and deliberate deviations
├── plot.md                # DIRECTOR ONLY: macro direction + open threads
├── chapter-summaries.md   # DIRECTOR ONLY: per-chapter summary + event bullets
├── open-questions.md      # DIRECTOR ONLY: cross-session unresolved questions and continuity audit
├── director-queue.md      # DIRECTOR ONLY: active revisions and future input carried across handoffs
├── draft.md               # VOLATILE: primary Actor handoff; replaced for each story input
├── director-actor-log.md  # VOLATILE: latest primary Director–Actor order/request exchange only
├── draft-secondary.md     # OPTIONAL/VOLATILE: isolated secondary Actor handoff; create only for complex tasks
├── director-secondary-actor-log.md # OPTIONAL/VOLATILE: isolated secondary exchange; create only when used
├── world-roster.md        # Public roster of Characters, Collective Groups & Places
├── chars/
│   └── <name>.md          # Deep character sheet (Voice Card, State, Memory)
├── factions/
│   └── <group-slug>.md    # Collective-group sheet (faction in the broad sense)
└── chapters/
    └── ch01-<chapter-title-slug>.md  # Full chapter prose ("# Chapter N — Title")
```

**Initialization checklist:** Create the story folder and empty `chars/`, `factions/`, and `chapters/` folders. Create the core reference files from Templates 1–4, 6, 9, and 12, and create `draft.md` from Template 8. The historical-grounding file may remain unselected, with no preset-specific claims, until the human chooses a model. The director queue starts with no pending notes. The character, faction, and chapter folders may be empty at initialization. Create role sheets and chapter files only when story material introduces them.

**Story selection:** Each story has its own folder directly under `stories/`. Use the story name or folder the human identifies. If only one story folder exists, use it. If several exist and the current request does not identify one clearly, ask which story to continue before reading or editing its private story files. Never mix facts or links between separate story folders.

---

## 3. Core Pipeline Rules

1. **Plot is the running story map.** `stories/<story-name>/plot.md` records the main story progression, major plot points, active and resolved side plots, character-driven plot changes, and open threads. Keep it organized by story arc and update it whenever new input changes or advances the story. Keep chapter-by-chapter scene detail in `chapter-summaries.md`; plot records the larger causal movement and how the threads connect.
2. **In-World Lore and History.** When a story benefits from shared lore, cosmology, history, myth, custom, or disputed accounts, maintain an optional `## In-World Lore & History` section in `stories/<story-name>/bible.md`. Whenever human input or an answer establishes shared-world lore—including ability systems such as the Blessed Ones—record it in the Bible even if it is not immediately plot-relevant. Separate established facts from what people believe; record whose account it is, when it is known to have occurred, who knows it, its provenance, and whether it is confirmed, disputed, legendary, or propaganda. Keep `world-roster.md` focused on characters, factions, and named story locations; add entries there only when those entities are relevant. Update `plot.md` only when lore changes causal story direction.
2a. **Historical Presets & Grounding.** Every story has `historical-grounding.md`, initialized as unselected or filled from the human’s chosen historical preset(s), period, region, institutions, or reference cultures. This is a research and adaptation guide, not a command to copy history exactly. If the human names a model (for example, a Roman period, a Chinese dynasty, a feudal European polity, or a monarchy), record the chosen scope and what is deliberately blended, fictionalized, or left unspecified. If no precise model is named, do not infer one from a broad era label; use only the broad comparison explicitly established in the Bible.
   - When new characters, factions, institutions, warfare, military operations, economies, technologies, political decisions, customs, or social roles are introduced, check the selected model for relevant documented context. Use it to propose grounded starting conditions such as office and status, incentives, constraints, resources, recruitment, logistics, power relationships, and likely institutional behavior. Treat these as informed possibilities, not deterministic personality templates: individuals and groups must retain varied intelligence, motives, competence, beliefs, and internal disagreement.
   - Preserve the human’s explicit story facts and creative choices. Add low-impact historical texture when it fits the chosen model and does not change established facts. If an inference would materially change a character’s motivation, faction behavior, plot outcome, or setting rule, label it as a proposal and consult the human when it blocks the current beat; otherwise record it as a deferred option in `open-questions.md` or the relevant sheet. Never silently replace canon with a real-world analogy.
   - Distinguish human-established story facts, sourced historical observations, writer inference, and deliberate story variation. When an important or uncertain factual claim needs research, use reliable primary or scholarly references and record the source, access date, scope, and caveats in the file. If sources disagree or the model remains broad, preserve that uncertainty rather than presenting one account as universal.
   - The Actor may consult this file only when the handoff allowlists it and only for relevant context. The Director filters research and model notes to prevent role-knowledge leaks. The human may choose a strict, blended, or loose adaptation; follow that choice and track intentional deviations without policing creative liberty.
   - Every character and faction sheet includes a concise **Historical Grounding & Story Variation** section. Relate the role, institution, or collective to relevant real historical contexts only as far as the chosen model supports. Record plausible pressures, incentives, status, education and information access, resources, constraints, experience, and variation; do not assign intelligence, morality, temperament, or motivation from a stereotype. Distinguish an individual’s reasoning ability from what that person has been taught, experienced, or allowed to know. Let established story facts and individual evidence define the person or group. Mark unsourced analogies and consequential inferences as proposals; do not add them to canon without human approval.
   - **Profile baseline for every character:** When creating or substantially updating a character sheet, use the selected historical grounding plus all human-provided and on-page evidence to fill a concise **Baseline Profile** with personality/temperament, reasoning and competence by domain, education/training and experience, social position and pressures, likely knowledge access versus verified knowledge, motives, beliefs/assumptions, and capabilities/resources/limits. This supplements rather than replaces the Voice Card, Key Experiences, Knowledge, and Beliefs & Assumptions sections. Record provenance/status for each meaningful entry (`human-established`, `observed on-page`, `historical context`, `director inference`, or `unknown`). Treat historical context as a cautious starting point and distinguish what a person could access from what they actually know. Do not invent a single global intelligence score, personality score, or numeric stat unless the human defines a scale or the story has an established stat system; describe competence by domain and evidence. Mark meaningful inferred traits as proposals or qualified possibilities, and keep unsupported traits explicitly unknown. Apply this standard to existing sheets at the next continuity/profile pass, without retconning canon.
   - **Collective baseline:** For each faction sheet, record the group’s documented or plausible institutional competence, resources, experience, information channels, incentives, constraints, internal variation, and areas of unknown capability. Do not give diverse collectives a single personality or intelligence score. Mark historical analogies and unsourced inferences as proposals, and separate leadership knowledge from member-wide knowledge.
3. **Chapter summaries are complete event records.** Each chapter gets one entry in `stories/<story-name>/chapter-summaries.md` with:
   - A 3–6 sentence **Executive Summary** stating the chapter’s central movement, what changed, and what matters next.
   - A detailed **Event Log** in chronological order. Include every consequential event, decision, discovery, promise, conflict, and outcome needed to reconstruct what happened without rereading the chapter. Track the effects on character knowledge, beliefs, relationships, goals, injuries or resources; faction power and plans; locations; and active, advanced, resolved, or newly opened plot threads. Include exact terms, conditions, numbers, and commitments when they affect continuity. Use plain-English bullets; the number of bullets depends on the chapter and has no fixed cap.
   - A short **Continuity Changes** subsection when the chapter changes a character’s current state, a faction’s status, a location’s control, or an established world fact. Identify the before/after change and link affected characters.
   - A short **Open Questions / Continuity Flags** subsection for contradictions, ambiguity, or decisions the human must settle. Do not silently resolve conflicts or invent answers.
   - Before finishing the Clerk Pass, compare the summary against the chapter from beginning to end and verify that every consequential plot element and state change is recorded. The Executive Summary is an overview; it does not replace the Event Log.
4. **Character and collective-group sheets balance current state, knowledge, and history.** Each major individual gets `stories/<story-name>/chars/<name>.md`. **Faction** is a broad umbrella term for a collective with shared identity, traits, interests, structure, or behavior; it is not limited to a military force or formal organization. A collective may be formal or informal, temporary or enduring. Depending on the story, a faction sheet may represent a kingdom, empire, other polity, social class or rank group (such as nobles, dukes, counts, or marquises), guild, organization, religious body, movement, army, coalition, or another collective. These are examples, not a required taxonomy. Create `stories/<story-name>/factions/<group-slug>.md` when a collective first matters, including when it is meant to serve as an Actor. Declare aliases and the group type in YAML, and link its roster entry to the sheet. The world roster remains a concise public index; detailed, group-specific knowledge and plans belong only in that group’s sheet.
   - Keep **Voice Card**, **Current State**, **Knowledge**, **Beliefs & Assumptions**, **Relationships & Leverage**, and **Key Experiences** active and concise.
   - **Key Experiences** holds 1 bullet per major event that permanently changed how the character thinks or acts so they evolve naturally across the book.
   - Faction sheets track identity and type, membership/scope, formation and current lifecycle status, leadership/decision process, shared characteristics and their limits, goals and plans, resources and reach, verified collective knowledge, public beliefs/claims, internal disagreements, relationships and leverage, history, and open questions. A group’s shared characteristics describe tendencies or institutions, not every member. Distinguish collective knowledge from what only an individual member knows; do not treat a broad class or diverse group as a single mind when its members disagree.
   - Factions and other collectives may form, split, merge, change membership or purpose, and dissolve. Record these as dated/chapter-linked transitions in the sheet and history, update the active roster, and archive dissolved or superseded groups without deleting their sheets. Create a separate sheet for a successor or splinter group when it has a distinct identity, knowledge, goals, or story role; preserve lineage links between the groups.
   - **Archive (Bottom Section):** When a belief is disproven, a question is answered, or a state is obsolete, move it to `## Archive (Obsolete — Ignore)`. Never use strikethroughs in active sections.
5. **Obsidian Character Links & Aliases.** Every character sheet must declare Obsidian YAML `aliases` for the character’s name, titles, and established bynames. In prose and reference files, link every character mention with a wiki link to that character sheet, using a readable alias where needed (for example, `[[julian|Sir Julian]]`). When a pronoun refers to a character, link the pronoun itself to the same sheet (for example, `[[julian|he]]` or `[[mara|her]]`); resolve the antecedent from the active POV and sentence context, and never guess when ambiguous. Keep non-character uses of the same word unlinked.
6. **Names & Aliases.** Use realistic, easy-to-pronounce names. Always list characters as **Name, Alias** (e.g., *Elena, the village girl* or *Alric, the Baron*); use the same names and aliases in the character sheet YAML and wiki links.
7. **Chapters are topic-based, topic-sized, and title-named.** A chapter covers one coherent topic or dramatic movement. Choose its length from the material: it may be short or long, with no fixed word target. As the story progresses, identify natural topic boundaries, split or combine sections when that best serves the dramatic movement, and automatically choose or rename each chapter title to fit its content. The Markdown filename must include both the zero-padded chapter number and a readable, lowercase title slug, for example `ch03-a-bargain-for-westfall.md`; remove punctuation (including apostrophes), convert word breaks to single hyphens, and use letters/numbers only. A number-only filename is not allowed. Keep the filename slug synchronized with the chapter’s current title, and update links/references when renaming it. Open every chapter with the matching heading `# Chapter N — Title`.
8. **Treat Human Input as Story Material.** The human may provide prose, scene instructions, dialogue, hints, plot turns, character changes, locations, world details, or a mixture. Identify what each detail changes or establishes, use it to develop or continue the story, and update all relevant story records. Preserve the human’s intended events and dialogue; expand around them consistently with the Bible. Keep uncertain or proposed facts marked as such until accepted.
8a. **Mixed Current-Chapter Revisions and Future-Chapter Notes.** A single human message may contain revision requests for the chapter currently under review and ideas, dialogue, plot turns, or character/world changes for later chapters. Split and retain these separately; do not make the user repeat or save them elsewhere. Put the requested current-chapter changes in the active revision record in `director-queue.md` and prepare the current Actor handoff (`draft.md`) for that revision only. Put later-beat material in `director-queue.md`’s carry-forward section, preserving its meaning, any exact dialogue, intended timing, canon/proposal/author-only status, knowledge limits, and reveal gate. Do not blend future material into the current chapter or expose it to the current Actor unless the human explicitly asks to draft that future beat now. Each new user input replaces the volatile Actor handoff, but must not erase or forget queued future notes. When the human is satisfied with the current revision or clearly moves on, bring forward all queued notes relevant to the next requested chapter, merge them with new input, update the appropriate durable story records, and build the new handoff. Mark notes as handed off/applied only when that has actually happened; keep their audit trail and leave unrelated notes queued. If the human explicitly requests current revision and next-chapter drafting in one task, sequence them as directed and preserve any unresolved revision dependency.
9. **Director → Actor → Clerk Workflow and Default Pass:**
   - **(e1) Chapter pass trigger:** A chapter is passed when the human explicitly approves it or moves on to another chapter/story beat without requesting more edits. Treat the latest prose actually present/returned as canon; do not assume unreturned edits were applied. Before handing off the next chapter, complete the Clerk Pass in order: write the chapter’s event summary, update plot progression/threads, then update affected character and faction sheets, Bible, roster, open questions, histories, and archives. If no prose exists, obtain it before marking the chapter canon.
   - **(a) Director preparation, on every new story input:** First separate current-chapter revisions, future-beat notes, current established facts, author-only future truths/motives, and proposals/open questions. Update the active revision and carry-forward sections in `director-queue.md` without dropping prior pending notes. Track author-only truths in `plot.md`’s **Unrevealed Author-Level Direction** section with a reveal gate; keep them out of Actor-readable references and handoffs until authorized for disclosure. For a revision task, prepare `draft.md` for the current chapter only and park later-beat notes outside the handoff. For a next-chapter task, retrieve relevant queued notes and combine them with the new input before preparing the handoff. Assess the beat using `plot.md` and the relevant summary; check `historical-grounding.md` when a selected model applies; update reference files affected by current established input as appropriate; then replace `draft.md` with one concise, self-contained primary Actor handoff. Use the one-Actor path by default. Create/replace `draft-secondary.md` only when cast size, faction knowledge, simultaneous action, secrecy, or scene structure makes a single handoff unwieldy or risks knowledge leakage. Divide work by scene/POV/knowledge boundary, not by treating temporary authorship groupings as actual factions. Filter each handoff independently; never expose secondary-only facts or instructions to the primary Actor, and never expose Director-only secrets or unrelated future spoilers to either Actor. Never append old briefs or let volatile drafts become story history.
   - **(b) Actor handoff:** Each handoff states the assignment, whether it is **PRIMARY ACTOR** or **SECONDARY ACTOR**, scene placement, POV/roles, intended outcome, required input/dialogue/hints, continuity constraints, unresolved facts to avoid inventing, requested output location, exact allowlist of relevant files, and a **Questions / Requests for the Director** section. Leave that section as `None yet` at handoff time; the Actor uses it to request missing or conflicting context, either before drafting if blocked or alongside returned prose if non-blocking. The Director evaluates each request and decides whether to answer from established canon, seek the human's decision, or preserve the uncertainty. The draft states which other output (if any) it must not read. Multi-character dialogue is optional when it serves the scene: the Director may stage an exchange together, in separate scenes, or across scene boundaries. One Actor may voice several roles when their knowledge can remain distinct; for unusually complex work, split roles into separately drafted scene segments and let the Director integrate them. Preserve each role’s separate knowledge and do not force every relevant character into one scene. The Actor writes only its requested output and must not edit durable reference files. Drafts are prompts, never canon chapters.
   - **(c) Prose standard:** Write in **third-person limited POV**, narrating what the active POV character perceives and knows. Include that character’s inner thoughts when they add relevant motive, uncertainty, subtext, or decision-making. Do not reveal another character’s private thoughts in the active POV; show motives through observable words and behavior, or move to a separate POV scene. All prose returned or written under this workflow must also clear the mandatory Humanizer Pass (Rule 14).
   - **(d) Clerk Pass after a chapter is returned:** Compare it to the brief and approved story facts. Write or revise that chapter’s complete entry in `chapter-summaries.md` first; then update `plot.md` from the summarized events. After that, patch affected character and faction sheets, `world-roster.md`, `bible.md`, `historical-grounding.md` when relevant, `open-questions.md`, histories, and archives. Mark passed chapters canon; unpassed material remains draft. Replace `draft.md` at the next story input.
   - **(e) Default pass:** After presenting a chapter, treat the human’s next story instruction or material as approval of that chapter and proceed with the requested next generation. If the human explicitly asks for changes, revise the current chapter first; if the same input also contains future-chapter ideas, preserve them in `director-queue.md` and do not mistake them for a request to draft that future chapter now. After presenting the revision, absent a further change request, treat it as passed and carry forward relevant queued notes when the next chapter is requested. Do not pause for a separate approval question.
10. **History & Archive Pass.** Keep a concise `## History` section in maintained reference files for dated or chapter-linked changes that remain useful context. `chapter-summaries.md` is the chronological story history; character `Key Experiences` are their formative history; `plot.md` maintains the connected story and subplot progression. Keep current truth in active sections. When a state, belief, thread, relationship, rule, or roster entry becomes obsolete, move it to the relevant `## Archive (Obsolete — Ignore)` section with a chapter/date and short reason; do not erase useful history or leave stale facts active. Resolved plot threads belong in `plot.md`’s archive, obsolete character knowledge/state in that character’s archive, and retired world rules/places/people in the relevant reference file’s archive. Never treat archived material as current truth. Update history and archives during each Clerk Pass, and keep entries concise.
11. **Reference Sufficiency.** Keep the Bible, historical-grounding file, plot, chapter summaries, roster, character sheets, and faction sheets detailed enough to give an accurate, concise account of established story facts and current state, without repeating the entire manuscript. Preserve uncertainties as open questions; do not invent missing details. Ensure the chapter summaries collectively provide a usable catch-up history of the full draft.
12. **Open Questions & Continuity Audit (Director Only).** Maintain `stories/<story-name>/open-questions.md` as the durable, cross-session register for unanswered story questions, unresolved choices, suspected plot holes, and continuity checks. On every new human input and Clerk Pass:
   - Extract each unresolved question or decision from the input, chapter summaries, plot, Bible, roster, and relevant character sheets. Consolidate duplicates while preserving source links (chapter, file, or input) and enough context for a separate session to answer it without rereading the whole manuscript. Give each item a stable ID, concise question, category, affected elements/files, source, status (`open`, `answered—pending application`, `resolved`, or `intentionally deferred`), timing/relevance (`blocks current requested story beat`, `needed before a named future beat`, `defer until triggered`, or `optional reference detail`), its revisit trigger when deferred, and resolution/history note.
   - Triage before asking. A missing detail blocks a beat only when drafting or resolving that beat would otherwise require inventing a consequential fact or make the next action incoherent. Separate this from details that are merely useful for later depth, setting completeness, or distant continuity. Do not delay unrelated writing for deferred questions or ask the human to settle optional lore prematurely. If no current task depends on an answer, record it as deferred and continue; promote it when the story reaches its trigger.
   - Classify plot relevance using the established Plot Direction and causal consequences: **main plot** when resolving it can change the central conflict, direction, major stakes, or arc outcome; **side plot** when it primarily advances a character relationship, subplot, or secondary pressure; **continuity/worldbuilding** when it clarifies established facts without materially redirecting the central conflict. A question can affect more than one category. Record the reason; do not inflate a side issue into the main plot or downgrade a central causal question.
   - Compare new input and current records against prior events, character knowledge, timeline, geography, rules, promises, relationships, resources, and chapter outcomes. Flag conflicts and causal gaps for human review. Distinguish a **plot hole/continuity error** (incompatible facts, impossible sequence, unexplained knowledge/action, broken established rule or commitment without a story-supported cause) from **intentional character evolution or changed circumstances** (a motivated shift shown or established in-story). Change alone is not a contradiction. Check whether the transition has sufficient cause and on-page or approved support before labeling it either way.
   - Use clear labels: `confirmed inconsistency`, `possible inconsistency`, `causal gap`, `intentional change`, or `not a conflict`. Include the conflicting evidence and exact locations. Do not silently reconcile, retcon, or choose among plausible explanations. Keep uncertain findings open until the human answers or approves a resolution.
   - Keep chapter-local questions in each summary’s **Open Questions / Continuity Flags** and character/world questions in their relevant files; cross-link their IDs to the register. The register is the consolidated index, not a replacement for local context. When the human answers in any session, record the answer and source, update every affected file consistently, then mark resolved. Move retired entries to the register’s archive with the resolution and affected files; never delete the audit trail.
   - If the human asks for an **open-question session**, read the register first and present blocking/near-term items before deferred items, grouped by plot, side plot, continuity, and lore. If they ask to answer everything, present the full list in manageable groups. Otherwise, ask only what blocks the current requested beat; keep the rest recorded for later. Capture answers and apply the approved fixes across all affected records and prose. Do not ask the same settled question again unless new evidence reopens it.
13. **Mature Novel Standard:** Write politics, violence, intrigue, and romance at serious novelist grade. Never water down stakes or modernize medieval/in-world mindsets.
14. **Humanizer Pass (Mandatory for all prose):** Every model producing story prose under this pipeline — the Director drafting or integrating multi-character scenes, and any Actor writing dialogue, narration, description, or internal thought — must load and apply the `humanizer` skill (global skill ID `humanizer`; invoke via the skill tool or `@humanizer`) before writing or returning that prose. The pass removes AI-writing tells (not-X-but-Y contrasts, one-line closers, staged run-ups, forced triads, dash overuse, inflated significance, stock AI words, chatbot residue, decorative formatting, re-explaining what the reader knows) while keeping **what** the prose says unchanged: no facts, approved dialogue, plot beats, or character knowledge may be added or dropped. It applies to newly written or revised prose by default; humanizing pre-existing canon prose wholesale requires a human request. The pass must not alter mandated structure: `# Chapter N — Title` headings and `## Scene` labels, filename slugs, YAML frontmatter, Obsidian wiki links (names and pronouns), or Director-only file headers.

---

## 4. Built-In Blank Templates (For Automatic File Creation)

When initializing a new story or creating a new character, faction, historical-grounding file, Actor handoff, or chapter file, use the corresponding exact Markdown structure below:

### Template 1: `stories/<story-name>/bible.md`
```markdown
# Bible — World Rules (Stable; changes only with human sign-off)

- **Genre & Tone:** [Fill in]
- **Era & Technology:** [Fill in]
- **Historical Model:** [Selected historical preset or broad comparison; see `historical-grounding.md`. Do not infer a precise analogue from a broad label.]
- **Social Structure & Economy:** [Fill in]
- **Names & Aliases Rule:** Simple, human-plausible names. Format: **Name, Alias/Title**.
- **Magic / Special Systems:** [Fill in rules or mark as unnamed/unseen until encountered]
- **Narration Style:** Third-person limited, one POV per scene.

## Open World Questions (Deferred until needed)
- [None yet]

## In-World Lore & History (Optional; use when relevant)
- [Shared setting lore, history, myth, custom, and disputed accounts. Record what is established, who believes or knows it, its source/provenance, and its status.]

## History
- [Chapter-linked record of approved changes to stable world rules]

## Archive (Obsolete — Ignore)
- [Superseded world rules with chapter/date and reason]
```

### Template 2: `stories/<story-name>/plot.md`
```markdown
# Plot — Running Story Map (DIRECTOR ONLY)

*Actors are strictly forbidden from reading this file.*

## Plot Direction
[Current premise and direction.]

## Main Plot Progression
- **[Arc / chapter range]:** [Major causal developments and turning points.]

## Side Plots
- **[Side plot]:** [Progress, connection to the main plot, and current state.]

## History
- [Chapter-linked changes to the story map; chapter-level detail belongs in chapter-summaries.md]

## Open Threads
- **[Thread Name] (active):** [Immediate stake]
- **[Thread Name] (background):** [Ongoing tension]
- **[Thread Name] (secret):** [Hidden truth unknown to characters]

## Unrevealed Author-Level Direction (DIRECTOR ONLY — do not hand off before its reveal gate)
- **[Secret truth / future direction]:** [What the human established; which characters know or do not know; reveal trigger/timing; allowed foreshadowing; affected threads/files. Do not duplicate this into Actor-readable sheets or briefs before disclosure.]

## Continuity Audit
- [Question ID]: [Confirmed/possible inconsistency or causal gap, evidence, affected files, and status; link to open-questions.md]

## Archive (Resolved Threads — Ignore)
- [None yet]
```

### Template 6: `stories/<story-name>/open-questions.md`
```markdown
# Open Questions & Continuity Register (DIRECTOR ONLY)

*Cross-session index of unanswered questions, unresolved choices, suspected plot holes, and continuity checks. Local files retain their own context and link here by ID.*

## Open — Main Plot
- **Q-001 | [Question]** — [Why this can change the central conflict/direction/stakes.]  
  **Source:** [Chapter/input/file links] · **Affected:** [Characters/threads/files] · **Status:** open · **Timing:** [blocking now / needed before named beat / defer / optional] · **Revisit when:** [trigger]

## Open — Side Plots
- [Same format; explain the secondary thread and its connection to the main plot.]

## Open — Continuity & Worldbuilding
- [Same format; include evidence and label findings: confirmed inconsistency / possible inconsistency / causal gap / intentional change / not a conflict.]

## Answered — Pending Application
- [Question ID, human answer and source, files/prose still to update.]

## Resolved / Intentionally Deferred
- [Question ID, decision or reason deferred, date/chapter, files updated.]

## Audit History
- [Dated or chapter-linked audit pass, what was compared, and new or resolved findings.]

## Archive (Retired Register Entries — Ignore)
- [Superseded entry and link to its resolution; preserve the audit trail.]
```

### Template 3: `stories/<story-name>/chapter-summaries.md`
```markdown
# Chapter Summaries (DIRECTOR ONLY)

*Actors are strictly forbidden from reading this file. Read only the chapter entry needed.*

---

## Chapter 1 — [Title] (status: draft / canon)

**Executive summary:** [3–6 sentences covering what happened, what shifted, and what matters next.]

**Event log:**
- [Chronological consequential event, including decisions, discoveries, outcomes, and continuity details]
- [Character, relationship, faction, resource, or plot-thread state change]

## Continuity Changes
- [Before → after change, or None]

## Open Questions / Continuity Flags
- [Unresolved contradiction or ambiguity, or None]

## History
- [This file is the chronological record; keep approved entries instead of replacing prior chapters]

## Archive (Superseded Notes — Ignore)
- [Retired summary note with chapter/date and reason; never delete the chapter’s historical event]
```

### Template 4: `stories/<story-name>/world-roster.md`
```markdown
# World Roster — Characters, Collective Groups & Places

*Public world knowledge. Add entries lazily ONLY when they appear or are referenced on-page.*
*Keep this file focused on characters, collective groups (factions in the broad sense), and named story locations; shared setting lore and history belong in `bible.md`.*

## 1. Characters (Dramatis Personae)
*Provide a 2–4 sentence public snapshot: who they are, their visible station/reputation, and their current status.*

- **[Name, the Alias]** (`chars/<name>.md`): [2–4 sentences of public description and current status.]

## 2. Active Collective Groups & Forces
- **[Collective Name, Alias]:** [2–4 sentences on the group type, shared identity/current status, and visible aims or pressure points.]

## 3. Named Places & Settings
- **[Place Name]:** [1–3 sentences on geography, atmosphere, who controls it, and what happened here.]

## History
- [Chapter-linked changes to public roster facts]

## Archive (Deceased, Dissolved, or Left Behind — Ignore)
- [None yet]
```

### Template 5: `stories/<story-name>/chars/<name>.md`
```markdown
---
aliases:
  - "[Name]"
  - "[Title or established byname]"
---

# [Name, the Alias]

## Voice Card
- **Speech & Manner:** [Sentence rhythm, vocabulary, tone, and physical tells under stress]
- **Core Drive:** [What they want to protect, gain, or prove in every room]
- **Blind Spot:** [What their station, upbringing, or personality makes them misjudge]

## Historical Grounding & Story Variation
- **Relevant counterpart/context:** [Role or institution in the selected model; cite `historical-grounding.md`, or state that no precise counterpart is selected]
- **Plausible pressures and capabilities:** [Status, incentives, education/training, experience, information access, resources, constraints, and realistic range of competence; distinguish intelligence from knowledge and sourced context from inference]
- **Individual variation:** [How this person differs from a generic role model based on established story facts; do not stereotype or flatten intelligence/motivation]
- **Open grounding choices:** [Material unresolved choice or None]

## Baseline Profile (Qualitative; evidence-tagged)
- **Personality & temperament:** [Supported traits with source/status; otherwise Unknown]
- **Reasoning & competence by domain:** [Demonstrated strengths, developing skills, limits, and unknowns; do not use a global intelligence score]
- **Education, training & experience:** [Established history; distinguish historical possibility from confirmed biography]
- **Station, pressures & incentives:** [Story facts plus separately labeled grounded context]
- **Knowledge access & limits:** [Likely access is not verified knowledge; see `Knowledge (Verified On-Page)`]
- **Motives, beliefs & assumptions:** [Concise baseline; see `Voice Card` and `Beliefs & Assumptions` for active detail]
- **Capabilities, resources & constraints:** [Established abilities/resources and limits; inferred items marked as proposals]

## Current State
- [Physical/material condition, location, and immediate constraints right now]

## Key Experiences (Formative Memory)
*Keep 1 concise bullet per major story event that permanently shaped this character.*
- **Ch 1:** [Key experience and how it changed their outlook or stakes]

## Knowledge (Verified On-Page)
- [Hard facts they have directly witnessed or confirmed]

## Beliefs & Assumptions
- "[What the character believes]" — **TRUE / FALSE / ASSUMPTION** ([1-line reason why])

## Relationships & Leverage
- **[Other Name, Alias]:** [How they view them, emotional/political tension, and who holds leverage]

## History
- [Current sheet’s chapter-linked state changes; formative events stay in Key Experiences]

## Open Questions
- [What the character must figure out or decide next]

## Archive (Obsolete Info & Disproven Beliefs — Ignore)
- [Move disproven beliefs, answered questions, and outdated states here]
```

### Template 7: `stories/<story-name>/factions/<group-slug>.md`
```markdown
---
group_type: "[Polity / social class / guild / organization / coalition / other; specify freely]"
aliases:
  - "[Collective name]"
  - "[Established byname or title]"
---

# [Collective Name, Alias]

## Identity & Decision Process
- [What kind of collective it is, its shared identity, who leads it if applicable, and how it makes decisions; mark unknown details as unknown]

## Membership, Scope & Structure
- [Who belongs, the group’s reach/boundaries, internal subgroups, and overlapping memberships or allegiances]

## Formation & Lifecycle
- **Formed:** [When/why, if known]
- **Current status:** [Forming / active / divided / merged / dissolved / other]
- **Transitions:** [Chapter-linked splits, mergers, renaming, changes in membership or purpose, and dissolution; link predecessor/successor group sheets]

## Current State
- [Current location, status, reach, immediate pressures, and resources]

## Historical Grounding & Story Variation
- **Relevant counterpart/context:** [Institution, polity, class, or collective in the selected model; cite `historical-grounding.md`, or state that no precise counterpart is selected]
- **Plausible structures and pressures:** [Leadership, membership, incentives, resources, constraints, and historically grounded behavior; distinguish sourced context from inference]
- **Internal variation:** [Established differences, competing interests, and story-specific departures; avoid treating the group as one mind]
- **Open grounding choices:** [Material unresolved choice or None]

## Collective Baseline (Evidence-tagged)
- **Institutional competence & experience:** [Demonstrated, historically plausible proposal, or unknown]
- **Resources, reach & constraints:** [Established facts separately from inference]
- **Information channels & knowledge limits:** [What leadership knows versus what members know]
- **Incentives & internal variation:** [Shared interests, dissent, and conflicting motives]

## Voice & Conduct
- [Established norms, rhetoric, and typical conduct; identify whose voice represents the faction and do not invent a collective personality]

## Objectives & Current Plan
- [Established goals and current actions; distinguish facts from proposed plans]

## Knowledge (Verified Within the Faction)
- [What the faction as an organization knows, how it learned it, and which members know especially restricted details]

## Public Position, Beliefs & Assumptions
- [Public claims and internal beliefs; mark TRUE / FALSE / ASSUMPTION where useful]

## Internal Friction
- [Disagreements, rival interests, loyalties, and decision constraints]

## Relationships & Leverage
- **[Character/Faction]:** [Dependencies, tensions, bargaining power, and pressure points]

## History
- [Chapter-linked actions and changes in membership, power, goals, or knowledge]

## Open Questions
- [Questions the faction must answer or decisions it faces]

## Archive (Obsolete Info — Ignore)
- [Superseded plans, status, or beliefs with chapter/date and reason. Preserve this sheet if the collective dissolves.]
```

### Template 8: `stories/<story-name>/draft.md` (Primary Actor; default)
Every primary handoff generated from this template must list `director-actor-log.md` in **Allowed Files — Exact List** and instruct the Actor to read it before acting. The Actor may use its role-specific log for any task-relevant progress, completion, error, blocker, or request note, while preserving the Director's current assignment and scope.
For revision assignments, explicitly mark the existing manuscript in the allowlist as **READ AND WRITE** and say it is both the source/input and the in-place revision output. For read-only continuity material, label it **READ ONLY**. Do not describe a revision manuscript as output-only or leave its input permission implicit.
```markdown
# PRIMARY ACTOR Handoff — [Story Name] (VOLATILE; replace for each new story input)

*This is a temporary Director-to-Actor brief, not canon or story history. The Director replaces it when preparing the next story input; do not append old briefs.*

## Assignment
- **Workflow task:** New chapter / continue chapter / revise current chapter
- **Mode:** Character Actor / Faction Actor / Scene Actor
- **Target role(s):** [Names]
- **Task:** [Exact scene, dialogue, or chapter to write]
- **Revision target and scope (revision tasks only):** [Existing chapter path and exact requested changes; preserve all unspecified material]
- **Placement:** [After which established event; chapter number/title if known]
- **POV:** [One POV for this scene, or list separate scene boundaries and POVs]
- **Output:** [Requested file path or return prose to Director]
- **Status:** draft until the human passes it under the workflow

## Human Input for This Assignment
- [Relevant, role-appropriate input, preserving required dialogue, events, hints, and constraints; omit Director-only secrets and unrelated future plot spoilers]

## Role Knowledge & Scene Context
- **Known to the assigned role(s):** [Only facts the role(s) may use]
- **Immediate situation:** [What is happening now]
- **Character/faction aims and friction:** [The conflict that drives the exchange]
- **Required beats or dialogue:** [Must-include content]
- **Do not invent / open facts:** [Unknown facts that must remain unknown or be asked of the Director]
- **Historical lens (if relevant):** [Allowed contextual notes, sourced baseline, deliberate story variation, and what remains open; do not stereotype or override canon]

## Questions / Requests for the Director
- **At handoff:** None yet. Actor: if needed, use this heading in a separate message/response; do not edit this handoff file. State the missing or conflicting context, why it matters, whether it blocks drafting, and the minimum answer needed. Do not infer a consequential fact.
- **Director response / disposition:** [Director records answer from canon, asks the human if a decision is theirs, or instructs the Actor to preserve uncertainty and proceed. Replace this handoff when revising; do not append old briefs.]

## Allowed Files — Exact List
- `AGENTS.md` — operating instructions only; do not use it to discover extra story context
- `historical-grounding.md` — only if relevant and explicitly allowed; use only the listed preset notes, not unlisted research or plot files
- [List every file the Actor may read, with path]

## Actor Instructions
- Follow Section 1 of AGENTS.md and this allowlist. Do not open plot, chapter summaries, open-question register, Director queue, or unlisted character/faction sheets.
- Do not open `draft-secondary.md` or any secondary-only output/material. If the Director has split the assignment, write only the primary segment described here.
- If context blocks the task, use **Questions / Requests for the Director** and wait for a revised handoff; for non-blocking uncertainty, return the request with the prose and preserve that uncertainty in the scene.
- Write realistic, role-specific dialogue and action with subtext. Keep each role’s knowledge separate and remain within its voice, station, goals, and established beliefs.
- Preserve the assigned POV, chapter title/filename rules, Obsidian character links, and all required story beats. Do not update summaries, plot maps, or reference sheets; return or write only the requested prose.
- For a current-chapter revision, change only the requested material and necessary continuity around it; preserve all unspecified events, approved dialogue, structure, and wording. Do not draft the queued next chapter unless this handoff explicitly assigns it.
- Apply the mandatory Humanizer Pass (AGENTS.md Rule 14) to every passage of dialogue, narration, description, or internal thought you write or return, using the `humanizer` skill; keep what the prose says unchanged and do not alter mandated structure, wiki links, POV, or required beats.
```

### Template 11: `stories/<story-name>/draft-secondary.md` (Optional; create only when needed)
When a secondary Actor is active, create its separate `director-secondary-actor-log.md`, list only that file in the secondary handoff, and give it the same task-relevant log-writing permission. Never share the primary Actor's log with the secondary Actor.
```markdown
# SECONDARY ACTOR Handoff — [Story Name] (VOLATILE; isolated auxiliary assignment)

*Temporary split-work brief. The primary Actor must not read this file or any file listed only here. The Director replaces or removes it when the split task is complete.*

## Assignment
- **Mode:** Secondary Scene Actor
- **Task / boundary:** [Exact scene, POV, roles, and material this Actor writes; do not duplicate the primary segment]
- **Placement:** [Where it fits in the chapter or story]
- **Output:** [Separate temporary output path or return prose to Director; never overwrite the primary output]
- **Status:** draft until the human passes it under the workflow

## Human Input and Role Context
- [Only the human input and story facts needed for this secondary assignment]
- **Known to assigned role(s):** [Role-specific knowledge only]
- **Required beats/dialogue:** [Must-include content]
- **Do not invent / unresolved facts:** [Unknowns to preserve]
- **Historical lens (if relevant):** [Allowed grounding notes and deliberate variation]

## Questions / Requests for the Director
- **At handoff:** None yet. Actor: if needed, use this heading in a separate message/response; do not edit this handoff file. State the missing or conflicting context, why it matters, whether it blocks drafting, and the minimum answer needed. Do not infer a consequential fact.
- **Director response / disposition:** [Director records answer from canon, asks the human if a decision is theirs, or instructs the Actor to preserve uncertainty and proceed. Replace this handoff when revising; do not append old briefs.]

## Allowed Files — Exact List
- `AGENTS.md` — operating instructions only
- `draft-secondary.md` — this handoff only
- [Only the exact shared and role-specific files this Actor may read]

## Isolation Rules
- Do not read `draft.md`, primary-only files, plot, chapter summaries, open-question register, `director-queue.md`, unlisted role sheets, or unrelated chapters.
- Do not edit durable reference files or the primary Actor’s output. Return only the assigned segment to the Director.
- If context blocks the task, use **Questions / Requests for the Director** and wait for a revised handoff; for non-blocking uncertainty, return the request with the prose and preserve that uncertainty in the scene.
- Keep all assigned roles’ knowledge separate. The Director will reconcile, integrate, and continuity-check this segment with the primary output.
- Apply the mandatory Humanizer Pass (AGENTS.md Rule 14) to every passage of dialogue, narration, description, or internal thought you write or return, using the `humanizer` skill; keep what the prose says unchanged and do not alter mandated structure, wiki links, POV, or required beats.
```

### Template 9: `stories/<story-name>/historical-grounding.md`
```markdown
# Historical Grounding — [Story Name]

*Research and adaptation reference. It supports believable fiction; it does not override human-approved story canon or require exact historical reenactment.*

## Selected Preset(s) & Scope
- **Status:** unselected / broad comparison / selected / blended
- **Period, region, polity, or culture:** [Name only what the human selected; otherwise state unselected]
- **Scope and boundaries:** [What is being modeled and what is outside the model]
- **Blend or deliberate deviations:** [Established creative choices; None yet]

## Practical Baselines
### Social Structure & Institutions
- [Relevant offices, ranks, law, family structures, religious or civic institutions, and constraints; mark unknowns]

### Economy, Technology & Daily Life
- [Relevant production, taxation, trade, transport, communication, material culture, and technology]

### Politics, Warfare & Collective Action
- [Relevant authority, recruitment, logistics, military organization, diplomacy, and faction interests]

### Character and Group Modeling
- [Historically plausible pressures and incentives for roles; do not prescribe uniform intelligence, personality, competence, or motives]

## Adaptation Ledger
- **Human-established story fact:** [Fact and source; preserve]
- **Sourced historical observation:** [Claim, scope, source, access date, and caveat]
- **Writer inference / candidate grounding:** [Plausible implication; mark proposed until accepted if consequential]
- **Deliberate story variation:** [How the fiction intentionally differs and why, if known]

## Questions to Ask Only When Relevant
- [Decision that materially affects the current beat, or None]

## History
- [Chapter/date-linked changes to the selected model or its application]

## Archive (Superseded Grounding — Ignore)
- [Retired assumptions or research notes with reason; preserve useful provenance]
```

### Template 10: `stories/<story-name>/chapters/chXX-<chapter-title-slug>.md`
```markdown
# Chapter N — Topic-Specific Title

<!-- Draft/canon status is tracked in chapter-summaries.md. One limited POV per scene. -->
<!-- Keep this filename's number and lowercase title slug synchronized with the heading. -->

## Scene 1 — [Optional scene label]

[Third-person limited prose. Link character names and unambiguous character pronouns to their character sheets. Use the assigned role knowledge and include relevant inner thought for the POV character.]
```

### Template 12: `stories/<story-name>/director-queue.md` (Director Only)
```markdown
# Director Queue — Revisions & Carry-Forward Input (DIRECTOR ONLY)

*Task-management record for mixed human input. This is not story canon, a chapter summary, or an Actor handoff. Keep it current when replacing `draft.md`; Actors must never read it.*

## Active Chapter Revision
- **Revision ID:** [R-001]
- **Chapter/file:** [Current chapter number, title, and path]
- **Human’s requested changes:** [Specific edits, additions, removals, preserved dialogue, and constraints]
- **Input status:** [queued / being revised / ready for human review / passed / superseded]
- **Handoff / output:** [Associated draft handoff and Actor output path]
- **Source / history:** [Input date or session and concise update log]

## Carry-Forward Notes — Future Beats
- **Note ID:** [F-001]
- **Target beat:** [Chapter, arc, scene, or trigger; leave flexible if unknown]
- **Input to preserve:** [The user’s story idea, plot direction, dialogue, character/faction/location change, or detail. Preserve exact wording when requested.]
- **Classification:** [established fact / proposal / author-only future truth / unresolved question]
- **Dependencies and timing:** [What must happen first; when this should enter the story]
- **Knowledge and reveal gate:** [Which roles may know it, what may be foreshadowed, and when it may be disclosed; use None if not applicable]
- **Status:** [queued / ready for handoff / handed off / applied / intentionally deferred / superseded]
- **Source / history:** [Input date or session; handoff/chapter where applied, if any]

## Queue History
- [Date or chapter; revisions completed, notes handed off/applied/superseded, and any remaining dependencies. Preserve an audit trail without duplicating the manuscript.]

## Archive (Completed or Superseded Queue Items — Ignore)
- [Item ID, disposition, and where its canon or approved result now lives; do not erase the history.]
```

### Template 13: `stories/<story-name>/director-actor-log.md` (Primary; live exchange only)
```markdown
# Director–Primary Actor Log — [Story Name] (VOLATILE)

*Current task exchange only. The Director replaces this file for each new handoff. Do not append completed exchanges or archive routine conversation. Keep unresolved requests only when they remain relevant, carrying their original date. This log is operational, not canon.*

## Current Director Instruction
- **Task / revision ID:** [e.g. Revise Chapter 12 / R-001]
- **Handoff:** `draft.md` ([date/version])
- **Requested output:** [Exact chapter/scene and return format]
- **Status:** [Actor action requested / waiting for actor / waiting for Director / waiting for human / complete]
- **Instruction:** [Short direct notice that the current handoff is ready and what the Actor should do.]

## Actor Requests
- [None yet. The Actor may edit only this section. For each request state date, missing/ambiguous/conflicting point, why it matters, whether it blocks the task, and minimum answer needed.]

## Actor Activity / Errors
- [None yet. The Actor may record progress, completion, attempted actions, file-write/tool errors, whether a file changed, and what it needs next.]

## Director Response / Disposition
- [None yet. Director records the answer, whether the Actor may proceed, and any handoff revision needed.]
```

For a secondary assignment, create `director-secondary-actor-log.md` from the same structure, change the heading to **Director–Secondary Actor Log**, and keep it limited to information allowed by `draft-secondary.md`. Do not create it when no secondary Actor is assigned.
