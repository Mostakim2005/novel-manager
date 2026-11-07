# MEGA MASTER FLOWCHART - Everything Linked

- **Source:** Merge of all 51 flowcharts in this folder (full process, 25 per-file, 5 per-process, 19 per-policy)
- **Captures:** The entire harness as one algorithmic graph: role routing, Director prep and triage, library enhancer routing, Actor execution, Auditor review, human gate, Clerk Pass canon lock, the story file system, and the documentation meta-layer.

## Arrow directionality convention
- `-->` solid: one-way work flow, or one-way write access to a file
- `-.->` dotted: one-way read access (firewall-permitted)
- `<-->` double: genuine two-way exchange (human review loop, Director-Actor Live Log, open-question session)
- Every file-access edge points in the direction data actually moves; nothing flows backward unless the pipeline truly exchanges both ways.

```mermaid
flowchart TD
    %% ============ LAYER 0 - ENTRY AND ROLE ROUTING ============
    subgraph L0 ["LAYER 0 - ENTRY AND ROLE ROUTING (AGENTS.md, setup-pipeline.bat)"]
        HUMAN(["Human author"])
        START(["Session starts: story input received"])
        STO{"Story folder identified?"}
        SETUP["setup-pipeline.bat: slug validation,<br/>mkdir story plus chars/ factions/ chapters/,<br/>copy 7 root templates plus 3 item templates"]
        ROLE{"Explicit role directive?"}
        RA["ACTOR - Role A default<br/>ephemeral blinded session"]
        RB["DIRECTOR and CLERK - Role B<br/>omniscient coordinator"]
        RC["AUDITOR - Role C<br/>independent beta reader"]
        HUMAN -->|"story material in"| START
        START --> STO
        STO -->|"new story"| SETUP
        STO -->|"one story exists"| ROLE
        STO -->|"several, none named"| ROLE
        SETUP --> ROLE
        ROLE -->|"none - default"| RA
        ROLE -->|"You are the Director"| RB
        ROLE -->|"You are the Auditor"| RC
    end

    %% ============ LAYER 1 - DIRECTOR PREP AND TRIAGE ============
    subgraph L1 ["LAYER 1 - DIRECTOR PREP AND TRIAGE (director-prep.md, LIBRARY-INDEX.md)"]
        PYR["Reading pyramid, smallest slices:<br/>plot, recent summary, queue, audit report,<br/>bible plus library index, roster and sheets,<br/>chapter prose only when editing"]
        GATE{"First gate: input approves previous<br/>chapter or moves on?"}
        GATEY(["STOP prep - Clerk Pass runs first"])
        CLASS["5-way classifier splits every detail"]
        B1["B1 secrets and twists"]
        B2["B2 future beats"]
        B3["B3 setups and ambiguities"]
        B4["B4 current world and entity facts"]
        B5["B5 current beats and revisions verbatim"]
        CARRY{"Carry-forward notes<br/>due for this beat?"}
        CARRYM["Merge gate-fired F-notes<br/>into the mandate"]
        NEWE{"New character or faction?"}
        SHEETN["Create sheet from template;<br/>provenance-tag every trait"]
        ENH{"Historical model selected<br/>in bible section 3?"}
        BROAD(["Use only the broad bible comparison"])
        ROUTE["Route scene type via<br/>LIBRARY-INDEX matrix"]
        EXTRACT["Extract 5-10 concrete rules:<br/>3-5 historical plus 3-5 literary"]
        FW{"Secret leaked into<br/>enhancer block?"}
        FWS["Strip the secret"]
        HAND["Replace handoff.md wholesale;<br/>exact allowlist; rollover Live Log"]
        SPLIT{"Split scene needed:<br/>secrecy, simultaneity, cast?"}
        SEC2["Secondary brief with<br/>isolated allowlist"]
        SEC1(["Primary only; secondary Inactive"])
        DIRACT["Director dispositions Actor requests:<br/>answers from canon, asks human,<br/>or revises the handoff"]
        PYR --> GATE
        GATE -->|"yes"| GATEY
        GATE -->|"no"| CLASS
        CLASS --> B1
        CLASS --> B2
        CLASS --> B3
        CLASS --> B4
        CLASS --> B5
        B5 --> CARRY
        CARRY -->|"yes"| CARRYM
        CARRY -->|"no"| NEWE
        CARRYM --> NEWE
        NEWE -->|"yes"| SHEETN
        NEWE -->|"no"| ENH
        SHEETN --> ENH
        ENH -->|"yes"| ROUTE
        ENH -->|"no"| BROAD
        BROAD --> EXTRACT
        ROUTE --> EXTRACT
        EXTRACT --> FW
        FW -->|"yes"| FWS
        FW -->|"no"| HAND
        FWS --> HAND
        HAND --> SPLIT
        SPLIT -->|"yes"| SEC2
        SPLIT -->|"no"| SEC1
    end

    %% ============ LAYER 2 - ACTOR EXECUTION ============
    subgraph L2 ["LAYER 2 - ACTOR EXECUTION (actor-guide.md)"]
        ASES(["Actor session opens<br/>primary or secondary"])
        ALLOW["Read exact allowlist only:<br/>handoff brief, Live Log, listed sheets,<br/>revision chapter when assigned"]
        DRAFT["Draft: verbatim mandate plus enhancer;<br/>voice card, station, leverage;<br/>third-person limited POV, wiki links"]
        BLOCK{"Context missing, ambiguous,<br/>or conflicting?"}
        REQ["Log Actor Requests: decision,<br/>impact, blocking or not, minimum answer"]
        BLK{"Blocking?"}
        STOP(["Stop; notify user;<br/>wait for Director"])
        PRES(["Preserve uncertainty in prose; proceed"])
        RESUME(["Director dispositions in log<br/>or revised handoff"])
        HUM["Mandatory humanizer pass"]
        SAF1["Patch hunks or direct writer;<br/>never nested-quote shell commands"]
        SAF2{"Write failed?"}
        SAF3["Log exact error; switch method;<br/>verify diff once"]
        CHAPW["Write chapters/chXX-slug.md<br/>READ AND WRITE target"]
        LOGW["Record Activity and Errors<br/>in own Live Log sections"]
        ASES --> ALLOW
        ALLOW --> DRAFT
        DRAFT --> BLOCK
        BLOCK -->|"no"| HUM
        BLOCK -->|"yes"| REQ
        REQ --> BLK
        BLK -->|"yes"| STOP
        BLK -->|"no"| PRES
        PRES --> HUM
        STOP --> RESUME
        RESUME --> DRAFT
        HUM --> SAF1
        SAF1 --> SAF2
        SAF2 -->|"yes"| SAF3
        SAF3 --> SAF1
        SAF2 -->|"no"| CHAPW
        CHAPW --> LOGW
    end

    %% ============ LAYER 3 - AUDITOR REVIEW ============
    subgraph L3 ["LAYER 3 - AUDITOR REVIEW (auditor-guide.md)"]
        ADES(["Human designates Auditor"])
        AREAD["Assemble allowed read set:<br/>chapter, bible, roster, referenced sheets,<br/>summaries, plot Q-register"]
        AFORB{"Secret foreshadowing<br/>audit requested?"}
        AF1(["Forbidden: queue, handoff,<br/>plot Secret Lore"])
        AF2(["Human grants secret access"])
        AEVAL(["Single-pass unified evaluation:<br/>experience, subtext, motive logic, POV firewall,<br/>timeline, Chekhov, links and slugs"])
        ATAG["Severity tags: CRITICAL BLOCKER,<br/>LOGIC-MOTIVE FLAW, READER CLARITY,<br/>CHEKHOV GUNS-NEW QUESTIONS"]
        AWRITE(["Write audit-report.md only;<br/>replace prior report"])
        ADES --> AREAD
        AREAD --> AFORB
        AFORB -->|"no"| AF1
        AFORB -->|"yes"| AF2
        AF1 --> AEVAL
        AF2 --> AEVAL
        AEVAL --> ATAG
        ATAG --> AWRITE
    end

    %% ============ LAYER 4 - HUMAN REVIEW GATE ============
    subgraph L4 ["LAYER 4 - HUMAN REVIEW GATE (nothing canon until passed)"]
        REV{"Human passes chapter<br/>or requests revision?"}
        REVL["Log verbatim changes in queue<br/>Active Chapter Revision R-note"]
        REVSCOPE["Change only requested passages plus<br/>immediate continuity; preserve the rest"]
        PASS(["Chapter pass trigger fires"])
        REV -->|"revision requested"| REVL
        REVL --> REVSCOPE
        REV -->|"approved or moved on"| PASS
    end

    %% ============ LAYER 5 - CLERK PASS ============
    subgraph L5 ["LAYER 5 - CLERK PASS CANON LOCK (director-clerk.md)"]
        CPV{"Latest prose exists<br/>in the chapter file?"}
        CPV1(["Obtain the written prose first"])
        CPI{"Secondary segment<br/>to integrate?"}
        CPI1(["Integrate segments; resolve transitions;<br/>humanizer on bridged prose"])
        S1["Step 1 summaries entry;<br/>status draft to canon"]
        S2["Step 2 plot update: progression, threads,<br/>Chekhov Guns, reveal promotion, queue cleanup"]
        S3["Step 3 patch sheets and public files<br/>with provenance tags"]
        S4["Step 4 Open Questions Register:<br/>Q-IDs, triage, classes, labels"]
        S5["Step 5 History and Archive"]
        LOCK(["Canon locked"])
        OQS{"Open-question session<br/>requested?"}
        OQA(["Present blocking items first,<br/>grouped; deferred last"])
        OQH(["Human answers; record with source"])
        OQF(["Apply fixes; archive resolved entries"])
        DONE(["Done - next input"])
        CPV -->|"no"| CPV1
        CPV -->|"yes"| CPI
        CPV1 --> CPI
        CPI -->|"yes"| CPI1
        CPI -->|"no"| S1
        CPI1 --> S1
        S1 --> S2
        S2 --> S3
        S3 --> S4
        S4 --> S5
        S5 --> LOCK
        LOCK --> OQS
        OQS -->|"yes"| OQA
        OQS -->|"no"| DONE
        OQA --> OQH
        OQH --> OQF
        OQF --> DONE
    end

    %% ============ LAYER 6 - STORY FILE SYSTEM ============
    subgraph L6 ["LAYER 6 - STORY FILE SYSTEM (stories/story-name) - edges show access direction"]
        F_PLOT["plot.md<br/>Director-only vault"]
        F_BIBLE["bible.md<br/>public world rules"]
        F_ROSTER["public-roster.md<br/>public who and where"]
        F_SUMM["chapter-summaries.md<br/>draft to canon"]
        F_QUEUE["director-queue.md<br/>R-notes and F-notes"]
        F_HAND["handoff.md<br/>volatile brief plus Live Log"]
        F_CHAP["chapters/chXX-slug.md<br/>the prose"]
        F_AREP["audit-report.md<br/>volatile critique"]
        F_CHARS["chars/ sheets"]
        F_FACT["factions/ sheets"]
    end

    %% ============ LAYER 7 - LIBRARY PRESETS ============
    subgraph L7 ["LAYER 7 - LIBRARY PRESETS (Director only)"]
        L_IDX["LIBRARY-INDEX.md<br/>quick-routing matrix"]
        L_HIST["presets-historical/<br/>court-and-faction-politics.md<br/>warfare-and-logistics.md"]
        L_LIT["presets-literary/<br/>character-archetypes.md<br/>dialogue-and-subtext.md"]
        L_EMPTY(["Both literary files EMPTY -<br/>index describes sections, no rules"])
        L_FALL["Fallback: index descriptions plus<br/>entity sheets; tag inferences as proposals"]
        L_IDX --> L_HIST
        L_IDX --> L_LIT
        L_LIT --> L_EMPTY
        L_EMPTY --> L_FALL
    end

    %% ============ LAYER 8 - DOCUMENTATION META-LAYER ============
    subgraph L8 ["LAYER 8 - DOCUMENTATION META-LAYER (docs/ - reference, not runtime)"]
        D_ARCH["ARCHITECTURE.md: firewall,<br/>9-template consolidation, lore triad"]
        D_FEAT["FEATURES.md: capability anchors"]
        D_BUGS["BUGS.md: DEF-001 consolidation,<br/>DEF-002 setup, DEF-003 roster rename,<br/>DEF-004 single-pass rule"]
        D_LEG["legacy-agents-monolith-v1.md:<br/>retired 14-template design"]
        D_IDX["INDEX.md: PIA navigation"]
        D_IDX --> D_ARCH
        D_IDX --> D_FEAT
        D_IDX --> D_BUGS
        D_IDX --> D_LEG
    end

    %% ============ LAYER 9 - CROSS-CUTTING POLICIES ============
    subgraph L9 ["LAYER 9 - CROSS-CUTTING POLICIES (dotted governs edges)"]
        POL_FIREWALL["Role firewall policy"]
        POL_SINGLE["Single-pass verification (Rule 11)"]
        POL_HUM["Mandatory humanizer pass"]
        POL_PROV["Provenance tagging"]
        POL_SLUG["Slug and heading sync"]
        POL_REVSCOPE["Revision scope discipline"]
        POL_SAFE["Safe markdown edits"]
        POL_BLOCK["Actor blocker protocol"]
        POL_TRIAD["Lore triad placement"]
    end

    %% ============ CROSS-LAYER LINKS: ROLES TO PHASES ============
    RA --> ASES
    RB --> PYR
    RC --> ADES
    GATEY --> CPV

    %% ============ DIRECTOR WRITES (one-way, solid) ============
    B1 -->|"writes secret lore"| F_PLOT
    B2 -->|"writes F-notes"| F_QUEUE
    B3 -->|"writes guns and Q-IDs"| F_PLOT
    B4 -->|"updates"| F_BIBLE
    B4 -->|"updates"| F_ROSTER
    B4 -->|"updates"| F_CHARS
    B4 -->|"updates"| F_FACT
    SHEETN -->|"creates or updates"| F_CHARS
    SHEETN -->|"creates or updates"| F_FACT
    HAND -->|"replaces wholesale"| F_HAND

    %% ============ DIRECTOR READS (one-way, dotted) ============
    F_PLOT -.->|"read"| PYR
    F_SUMM -.->|"read recent entry"| PYR
    F_QUEUE -.->|"read"| PYR
    F_AREP -.->|"read if audit ran"| PYR
    F_BIBLE -.->|"read"| PYR
    F_QUEUE -.->|"carry-forward due"| CARRY

    %% ============ LIBRARY TO ENHANCER ============
    ROUTE -->|"consults matrix"| L_IDX
    L_HIST -->|"historical rules"| EXTRACT
    L_FALL -->|"literary fallback rules"| EXTRACT

    %% ============ ACTOR FILE ACCESS ============
    F_HAND -.->|"reads brief and log"| ALLOW
    F_CHAP -.->|"reads revision target"| ALLOW
    F_CHARS -.->|"allowlisted sheets"| ALLOW
    F_FACT -.->|"allowlisted sheets"| ALLOW
    CHAPW -->|"writes prose"| F_CHAP
    LOGW -->|"writes own sections"| F_HAND

    %% ============ DIRECTOR-ACTOR TWO-WAY EXCHANGE ============
    REQ <-->|"Live Log exchange"| DIRACT
    DIRACT -->|"revised handoff"| HAND
    DIRACT <-->|"escalates decision"| HUMAN

    %% ============ HANDOFF TO SESSIONS ============
    SEC2 -->|"secondary session"| ASES
    SEC1 -->|"primary session"| ASES

    %% ============ AUDITOR FILE ACCESS ============
    F_CHAP -.->|"read"| AREAD
    F_BIBLE -.->|"read"| AREAD
    F_ROSTER -.->|"read"| AREAD
    F_CHARS -.->|"read referenced"| AREAD
    F_SUMM -.->|"read"| AREAD
    F_PLOT -.->|"Q-register only"| AREAD
    AWRITE -->|"replaces"| F_AREP
    AWRITE -.->|"critical fixes"| REVL
    F_AREP -.->|"read"| PYR
    F_AREP -.->|"read"| S4

    %% ============ HUMAN GATE LINKS ============
    LOGW -->|"draft ready"| REV
    REVL -->|"writes R-note"| F_QUEUE
    REVSCOPE -->|"routes to new handoff"| HAND
    REV <-->|"approval or revision notes"| HUMAN
    PASS -->|"canon trigger"| CPV

    %% ============ CLERK WRITES (one-way, solid) ============
    S1 -->|"writes, flips to canon"| F_SUMM
    S2 -->|"updates threads and guns"| F_PLOT
    S2 -->|"marks applied"| F_QUEUE
    S2 -->|"promotes disclosed secrets"| F_BIBLE
    S2 -->|"promotes"| F_ROSTER
    S2 -->|"promotes"| F_CHARS
    S3 -->|"patches"| F_CHARS
    S3 -->|"patches"| F_FACT
    S3 -->|"patches"| F_BIBLE
    S3 -->|"patches"| F_ROSTER
    S4 -->|"updates register"| F_PLOT
    S5 -->|"history and archive entries"| F_PLOT

    %% ============ OPEN-QUESTION TWO-WAY EXCHANGE ============
    OQH <-->|"answers and source"| HUMAN

    %% ============ POLICY GOVERNANCE (dotted) ============
    POL_FIREWALL -.governs.-> ALLOW
    POL_FIREWALL -.governs.-> AREAD
    POL_FIREWALL -.governs.-> L_IDX
    POL_SINGLE -.governs.-> AEVAL
    POL_SINGLE -.governs.-> LOCK
    POL_HUM -.governs.-> HUM
    POL_HUM -.governs.-> CPI1
    POL_PROV -.governs.-> SHEETN
    POL_PROV -.governs.-> S3
    POL_SLUG -.governs.-> CHAPW
    POL_REVSCOPE -.governs.-> REVSCOPE
    POL_SAFE -.governs.-> SAF1
    POL_BLOCK -.governs.-> REQ
    POL_TRIAD -.governs.-> B1
    POL_TRIAD -.governs.-> B4
    POL_TRIAD -.governs.-> S2

    %% ============ DOCS META-LAYER LINKS ============
    D_BUGS -.DEF-004.-> POL_SINGLE
    D_BUGS -.DEF-003.-> POL_TRIAD
    D_BUGS -.DEF-001.-> F_HAND
    D_LEG -.maps legacy paths to v2.-> F_HAND
    D_ARCH -.defines triad.-> POL_TRIAD
```

