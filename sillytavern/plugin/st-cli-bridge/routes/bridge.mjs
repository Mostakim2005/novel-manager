import fs from 'node:fs';
import path from 'node:path';
import {
    ST_ROOT,
    DATA_DIR,
    getNovelManagerRoot,
    loadTiers,
    saveTiers,
    getGroqKey,
    getNanoGptKey,
    safeName
} from '../lib/config.mjs';
import { fetchNanoGptUncensoredCatalog } from '../lib/llm.mjs';

const pendingCommands = [];
const commandResolvers = new Map();
let commandSeq = 0;

function upsertProfileInSettings(settings, profileName, tierCfg, model) {
    if (!settings.extension_settings) settings.extension_settings = {};
    if (!settings.extension_settings.connectionManager) {
        settings.extension_settings.connectionManager = { profiles: [] };
    }
    const cm = settings.extension_settings.connectionManager;
    if (!Array.isArray(cm.profiles)) cm.profiles = [];

    const gateway = tierCfg?.gateway || 'cliproxy';
    const apiType = gateway === 'nanogpt' ? 'nanogpt' : (gateway === 'groq' ? 'groq' : 'openai');
    const customUrl = gateway === 'cliproxy' ? 'http://127.0.0.1:8317/v1' : undefined;
    const presetName = gateway === 'nanogpt' ? 'NanoGPT - Uncensored NSFW' : 'SFW - Political Realism';

    let prof = cm.profiles.find(p => p.name === profileName);
    if (!prof) {
        prof = {
            id: profileName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            name: profileName,
            mode: 'cc',
            api: apiType,
            model,
            preset: presetName
        };
        if (customUrl) prof.custom_url = customUrl;
        cm.profiles.push(prof);
    } else {
        prof.api = apiType;
        prof.model = model;
        if (!prof.preset) prof.preset = presetName;
        if (customUrl) prof.custom_url = customUrl;
        else delete prof.custom_url;
    }
}

