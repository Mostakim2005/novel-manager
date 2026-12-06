import { eventSource, event_types, getRequestHeaders } from '../../../../script.js';
import { executeSlashCommandsWithOptions } from '../../../slash-commands.js';
import { ToolManager } from '../../../tool-calling.js';

let lastDraftImageDataUrl = '';
let toolsRegistered = false;
let activeVideoTimer = null;
let isVideoPolling = false;
let videoPollGeneration = 0;

function isSafeMediaSrc(url, allowDataImage = false) {
    const val = String(url || '').trim();
    if (!val) return false;
    if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(val)) return true;
    try {
        const parsed = new URL(val, window.location.origin);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch (_) {
        return false;
    }
}

function stopVideoPolling() {
    if (activeVideoTimer) {
        clearInterval(activeVideoTimer);
        activeVideoTimer = null;
    }
    isVideoPolling = false;
    videoPollGeneration += 1;
}

function registerAutonomousWebTools() {
    if (toolsRegistered || !ToolManager?.registerFunctionTool) return;
    toolsRegistered = true;

    ToolManager.registerFunctionTool({
        name: 'web_search_free',
        displayName: 'Free Web Search (Python)',
        description: 'Search the web via local Python DuckDuckGo bridge (free, zero API cost) to look up character lore, anime/manga/novel facts, settings, or references.',
        parameters: {
            type: 'object',
            properties: {
                query: { type: 'string', description: 'Search query to look up.' }
            },
            required: ['query']
        },
        action: async ({ query }) => {
            const res = await fetch('/api/plugins/st-cli-bridge/media/web-lookup', {
                method: 'POST',
                headers: apiHeaders(true),
                body: JSON.stringify({ query: String(query || '') })
            });
            const data = await res.json();
            return JSON.stringify(data.results || data);
        },
        formatMessage: ({ query }) => `Searching web locally for: ${query}`,
        shouldRegister: () => true
    });

    ToolManager.registerFunctionTool({
        name: 'scrape_webpage_free',
        displayName: 'Free Webpage Scraper (Python)',
        description: 'Fetch and extract clean text from a specific https:// webpage URL using the local Python bridge (free, zero API cost).',
        parameters: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'The full https:// URL to scrape.' }
            },
            required: ['url']
        },
        action: async ({ url }) => {
            const res = await fetch('/api/plugins/st-cli-bridge/media/web-lookup', {
                method: 'POST',
                headers: apiHeaders(true),
                body: JSON.stringify({ url: String(url || '') })
            });
            const data = await res.json();
            return JSON.stringify({ title: data.title, content: data.content });
        },
        formatMessage: ({ url }) => `Reading webpage locally: ${url}`,
        shouldRegister: () => true
    });
}

function applyUiMode(mode) {
    const isBasic = mode !== 'advanced';
    document.body.classList.toggle('nm-basic-mode', isBasic);
    localStorage.setItem('ngm_ui_mode', isBasic ? 'basic' : 'advanced');
    const btn = document.getElementById('ngm-btn-ui-mode');
    if (btn) btn.textContent = isBasic ? 'Mode: Basic' : 'Mode: Advanced';
}

function apiHeaders(isJson = true) {
    return isJson
        ? { ...getRequestHeaders(), 'Content-Type': 'application/json' }
        : { ...getRequestHeaders() };
}

