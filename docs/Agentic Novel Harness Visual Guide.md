# Agentic Novel Harness — Visual Flowcharts & Author's Craft Critique

> **How to View This File:** Designed natively for **Obsidian** and **GitHub**. Every flowchart uses high-contrast theme-safe colors, explicit directional arrows, a built-in Legend, plain-English labels, and concrete **Example Boxes**.

---

### Visual Convention Guide
Color coding, arrow directionality, and plain-English rules derived from `.agent-framework` for Obsidian and GitHub Mermaid diagrams.

#### Color Coding Key (Across Every Diagram)
- **Blue (`#1d4ed8`) — You Start Here / Trigger / Handoff:** Your voice input, button clicks, or cross-track handovers.
- **Teal (`#0f766e`) — AI Processing / Routing:** Intake sorting, Co-Author prose drafting, Subtext Scalpel, or Media generation.
- **Amber (`#b45309`) — Human Check / Edit / Pivot Gate:** Points where the pipeline pauses so *you* approve changes or trigger a Mid-Scene Discovery Pivot.
- **Red (`#b91c1c`) — Strict Blind Wall / Advisor-Only Guard:** Hard isolation walls (Blind Reader sees *only* chapters; Character Agents are read-only advisors who never write final prose; Hidden-Motive Firewall).
- **Green (`#15803d`) — Saved Truth / Snapshots / Final Output:** Pre-Chapter Snapshots and Exclusive Co-Author commits (`canon.db` + Markdown).
- **Indigo (`#4338ca`) — Concrete Example Node:** Real sample snippets showing how data moves in practice.

#### Arrow Directionality Rules
- **Solid Forward Arrow (`-->|what happens|`)** = Main pipeline progression or approved canon writes (moves work forward).
- **Dashed Arrow (`-.->|feedback, pivot, or fallback|`)** = Read-only pushback, Mid-Scene Pivot loop, Reader bounce-back for prose fixes, optional media generation, or SFW/NSFW handoff return.
- *(Every arrow points strictly in one clear direction—zero ambiguous two-way arrows.)*

---

### Flow End To End Overview
Complete start-to-finish flow from raw mixed inspiration through either the Two-Pass SFW Chapter Loop (with Mid-Scene Discovery Pivot, Firewall, and Subtext Scalpel) or NSFW Turn-by-Turn RP into snapshotted canon.

#### Plain-English Walkthrough
1. You speak or type freely—mixing ideas meant for the **current chapter**, a **future chapter**, **public lore**, **secret plots**, **characters**, **factions**, or **dialogue**.
2. The **Intake Router** automatically sorts factual/future items into staging (creating lightweight **auto 1-line stubs** for minor new names without upfront DB prep) while passing your **creative beats and dialogue verbatim**.
3. In **SFW Chapter Mode**, the Co-Author trials the chapter; **Advisor-Only** Character & Faction agents push back using **Five Mandatory Lenses (including Flaw Bias & Blind Spots)** as strict JSON Schema; you modify or trigger an inline **Mid-Scene Discovery Pivot** (`FreezePrefix` from Draft/Scalpel back to Advisors); a schema-enforced **Hidden-Motive Firewall** strips raw motives before **one unified Co-Author voice** writes the prose; a **Defect-Driven Subtext Scalpel** emits a non-destructive diff; and the **Blind Reader** (`reader.md` + optional 1–2 recent chapter excerpts) audits chapters only.
4. In **NSFW Mode**, you play turn-by-turn via SillyTavern (Phases 1–3) or native UI (Phase 4) with image/video studio, returning only a safe SFW delta.
5. Before locking anything, the harness saves a WAL-safe **`VACUUM INTO` Pre-Chapter Snapshot**, and **only the Main Co-Author** commits approved updates via the Canon Diff Sheet.

