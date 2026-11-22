import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
    getNovelManagerRoot,
    loadTiers,
    readStoryDoc,
    resolveInside,
    safeName
} from '../lib/config.mjs';
import { callTierLLM } from '../lib/llm.mjs';

const execFileAsync = promisify(execFile);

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
                const storyDir = resolveInside(path.join(getNovelManagerRoot(), 'story'), safeName(storyName));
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

    // Tick Off-Screen World (uses dynamic librarian tier)
    router.post('/novel/tick-clocks', async (req, res) => {
        try {
            const { storyName, recentBeats = '' } = req.body || {};
            if (!storyName) return res.status(400).json({ error: 'Missing storyName' });

            const storyDir = resolveInside(path.join(getNovelManagerRoot(), 'story'), safeName(storyName));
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

            const cleanStory = safeName(storyName);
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
            fs.writeFileSync(targetPath, result.content, 'utf8');

            res.json({ success: true, model: result.model, path: targetPath, filename, draft: result.content });
        } catch (e) {
            res.status(e.status || 500).json({ error: String(e.message || e) });
        }
    });

    // Blind Reader Audit (reads actual chapterFile or chapterDraft; strictly excludes backstage)
    router.post('/novel/audit', async (req, res) => {
        try {
            const { storyName, chapterFile, chapterDraft } = req.body || {};
            if (!storyName) return res.status(400).json({ error: 'Missing storyName' });

            const nmRoot = getNovelManagerRoot();
            const cleanStory = safeName(storyName);
            const storyDir = resolveInside(path.join(nmRoot, 'story'), cleanStory);

            let draftText = chapterDraft || '';
            if (!draftText && chapterFile) {
                const chapPath = resolveInside(path.join(storyDir, 'chapters'), safeName(chapterFile));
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

            const prompt = `${readerPrompt}

CANON SUMMARIES SO FAR:
${summariesText || 'No prior summaries available.'}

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
                resolvedChapter = resolveInside(path.join(storiesRoot, safeName(storyName), 'chapters'), safeName(chapterFile));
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
