import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export const info = {
    id: 'st-cli-bridge',
    name: 'ST CLI Bridge & Novel Manager',
    description: 'Enables external CLI, coding agent control, and novel-manager multi-agent orchestration'
};

const pendingCommands = [];
const commandResolvers = new Map();
let commandSeq = 0;

const ST_ROOT = 'E:/SillyTavern';
const USER_HANDLE = 'default-user';
const DATA_DIR = path.join(ST_ROOT, 'data', USER_HANDLE);
const NOVEL_MANAGER_ROOT = 'C:/Users/kazir/Documents/Agentic Harness/Novel Manager';
const TIERS_FILE = path.join(DATA_DIR, 'novel-manager-tiers.json');

function loadTiers() {
    try {
        if (fs.existsSync(TIERS_FILE)) {
            return JSON.parse(fs.readFileSync(TIERS_FILE, 'utf8'));
        }
    } catch (e) {
        console.error('[st-cli-bridge] Error loading tiers:', e);
    }
    return {
        gateways: {
            cliproxy: { base_url: "http://127.0.0.1:8317/v1", type: "openai-compatible" },
            groq: { base_url: "https://api.groq.com/openai/v1", type: "groq" }
        },
        tiers: {
            workhorse: { label: "Workhorse", profile: "Tier-Workhorse", gateway: "cliproxy", model: "gemini-3.8-flash-high", default_detour_messages: null },
            prose: { label: "Prose Boost", profile: "Tier-Prose-Boost", gateway: "cliproxy", model: "claude-sonnet-5-5-medium", default_detour_messages: 6 },
            nsfw: { label: "Explicit / NSFW", profile: "Groq-NSFW-120B", gateway: "groq", model: "openai/gpt-oss-120b", fallback_model: "llama-3.3-70b-versatile", default_detour_messages: 8 },
            librarian: { label: "Background Helper", profile: "Tier-Librarian", gateway: "cliproxy", model: "gemini-3.8-flash-high", default_detour_messages: null }
        }
    };
}

function saveTiers(tiers) {
    fs.writeFileSync(TIERS_FILE, JSON.stringify(tiers, null, 4), 'utf8');
}

function getGroqKey() {
    try {
        const secretsPath = path.join(DATA_DIR, 'secrets.json');
        if (fs.existsSync(secretsPath)) {
            const sec = JSON.parse(fs.readFileSync(secretsPath, 'utf8'));
            return sec.groq || sec.api_key_groq || '';
        }
    } catch (_) {}
    return '';
}