```mermaid
flowchart TB
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff
    classDef exampleNode fill:#4338ca,stroke:#312e81,color:#ffffff

    You(["1. You Dictate Mixed Ideas (Current/Future/Lore/Dialogue)"]):::startNode -->|"raw input"| Intake["2. Intake Router -> Staging Triage + Auto 1-Line Stubs + Verbatim Beats"]:::processNode

    Intake -->|"SFW Novel Mode (Chapter-Wise)"| Trial["3A. Pass 1: Co-Author Builds Chapter Trial"]:::processNode
    Trial -->|"static-prefix + 5th Lens Flaw Bias"| Cast["4A. Advisor-Only Cast & Factions (JSON Schema Only)"]:::trapNode
    Cast -.->|"pushback & sample moves"| Modify{"5A. Modify Plan (Delta Pass 2 / Skip)"}:::gateNode
    Modify -->|"Schema Hidden-Motive Firewall + POV Partition"| Draft["6A. Unified Co-Author Drafts Prose + Defect Scalpel Diff"]:::processNode
    Draft -.->|"Mid-Scene Pivot (MITS)"| FreezeOverview["FreezePrefix: Lock Prose Anchor + New run_id"]:::gateNode
    FreezeOverview -->|"presence-filtered prefix"| Cast
    Draft -->|"Summaries + Optional 1-2 Ch Excerpts + Draft"| Reader["7A. Blind Reader Audits Chapters Only (Zero Secrets)"]:::trapNode
    Reader -.->|"flags plot holes or prose echoes"| Fix{"8A. You + Co-Author Fix Prose"}:::gateNode

    Intake -.->|"NSFW Mode (Turn-by-Turn)"| Handover(["3B. Pack Short SFW-to-NSFW Brief (ST Bridge Ph1-3)"]):::startNode
    Handover -->|"isolated chat"| NSFW["4B. Message-by-Message Uncensored Roleplay"]:::processNode
    NSFW -.->|"optional visuals"| Media["5B. Scene -> Draft Image -> i2i Upgrade -> Video"]:::processNode
    NSFW -.->|"SFW emotional & plot delta only"| Approve

    Fix -->|"auto-saves Pre-Chapter Snapshot"| Approve{"9. Human Approves Backstage Updates"}:::gateNode
    Approve -->|"exclusive Co-Author write"| Canon[("10. Saved Canon (canon.db + Markdown + Snapshots)")]:::outputNode

    subgraph Example["Live Mini-Example (One Mixed Prompt)"]
        Ex1["Input: 'Alden suspects poison; save a winter riot for Ch9; Ferryman Bram lets him pass; have Alden corner Mira in the cellar.'"]:::exampleNode
        Ex2["Intake puts 'poison suspicion' in Alden's memory, parks 'winter riot' in Future Ch9, creates 1-line Bram stub, and sends 'corner Mira' verbatim to Co-Author."]:::exampleNode
        Ex1 -->|"sorted without friction"| Ex2
    end

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = You / Trigger / Handover"]):::startNode
        L2["Teal = AI Processing, Prose & Scalpel"]:::processNode
        L3{"Amber = Human Review & Mid-Scene Pivot"}:::gateNode
        L4["Red = Blind Wall & Advisor-Only Lock"]:::trapNode
        L5[("Green = Snapshots & Exclusive Canon Commit")]:::outputNode
        L6["Indigo = Plain-English Example"]:::exampleNode
    end
```

---

### Flow Loop 1 Intake And Storage
How unpredictable voice dictation routes into current/future/lore buckets with Just-in-Time 1-line stubs and automatic visibility-filtered context assembly.

#### Plain-English Walkthrough
Because inspiration arrives all mixed together, the **Intake Router** sorts new facts by target (`current chapter`, `future chapter`, `public lore`, `secret plot`, `faction`, `character`) while creating tiny **1-line stubs** for minor new names—zero upfront form-filling. Your **creative beats and dialogue pass verbatim**. Every record in `canon.db` carries visibility tags and faction links so each agent receives *only* what it is allowed to know without reading whole Markdown files.