## Merge map (which charts were merged into which layer)
- **L0:** 01-agents-md, 11-story-selection-init, 25-setup-pipeline-bat
- **L1:** 03-framework-director-prep, 02-director-prep-process, 02-five-way-classifier, 03-enhancer-construction, 04-first-gate-approval, 12-handoff-replacement-rollover, 17-secondary-actor-split, 16-library-index, 17-library-court-faction-politics, 18-library-warfare-logistics, 19-library-literary-presets-empty
- **L2:** 02-framework-actor-guide, 01-actor-process, 05-actor-blocker-protocol, 06-humanizer-pass, 09-safe-markdown-edits
- **L3:** 05-framework-auditor-guide, 04-auditor-process, 14-template-audit-report
- **L4:** 05-human-review-loop, 10-revision-scope
- **L5:** 04-framework-director-clerk, 03-director-clerk-process, 09-template-chapter-summaries, 13-open-question-session, 15-open-questions-triage, 14-chekhov-guns-lifecycle, 08-reveal-gate-lifecycle
- **L6:** 07-template-bible, 08-template-plot, 12-template-public-roster, 13-template-director-queue, 06-template-handoff, 10-template-char-sheet, 11-template-faction-sheet, 15-template-chapter, 19-chapter-slug-sync
- **L7:** 16-library-index routing detail, 17 and 18 preset routing, 19 literary gap
- **L8:** 20-docs-index, 21-docs-architecture, 22-docs-features, 23-docs-bugs, 24-docs-legacy-monolith
- **L9:** 01-role-firewall, 07-single-pass-verification, 18-provenance-tagging, 16-lore-triad-placement, and the remaining policy charts enforced at their runtime nodes

## Directionality audit summary
- One-way flows (work proceeds forward): all phase chains, all file writes, all reads.
- Two-way exchanges (three only): Human review loop (L4), Director-Actor Live Log (L1-L2), open-question session (L5). These use `<-->`.
- File access is split into honest directional edges: dotted reads flow file-to-role; solid writes flow role-to-file; the chapter file is the only Actor read-and-write target, shown as separate read and write edges.