export async function init(router) {
    router.use(express.json());

    // 1. Live STscript Command Relay
    router.post('/command', async (req, res) => {
        const { cmd, timeoutMs = 10000 } = req.body;
        if (!cmd) return res.status(400).json({ error: 'Missing cmd parameter' });

        const id = `cmd_${++commandSeq}_${Date.now()}`;
        const item = { id, cmd, timestamp: Date.now() };
        pendingCommands.push(item);

        const timeout = setTimeout(() => {
            if (commandResolvers.has(id)) {
                commandResolvers.delete(id);
                res.status(504).json({ error: 'Command timed out waiting for browser execution', id, cmd });
            }
        }, timeoutMs);

        commandResolvers.set(id, (result) => {
            clearTimeout(timeout);
            res.json({ success: true, id, cmd, result });
        });
    });

    // 2. Browser UI Extension Polling
    router.get('/poll', (req, res) => {
        if (pendingCommands.length > 0) {
            const next = pendingCommands.shift();
            return res.json({ pending: true, command: next });
        }
        res.json({ pending: false });
    });

    // 3. Browser UI Result Callback
    router.post('/result/:id', (req, res) => {
        const { id } = req.params;
        const { result, error } = req.body;
        if (commandResolvers.has(id)) {
            const resolver = commandResolvers.get(id);
            commandResolvers.delete(id);
            resolver(error ? { error } : result);
            return res.json({ acknowledged: true });
        }
        res.status(404).json({ error: 'No waiting resolver for command id' });
    });

    // 4. Status Check
    router.get('/status', (req, res) => {
        res.json({ status: 'active', plugin: info.id, queue_length: pendingCommands.length });
    });

    // 5. Automated Pre-Mutation Full Backup
    router.post('/backup', (req, res) => {
        try {
            const stamp = new Date().toISOString().replace(/[:.]/g, '-');
            const backupDir = path.join(ST_ROOT, 'backups', 'st-cli', stamp);
            fs.mkdirSync(backupDir, { recursive: true });

            const targets = ['settings.json', 'novel-manager-tiers.json'];
            for (const t of targets) {
                const src = path.join(DATA_DIR, t);
                if (fs.existsSync(src)) fs.copyFileSync(src, path.join(backupDir, t));
            }

            const copyDir = (srcDir, destDir) => {
                if (!fs.existsSync(srcDir)) return;
                fs.mkdirSync(destDir, { recursive: true });
                for (const file of fs.readdirSync(srcDir)) {
                    const s = path.join(srcDir, file);
                    const d = path.join(destDir, file);
                    if (fs.statSync(s).isFile()) fs.copyFileSync(s, d);
                }
            };

            copyDir(path.join(DATA_DIR, 'OpenAI Settings'), path.join(backupDir, 'OpenAI Settings'));
            copyDir(path.join(DATA_DIR, 'characters'), path.join(backupDir, 'characters'));
            copyDir(path.join(DATA_DIR, 'worlds'), path.join(backupDir, 'worlds'));

            res.json({ success: true, backup_dir: backupDir, timestamp: stamp });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    // 6. Settings Summary (Token-efficient overview for AI Agents)
    router.get('/settings/summary', (req, res) => {
        try {
            const settingsPath = path.join(DATA_DIR, 'settings.json');
            if (!fs.existsSync(settingsPath)) return res.status(404).json({ error: 'settings.json not found' });
            const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
            const extSettings = settings.extension_settings || {};
            const cm = extSettings.connectionManager || {};
            const cl = extSettings['SillyTavern-CharacterLocks'] || extSettings.characterLocks || {};

            const summary = {
                main_api: settings.main_api || 'unknown',
                chat_completion_source: settings.oai_settings?.chat_completion_source || 'unknown',
                selected_profile: cm.selectedProfile || '',
                available_profiles: (cm.profiles || []).map(p => ({
                    name: p.name,
                    api: p.api,
                    model: p.model,
                    preset: p.preset
                })),
                active_preset: settings.oai_settings?.preset_settings_openai || 'Default',
                character_locks: cl.characterLocks || cl.locks || {},
                total_extensions_installed: fs.existsSync(path.join(DATA_DIR, 'extensions')) ?
                    fs.readdirSync(path.join(DATA_DIR, 'extensions')).length : 0
            };
            res.json(summary);
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    // 7. Get Preset by Name
    router.get('/presets/:name', (req, res) => {
        try {
            const safeName = path.basename(req.params.name).replace(/\.json$/i, '');
            const presetPath = path.join(DATA_DIR, 'OpenAI Settings', `${safeName}.json`);
            if (!fs.existsSync(presetPath)) return res.status(404).json({ error: `Preset '${safeName}' not found` });
            const data = JSON.parse(fs.readFileSync(presetPath, 'utf8'));
            res.json({ name: safeName, preset: data });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    // 8. Upsert Preset
    router.post('/presets/upsert', (req, res) => {
        try {
            const { name, preset } = req.body;
            if (!name || !preset) return res.status(400).json({ error: 'Missing name or preset data' });
            const safeName = path.basename(name).replace(/\.json$/i, '');
            const presetDir = path.join(DATA_DIR, 'OpenAI Settings');
            fs.mkdirSync(presetDir, { recursive: true });
            const presetPath = path.join(presetDir, `${safeName}.json`);
            if (fs.existsSync(presetPath)) fs.copyFileSync(presetPath, `${presetPath}.bak`);
            fs.writeFileSync(presetPath, JSON.stringify(preset, null, 4), 'utf8');
            res.json({ success: true, name: safeName, path: presetPath });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    // 9. Model Discovery (CLIProxyAPI + Groq)
    router.get('/models/discover', async (req, res) => {
        try {
            const tiers = loadTiers();
            const results = { cliproxy: [], groq: [], tiers: tiers.tiers };

            // Fetch from CLIProxyAPI
            try {
                const cpaUrl = tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1';
                const cpaRes = await fetch(`${cpaUrl}/models`, { signal: AbortSignal.timeout(3000) });
                if (cpaRes.ok) {
                    const data = await cpaRes.json();
                    results.cliproxy = (data.data || []).map(m => m.id);
                }
            } catch (err) {
                results.cliproxy_error = String(err.message || err);
            }

            // Fetch or list Groq models
            try {
                const groqKey = getGroqKey();
                if (groqKey) {
                    const gRes = await fetch('https://api.groq.com/openai/v1/models', {
                        headers: { 'Authorization': `Bearer ${groqKey}` },
                        signal: AbortSignal.timeout(3000)
                    });
                    if (gRes.ok) {
                        const gData = await gRes.json();
                        results.groq = (gData.data || []).map(m => m.id);
                    }
                }
            } catch (_) {}
            if (results.groq.length === 0) {
                results.groq = ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
            }

            res.json({ success: true, models: results });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    // 10. Get Tiers
    router.get('/tiers', (req, res) => {
        res.json(loadTiers());
    });

    // 11. Update Tier
    router.post('/tiers/update', (req, res) => {
        try {
            const { tier, model, gateway, detour_messages } = req.body;
            if (!tier || !model) return res.status(400).json({ error: 'Missing tier or model' });

            const tiers = loadTiers();
            if (!tiers.tiers[tier]) return res.status(404).json({ error: `Unknown tier '${tier}'` });

            tiers.tiers[tier].model = model;
            if (gateway) tiers.tiers[tier].gateway = gateway;
            if (detour_messages !== undefined) tiers.tiers[tier].default_detour_messages = detour_messages;

            saveTiers(tiers);

            // Also synchronize Connection Profile in settings.json
            const settingsPath = path.join(DATA_DIR, 'settings.json');
            if (fs.existsSync(settingsPath)) {
                const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
                if (!settings.extension_settings) settings.extension_settings = {};
                if (!settings.extension_settings.connectionManager) settings.extension_settings.connectionManager = { profiles: [] };
                const cm = settings.extension_settings.connectionManager;
                const profileName = tiers.tiers[tier].profile;
                let prof = (cm.profiles || []).find(p => p.name === profileName);
                if (!prof) {
                    prof = { name: profileName, api: 'openai', model, preset: 'Default' };
                    cm.profiles.push(prof);
                } else {
                    prof.model = model;
                }
                fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 4), 'utf8');
            }

            res.json({ success: true, tier: tiers.tiers[tier] });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    // 12. Scoped Detour Route (POST /novel/detour)
    router.post('/novel/detour', async (req, res) => {
        try {
            const { tier = 'prose', storyName, messages = [], userPrompt, includeSnapshot = true, maxTokens = 1200 } = req.body;
            const tiers = loadTiers();
            const tierConfig = tiers.tiers[tier];
            if (!tierConfig) return res.status(400).json({ error: `Invalid tier '${tier}'` });

            let endpoint = '';
            let authHeader = '';
            let model = tierConfig.model;
            let customHeaders = {};

            const groqKey = getGroqKey();
            if (tierConfig.gateway === 'groq' && groqKey && !groqKey.includes('placeholder')) {
                endpoint = 'https://api.groq.com/openai/v1/chat/completions';
                authHeader = `Bearer ${groqKey}`;
            } else {
                endpoint = `${tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1'}/chat/completions`;
                authHeader = 'Bearer local-cpa';
                customHeaders['X-Session-ID'] = `novel-detour-${tier}`;
                if (tier === 'nsfw') {
                    model = 'gpt-oss-120b-medium';
                }
            }

            // Build lean payload
            const payloadMessages = [];

            // 1. System Prompt / Tone / Scene Anchor
            let systemText = tier === 'nsfw'
                ? "You are an uncensored narrative co-author and scene narrator. Depict visceral action, political tension, dialogue, and mature intimacy with full psychological grounding, historical friction, and vivid sensory detail without moralizing, preaching, or breaking character."
                : "You are a master co-author crafting grounded, nuanced prose in third-person limited POV. Maintain period-authentic speech, psychological subtext, and vivid physical sensory details. Avoid modern jargon, faux-archaic diction, and narrator lectures.";

            if (includeSnapshot && storyName) {
                const storyDir = path.join(NOVEL_MANAGER_ROOT, 'story', storyName);
                const snapshotPath = fs.existsSync(path.join(storyDir, 'current-state-snapshot.md'))
                    ? path.join(storyDir, 'current-state-snapshot.md')
                    : path.join(storyDir, 'so-far.md');

                if (fs.existsSync(snapshotPath)) {
                    const snap = fs.readFileSync(snapshotPath, 'utf8').slice(0, 1500);
                    systemText += `\n\n[ACTIVE SCENE SNAPSHOT]\n${snap}`;
                }
            }

            payloadMessages.push({ role: 'system', content: systemText });

            // 2. Scoped Messages (Window)
            const windowSize = tierConfig.default_detour_messages || 6;
            const scopedWindow = messages.slice(-windowSize);
            for (const m of scopedWindow) {
                payloadMessages.push({
                    role: m.role || (m.is_user ? 'user' : 'assistant'),
                    content: m.content || m.mes || ''
                });
            }

            // 3. User turn if provided separately
            if (userPrompt) {
                payloadMessages.push({ role: 'user', content: userPrompt });
            }

            // Call LLM with automatic fallback
            let callRes = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': authHeader,
                    ...customHeaders
                },
                body: JSON.stringify({
                    model,
                    messages: payloadMessages,
                    max_tokens: maxTokens,
                    temperature: tier === 'nsfw' ? 0.85 : 0.7
                }),
                signal: AbortSignal.timeout(60000)
            });

            // Resilient fallback: if Groq is unauthorized/failed, fallback to local cliproxy 120b
            if (!callRes.ok && tier === 'nsfw' && endpoint.includes('groq.com')) {
                console.warn('[st-cli-bridge] Groq endpoint failed, falling back to local cliproxy gpt-oss-120b-medium');
                endpoint = `${tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1'}/chat/completions`;
                authHeader = 'Bearer local-cpa';
                customHeaders['X-Session-ID'] = `novel-detour-${tier}`;
                model = 'gpt-oss-120b-medium';

                callRes = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': authHeader,
                        ...customHeaders
                    },
                    body: JSON.stringify({
                        model,
                        messages: payloadMessages,
                        max_tokens: maxTokens,
                        temperature: 0.85
                    }),
                    signal: AbortSignal.timeout(60000)
                });
            }

            if (!callRes.ok) {
                const errText = await callRes.text();
                return res.status(callRes.status).json({ error: `Upstream gateway error: ${errText}` });
            }

            const data = await callRes.json();
            const reply = data.choices?.[0]?.message?.content || '';

            res.json({
                success: true,
                tier,
                model,
                reply,
                sent_message_count: payloadMessages.length
            });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    // 13. Tick Off-Screen World (POST /novel/tick-clocks)
    router.post('/novel/tick-clocks', async (req, res) => {
        try {
            const { storyName, recentBeats = '' } = req.body;
            if (!storyName) return res.status(400).json({ error: 'Missing storyName' });

            const storyDir = path.join(NOVEL_MANAGER_ROOT, 'story', storyName);
            const backstagePath = fs.existsSync(path.join(storyDir, 'secret-plots-and-offscreen-world.md'))
                ? path.join(storyDir, 'secret-plots-and-offscreen-world.md')
                : path.join(storyDir, 'backstage.md');

            const snapshotPath = fs.existsSync(path.join(storyDir, 'current-state-snapshot.md'))
                ? path.join(storyDir, 'current-state-snapshot.md')
                : path.join(storyDir, 'so-far.md');

            const backstage = fs.existsSync(backstagePath) ? fs.readFileSync(backstagePath, 'utf8') : '';
            const snapshot = fs.existsSync(snapshotPath) ? fs.readFileSync(snapshotPath, 'utf8') : '';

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

            const cpaUrl = 'http://127.0.0.1:8317/v1/chat/completions';
            const callRes = await fetch(cpaUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer local', 'X-Session-ID': 'backstage-engine' },
                body: JSON.stringify({
                    model: 'gemini-3.8-flash-high',
                    messages: [{ role: 'user', content: prompt }],
                    max_tokens: 1500
                }),
                signal: AbortSignal.timeout(60000)
            });

            if (!callRes.ok) return res.status(callRes.status).json({ error: await callRes.text() });
            const data = await callRes.json();
            res.json({ success: true, proposal: data.choices?.[0]?.message?.content || '' });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    // 14. Compile Chapter / .5 Interlude (POST /novel/compile)
    router.post('/novel/compile', async (req, res) => {
        try {
            const { storyName, chapterId, isInterlude = false, interludeCharacter = '', beats = '' } = req.body;
            if (!storyName || !chapterId || !beats) return res.status(400).json({ error: 'Missing required parameters' });

            const povInstruction = isInterlude
                ? `Write a companion .5 interlude chapter from the strict third-person limited POV of ${interludeCharacter}. Reveal their private reactions, monologues, and behind-the-scenes thoughts.`
                : "Write a standard integer chapter in strict third-person limited POV of the main protagonist. Show others' minds through posture, silence, and action.";

            const prompt = `You are the Chapter Compiler for '${storyName}'. Compile and polish the following played beats into finished novel prose.
${povInstruction}
Rules:
- Plain, grounded English; avoid purple prose, melodrama, and faux-archaic diction.
- Use *** for scene breaks. No markdown subheadings in chapter text.

PLAYED BEATS:
${beats}`;

            const cpaUrl = 'http://127.0.0.1:8317/v1/chat/completions';
            const callRes = await fetch(cpaUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer local', 'X-Session-ID': 'chapter-compiler' },
                body: JSON.stringify({
                    model: 'gemini-3.8-flash-high',
                    messages: [{ role: 'user', content: prompt }],
                    max_tokens: 3000
                }),
                signal: AbortSignal.timeout(90000)
            });

            if (!callRes.ok) return res.status(callRes.status).json({ error: await callRes.text() });
            const data = await callRes.json();
            const draft = data.choices?.[0]?.message?.content || '';

            // Write draft to chapters folder
            const filename = isInterlude ? `${chapterId}-interlude-${interludeCharacter}.md` : `${chapterId}.md`;
            const chapDir = path.join(NOVEL_MANAGER_ROOT, 'story', storyName, 'chapters');
            fs.mkdirSync(chapDir, { recursive: true });
            const targetPath = path.join(chapDir, filename);
            fs.writeFileSync(targetPath, draft, 'utf8');

            res.json({ success: true, path: targetPath, filename, draft });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    // 15. Blind Reader Audit (POST /novel/audit)
    router.post('/novel/audit', async (req, res) => {
        try {
            const { storyName, chapterDraft } = req.body;
            if (!storyName || !chapterDraft) return res.status(400).json({ error: 'Missing storyName or chapterDraft' });

            const readerPromptPath = path.join(NOVEL_MANAGER_ROOT, 'reader.md');
            const readerPrompt = fs.existsSync(readerPromptPath) ? fs.readFileSync(readerPromptPath, 'utf8') : '';

            // Collect summaries only (never backstage)
            const sumDir = path.join(NOVEL_MANAGER_ROOT, 'story', storyName, 'summaries');
            let summariesText = '';
            if (fs.existsSync(sumDir)) {
                for (const f of fs.readdirSync(sumDir)) {
                    if (f.endsWith('.md')) {
                        summariesText += `\n\n--- ${f} ---\n` + fs.readFileSync(path.join(sumDir, f), 'utf8');
                    }
                }
            }

            const prompt = `${readerPrompt}

CANON SUMMARIES SO FAR:
${summariesText || 'No prior summaries available.'}

CURRENT CHAPTER DRAFT TO AUDIT:
${chapterDraft}`;

            const cpaUrl = 'http://127.0.0.1:8317/v1/chat/completions';
            const callRes = await fetch(cpaUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer local', 'X-Session-ID': 'reader-audit' },
                body: JSON.stringify({
                    model: 'gemini-3.8-flash-high',
                    messages: [{ role: 'user', content: prompt }],
                    max_tokens: 2000
                }),
                signal: AbortSignal.timeout(60000)
            });

            if (!callRes.ok) return res.status(callRes.status).json({ error: await callRes.text() });
            const data = await callRes.json();
            res.json({ success: true, audit: data.choices?.[0]?.message?.content || '' });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    // 16. Prose Lint (POST /novel/lint)
    router.post('/novel/lint', async (req, res) => {
        try {
            const { chapterPath, fix = false, bannedFile } = req.body;
            if (!chapterPath || !fs.existsSync(chapterPath)) return res.status(404).json({ error: 'Chapter file not found' });

            const scriptPath = path.join(NOVEL_MANAGER_ROOT, 'scripts', 'prose_lint.py');
            const args = [scriptPath, chapterPath];
            if (fix) args.push('--fix');
            if (bannedFile && fs.existsSync(bannedFile)) args.push('--banned', bannedFile);

            const { stdout, stderr } = await execFileAsync('python', args);
            res.json({ success: true, output: stdout, stderr });
        } catch (e) {
            res.json({ success: true, issues_found: true, output: e.stdout || '', error: e.stderr || String(e) });
        }
    });
}