```mermaid
flowchart LR
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff

    Raw(["Your Mixed Dictation"]):::startNode -->|"enters"| Router["Intake Router (Cheap Model, Medium Effort)"]:::processNode

    Router -->|"beats & dialogue (verbatim, no rewrite)"| Beats["Untouched Creative Beats for Co-Author"]:::outputNode
    Router -->|"future ideas"| Future["Future-Chapter Staging Bucket"]:::outputNode
    Router -->|"minor new names"| Stub["Auto 1-Line Stub (No Upfront Form Prep)"]:::outputNode
    Router -->|"new facts, deaths, secrets"| Queue{"Staged Lore & Cast Updates (Awaiting Approval)"}:::gateNode
    Queue -->|"approved"| DB[("Structured Index: canon.db (SQLite + FTS5)")]:::outputNode

    DB -->|"1. matches keywords"| Pub["Public Lore Slices"]:::processNode
    DB -->|"2. follows faction_links"| Fac["Linked Faction Info"]:::processNode
    DB -->|"3. checks char ID + Flaw Bias"| Priv["Private Journal, Flaw Bias & Known Secrets"]:::processNode
    DB -.->|"BLOCKS unknown gm_secrets"| Wall["Visibility Wall (Zero Secret Leaks)"]:::trapNode

    Pub -->|"assembled packet"| Pack["Clean Prompt Sent to Agent (+ Context Inspector View)"]:::startNode
    Fac -->|"assembled packet"| Pack
    Priv -->|"assembled packet"| Pack

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = Input / Assembled Prompt"]):::startNode
        L2["Teal = Smart Slice Resolver"]:::processNode
        L3{"Amber = Fact Staging Gate"}:::gateNode
        L4["Red = Secret Protection Wall"]:::trapNode
        L5[("Green = Verbatim Beats, Stubs & Index")]:::outputNode
    end
```

> [!example] How Auto-Stubs & Visibility Save Prep Time and Tokens
> - **Just-in-Time Stub:** You mention *"Old Bram the ferryman, missing two fingers, hates silver."* Intake auto-creates a 1-line stub (`status: stub`) without making you open a database form. You only promote Bram to a full Character Agent if he survives and matters later.
> - **Auto-Injection for Mira (Harbor Smugglers):** Automatically pulls *Dockside Tax* (`public`) + *Harbor Smugglers* (`faction`) + Mira's `journal` & `flaw_bias`—while blocking the Regent's `gm_secret` plot (~600 focused tokens vs. 12,000+ raw tokens).

---

### Flow Loop 2 SFW Chapter And Reader
The Two-Pass SFW Chapter Loop with Mandatory 5th Lens, Mid-Scene Discovery Pivot, Advisor-Only Cast, Hidden-Motive Firewall, Subtext Scalpel, and Pre-Chapter Snapshots.

#### Plain-English Walkthrough
1. **Pass 1 (Advisor-Only Pushback):** Character & Faction agents evaluate the trial through **Five Mandatory Lenses (including Flaw Bias & Blind Spots)** and return read-only pushback and sample dialogue/moves. They **never write final prose**.
2. **Modify or Mid-Scene Discovery Pivot (`MITS`):** Edit the chapter plan—or if a scene unexpectedly catches fire halfway through `Draft` or `Scalpel`, click **Pivot From Here** to enter `FreezePrefix`, locking what happened up to that paragraph anchor and re-polling scene-present advisors *from that midpoint forward* under a new `run_id`.
3. **Schema Firewall + Unified Voice + Defect-Driven Scalpel:** Advisors return strict JSON Schema; the **Hidden-Motive Firewall** strips `hidden_motive` before handing surface actions and POV-partitioned facts to **one unified Co-Author voice**. Next, the **Defect-Driven Subtext Scalpel** emits a non-destructive inline diff (with `0%` cut allowed on tight prose) paired with `prose_lint.py`.
4. **Blind Reader + `VACUUM INTO` Snapshot Commit:** `reader.md` reads Arc + Chapter Summaries + optional last 1–2 locked chapter prose excerpts + Current Draft (zero secrets). After fixes, the harness saves an immutable `VACUUM INTO` DB snapshot + content-addressed chapter snapshot and **only the Main Co-Author** commits approved updates via the Canon Diff Sheet.

