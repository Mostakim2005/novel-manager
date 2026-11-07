# Full Pipeline - End-to-End Algorithmic Flow

- **Source:** All analyzed files (AGENTS.md, framework/, library/, docs/, setup-pipeline.bat)
- **Captures:** The complete harness algorithm from session start to canon lock, including all role branches, loops, and gates.

```mermaid
flowchart TD
    %% PHASE 0 - STORY SELECTION AND INIT
    subgraph P0 ["PHASE 0 - STORY SELECTION AND INIT"]
        S(["Session starts: human story input received"])
        SS{"Story folder identified in the prompt?"}
        SS1["New story requested: run setup-pipeline.bat story-slug<br/>or copy framework/templates into stories/story-name/<br/>creating 7 root files plus empty chars/ factions/ chapters/"]
        SS2["Exactly one story folder exists: use it automatically"]
        SS3["Multiple story folders and none named:<br/>ask one short question before reading or editing story files"]
        S --> SS
        SS -->|"new story"| SS1
        SS -->|"one story exists"| SS2
        SS -->|"several stories, prompt silent"| SS3
    end

    ROLE{"Explicit role directive in the prompt?"}

    %% PHASE A - ACTOR
    subgraph PHA ["PHASE A - ACTOR Role A default ephemeral blinded session"]
        RA["Load framework/actor-guide.md once at session start"]
        RA1["Read the assigned handoff section in stories/story-name/handoff.md<br/>plus the Director-Actor Live Log at the bottom"]
        RA2["Read ONLY the exact allowlisted files<br/>Primary or Secondary brief, never cross-read<br/>no grep or file search into unlisted files"]
        RA3["Draft the scene: Raw Author Mandate preserved verbatim<br/>plus Historical and Literary Enhancer constraints<br/>Voice Cards and faction baselines with role knowledge kept separate<br/>third-person limited POV, wiki-linked names and pronouns"]
        RA4{"Context missing, ambiguous, or conflicting?"}
        RA5A["Blocking: log under Actor Requests in the Live Log,<br/>stop drafting, notify the user so the Director answers"]
        RA5B["Non-blocking: log the request, preserve the uncertainty in the prose, proceed"]
        RA6["Mandatory humanizer pass on all prose<br/>safe edits via patch hunks, never nested-quote shell commands<br/>on write failure: log the exact error, switch method, verify the diff once"]
        RA7["Write chapters/chXX-slug.md (READ AND WRITE target)<br/>or return prose to the Director<br/>record progress and errors in Live Log Actor Activity"]
        RA8(["Draft chapter ready for human review"])
        RA9(["Pause until the Director dispositions the request in the log"])
        RA --> RA1 --> RA2 --> RA3 --> RA4
        RA4 -->|"no"| RA6
        RA4 -->|"blocking"| RA5A --> RA9 --> RA3
        RA4 -->|"non-blocking"| RA5B --> RA6
        RA6 --> RA7 --> RA8
    end

    %% PHASE B1 - DIRECTOR PREP
    subgraph PHB ["PHASE B1 - DIRECTOR PREP via framework/director-prep.md"]
        RB["Load framework/director-prep.md"]
        RB1["Top-down reading pyramid, smallest slices only:<br/>1 plot.md  2 recent chapter-summaries entry  3 director-queue<br/>4 audit-report  5 bible plus library/LIBRARY-INDEX routing matrix<br/>6 public-roster plus relevant char and faction sheets<br/>7 full chapter prose only when integrating or revising"]
        RB2{"First gate: does the input approve the previous chapter<br/>or move on without edit requests?"}
        RB2A["STOP prep: Clerk Pass runs on the finished chapter first"]
        RB3["5-way input classifier: split every detail in the prompt"]
        B1["Bucket 1 unrevealed secrets, ancient history, twists:<br/>plot.md Secret Lore with explicit reveal gate and trigger,<br/>never copied into Actor-readable files"]
        B2["Bucket 2 future chapter ideas and carry-forward beats:<br/>director-queue.md Carry-Forward Notes with verbatim text,<br/>classification, dependencies, reveal gate"]
        B3["Bucket 3 planted setups and ambiguities:<br/>plot.md Chekhov Guns register and Open Questions Register<br/>with blocking vs deferred triage"]
        B4["Bucket 4 established current world and entity facts:<br/>bible.md, public-roster.md, char and faction sheets<br/>with provenance tags"]
        B5["Bucket 5 current scene beats and active revisions:<br/>verbatim into handoff Raw Author Mandate;<br/>revision scope also logged in director-queue Active Chapter Revision"]
        EN{"Enhancer: consult bible section 3 historical baseline and<br/>LIBRARY-INDEX quick-routing matrix by scene type<br/>(no precise model selected: use only the broad bible comparison)"}
        EN1["Extract 5-10 concrete scene-specific rules from library presets:<br/>historical court-and-faction-politics or warfare-and-logistics,<br/>literary character-archetypes or dialogue-and-subtext;<br/>extract targeted sections, never copy-paste whole files"]
        EN2{"Firewall check: did any unrevealed secret leak<br/>into the enhancer block?"}
        EN2A["Strip the secret; keep only foreshadowing-safe constraints"]
        HO["Replace handoff.md wholesale, never append:<br/>Primary brief by default with exact allowlist,<br/>READ ONLY references vs READ AND WRITE chapter target,<br/>roll over Live Log with task ID, version, output path, status"]
        HO2{"Split scene needed: secrecy, simultaneous action,<br/>or cast complexity risks knowledge leakage?"}
        HO3["Activate Secondary Actor section with isolated brief<br/>and strictly separate allowlist"]
        HO4["Mark Secondary section Inactive"]
        RB --> RB1 --> RB2
        RB2 -->|"yes"| RB2A
        RB2 -->|"no"| RB3
        RB3 --> B1
        RB3 --> B2
        RB3 --> B3
        RB3 --> B4
        RB3 --> B5
        B1 & B2 & B3 & B4 & B5 --> EN
        EN --> EN1 --> EN2
        EN2 -->|"yes"| EN2A --> HO
        EN2 -->|"no"| HO
        HO --> HO2
        HO2 -->|"yes"| HO3
        HO2 -->|"no"| HO4
    end

    %% PHASE C - AUDITOR
    subgraph PHC ["PHASE C - AUDITOR Role C independent beta reader on human designation"]
        RC["Load framework/auditor-guide.md"]
        RC1["Read only: target chapter, bible, public-roster,<br/>referenced char and faction sheets,<br/>chapter-summaries, plot Open Questions Register"]
        RC2["Forbidden: director-queue, handoff, plot Secret Lore<br/>unless the human explicitly requests it"]
        RC3["Single-pass unified evaluation performed once:<br/>reader experience, voice and subtext, motive logic,<br/>POV firewall, timeline and world logic, Chekhov tracking,<br/>wiki links and slug sync"]
        RC4["Write audit-report.md only, replacing the prior report,<br/>severity tags: CRITICAL BLOCKER knowledge leak or canon break,<br/>LOGIC-MOTIVE FLAW, READER CLARITY-SUBTEXT,<br/>CHEKHOV GUNS-NEW OPEN QUESTIONS"]
        RC --> RC1 --> RC2 --> RC3 --> RC4
    end

    %% HUMAN REVIEW GATE
    subgraph PHG ["HUMAN REVIEW GATE - nothing becomes canon until the human passes the chapter"]
        HG{"Human passes the chapter or requests revision?"}
        REV["Revision: log verbatim requested changes in<br/>director-queue Active Chapter Revision;<br/>change only requested passages plus immediate continuity,<br/>preserve approved dialogue, structure, wiki links"]
        CP0{"Latest prose actually exists in the chapter file?"}
        CP0A["Obtain the written prose before any canon lock"]
        CPINT{"Secondary Actor segment was used?"}
        CPINT1["Integrate both segments into one unified chapter,<br/>resolve transitions, humanizer on bridged prose"]
        HG -->|"revision requested"| REV
        HG -->|"approved or moved on"| CP0
        CP0 -->|"no"| CP0A --> CPINT
        CP0 -->|"yes"| CPINT
        CPINT -->|"yes"| CPINT1
        CPINT -->|"no"| CP1
        CPINT1 --> CP1
    end

    %% PHASE D - CLERK PASS
    subgraph PHD ["PHASE D - CLERK PASS via framework/director-clerk.md, strict single pass, steps in order"]
        CP1["Step 1 chapter-summaries.md entry: executive summary,<br/>chronological event log, continuity changes, open flags;<br/>status changed from draft to canon"]
        CP2["Step 2 plot.md update: main and side plot progression, threads,<br/>Chekhov Guns planted-primed-paid off,<br/>reveal-gate promotion of disclosed secrets into canon,<br/>director-queue cleanup marking applied items"]
        CP3["Step 3 patch entity sheets and public references:<br/>char knowledge, beliefs, relationships, key experiences;<br/>faction lifecycle, successor sheets, archive dissolved groups;<br/>public-roster and bible additions with provenance"]
        CP4["Step 4 Open Questions and Continuity Register:<br/>stable Q-IDs, timing triage, main-side-continuity class,<br/>labels confirmed-possible inconsistency, causal gap,<br/>intentional change, not a conflict"]
        CP5["Step 5 History and Archive pass:<br/>dated chapter-linked transitions to History sections,<br/>obsolete beliefs and paid-off setups to Archive with reason,<br/>audit trails never deleted"]
        CP6(["Canon locked for the chapter"])
        CP1 --> CP2 --> CP3 --> CP4 --> CP5 --> CP6
    end

    %% PHASE E - OPEN-QUESTION SESSION
    subgraph PHE ["PHASE E - OPEN-QUESTION SESSION on human request via director-clerk section 3"]
        OQ1["Read plot.md Open Questions Register and audit-report.md"]
        OQ2["Present blocking and near-term items first,<br/>grouped Main Plot, Side Plots, Continuity-Worldbuilding,<br/>deferred items last"]
        OQ3["Human answers; record the answer and its source"]
        OQ4["Apply fixes across affected files and prose,<br/>move resolved entries to Resolved-Deferred or Archive"]
        OQ1 --> OQ2 --> OQ3 --> OQ4
    end

    %% CROSS-PHASE EDGES
    ROLE -->|"none - default"| RA
    ROLE -->|"You are the Director"| RB
    ROLE -->|"You are the Auditor"| RC
    SS1 --> ROLE
    SS2 --> ROLE
    SS3 --> ROLE
    RB2A --> CP0
    HO3 --> RA
    HO4 --> RA
    RA8 --> HG
    REV --> RB1
    RC4 --> RB1
    CP6 --> S
    OQ4 --> RB1
```