function injectPromptStrip() {
    if (document.querySelector('.ngm-strip')) return;
    const form = document.getElementById('send_form') || document.getElementById('form_sheld');
    if (!form) return;

    const strip = document.createElement('div');
    strip.className = 'ngm-strip';
    strip.innerHTML = `
        <div class="ngm-strip-row">
            <strong style="color:#ebcb8b;">NSFW Handover:</strong>
            <button type="button" class="ngm-btn" id="ngm-btn-handover-in" title="Paste a Handover Packet from your SFW Co-Author account or paste an internet story/premise">Start From Handover</button>
            <button type="button" class="ngm-btn" id="ngm-btn-sfw-out" title="Ask the NSFW model to write a clean, non-explicit SFW summary you can paste back into SFW Co-Author">SFW Return Summary</button>
            <button type="button" class="ngm-btn" id="ngm-btn-ui-mode" style="margin-left:auto;" title="Basic hides extra SillyTavern drawers; Advanced shows everything">Mode: Basic</button>
        </div>
        <div class="ngm-strip-row">
            <strong style="color:#88c0d0;">Media & Web:</strong>
            <button type="button" class="ngm-btn" id="ngm-btn-img-prompt" title="Ask the NSFW model to write a detailed image prompt + negative prompt from the current scene">Scene &rarr; Image Prompt</button>
            <button type="button" class="ngm-btn" id="ngm-btn-vid-prompt" title="Ask the NSFW model to write a 5-second motion prompt for video generation">Scene &rarr; Video Prompt</button>
            <button type="button" class="ngm-btn" id="ngm-btn-web-lookup" title="Run a free local DuckDuckGo search or scrape a URL manually (the LLM also has autonomous search/scrape tools!)">Free Web Lookup</button>
        </div>
    `;
    form.insertBefore(strip, form.firstChild);

    strip.querySelector('#ngm-btn-handover-in').addEventListener('click', () => {
        const box = document.getElementById('send_textarea');
        const pasted = window.prompt('Paste handover from SFW Co-Author (or an internet story/premise):');
        if (pasted && box) {
            box.value = `[SCENE HANDOVER / PREMISE]\n${pasted}\n\n[SCENE DIRECTION]\nPlay this scene in vivid, uncensored detail while keeping character voices authentic. Never act for {{user}}.`;
        }
    });

    strip.querySelector('#ngm-btn-sfw-out').addEventListener('click', async () => {
        const prompt = '[OOC / SYSTEM TASK: Write a strictly SFW, non-explicit summary (max 200 words) of what just happened emotionally and canonically in this scene so a SFW co-author model can continue the main story cleanly. Include: (1) Relationship/emotional shifts, (2) Promises, secrets, or physical facts/injuries, (3) Where the characters stand next. Zero explicit sexual descriptions.]';
        await executeSlashCommandsWithOptions(`/send ${prompt}`);
        await executeSlashCommandsWithOptions('/trigger');
    });

    strip.querySelector('#ngm-btn-img-prompt').addEventListener('click', async () => {
        const prompt = '[OOC / SYSTEM TASK: Write ONE concise, vivid image-generation prompt (comma-separated visual tags + lighting + camera framing + expression + pose, plus a short Negative Prompt) depicting the current moment for uncensored SDXL/Qwen-Edit image models. Output ONLY the prompt.]';
        await executeSlashCommandsWithOptions(`/send ${prompt}`);
        await executeSlashCommandsWithOptions('/trigger');
    });

    strip.querySelector('#ngm-btn-vid-prompt').addEventListener('click', async () => {
        const prompt = '[OOC / SYSTEM TASK: Write ONE concise 5-second image-to-video motion prompt (subtle camera move + subject motion + lighting, max 50 words) animating the current scene for Wan/LTX/Seedance video models. Output ONLY the prompt.]';
        await executeSlashCommandsWithOptions(`/send ${prompt}`);
        await executeSlashCommandsWithOptions('/trigger');
    });

    strip.querySelector('#ngm-btn-web-lookup').addEventListener('click', async () => {
        const input = window.prompt('Enter a URL to scrape OR a search query (runs locally via Python, free):');
        if (!input) return;
        const isUrl = /^https?:\/\//i.test(input.trim());
        const res = await fetch('/api/plugins/st-cli-bridge/media/web-lookup', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify(isUrl ? { url: input.trim() } : { query: input.trim() })
        });
        const data = await res.json();
        if (!res.ok) return alert(`Web Lookup failed: ${JSON.stringify(data.error || data)}`);
        const box = document.getElementById('send_textarea');
        if (!box) return;
        if (data.content) {
            box.value = `[WEB REFERENCE: ${data.title || input}]\n${data.content}\n\nUse this reference cleanly:`;
        } else if (Array.isArray(data.results)) {
            const lines = data.results.map(r => `- **${r.title}** (${r.url}): ${r.snippet}`).join('\n');
            box.value = `[WEB SEARCH RESULTS: ${input}]\n${lines}\n\nUse these details cleanly:`;
        }
    });

    strip.querySelector('#ngm-btn-ui-mode').addEventListener('click', () => {
        const next = document.body.classList.contains('nm-basic-mode') ? 'advanced' : 'basic';
        applyUiMode(next);
    });
    applyUiMode(localStorage.getItem('ngm_ui_mode') || 'basic');
}