```mermaid
flowchart TB
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff

    Beats(["Locked Beats + Verbatim Intent"]):::startNode -->|"starts Pass 1"| Trial["Co-Author Builds Chapter Trial (or Discovery Chunk)"]:::processNode

    subgraph Pass1["Pass 1: Parallel Advisor-Only Cast (5 Lenses incl. Flaw Bias — JSON Schema)"]
        Trial -->|"char A view"| CA["Char A Advisor: Pride, Blind Spots & Sample Move"]:::trapNode
        Trial -->|"char B view"| CB["Char B Advisor: Fear, Secrets & Sample Move"]:::trapNode
        Trial -->|"faction view"| FA["Faction Advisor: Politics & Supply Friction"]:::trapNode
    end

    CA -.->|"feedback only (never writes prose)"| Triage1{"Human + Co-Author Modify Plan"}:::gateNode
    CB -.->|"feedback only (never writes prose)"| Triage1
    FA -.->|"political pushback"| Triage1

    Triage1 -->|"delta Pass 2 (or skip)"| Firewall["Schema Hidden-Motive Firewall (Strips hidden_motive)"]:::trapNode
    Firewall -->|"surface actions + POV-partitioned facts"| Prose["Single-Voice Main Co-Author Drafts chXX.md"]:::processNode
    Prose -.->|"Mid-Scene Pivot (MITS)"| Freeze["FreezePrefix: Lock Prose Anchor + New run_id"]:::gateNode
    Prose -->|"defect-driven diff + prose_lint.py"| Scalpel["Defect-Driven Subtext Scalpel (Inline Accept/Reject Diff)"]:::processNode
    Scalpel -.->|"Mid-Scene Pivot (MITS)"| Freeze
    Freeze -->|"presence-filtered prefix"| CA
    Freeze -->|"presence-filtered prefix"| CB
    Freeze -->|"presence-filtered prefix"| FA

    Scalpel -->|"Arc/Ch Summaries + Optional 1-2 Ch Excerpts + Draft"| Blind["Blind Reader Agent (reader.md — Zero Secrets)"]:::trapNode
    Blind -.->|"flags plot holes or prose rhythm echoes"| Triage2{"Human + Co-Author Fix Prose Directly"}:::gateNode

    Triage2 -->|"VACUUM INTO + chapter snapshot"| Snap[("Snapshot: pre-chXX")]:::outputNode
    Snap -->|"exclusive Co-Author write via Diff Sheet"| Journals[("Committed Canon: canon.db + Markdown")]:::outputNode

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = Chapter Beats Start"]):::startNode
        L2["Teal = Trial, Unified Prose & Subtext Scalpel"]:::processNode
        L3{"Amber = Modify, Mid-Scene Pivot & Fixes"}:::gateNode
        L4["Red = Advisor-Only Lock, Firewall & Blind Reader"]:::trapNode
        L5[("Green = Snapshot & Exclusive Co-Author Commit")]:::outputNode
    end
```

> [!example] How the Hidden-Motive Firewall + Subtext Scalpel Stops Over-Explanation
> - **Vance Advisor Output:**
>   - `HIDDEN_MOTIVE` *(blocked from Prose Drafter)*: *"I stall because my brother died at this gate and my Flaw Bias makes me suspect forged royal ink."*
>   - `SURFACE_BEHAVIOR` *(passed to Prose Drafter)*: *"Vance taps the smudged wax edge with his thumb, refuses the keys, and asks for two hostages while talking about winter mud."*
> - **Result:** Because the Prose Drafter never sees *"because my brother died,"* it writes tense physical subtext instead of explaining Vance's trauma on the page—and the **Subtext Scalpel** trims any lingering filter words before `reader.md` checks clarity.

