import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const USER_HANDLE = process.env.ST_CLI_USER || 'default-user';
export const ST_ROOT = path.resolve(process.env.ST_ROOT || process.cwd());
export const DATA_DIR = path.join(ST_ROOT, 'data', USER_HANDLE);
export const TIERS_FILE = path.join(DATA_DIR, 'novel-manager-tiers.json');
export const PATHS_FILE = path.join(DATA_DIR, 'novel-manager-paths.json');
export const ECOSYSTEM_SECRETS_FILE = path.join(os.homedir(), '.local', 'share', 'ecosystem-secrets.json');

export function getNovelManagerRoot() {
    if (process.env.NOVEL_MANAGER_ROOT && fs.existsSync(process.env.NOVEL_MANAGER_ROOT)) {
        return path.resolve(process.env.NOVEL_MANAGER_ROOT);
    }
    try {
        if (fs.existsSync(PATHS_FILE)) {
            const cfg = JSON.parse(fs.readFileSync(PATHS_FILE, 'utf8'));
            if (cfg.novel_manager_root && fs.existsSync(cfg.novel_manager_root)) {
                return path.resolve(cfg.novel_manager_root);
            }
        }
    } catch (_) {}
    return path.resolve(ST_ROOT, '..', 'Novel Manager');
}

export function resolveInside(baseDir, targetPath) {
    const resolvedBase = path.resolve(baseDir);
    const resolvedTarget = path.resolve(baseDir, targetPath);
    if (resolvedTarget !== resolvedBase && !resolvedTarget.startsWith(resolvedBase + path.sep)) {
        throw new Error('Path traversal blocked: target outside allowed directory');
    }
    return resolvedTarget;
}

const WINDOWS_RESERVED_RE = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;

export function safeName(value) {
    const raw = String(value || '').trim();
    if (!raw || /[\\/]/.test(raw) || /[\x00-\x1f<>:"|?*]/.test(raw)) {
        throw new Error('Invalid identifier');
    }
    const cleaned = path.basename(raw);
    if (!cleaned || cleaned.includes('..') || cleaned === '.' || WINDOWS_RESERVED_RE.test(cleaned)) {
        throw new Error('Invalid identifier');
    }
    return cleaned;
}

export function atomicWriteFileSync(targetPath, content, encoding = 'utf8') {
    const dir = path.dirname(targetPath);
    fs.mkdirSync(dir, { recursive: true });
    const tmp = `${targetPath}.tmp.${process.pid}.${Date.now()}`;
    try {
        fs.writeFileSync(tmp, content, encoding);
        fs.renameSync(tmp, targetPath);
    } catch (err) {
        try {
            if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
        } catch (_) {}
        throw err;
    }
}

export function defaultTiers() {
    return {
        gateways: {
            cliproxy: { base_url: 'http://127.0.0.1:8317/v1', type: 'openai-compatible' },
            nanogpt: { base_url: 'https://nano-gpt.com/api/v1', native_base: 'https://nano-gpt.com/api', type: 'nanogpt' },
            groq: { base_url: 'https://api.groq.com/openai/v1', type: 'groq', profile_prefix: 'Groq-' }
        },
        tiers: {
            workhorse: { label: 'SFW Story (Hydrogen Med)', profile: 'Hydrogen - Medium', gateway: 'cliproxy', model: 'gemini-4-hydrogen-xhigh', default_detour_messages: null },
            prose: { label: 'SFW Prose (Sonnet 5.5 Med)', profile: 'Sonnet 5.5 - Medium', gateway: 'cliproxy', model: 'claude-sonnet-5-5-high', default_detour_messages: 6 },
            nsfw: { label: 'NSFW Account Default (DeepSeek Heretic)', profile: 'NSFW - 2. Reliable Budget (DeepSeek V4.1 Heretic)', gateway: 'nanogpt', model: 'pqhaz/DeepSeek-V4.1-Flash-1017-heretic', image_draft_model: 'nsfw-gen-illustrious', image_upgrade_model: 'qwen-edit-uncensored', video_draft_model: 'wavespeed-ai/ltx-2.3-spicy/image-to-video', video_long_model: 'alibaba/wan-2.7/image-to-video-spicy', default_detour_messages: 8 },
            librarian: { label: 'Background Helper (Neon)', profile: 'Neon - Medium', gateway: 'cliproxy', model: 'gemini-4-neon-xhigh', default_detour_messages: null }
        }
    };
}

export function loadTiers() {
    try {
        if (fs.existsSync(TIERS_FILE)) {
            const parsed = JSON.parse(fs.readFileSync(TIERS_FILE, 'utf8'));
            const defs = defaultTiers();
            return {
                gateways: { ...defs.gateways, ...(parsed.gateways || {}) },
                tiers: { ...defs.tiers, ...(parsed.tiers || {}) }
            };
        }
    } catch (e) {
        console.error('[st-cli-bridge] Error loading tiers:', e);
    }
    return defaultTiers();
}

export function saveTiers(tiers) {
    atomicWriteFileSync(TIERS_FILE, JSON.stringify(tiers, null, 4), 'utf8');
}

/**
 * Resolves an API secret from SillyTavern's per-user secrets.json or ecosystem-secrets.json.
 * @param {string[]} keyCandidates Candidate property names to inspect.
 * @returns {string}
 */
export function getSecretKey(keyCandidates) {
    const files = [path.join(DATA_DIR, 'secrets.json'), ECOSYSTEM_SECRETS_FILE];
    for (const filePath of files) {
        try {
            if (!fs.existsSync(filePath)) continue;
            const sec = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const containers = [sec, sec.tokens].filter(c => c && typeof c === 'object');
            for (const container of containers) {
                for (const k of keyCandidates) {
                    const val = container[k];
                    if (typeof val === 'string' && val.trim() && !val.includes('placeholder')) {
                        return val.trim();
                    }
                }
            }
        } catch (_) {}
    }
    return '';
}

export function getGroqKey() {
    return getSecretKey(['groq', 'api_key_groq']);
}

export function getNanoGptKey() {
    return getSecretKey(['api_key_nanogpt', 'nanogpt', 'NANOGPT_API_KEY']);
}

export function readStoryDoc(storyDir, newName, legacyName) {
    const pNew = path.join(storyDir, newName);
    if (fs.existsSync(pNew)) return fs.readFileSync(pNew, 'utf8');
    const pOld = path.join(storyDir, legacyName);
    if (fs.existsSync(pOld)) return fs.readFileSync(pOld, 'utf8');
    return '';
}