function initStudioDrawer() {
    const container = document.getElementById('extensions_settings');
    if (!container || document.getElementById('ngm-studio-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'ngm-studio-panel';
    panel.className = 'ngm-panel';
    panel.innerHTML = `
        <div style="font-weight:600; color:#ebcb8b; margin-bottom:8px;">NanoGPT Dual Image & Progressive Video Studio</div>
        <textarea id="ngm-prompt" class="ngm-textarea" placeholder="Paste scene image/video prompt here..."></textarea>

        <div class="ngm-row" style="margin-top:8px;">
            <label>Stage 1 Draft ($0.0034):</label>
            <select id="ngm-draft-model" class="ngm-select">
                <option value="nsfw-gen-illustrious">Animagine XL 4.0 (Anime NSFW, $0.0034)</option>
                <option value="wai-illustrious-sdxl">WAI Illustrious SDXL (Anime, $0.0034)</option>
                <option value="hassaku-hentai">Moxie Diffusion XL (Adult, $0.0034)</option>
                <option value="cyberrealistic-xl">CyberRealistic XL (Realistic, $0.0034)</option>
                <option value="aniflatmix-anime">RealVisXL V5.0 (Realistic, $0.0034)</option>
            </select>
            <button type="button" class="ngm-btn primary" id="ngm-run-draft">1. Generate Cheap Draft</button>
        </div>

        <div class="ngm-row">
            <label>Stage 2 Ref Upgrade:</label>
            <select id="ngm-upgrade-model" class="ngm-select">
                <option value="qwen-edit-uncensored">Qwen Edit Uncensored ($0.04, up to 3 refs)</option>
                <option value="hidream-o1-image-dev">HiDream O1 Image Dev ($0.02, fast i2i)</option>
                <option value="bytedance/seedream-v5.0-pro/edit">Seedream 5.0 Pro Edit (high-res i2i)</option>
                <option value="seedream-v4.5">Seedream 4.5 (NSFW i2i)</option>
            </select>
            <button type="button" class="ngm-btn" id="ngm-run-upgrade">2. Upgrade Using Draft Ref</button>
        </div>

        <div class="ngm-row">
            <label>Video Stage:</label>
            <select id="ngm-vid-model" class="ngm-select">
                <option value="wavespeed-ai/ltx-2.3-spicy/image-to-video">Stage 1 Fast Draft: LTX 2.3 Spicy (I2V 480p)</option>
                <option value="bytedance/seedance-2.0-mini/image-to-video-spicy">Stage 1 Compact: Seedance 2.0 Mini Spicy (I2V)</option>
                <option value="alibaba/wan-2.7/image-to-video-spicy">Stage 2 Quality: Wan 2.7 Spicy (5/10/15s)</option>
                <option value="alibaba/wan-3.0/image-to-video-spicy">Stage 2 Long: Wan 3.0 Spicy (2-30s)</option>
                <option value="bytedance/seedance-2.5-spicy">Stage 2 Flagship: Seedance 2.5 Spicy</option>
            </select>
            <select id="ngm-vid-res" class="ngm-select">
                <option value="480p" selected>480p (Cheap)</option>
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
            </select>
            <select id="ngm-vid-dur" class="ngm-select">
                <option value="5" selected>5s (Short)</option>
                <option value="10">10s</option>
                <option value="15">15s</option>
            </select>
            <button type="button" class="ngm-btn primary" id="ngm-run-video">3. Animate Ref Video</button>
        </div>

        <div id="ngm-status" style="font-size:0.75rem; color:#88c0d0;"></div>
        <div id="ngm-preview" class="ngm-preview"></div>
    `;
    container.appendChild(panel);

    const statusEl = panel.querySelector('#ngm-status');
    const previewEl = panel.querySelector('#ngm-preview');

    async function runImage(model, useRef) {
        const prompt = panel.querySelector('#ngm-prompt').value.trim();
        if (!prompt) return alert('Enter an image prompt first.');
        if (useRef && !lastDraftImageDataUrl) return alert('Generate a Stage 1 draft image first (or paste a reference).');
        statusEl.textContent = `Generating with ${model}...`;
        const res = await fetch('/api/plugins/st-cli-bridge/media/image', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ model, prompt, imageDataUrl: useRef ? lastDraftImageDataUrl : '' })
        });
        const data = await res.json();
        if (!res.ok) {
            statusEl.textContent = `Error: ${JSON.stringify(data.error || data)}`;
            return;
        }
        if (data.b64_json) {
            lastDraftImageDataUrl = `data:image/png;base64,${data.b64_json}`;
            const img = document.createElement('img');
            img.src = lastDraftImageDataUrl;
            img.alt = 'Generated preview';
            previewEl.replaceChildren(img);
        } else if (data.url && isSafeMediaSrc(data.url, false)) {
            lastDraftImageDataUrl = data.url;
            const img = document.createElement('img');
            img.src = data.url;
            img.alt = 'Generated preview';
            previewEl.replaceChildren(img);
        }
        statusEl.textContent = data.saved_path ? `Done! Saved to ${data.saved_path}` : 'Done!';
    }

    panel.querySelector('#ngm-run-draft').addEventListener('click', () => runImage(panel.querySelector('#ngm-draft-model').value, false));
    panel.querySelector('#ngm-run-upgrade').addEventListener('click', () => runImage(panel.querySelector('#ngm-upgrade-model').value, true));

    panel.querySelector('#ngm-run-video').addEventListener('click', async () => {
        const prompt = panel.querySelector('#ngm-prompt').value.trim();
        const model = panel.querySelector('#ngm-vid-model').value;
        const resolution = panel.querySelector('#ngm-vid-res').value;
        const duration = panel.querySelector('#ngm-vid-dur').value;
        if (!prompt) return alert('Enter a video prompt first.');

        statusEl.textContent = `Submitting video job (${model}, ${resolution}, ${duration}s)...`;
        const res = await fetch('/api/plugins/st-cli-bridge/media/video', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ model, prompt, resolution, duration, imageUrl: lastDraftImageDataUrl })
        });
        const data = await res.json();
        if (!res.ok) {
            statusEl.textContent = `Video error: ${JSON.stringify(data.error || data)}`;
            return;
        }
        const runId = data.runId;
        if (!runId) {
            statusEl.textContent = `Response: ${JSON.stringify(data)}`;
            return;
        }
        stopVideoPolling();
        const myGen = videoPollGeneration;
        let attempts = 0;
        const maxAttempts = 60;
        statusEl.textContent = `Rendering (runId=${runId})... polling every 5s`;
        activeVideoTimer = setInterval(async () => {
            if (isVideoPolling || myGen !== videoPollGeneration) return;
            attempts += 1;
            if (attempts > maxAttempts) {
                stopVideoPolling();
                statusEl.textContent = `Video polling timed out after ${maxAttempts * 5}s (runId=${runId}).`;
                return;
            }
            isVideoPolling = true;
            try {
                const sr = await fetch(`/api/plugins/st-cli-bridge/media/video-status?runId=${encodeURIComponent(runId)}&model=${encodeURIComponent(model)}`, { headers: apiHeaders(false) });
                const sd = await sr.json();
                if (myGen !== videoPollGeneration) return;
                const vidUrl = sd?.data?.video?.url || sd?.video?.url || sd?.url || sd?.output?.url;
                if (vidUrl && isSafeMediaSrc(vidUrl, false)) {
                    stopVideoPolling();
                    statusEl.textContent = `Video ready: ${vidUrl}`;
                    const vid = document.createElement('video');
                    vid.controls = true;
                    vid.src = vidUrl;
                    previewEl.appendChild(vid);
                } else if (vidUrl) {
                    stopVideoPolling();
                    statusEl.textContent = 'Video completed with blocked non-HTTP(S) URL.';
                } else if (sd?.status === 'failed' || sd?.error) {
                    stopVideoPolling();
                    statusEl.textContent = `Video failed: ${JSON.stringify(sd)}`;
                }
            } catch (err) {
                statusEl.textContent = `Video status check error (retrying): ${String(err.message || err)}`;
            } finally {
                isVideoPolling = false;
            }
        }, 5000);
    });
}

function mountAll() {
    registerAutonomousWebTools();
    injectPromptStrip();
    initStudioDrawer();
}

jQuery(() => {
    setTimeout(mountAll, 1000);
    if (eventSource && event_types) {
        eventSource.on(event_types.APP_READY, mountAll);
        eventSource.on(event_types.CHAT_CHANGED, () => {
            stopVideoPolling();
            mountAll();
        });
    }
});