---

### Flow Loop 3 NSFW And Media
Isolated message-by-message NSFW roleplay (bridged via SillyTavern in Phases 1–3, native in Phase 4) with lean SFW handovers and NanoGPT image/video studio.

#### Plain-English Walkthrough
NSFW stays strictly **turn-by-turn** in its own isolated lane so explicit text never enters SFW prompts. During Phases 1–3, your working `E:\SillyTavern` dual-account setup (`st-cli` + `nanogpt-media-studio`) runs this lane while we build the SFW engine first; in Phase 4, the same turn-by-turn chat and 2-stage image/video controls move inside the unified Otaku-style Web UI.

```mermaid
flowchart LR
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef trapNode fill:#b91c1c,stroke:#7f1d1d,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff

    SFW(["SFW Story State"]):::startNode -->|"clicks Pack Handover"| Brief["~450-Word Lean Scene Handover"]:::processNode
    Brief -->|"starts isolated chat (ST Ph1-3 / Web UI Ph4)"| Turn["Turn-by-Turn NSFW RP (Uncensored NanoGPT / BYOK)"]:::processNode
    Turn -.->|"player replies turn by turn"| Turn

    Turn -->|"extracts visual prompt"| Img1["Cheap Draft Image (SDXL / Illustrious)"]:::processNode
    Img1 -->|"reference-guided polish"| Img2["Upgraded Image (i2i Qwen / HiDream)"]:::processNode
    Img2 -->|"adds 5s motion prompt"| Vid["Generated Video Clip (LTX / Wan Spicy)"]:::outputNode

    Turn -->|"strips explicit prose"| Guard["SFW Filter Gate (Emotional & Plot Delta Only)"]:::trapNode
    Guard -->|"human checks delta"| Review{"Approve Return to Main Canon?"}:::gateNode
    Review -->|"commits safe summary"| MainCanon[("Updated Main SFW Story State")]:::outputNode

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = SFW Origin"]):::startNode
        L2["Teal = Uncensored RP & Media Steps"]:::processNode
        L3{"Amber = Human Delta Approval"}:::gateNode
        L4["Red = Explicit Prose Isolation Gate"]:::trapNode
        L5[("Green = Media Output & Safe Canon")]:::outputNode
    end
```

> [!example] Clean SFW <-> NSFW Round Trip
> - **SFW -> NSFW Handover (~450 words):** *"Midnight in the eastern pavilion; rain outside; Mira suspects Alden is hiding something, tension high."*
> - **NSFW Mode:** Played turn-by-turn with NanoGPT uncensored text + optional draft image -> i2i upgrade -> 5s video clip.
> - **NSFW -> SFW Return Delta:** *"Mira and Alden crossed an unspoken line; Mira noticed the burn scar on his left ribs and decided not to report him to the Guild yet."*

---

### Flow Loop 4 Models And Cost Ledger
Cheap-first model routing across CLIProxy, NanoGPT, and BYOK keys with live 4-level token and USD cost accounting.