export function registerBridgeRoutes(router, pluginInfo) {
    router.post('/command', (req, res) => {
        const { cmd, timeoutMs = 10000 } = req.body || {};
        if (!cmd) return res.status(400).json({ error: 'Missing cmd parameter' });

        const id = `cmd_${++commandSeq}_${Date.now()}`;
        pendingCommands.push({ id, cmd, timestamp: Date.now() });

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

    router.get('/poll', (_req, res) => {
        if (pendingCommands.length > 0) {
            return res.json({ pending: true, command: pendingCommands.shift() });
        }
        res.json({ pending: false });
    });

    router.post('/result/:id', (req, res) => {
        const { id } = req.params;
        const { result, error } = req.body || {};
        if (commandResolvers.has(id)) {
            const resolver = commandResolvers.get(id);
            commandResolvers.delete(id);
            resolver(error ? { error } : result);
            return res.json({ acknowledged: true });
        }
        res.status(404).json({ error: 'No waiting resolver for command id' });
    });

    router.get('/status', (_req, res) => {
        res.json({
            status: 'active',
            plugin: pluginInfo.id,
            st_root: ST_ROOT,
            novel_manager_root: getNovelManagerRoot(),
            nanogpt_configured: Boolean(getNanoGptKey()),
            queue_length: pendingCommands.length
        });
    });

    router.post('/backup', (_req, res) => {
        try {
            const stamp = new Date().toISOString().replace(/[:.]/g, '-');
            const backupDir = path.join(ST_ROOT, 'backups', 'st-cli', stamp);
            fs.mkdirSync(backupDir, { recursive: true });

            for (const t of ['settings.json', 'novel-manager-tiers.json']) {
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

    router.get('/settings/summary', (_req, res) => {
        try {
            const settingsPath = path.join(DATA_DIR, 'settings.json');
            if (!fs.existsSync(settingsPath)) return res.status(404).json({ error: 'settings.json not found' });
            const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
            const extSettings = settings.extension_settings || {};
            const cm = extSettings.connectionManager || {};
            const cl = extSettings['SillyTavern-CharacterLocks'] || extSettings.characterLocks || {};

            res.json({
                main_api: settings.main_api || 'unknown',
                chat_completion_source: settings.oai_settings?.chat_completion_source || 'unknown',
                selected_profile: cm.selectedProfile || '',
                available_profiles: (cm.profiles || []).map(p => ({
                    name: p.name, api: p.api, model: p.model, preset: p.preset
                })),
                active_preset: settings.oai_settings?.preset_settings_openai || 'Default',
                character_locks: cl.characterLocks || cl.locks || {},
                total_extensions_installed: fs.existsSync(path.join(DATA_DIR, 'extensions'))
                    ? fs.readdirSync(path.join(DATA_DIR, 'extensions')).length : 0
            });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    router.get('/presets/:name', (req, res) => {
        try {
            const clean = safeName(req.params.name).replace(/\.json$/i, '');
            const presetPath = path.join(DATA_DIR, 'OpenAI Settings', `${clean}.json`);
            if (!fs.existsSync(presetPath)) return res.status(404).json({ error: `Preset '${clean}' not found` });
            res.json({ name: clean, preset: JSON.parse(fs.readFileSync(presetPath, 'utf8')) });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    router.post('/presets/upsert', (req, res) => {
        try {
            const { name, preset } = req.body || {};
            if (!name || !preset) return res.status(400).json({ error: 'Missing name or preset data' });
            const clean = safeName(name).replace(/\.json$/i, '');
            const presetDir = path.join(DATA_DIR, 'OpenAI Settings');
            fs.mkdirSync(presetDir, { recursive: true });
            const presetPath = path.join(presetDir, `${clean}.json`);
            if (fs.existsSync(presetPath)) fs.copyFileSync(presetPath, `${presetPath}.bak`);
            fs.writeFileSync(presetPath, JSON.stringify(preset, null, 4), 'utf8');
            res.json({ success: true, name: clean, path: presetPath });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    router.get('/models/discover', async (_req, res) => {
        try {
            const tiers = loadTiers();
            const results = { cliproxy: [], nanogpt_uncensored: [], nanogpt_image: [], nanogpt_video: [], groq: [], tiers: tiers.tiers };

            try {
                const cpaUrl = tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1';
                const cpaRes = await fetch(`${cpaUrl.replace(/\/+$/, '')}/models`, { signal: AbortSignal.timeout(3000) });
                if (cpaRes.ok) {
                    const data = await cpaRes.json();
                    results.cliproxy = (data.data || []).map(m => m.id);
                }
            } catch (err) {
                results.cliproxy_error = String(err.message || err);
            }

            try {
                const catalog = await fetchNanoGptUncensoredCatalog();
                if (catalog.configured) {
                    results.nanogpt_uncensored = catalog.text.map(m => m.id);
                    results.nanogpt_image = catalog.image.map(m => m.id);
                    results.nanogpt_video = catalog.video.map(m => m.id);
                    results.nanogpt_details = catalog;
                }
            } catch (err) {
                results.nanogpt_error = String(err.message || err);
            }

            try {
                const groqKey = getGroqKey();
                if (groqKey) {
                    const gRes = await fetch('https://api.groq.com/openai/v1/models', {
                        headers: { Authorization: `Bearer ${groqKey}` },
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

    router.get('/models/nanogpt/uncensored', async (_req, res) => {
        try {
            const catalog = await fetchNanoGptUncensoredCatalog();
            res.json({ success: true, ...catalog });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    router.get('/tiers', (_req, res) => {
        res.json(loadTiers());
    });

    router.post('/tiers/update', (req, res) => {
        try {
            const { tier, model, gateway, detour_messages } = req.body || {};
            if (!tier || !model) return res.status(400).json({ error: 'Missing tier or model' });

            const tiers = loadTiers();
            if (!tiers.tiers[tier]) return res.status(404).json({ error: `Unknown tier '${tier}'` });

            tiers.tiers[tier].model = model;
            if (gateway) tiers.tiers[tier].gateway = gateway;
            if (detour_messages !== undefined) tiers.tiers[tier].default_detour_messages = detour_messages;
            saveTiers(tiers);

            const settingsPath = path.join(DATA_DIR, 'settings.json');
            if (fs.existsSync(settingsPath)) {
                const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
                upsertProfileInSettings(settings, tiers.tiers[tier].profile, tiers.tiers[tier], model);
                const tmp = `${settingsPath}.tmp.${process.pid}`;
                fs.writeFileSync(tmp, JSON.stringify(settings, null, 4), 'utf8');
                fs.renameSync(tmp, settingsPath);
            }

            res.json({ success: true, tier: tiers.tiers[tier] });
        } catch (e) {
            res.status(500).json({ error: String(e) });
        }
    });

    router.get('/chapters/:story', (req, res) => {
        try {
            const story = safeName(req.params.story);
            const chapDir = path.join(getNovelManagerRoot(), 'story', story, 'chapters');
            const chapters = fs.existsSync(chapDir)
                ? fs.readdirSync(chapDir).filter(f => f.endsWith('.md')).sort()
                : [];
            res.json({ success: true, story, chapters });
        } catch (e) {
            res.status(400).json({ error: String(e.message || e) });
        }
    });
}