## Firewall invariants enforced by the flow
- Actor (default role) reads only AGENTS.md, actor-guide.md, its handoff section, the Live Log, and the exact allowlist; never plot.md, chapter-summaries.md, director-queue.md, audit-report.md, library/, or unlisted sheets.
- Auditor never reads director-queue.md, handoff.md, or plot Secret Lore unless the human explicitly asks.
- Only the Director opens library/ presets, extracting 5-10 targeted rules per scene and never copy-pasting whole files.
- handoff.md is replaced wholesale each assignment; the Live Log carries only unresolved requests forward.
- Nothing becomes canon until the human passes the chapter; the Clerk Pass then locks canon in one ordered single pass.
- All auditing, clerk reconciliation, and diff checks are single-pass; no re-read loops.

## Analysis observations baked into the diagram
- library/presets-literary/character-archetypes.md and dialogue-and-subtext.md are EMPTY files; the enhancer routing node still points at them because LIBRARY-INDEX.md describes their sections, but no literary rules can be extracted until they are populated.
- docs/BUGS.md DEF-001 to DEF-004 explain the current 9-template consolidated structure, the public-roster/bible/plot lore triad, and the single-pass rule enforced in Phases C and D.
- docs/legacy-agents-monolith-v1.md preserves the retired 14-template design for history only.