```mermaid
flowchart LR
    %% Color Definitions (Obsidian & GitHub compatible)
    classDef startNode fill:#1d4ed8,stroke:#1e3a8a,color:#ffffff
    classDef processNode fill:#0f766e,stroke:#115e59,color:#ffffff
    classDef gateNode fill:#b45309,stroke:#78350f,color:#ffffff
    classDef outputNode fill:#15803d,stroke:#14532d,color:#ffffff

    Step(["Any Agent Step Fires"]):::startNode -->|"checks role config"| Tier{"Cheap-First Effort Check"}:::gateNode

    Tier -->|"Default (85-90%): Intake, Advisors, Scalpel, Reader"| Cheap["Cheap Model + Medium Effort (CLIProxy Neon / Budget NanoGPT)"]:::processNode
    Tier -.->|"Escalated (10-15%): Stuck or Peak Scene Polish"| Strong["Advanced Model + High Effort (Hydrogen / Sonnet 5.5)"]:::processNode
    Tier -.->|"Uncensored / Media"| Uncensored["NanoGPT Uncensored + Image/Video APIs"]:::processNode

    Cheap -->|"logs tokens & cost"| Ledger[("4-Level Cost Ledger: Chat -> Chapter -> Story -> Session")]:::outputNode
    Strong -->|"logs tokens & cost"| Ledger
    Uncensored -->|"logs tokens & cost"| Ledger

    subgraph Legend["Legend (Color Guide)"]
        L1(["Blue = Agent Call Trigger"]):::startNode
        L2{"Amber = Role / Effort Switch"}:::gateNode
        L3["Teal = Gateway Call (CLIProxy / NanoGPT / BYOK)"]:::processNode
        L4[("Green = Live 4-Level Cost UI")]:::outputNode
    end
```

> [!example] What the UI Cost Bar Shows You Live
> `This Run: $0.004 (1,820 tok)` | `Chapter 07: $0.09` | `Iron & Blood Total: $2.41` | `Session Total (All Stories): $2.85`

---

### Author Craft Critique
Six real-novelist craft gaps identified during architecture review—and the finalized design fixes adopted into `docs/Agentic Novel Harness.md`.

1. **"Committee Drift" (Overly Rational Cast) — *ADOPTED*:**
   - *Fix:* Elevated **Flaw Bias & Blind Spots** to a mandatory **5th Lens** in [AGENTS.md](file:///c:/Users/kazir/Documents/Agentic%20Harness/Novel%20Manager/AGENTS.md) and Concordia/TinyTroupe-style schemas so characters act from pride, wounds, and prejudice rather than cold game theory.
2. **Mid-Scene Discovery (`MITS` Pivot) — *ADOPTED*:**
   - *Fix:* Added an inline **Pivot From Here** (`FreezePrefix`) transition from `Draft` and `Scalpel` back to presence-filtered Character/Faction Advisors under a monotonic `run_id` cancellation contract—freezing prose up to the chosen paragraph anchor without forcing characters back onto stale Pass 1 rails.
3. **Multi-Chapter Pacing & Tonal Echoes — *ADOPTED*:**
   - *Note:* `reader.md` already receives **all locked Arc Summaries + recent Chapter Summaries** (zero secrets). *Upgrade:* Added **optional last 1–2 locked chapter prose excerpts** in `reader.md` so the Reader catches prose rhythm/ending echoes that summaries compress away.
4. **Prep Addiction vs. Inspiration Flow — *ADOPTED*:**
   - *Fix:* Combined active mixed-input routing (`current chapter`, `future chapter`, `lore`, `dialogue`) with a **Focus Mode Canvas** and **Auto 1-Line Stubs**—zero upfront database forms before writing.
5. **Multi-Pass Explanatory Bloat — *ADOPTED*:**
   - *Fix:* Added the JSON-Schema **Hidden-Motive Firewall** (strips `hidden_motive` and partitions `<pov_perceivable_facts>`) + **Defect-Driven Subtext Scalpel Diff** (flags motive leaks/filter words with `0%` cut allowed—never a forced deletion quota—before `reader.md` checks clarity) + **Advisor-Only Cast rule** (only one unified Co-Author voice writes prose).
6. **Fearless Rewriting & Branching — *ADOPTED*:**
   - *Fix:* Added automatic **`VACUUM INTO` Pre-Chapter Snapshots (`snapshots/pre-chXX/`)** + `pre-rollback` safety snapshots before every Backstage Canon Lock for 1-click rewinds or alternate-outcome branches.
