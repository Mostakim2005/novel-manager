import { eventSource, event_types, getRequestHeaders } from '../../../../script.js';
import { getContext, saveChatConditional } from '../../../chat.js';
import { executeSlashCommandsWithOptions } from '../../../slash-commands.js';

let currentWindowSize = 6;
let cachedModels = [];

function getActiveStoryName(context) {
    const charObj = context?.characters?.[context?.characterId];
    return (charObj?.name || context?.name2 || 'example-story').trim();
}

function apiHeaders(isJson = true) {
    return isJson
        ? { ...getRequestHeaders(), 'Content-Type': 'application/json' }
        : { ...getRequestHeaders() };
}

function showProposalModal(title, content, onApply) {
    const overlay = document.createElement('div');
    overlay.className = 'nm-modal-overlay';
    const escaped = String(content || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    overlay.innerHTML = `
        <div class="nm-modal-content">
            <h3 style="margin: 0; color: #88c0d0;">${title}</h3>
            <div class="nm-modal-body">${escaped}</div>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button class="nm-btn" id="nm-modal-cancel">Close</button>
                ${onApply ? '<button class="nm-btn active" id="nm-modal-apply">Apply Changes</button>' : ''}
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#nm-modal-cancel').addEventListener('click', () => overlay.remove());
    if (onApply) {
        overlay.querySelector('#nm-modal-apply').addEventListener('click', () => {
            onApply();
            overlay.remove();
        });
    }
}

async function triggerScopedDetour(tier) {
    const textarea = document.getElementById('send_textarea');
    const userPrompt = textarea ? textarea.value.trim() : '';

    const context = getContext();
    const chat = context?.chat || [];
    const storyName = getActiveStoryName(context);

    const sendBtn = document.getElementById('send_but');
    const prevLabel = sendBtn ? sendBtn.innerText : '';
    if (sendBtn) sendBtn.innerText = 'Routing Detour...';

    try {
        const resp = await fetch('/api/plugins/st-cli-bridge/novel/detour', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({
                tier,
                storyName,
                windowSize: currentWindowSize,
                messages: chat.slice(-currentWindowSize),
                userPrompt,
                includeSnapshot: true
            })
        });

        if (!resp.ok) {
            alert(`Scoped Detour failed (${resp.status}): ${await resp.text()}`);
            return;
        }

        const data = await resp.json();
        if (userPrompt && textarea) {
            await executeSlashCommandsWithOptions(`/send ${userPrompt}`);
            textarea.value = '';
        }

        if (data.reply) {
            const charName = context?.name2 || storyName;
            await executeSlashCommandsWithOptions(`/sendas name="${charName}" ${data.reply}`);
            saveChatConditional();
        }
    } catch (e) {
        alert(`Error executing Scoped Detour: ${e.message}`);
    } finally {
        if (sendBtn && prevLabel) sendBtn.innerText = prevLabel;
    }
}

function injectChatbarStrip() {
    if (document.querySelector('.nm-detour-strip')) return;
    const form = document.getElementById('send_form') || document.getElementById('form_sheld');
    if (!form) return;

    const strip = document.createElement('div');
    strip.className = 'nm-detour-strip';
    strip.innerHTML = `
        <span class="nm-detour-label">Detour Strip:</span>
        <button type="button" class="nm-btn nm-btn-workhorse active" id="nm-btn-workhorse" title="Standard full-context daily driver">Workhorse</button>
        <button type="button" class="nm-btn nm-btn-prose" id="nm-btn-prose" title="Scoped prose detour (Lean Context)">Prose Boost (Scoped)</button>
        <button type="button" class="nm-btn nm-btn-nsfw" id="nm-btn-nsfw" title="Scoped uncensored detour (Lean Context)">Explicit / NSFW (Scoped)</button>
        <span style="margin-left: auto; display: flex; align-items: center; gap: 4px;">
            <label for="nm-window-select" style="font-size: 0.74rem; color: #88c0d0;">Window:</label>
            <select class="nm-select" id="nm-window-select">
                <option value="6" selected>Last 6 turns</option>
                <option value="8">Last 8 turns</option>
                <option value="12">Last 12 turns</option>
            </select>
        </span>
    `;
    form.insertBefore(strip, form.firstChild);

    strip.querySelector('#nm-window-select').addEventListener('change', (e) => {
        currentWindowSize = parseInt(e.target.value, 10) || 6;
    });
    strip.querySelector('#nm-btn-workhorse').addEventListener('click', () => {
        executeSlashCommandsWithOptions('/profile Tier-Workhorse');
    });
    strip.querySelector('#nm-btn-prose').addEventListener('click', () => triggerScopedDetour('prose'));
    strip.querySelector('#nm-btn-nsfw').addEventListener('click', () => triggerScopedDetour('nsfw'));
}

async function refreshChaptersDropdown() {
    const select = document.getElementById('nm-chapter-select');
    if (!select) return;
    const storyName = getActiveStoryName(getContext());
    try {
        const res = await fetch(`/api/plugins/st-cli-bridge/chapters/${encodeURIComponent(storyName)}`, {
            headers: apiHeaders(false)
        });
        const data = await res.json();
        const chapters = data.chapters || [];
        select.innerHTML = chapters.length
            ? chapters.map(c => `<option value="${c}">${c}</option>`).join('')
            : '<option value="">No chapters yet</option>';
    } catch (_) {
        select.innerHTML = '<option value="">Unavailable</option>';
    }
}

async function renderTiersUI(modelsList = []) {
    const disp = document.getElementById('nm-tiers-display');
    if (!disp) return;
    try {
        const data = await (await fetch('/api/plugins/st-cli-bridge/tiers', { headers: apiHeaders(false) })).json();
        const tiers = data.tiers || {};
        disp.innerHTML = Object.entries(tiers).map(([key, cfg]) => {
            const opts = Array.from(new Set([cfg.model, ...modelsList])).map(
                m => `<option value="${m}" ${m === cfg.model ? 'selected' : ''}>${m}</option>`
            ).join('');
            return `
                <div class="nm-tier-row" style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
                    <strong style="min-width:110px;">${cfg.label}:</strong>
                    <select class="nm-select nm-tier-select" data-tier="${key}" style="flex:1;">${opts}</select>
                </div>
            `;
        }).join('');

        disp.querySelectorAll('.nm-tier-select').forEach(sel => {
            sel.addEventListener('change', async (e) => {
                const tier = e.target.dataset.tier;
                const model = e.target.value;
                await fetch('/api/plugins/st-cli-bridge/tiers/update', {
                    method: 'POST',
                    headers: apiHeaders(true),
                    body: JSON.stringify({ tier, model })
                });
            });
        });
    } catch (err) {
        disp.innerHTML = `Error loading tiers: ${err.message}`;
    }
}

function initDrawerSettings() {
    const container = document.getElementById('extensions_settings');
    if (!container || document.getElementById('nm-drawer-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'nm-drawer-panel';
    panel.className = 'nm-drawer-section';
    panel.innerHTML = `
        <div class="nm-drawer-title">Novel Manager & Story Engine</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">
            <select class="nm-select" id="nm-chapter-select" style="min-width:140px;"><option>Loading...</option></select>
            <button class="nm-btn" id="nm-action-tick">Tick Off-Screen World</button>
            <button class="nm-btn" id="nm-action-audit">Blind Reader Audit</button>
            <button class="nm-btn" id="nm-action-lint">Run Prose Lint</button>
            <button class="nm-btn" id="nm-action-discover">Discover Models</button>
        </div>
        <div id="nm-tiers-display" style="font-size:0.78rem;">Loading tiers...</div>
    `;
    container.appendChild(panel);

    panel.querySelector('#nm-action-tick').addEventListener('click', async () => {
        const ctx = getContext();
        const storyName = getActiveStoryName(ctx);
        const recentBeats = (ctx?.chat || []).slice(-6).map(m => `${m.name}: ${m.mes}`).join('\n\n');
        const res = await fetch('/api/plugins/st-cli-bridge/novel/tick-clocks', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ storyName, recentBeats })
        });
        const data = await res.json();
        showProposalModal('Off-Screen World Proposal', data.proposal || data.error || 'No response');
    });

    panel.querySelector('#nm-action-audit').addEventListener('click', async () => {
        const storyName = getActiveStoryName(getContext());
        const chapterFile = document.getElementById('nm-chapter-select')?.value;
        if (!chapterFile) return alert('Select a chapter to audit first.');
        const res = await fetch('/api/plugins/st-cli-bridge/novel/audit', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ storyName, chapterFile })
        });
        const data = await res.json();
        showProposalModal(`Blind Reader Audit (${chapterFile})`, data.audit || data.error || 'No response');
    });

    panel.querySelector('#nm-action-lint').addEventListener('click', async () => {
        const storyName = getActiveStoryName(getContext());
        const chapterFile = document.getElementById('nm-chapter-select')?.value;
        if (!chapterFile) return alert('Select a chapter to lint first.');
        const res = await fetch('/api/plugins/st-cli-bridge/novel/lint', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ storyName, chapterFile })
        });
        const data = await res.json();
        showProposalModal(`Prose Lint (${chapterFile})`, data.output || data.error || 'Clean! No lint issues.');
    });

    panel.querySelector('#nm-action-discover').addEventListener('click', async () => {
        const res = await fetch('/api/plugins/st-cli-bridge/models/discover', { headers: apiHeaders(false) });
        const data = await res.json();
        cachedModels = [...(data.models?.cliproxy || []), ...(data.models?.groq || [])];
        await renderTiersUI(cachedModels);
    });

    refreshChaptersDropdown();
    renderTiersUI(cachedModels);
}

function mountAll() {
    injectChatbarStrip();
    initDrawerSettings();
    refreshChaptersDropdown();
}

jQuery(() => {
    setTimeout(mountAll, 1000);
    if (eventSource && event_types) {
        eventSource.on(event_types.APP_READY, mountAll);
        eventSource.on(event_types.CHAT_CHANGED, mountAll);
    }
    console.log('[novel-manager-st] Extension loaded with CSRF, live model discovery, and event hooks.');
});
