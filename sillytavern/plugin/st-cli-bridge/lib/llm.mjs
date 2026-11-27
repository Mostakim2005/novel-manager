import { loadTiers, getGroqKey, getNanoGptKey } from './config.mjs';

const CENSORED_PROVIDER_RE = /^(openai\/|anthropic\/|claude-|gpt-4|gpt-5|o1|o3|o4|gemini|google\/|perplexity\/)/i;
const UNCENSORED_HINT_RE = /(uncensored|abliterated|ablated|nsfw|erotica|roleplay|magnum|lumimaid|euryale|stheno|fimbulvetr|rocinante|dolphin|hermes|venice|midnight|wayfarer|unholy|behemoth|nevoria|cydonia|skyfall|sorcerer|valkyrie|anubis|mythomax|dark|lust|spicy|heretic|derestricted)/i;

function resolveGatewayRequest(tierConfig, tiers) {
    const gatewayName = tierConfig.gateway || 'cliproxy';
    const gw = tiers.gateways?.[gatewayName] || {};
    const cpaBase = (tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1').replace(/\/+$/, '');

    if (gatewayName === 'nanogpt') {
        const key = getNanoGptKey();
        if (!key) {
            const err = new Error('NanoGPT API key not configured in SillyTavern secrets.json (api_key_nanogpt) or ecosystem-secrets.json.');
            err.status = 400;
            throw err;
        }
        const base = (gw.base_url || 'https://nano-gpt.com/api/v1').replace(/\/+$/, '');
        return {
            endpoint: `${base}/chat/completions`,
            authHeader: `Bearer ${key}`,
            model: tierConfig.model,
            gatewayName
        };
    }

    if (gatewayName === 'groq') {
        const groqKey = getGroqKey();
        if (groqKey) {
            const base = (gw.base_url || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');
            return {
                endpoint: `${base}/chat/completions`,
                authHeader: `Bearer ${groqKey}`,
                model: tierConfig.model,
                gatewayName
            };
        }
        return {
            endpoint: `${cpaBase}/chat/completions`,
            authHeader: 'Bearer local-cpa',
            model: tierConfig.fallback_model || 'gpt-oss-120b-medium',
            gatewayName: 'cliproxy'
        };
    }

    const base = (gw.base_url || cpaBase).replace(/\/+$/, '');
    return {
        endpoint: `${base}/chat/completions`,
        authHeader: 'Bearer local-cpa',
        model: tierConfig.model,
        gatewayName
    };
}

export async function callTierLLM(tierName, messages, opts = {}) {
    const {
        sessionId = `st-bridge-${tierName}`,
        maxTokens = 1500,
        temperature = 0.7,
        timeoutMs = 60000,
        modelOverride = null
    } = opts;

    const tiers = loadTiers();
    const tierConfig = tiers.tiers?.[tierName];
    if (!tierConfig) {
        throw new Error(`Unknown tier '${tierName}'`);
    }

    const resolved = resolveGatewayRequest(tierConfig, tiers);
    let model = modelOverride || resolved.model;
    const headers = {
        'Content-Type': 'application/json',
        'X-Session-ID': sessionId
    };

    const doCall = async (targetUrl, targetAuth, targetModel) => {
        return fetch(targetUrl, {
            method: 'POST',
            headers: { ...headers, Authorization: targetAuth },
            body: JSON.stringify({ model: targetModel, messages, max_tokens: maxTokens, temperature }),
            signal: AbortSignal.timeout(timeoutMs)
        });
    };

    let res = await doCall(resolved.endpoint, resolved.authHeader, model);

    // Resilient Groq -> CLIProxy fallback for legacy setups
    if (!res.ok && tierName === 'nsfw' && resolved.endpoint.includes('groq.com')) {
        const cpaBase = (tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1').replace(/\/+$/, '');
        model = 'gpt-oss-120b-medium';
        res = await doCall(`${cpaBase}/chat/completions`, 'Bearer local-cpa', model);
    }

    if (!res.ok) {
        const errText = await res.text();
        const err = new Error(`Upstream gateway error (${res.status}): ${errText}`);
        err.status = res.status;
        throw err;
    }

    const data = await res.json();
    return {
        model,
        content: data.choices?.[0]?.message?.content || '',
        raw: data
    };
}

function capHas(caps, word) {
    if (Array.isArray(caps)) return caps.some(c => String(c).toLowerCase().includes(word));
    if (caps && typeof caps === 'object') return Boolean(caps[word]);
    return false;
}

function numericCost(entry) {
    const p = entry?.pricing || entry?.cost || {};
    if (p && typeof p === 'object') {
        const input = Number(p.input ?? p.prompt ?? 0);
        const output = Number(p.output ?? p.completion ?? 0);
        if (Number.isFinite(input) && Number.isFinite(output) && (input > 0 || output > 0)) {
            return input + output;
        }
    }
    const desc = String(entry?.description || '');
    const m = desc.match(/\$([0-9]+(?:\.[0-9]+)?)/);
    if (m) return Number(m[1]);
    const flat = Number(entry?.costEstimate ?? entry?.usd ?? 9999);
    return Number.isFinite(flat) ? flat : 9999;
}

export function filterAndSortUncensoredModels(rawEntries, kind = 'text') {
    const list = Array.isArray(rawEntries) ? rawEntries : Object.values(rawEntries || {});
    const filtered = [];

    for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const id = String(item.model || item.id || item.name || '').trim();
        const name = String(item.name || item.title || id).trim();
        const desc = String(item.description || '').trim();
        const tags = Array.isArray(item.tags) ? item.tags.join(' ') : '';
        if (!id) continue;

        const haystack = `${id} ${name} ${desc} ${tags}`;
        const nsfwFlag = Boolean(
            item.uncensored
            || item.censored === false
            || capHas(item.capabilities, 'nsfw')
            || capHas(item.capabilities, 'uncensored')
        );
        const explicitlyUncensored = nsfwFlag || UNCENSORED_HINT_RE.test(haystack);

        if (kind === 'text') {
            if (CENSORED_PROVIDER_RE.test(id) && !/(uncensored|abliterated|heretic)/i.test(id)) continue;
            if (!explicitlyUncensored) continue;
        } else if (kind === 'image') {
            if (!nsfwFlag && !/(nsfw|uncensored)/i.test(haystack)) continue;
        } else if (kind === 'video') {
            if (item.censored !== false && !/(uncensored|nsfw|spicy)/i.test(haystack)) continue;
        }

        filtered.push({
            id,
            name,
            cost_score: numericCost(item),
            subscription_included: Boolean(item.subscription?.included || item.includedInSubscription),
            nsfw: nsfwFlag || explicitlyUncensored,
            context_length: item.maxInputTokens || item.context_length || item.maxContext || null,
            description: desc.slice(0, 140)
        });
    }

    filtered.sort((a, b) => a.cost_score - b.cost_score || a.id.localeCompare(b.id));
    return filtered;
}

export async function fetchNanoGptUncensoredCatalog() {
    const key = getNanoGptKey();
    if (!key) {
        return { configured: false, text: [], image: [], video: [] };
    }

    const headers = { 'x-api-key': key, Accept: 'application/json' };
    const [modelsRes, imgRes] = await Promise.allSettled([
        fetch('https://nano-gpt.com/api/models', { headers, signal: AbortSignal.timeout(8000) }),
        fetch('https://nano-gpt.com/api/v1/image-models', { headers, signal: AbortSignal.timeout(8000) })
    ]);

    let textRaw = [];
    let imageRaw = [];
    let videoRaw = [];

    if (modelsRes.status === 'fulfilled' && modelsRes.value.ok) {
        const data = await modelsRes.value.json();
        textRaw = data?.models?.text ? Object.values(data.models.text) : (data?.data || []);
        imageRaw = data?.models?.image ? Object.values(data.models.image) : [];
        videoRaw = data?.models?.video ? Object.values(data.models.video) : [];
    }

    if (imgRes.status === 'fulfilled' && imgRes.value.ok) {
        const imgData = await imgRes.value.json();
        const extraImages = Array.isArray(imgData?.data) ? imgData.data : Object.values(imgData?.models || imgData || {});
        if (extraImages.length > imageRaw.length) imageRaw = extraImages;
    }

    return {
        configured: true,
        text: filterAndSortUncensoredModels(textRaw, 'text'),
        image: filterAndSortUncensoredModels(imageRaw, 'image'),
        video: filterAndSortUncensoredModels(videoRaw, 'video')
    };
}
