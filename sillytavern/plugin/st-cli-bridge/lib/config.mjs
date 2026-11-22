import fs from 'node:fs';
import path from 'node:path';

export const USER_HANDLE = process.env.ST_CLI_USER || 'default-user';
export const ST_ROOT = path.resolve(process.env.ST_ROOT || process.cwd());
export const DATA_DIR = path.join(ST_ROOT, 'data', USER_HANDLE);
export const TIERS_FILE = path.join(DATA_DIR, 'novel-manager-tiers.json');
export const PATHS_FILE = path.join(DATA_DIR, 'novel-manager-paths.json');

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

export function safeName(value) {
    const cleaned = path.basename(String(value || '').trim());
    if (!cleaned || cleaned.includes('..') || cleaned === '.' || cleaned === '..') {
        throw new Error('Invalid identifier');
    }
    return cleaned;
}

export function defaultTiers() {
    return {
        gateways: {
            cliproxy: { base_url: 'http://127.0.0.1:8317/v1', type: 'openai-compatible' },
            groq: { base_url: 'https://api.groq.com/openai/v1', type: 'groq', profile_prefix: 'Groq-' }
        },
        tiers: {
            workhorse: { label: 'Workhorse', profile: 'Tier-Workhorse', gateway: 'cliproxy', model: 'gemini-3.8-flash-high', default_detour_messages: null },
            prose: { label: 'Prose Boost', profile: 'Tier-Prose-Boost', gateway: 'cliproxy', model: 'claude-sonnet-5-5-medium', default_detour_messages: 6 },
            nsfw: { label: 'Explicit / NSFW', profile: 'Groq-NSFW-120B', gateway: 'groq', model: 'openai/gpt-oss-120b', fallback_model: 'llama-3.3-70b-versatile', default_detour_messages: 8 },
            librarian: { label: 'Background Helper', profile: 'Tier-Librarian', gateway: 'cliproxy', model: 'gemini-3.8-flash-high', default_detour_messages: null }
        }
    };
}

export function loadTiers() {
    try {
        if (fs.existsSync(TIERS_FILE)) {
            return JSON.parse(fs.readFileSync(TIERS_FILE, 'utf8'));
        }
    } catch (e) {
        console.error('[st-cli-bridge] Error loading tiers:', e);
    }
    return defaultTiers();
}

export function saveTiers(tiers) {
    const tmp = `${TIERS_FILE}.tmp.${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(tiers, null, 4), 'utf8');
    fs.renameSync(tmp, TIERS_FILE);
}

export function getGroqKey() {
    try {
        const secretsPath = path.join(DATA_DIR, 'secrets.json');
        if (fs.existsSync(secretsPath)) {
            const sec = JSON.parse(fs.readFileSync(secretsPath, 'utf8'));
            const key = sec.groq || sec.api_key_groq || '';
            if (typeof key === 'string' && key && !key.includes('placeholder')) return key;
        }
    } catch (_) {}
    return '';
}

export function readStoryDoc(storyDir, newName, legacyName) {
    const pNew = path.join(storyDir, newName);
    if (fs.existsSync(pNew)) return fs.readFileSync(pNew, 'utf8');
    const pOld = path.join(storyDir, legacyName);
    if (fs.existsSync(pOld)) return fs.readFileSync(pOld, 'utf8');
    return '';
}
