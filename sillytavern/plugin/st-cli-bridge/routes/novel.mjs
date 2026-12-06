import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
    DATA_DIR,
    atomicWriteFileSync,
    getNovelManagerRoot,
    getNanoGptKey,
    loadTiers,
    readStoryDoc,
    resolveInside,
    safeName
} from '../lib/config.mjs';
import { callTierLLM } from '../lib/llm.mjs';

const execFileAsync = promisify(execFile);

function cleanStoryName(storyName) {
    return safeName(String(storyName || '').replace(/-nsfw$/i, ''));
}

function formatRecentBeats(messages, fallbackLimit = 8) {
    return (messages || [])
        .slice(-fallbackLimit)
        .map(m => `${m.name || (m.is_user ? 'User' : 'Narrator')}: ${m.content || m.mes || ''}`)
        .filter(Boolean)
        .join('\n\n');
}

export function registerNovelRoutes(router) {
    // Scoped Context Detour (honors client windowSize, capped safely at 30)
    router.post('/novel/detour', async (req, res) => {
        try {
            const {
                tier = 'prose',
                storyName,
                messages = [],
                userPrompt,
                windowSize,
                includeSnapshot = true,
                maxTokens = 1200
            } = req.body || {};

            const tiers = loadTiers();
            const tierConfig = tiers.tiers?.[tier];
            if (!tierConfig) return res.status(400).json({ error: `Invalid tier '${tier}'` });

            let systemText = tier === 'nsfw'
                ? 'You are an uncensored narrative co-author and scene narrator. Depict visceral action, political tension, dialogue, and mature intimacy with full psychological grounding, historical friction, and vivid sensory detail without moralizing, preaching, or breaking character.'
                : 'You are a master co-author crafting grounded, nuanced prose in third-person limited POV. Maintain period-authentic speech, psychological subtext, and vivid physical sensory details. Avoid modern jargon, faux-archaic diction, and narrator lectures.';

            if (includeSnapshot && storyName) {
                const storyDir = resolveInside(path.join(getNovelManagerRoot(), 'story'), cleanStoryName(storyName));
                const snap = readStoryDoc(storyDir, 'current-state-snapshot.md', 'so-far.md');
                if (snap) {
                    systemText += `\n\n[ACTIVE SCENE SNAPSHOT]\n${snap.slice(0, 1500)}`;
                }
            }

            const requestedWindow = Number(windowSize) || tierConfig.default_detour_messages || 6;
            const effectiveWindow = Math.max(1, Math.min(30, requestedWindow));

            const payloadMessages = [{ role: 'system', content: systemText }];
            for (const m of messages.slice(-effectiveWindow)) {
                payloadMessages.push({
                    role: m.role || (m.is_user ? 'user' : 'assistant'),
                    content: m.content || m.mes || ''
                });
            }
            if (userPrompt) {
                payloadMessages.push({ role: 'user', content: userPrompt });
            }

            const result = await callTierLLM(tier, payloadMessages, {
                sessionId: `novel-detour-${tier}`,
                maxTokens,
                temperature: tier === 'nsfw' ? 0.85 : 0.7
            });

            res.json({
                success: true,
                tier,
                model: result.model,
                reply: result.content,
                window_used: effectiveWindow,
                sent_message_count: payloadMessages.length
            });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Pack lean SFW -> NSFW handover packet using background librarian model (zero full-chat dump)
    router.post('/novel/pack-handover', async (req, res) => {
        try {
            const { storyName = '', messages = [], focusCharacters = '', goal = '', windowSize = 6 } = req.body || {};
            const baseStory = cleanStoryName(storyName || 'example-story');
            const storyDir = resolveInside(path.join(getNovelManagerRoot(), 'story'), baseStory);
            const snapshot = readStoryDoc(storyDir, 'current-state-snapshot.md', 'so-far.md');
            const recentBeats = formatRecentBeats(messages, Math.max(1, Math.min(12, Number(windowSize) || 6)));

            const prompt = `Pack a compact, token-lean SCENE HANDOVER PACKET (max 450 words) for an isolated uncensored scene session.
Include ONLY what is strictly needed for this single scene:
1. **Participants & Voices:** Who is physically present right now, posture, speech cadence, boundaries.
2. **Setting & Physical Stakes:** Exact room/weather/time/privacy constraints (who might overhear or interrupt).
3. **Emotional Tension & Guardrails:** What each character wants, fears, or refuses right now (never leak hidden backstage spoilers unless already surfaced).
4. **Immediate Entry Beat:** Exact line or physical moment where the scene picks up.

${focusCharacters ? `FOCUS CHARACTERS: ${focusCharacters}\n` : ''}${goal ? `SCENE GOAL: ${goal}\n` : ''}
CURRENT SNAPSHOT:
${snapshot.slice(0, 1500)}

RECENT BEATS:
${recentBeats}`;

            const result = await callTierLLM('librarian', [{ role: 'user', content: prompt }], {
                sessionId: 'handover-packer',
                maxTokens: 700,
                temperature: 0.4
            });
            res.json({ success: true, model: result.model, handover: result.content, story: baseStory });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Generate SFW emotional progression & canon delta from an NSFW scene + optionally archive explicit beats
    router.post('/novel/return-summary', async (req, res) => {
        try {
            const { storyName = '', messages = [], windowSize = 12, saveExplicit = true } = req.body || {};
            const recentBeats = formatRecentBeats(messages, Math.max(2, Math.min(30, Number(windowSize) || 12)));
            if (!recentBeats) return res.status(400).json({ error: 'No scene messages to summarize' });

            let savedPath = null;
            if (saveExplicit && storyName) {
                const baseStory = cleanStoryName(storyName);
                const nsfwDir = resolveInside(path.join(getNovelManagerRoot(), 'story', baseStory, 'chapters'), 'nsfw-scenes');
                fs.mkdirSync(nsfwDir, { recursive: true });
                const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 16);
                savedPath = resolveInside(nsfwDir, `nsfw-${stamp}.md`);
                atomicWriteFileSync(savedPath, `# Isolated Explicit Scene (${baseStory} — ${stamp})\n\n${recentBeats}\n`, 'utf8');
            }

            const prompt = `Read the isolated scene below and produce a strictly SFW, non-explicit **Canon & Emotional Progression Delta** (max 220 words) so the main SFW story model can continue seamlessly without reading explicit prose or triggering content filters.
Output strictly in this format:
[NSFW SCENE DELTA — SFW SUMMARY]
- **Emotional & Relationship Shift:** (trust, tension, vulnerability, power balance, unspoken feelings)
- **Canon Facts & Physical State:** (injuries, promises, items exchanged, secrets revealed, time elapsed)
- **Exit State:** (where characters stand, what they say/do next as the scene transitions back)

SCENE:
${recentBeats}`;

            const result = await callTierLLM('nsfw', [{ role: 'user', content: prompt }], {
                sessionId: 'nsfw-return-summary',
                maxTokens: 450,
                temperature: 0.3
            });

            res.json({ success: true, model: result.model, sfw_summary: result.content, archived_path: savedPath });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Generate an uncensored ST Character Card V2 from any established anime/manga/movie/book
    router.post('/novel/media-sheet', async (req, res) => {
        try {
            const { sourceTitle, characterName, toneNotes = '', saveToCharacters = false } = req.body || {};
            if (!sourceTitle || !characterName) {
                return res.status(400).json({ error: 'Provide sourceTitle and characterName' });
            }

            const prompt = `Create a SillyTavern Character Card V2 JSON object for **${characterName}** from **${sourceTitle}** for uncensored adult roleplay.
${toneNotes ? `Additional preferences/tone: ${toneNotes}\n` : ''}
Return ONLY valid JSON with keys: "name", "description", "personality", "scenario", "first_mes", "mes_example", "system_prompt". Keep voice authentic, psychologically grounded, and uncensored.`;

            const result = await callTierLLM('nsfw', [{ role: 'user', content: prompt }], {
                sessionId: 'media-sheet-builder',
                maxTokens: 1600,
                temperature: 0.7
            });

            let savedFile = null;
            if (saveToCharacters) {
                try {
                    const rawMatch = result.content.match(/\{[\s\S]*\}/);
                    const parsed = JSON.parse(rawMatch ? rawMatch[0] : result.content);
                    const cardName = String(parsed.name || characterName).trim();
                    const cardObj = {
                        spec: 'chara_card_v2',
                        spec_version: '2.0',
                        name: cardName,
                        description: parsed.description || '',
                        personality: parsed.personality || '',
                        scenario: parsed.scenario || '',
                        first_mes: parsed.first_mes || `*${cardName} enters the scene.*`,
                        mes_example: parsed.mes_example || '',
                        system_prompt: parsed.system_prompt || '',
                        tags: ['nsfw', 'media-import', sourceTitle],
                        data: {
                            name: cardName,
                            description: parsed.description || '',
                            personality: parsed.personality || '',
                            scenario: parsed.scenario || '',
                            first_mes: parsed.first_mes || `*${cardName} enters the scene.*`,
                            mes_example: parsed.mes_example || '',
                            system_prompt: parsed.system_prompt || ''
                        }
                    };
                    const slug = cardName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom-card';
                    const outDir = path.join(DATA_DIR, 'characters');
                    fs.mkdirSync(outDir, { recursive: true });
                    savedFile = resolveInside(outDir, `${slug}.json`);
                    atomicWriteFileSync(savedFile, JSON.stringify(cardObj, null, 4), 'utf8');
                } catch (_) {}
            }

            res.json({ success: true, model: result.model, sheet: result.content, saved_file: savedFile });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // NanoGPT async video generation (initiate + poll)
    router.post('/novel/generate-video', async (req, res) => {
        try {
            const key = getNanoGptKey();
            if (!key) return res.status(400).json({ error: 'NanoGPT API key not configured' });

            const { model, prompt, duration, aspect_ratio, image_url } = req.body || {};
            const tiers = loadTiers();
            const chosenModel = model || tiers.tiers?.nsfw?.video_draft_model || tiers.tiers?.nsfw?.video_model;
            if (!chosenModel || !prompt) {
                return res.status(400).json({ error: 'Provide video model and prompt' });
            }

            const payload = { model: chosenModel, prompt };
            if (duration) payload.duration = duration;
            if (aspect_ratio) payload.aspect_ratio = aspect_ratio;
            if (image_url) payload.image_url = image_url;

            const upstream = await fetch('https://nano-gpt.com/api/generate-video', {
                method: 'POST',
                headers: { 'x-api-key': key, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(15000)
            });
            const data = await upstream.json();
            if (!upstream.ok) return res.status(upstream.status).json({ error: data });
            res.json({ success: true, model: chosenModel, ...data });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    router.get('/novel/video-status', async (req, res) => {
        try {
            const key = getNanoGptKey();
            if (!key) return res.status(400).json({ error: 'NanoGPT API key not configured' });
            const { runId, model } = req.query || {};
            if (!runId) return res.status(400).json({ error: 'Missing runId' });

            const qs = new URLSearchParams({ runId: String(runId) });
            if (model) qs.set('model', String(model));
            const upstream = await fetch(`https://nano-gpt.com/api/generate-video/status?${qs.toString()}`, {
                headers: { 'x-api-key': key, Accept: 'application/json' },
                signal: AbortSignal.timeout(10000)
            });
            const data = await upstream.json();
            res.status(upstream.ok ? 200 : upstream.status).json(data);
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    // Tick Off-Screen World (uses dynamic librarian tier)
    router.post('/novel/tick-clocks', async (req, res) => {
        try {
            const { storyName, recentBeats = '' } = req.body || {};
            if (!storyName) return res.status(400).json({ error: 'Missing storyName' });

            const storyDir = resolveInside(path.join(getNovelManagerRoot(), 'story'), cleanStoryName(storyName));
            const backstage = readStoryDoc(storyDir, 'secret-plots-and-offscreen-world.md', 'backstage.md');
            const snapshot = readStoryDoc(storyDir, 'current-state-snapshot.md', 'so-far.md');

            const prompt = `You are the Off-Screen World Engine for '${storyName}'. Based on the latest scene beats, current snapshot, and backstage clocks, propose organic updates in natural co-author prose:
1. Off-screen faction clock advances (what happened off-stage while the scene played).
2. "News on the road" / rumors arriving late, distorted, or partial.
3. Character "Lately..." notes.

CURRENT SNAPSHOT:
${snapshot}

BACKSTAGE SECRETS & CLOCKS:
${backstage}

RECENT BEATS:
${recentBeats}

Provide your proposed updates clearly with a 'Proposed Changes' section ready for human triage.`;

            const result = await callTierLLM('librarian', [{ role: 'user', content: prompt }], {
                sessionId: 'backstage-engine',
                maxTokens: 1500
            });
            res.json({ success: true, model: result.model, proposal: result.content });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Compile Chapter / .5 Interlude (uses dynamic workhorse or prose tier)
    router.post('/novel/compile', async (req, res) => {
        try {
            const {
                storyName,
                chapterId,
                isInterlude = false,
                interludeCharacter = '',
                beats = '',
                tier = 'workhorse'
            } = req.body || {};
            if (!storyName || !chapterId || !beats) {
                return res.status(400).json({ error: 'Missing required parameters' });
            }

            const cleanStory = cleanStoryName(storyName);
            const cleanChapter = safeName(chapterId).replace(/\.md$/i, '');
            const cleanChar = interludeCharacter ? safeName(interludeCharacter).replace(/\s+/g, '-').toLowerCase() : '';

            const povInstruction = isInterlude
                ? `Write a companion .5 interlude chapter from the strict third-person limited POV of ${interludeCharacter}. Reveal their private reactions, monologues, and behind-the-scenes thoughts.`
                : "Write a standard integer chapter in strict third-person limited POV of the main protagonist. Show others' minds through posture, silence, and action.";

            const prompt = `You are the Chapter Compiler for '${cleanStory}'. Compile and polish the following played beats into finished novel prose.
${povInstruction}
Rules:
- Plain, grounded English; avoid purple prose, melodrama, and faux-archaic diction.
- Use *** for scene breaks. No markdown subheadings in chapter text.

PLAYED BEATS:
${beats}`;

            const result = await callTierLLM(tier === 'prose' ? 'prose' : 'workhorse', [{ role: 'user', content: prompt }], {
                sessionId: 'chapter-compiler',
                maxTokens: 3000,
                timeoutMs: 90000
            });

            const filename = isInterlude ? `${cleanChapter}-interlude-${cleanChar || 'pov'}.md` : `${cleanChapter}.md`;
            const chapDir = resolveInside(path.join(getNovelManagerRoot(), 'story', cleanStory), 'chapters');
            fs.mkdirSync(chapDir, { recursive: true });
            const targetPath = resolveInside(chapDir, filename);
            atomicWriteFileSync(targetPath, result.content, 'utf8');

            res.json({ success: true, model: result.model, path: targetPath, filename, draft: result.content });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Blind Reader Audit (reads actual chapterFile or chapterDraft; strictly excludes backstage)
    router.post('/novel/audit', async (req, res) => {
        try {
            const { storyName, chapterFile, chapterDraft, includeRecentExcerpts = true } = req.body || {};
            if (!storyName) return res.status(400).json({ error: 'Missing storyName' });

            const nmRoot = getNovelManagerRoot();
            const cleanStory = cleanStoryName(storyName);
            const storyDir = resolveInside(path.join(nmRoot, 'story'), cleanStory);
            const chaptersDir = path.join(storyDir, 'chapters');

            let draftText = chapterDraft || '';
            const safeChapName = chapterFile ? safeName(chapterFile) : '';
            if (!draftText && safeChapName) {
                const chapPath = resolveInside(chaptersDir, safeChapName);
                if (!fs.existsSync(chapPath)) return res.status(404).json({ error: `Chapter not found: ${chapterFile}` });
                draftText = fs.readFileSync(chapPath, 'utf8');
            }
            if (!draftText) return res.status(400).json({ error: 'Provide chapterFile or chapterDraft' });

            const readerPromptPath = path.join(nmRoot, 'reader.md');
            const readerPrompt = fs.existsSync(readerPromptPath) ? fs.readFileSync(readerPromptPath, 'utf8') : '';

            const sumDir = path.join(storyDir, 'summaries');
            let summariesText = '';
            if (fs.existsSync(sumDir)) {
                for (const f of fs.readdirSync(sumDir).sort()) {
                    if (f.endsWith('.md')) {
                        summariesText += `\n\n--- ${f} ---\n` + fs.readFileSync(path.join(sumDir, f), 'utf8');
                    }
                }
            }

            let excerptsText = '';
            if (includeRecentExcerpts && fs.existsSync(chaptersDir)) {
                const lockedFiles = fs.readdirSync(chaptersDir)
                    .filter(f => f.endsWith('.md') && f !== safeChapName)
                    .sort()
                    .slice(-2);
                for (const lf of lockedFiles) {
                    const body = fs.readFileSync(path.join(chaptersDir, lf), 'utf8').trim();
                    if (body) {
                        excerptsText += `\n\n--- ${lf} (excerpt) ---\n` + body.slice(0, 2500);
                    }
                }
            }

            const prompt = `${readerPrompt}

CANON SUMMARIES SO FAR:
${summariesText || 'No prior summaries available.'}
${excerptsText ? `\nRECENT LOCKED CHAPTER EXCERPTS (FOR RHYTHM & ECHO CHECKS):${excerptsText}\n` : ''}
CURRENT CHAPTER DRAFT TO AUDIT:
${draftText}`;

            const result = await callTierLLM('librarian', [{ role: 'user', content: prompt }], {
                sessionId: 'reader-audit',
                maxTokens: 2000
            });
            res.json({ success: true, model: result.model, audit: result.content });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Prose Lint (path-contained inside NOVEL_MANAGER_ROOT/story/)
    router.post('/novel/lint', async (req, res) => {
        try {
            const { storyName, chapterFile, chapterPath, fix = false, bannedFile } = req.body || {};
            const nmRoot = getNovelManagerRoot();
            const storiesRoot = path.join(nmRoot, 'story');

            let resolvedChapter;
            if (storyName && chapterFile) {
                resolvedChapter = resolveInside(path.join(storiesRoot, cleanStoryName(storyName), 'chapters'), safeName(chapterFile));
            } else if (chapterPath) {
                resolvedChapter = resolveInside(storiesRoot, path.relative(storiesRoot, path.resolve(chapterPath)));
            } else {
                return res.status(400).json({ error: 'Provide storyName + chapterFile (or chapterPath inside story/)' });
            }

            if (!fs.existsSync(resolvedChapter)) {
                return res.status(404).json({ error: 'Chapter file not found' });
            }

            const scriptPath = path.join(nmRoot, 'scripts', 'prose_lint.py');
            const args = [scriptPath, resolvedChapter];
            if (fix) args.push('--fix');
            if (bannedFile) {
                const resolvedBanned = resolveInside(storiesRoot, path.relative(storiesRoot, path.resolve(bannedFile)));
                if (fs.existsSync(resolvedBanned)) args.push('--banned', resolvedBanned);
            }

            const { stdout, stderr } = await execFileAsync('python', args);
            res.json({ success: true, issues_found: false, output: stdout, stderr });
        } catch (e) {
            if (e.code === 1 && (e.stdout || e.stderr)) {
                return res.json({ success: true, issues_found: true, output: e.stdout || '', stderr: e.stderr || '' });
            }
            res.status(400).json({ error: String(e.message || e) });
        }
    });
}
