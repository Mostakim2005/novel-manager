import { loadTiers, getGroqKey } from './config.mjs';

export async function callTierLLM(tierName, messages, opts = {}) {
    const {
        sessionId = `st-bridge-${tierName}`,
        maxTokens = 1500,
        temperature = 0.7,
        timeoutMs = 60000
    } = opts;

    const tiers = loadTiers();
    const tierConfig = tiers.tiers?.[tierName];
    if (!tierConfig) {
        throw new Error(`Unknown tier '${tierName}'`);
    }

    const cpaBase = tiers.gateways?.cliproxy?.base_url || 'http://127.0.0.1:8317/v1';
    const groqKey = getGroqKey();

    let endpoint = `${cpaBase.replace(/\/+$/, '')}/chat/completions`;
    let authHeader = 'Bearer local-cpa';
    let model = tierConfig.model;
    const headers = {
        'Content-Type': 'application/json',
        'X-Session-ID': sessionId
    };

    if (tierConfig.gateway === 'groq' && groqKey) {
        endpoint = `${(tiers.gateways?.groq?.base_url || 'https://api.groq.com/openai/v1').replace(/\/+$/, '')}/chat/completions`;
        authHeader = `Bearer ${groqKey}`;
    } else if (tierConfig.gateway === 'groq' && !groqKey) {
        model = tierConfig.fallback_model || 'gpt-oss-120b-medium';
    }

    const doCall = async (targetUrl, targetAuth, targetModel) => {
        return fetch(targetUrl, {
            method: 'POST',
            headers: { ...headers, Authorization: targetAuth },
            body: JSON.stringify({ model: targetModel, messages, max_tokens: maxTokens, temperature }),
            signal: AbortSignal.timeout(timeoutMs)
        });
    };

    let res = await doCall(endpoint, authHeader, model);

    // Resilient Groq -> CLIProxy fallback for NSFW tier
    if (!res.ok && tierName === 'nsfw' && endpoint.includes('groq.com')) {
        const fallbackUrl = `${cpaBase.replace(/\/+$/, '')}/chat/completions`;
        model = 'gpt-oss-120b-medium';
        res = await doCall(fallbackUrl, 'Bearer local-cpa', model);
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
