import { eventSource, event_types, getRequestHeaders } from '../../../../script.js';
import { getContext, saveChatConditional } from '../../../chat.js';
import { executeSlashCommandsWithOptions } from '../../../slash-commands.js';

let currentWindowSize = 6;
let cachedModels = [];

function getActiveStoryName(context) {
    const charObj = context?.characters?.[context?.characterId];
    return (charObj?.name || context?.name2 || 'example-story').trim();
}

function getBaseStoryName(context) {
    return getActiveStoryName(context).replace(/-nsfw$/i, '');
}

function apiHeaders(isJson = true) {
    return isJson
        ? { ...getRequestHeaders(), 'Content-Type': 'application/json' }
        : { ...getRequestHeaders() };
}

function showProposalModal(title, content, options = {}) {
    const { onApply, applyLabel = 'Apply Changes', copyText = null } = typeof options === 'function'
        ? { onApply: options }
        : options;

    const overlay = document.createElement('div');
    overlay.className = 'nm-modal-overlay';
    const escaped = String(content || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    overlay.innerHTML = `
        <div class="nm-modal-content">
            <h3 style="margin: 0; color: #88c0d0;">${title}</h3>
            <div class="nm-modal-body">${escaped}</div>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                ${copyText ? '<button class="nm-btn" id="nm-modal-copy">Copy</button>' : ''}
                <button class="nm-btn" id="nm-modal-cancel">Close</button>
                ${onApply ? `<button class="nm-btn active" id="nm-modal-apply">${applyLabel}</button>` : ''}
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#nm-modal-cancel').addEventListener('click', () => overlay.remove());
    if (copyText) {
        overlay.querySelector('#nm-modal-copy').addEventListener('click', () => {
            navigator.clipboard?.writeText(copyText);
        });
    }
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
    const storyName = getBaseStoryName(context);

    const sendBtn = document.getElementById('send_but');
    const prevLabel = sendBtn ? sendBtn.innerText : '';
    if (sendBtn) sendBtn.innerText = 'Routing...';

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
            alert(`Mode call failed (${resp.status}): ${await resp.text()}`);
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
        alert(`Error routing mode: ${e.message}`);
    } finally {
        if (sendBtn && prevLabel) sendBtn.innerText = prevLabel;
    }
}

async function packHandoverToNsfw() {
    const context = getContext();
    const chat = context?.chat || [];
    const baseStory = getBaseStoryName(context);
    const textarea = document.getElementById('send_textarea');
    const goal = textarea ? textarea.value.trim() : '';

    try {
        const resp = await fetch('/api/plugins/st-cli-bridge/novel/pack-handover', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({
                storyName: baseStory,
                messages: chat.slice(-currentWindowSize),
                goal,
                windowSize: currentWindowSize
            })
        });
        const data = await resp.json();
        if (!resp.ok) return alert(`Pack Handover failed: ${data.error || resp.status}`);

        const handoverText = data.handover || '';
        showProposalModal(`NSFW Handover Packet (${baseStory})`, handoverText, {
            copyText: handoverText,
            applyLabel: 'Switch to NSFW Card & Paste',
            onApply: async () => {
                await executeSlashCommandsWithOptions(`/go ${baseStory}-nsfw`);
                await executeSlashCommandsWithOptions('/profile NSFW - Value (DeepSeek V4.1 Heretic)');
                const box = document.getElementById('send_textarea');
                if (box) box.value = `[SCENE HANDOVER]\n${handoverText}\n\n[DIRECTION]\n${goal || 'Begin the scene.'}`;
            }
        });
    } catch (e) {
        alert(`Handover error: ${e.message}`);
    }
}

async function returnSummaryToSfw() {
    const context = getContext();
    const chat = context?.chat || [];
    const baseStory = getBaseStoryName(context);

    try {
        const resp = await fetch('/api/plugins/st-cli-bridge/novel/return-summary', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({
                storyName: baseStory,
                messages: chat.slice(-12),
                windowSize: 12,
                saveExplicit: true
            })
        });
        const data = await resp.json();
        if (!resp.ok) return alert(`Return summary failed: ${data.error || resp.status}`);

        const summaryText = data.sfw_summary || '';
        const archiveNote = data.archived_path ? `\n\nSaved explicit archive: ${data.archived_path}` : '';
        showProposalModal(`SFW Emotional Delta (${baseStory})`, summaryText + archiveNote, {
            copyText: summaryText,
            applyLabel: 'Return to SFW Story & Paste',
            onApply: async () => {
                await executeSlashCommandsWithOptions(`/go ${baseStory}`);
                await executeSlashCommandsWithOptions('/profile SFW - Gemini 4 Neon');
                const box = document.getElementById('send_textarea');
                if (box) box.value = summaryText;
            }
        });
    } catch (e) {
        alert(`Return summary error: ${e.message}`);
    }
}

function injectChatbarStrip() {
    if (document.querySelector('.nm-detour-strip')) return;
    const form = document.getElementById('send_form') || document.getElementById('form_sheld');
    if (!form) return;

    const strip = document.createElement('div');
    strip.className = 'nm-detour-strip';
    strip.innerHTML = `
        <span class="nm-detour-label">Mode:</span>
        <button type="button" class="nm-btn nm-btn-workhorse active" id="nm-btn-sfw" title="Switch to SFW Story profile (Tier-SFW)">SFW Story</button>
        <button type="button" class="nm-btn nm-btn-nsfw" id="nm-btn-nsfw" title="Switch to NanoGPT Uncensored NSFW profile">NSFW Mode</button>
        <button type="button" class="nm-btn nm-btn-prose" id="nm-btn-handover" title="Pack last N turns into a lean handover and switch to NSFW card">Handover &rarr; NSFW</button>
        <button type="button" class="nm-btn" id="nm-btn-return" title="Archive explicit scene and return clean SFW emotional delta">NSFW &rarr; SFW Delta</button>
        <button type="button" class="nm-btn" id="nm-btn-nsfw-detour" title="One-off scoped uncensored turn without switching cards">1-Turn NSFW</button>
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
    strip.querySelector('#nm-btn-sfw').addEventListener('click', async () => {
        const baseStory = getBaseStoryName(getContext());
        await executeSlashCommandsWithOptions(`/go ${baseStory}`);
        await executeSlashCommandsWithOptions('/profile SFW - Gemini 4 Neon');
    });
    strip.querySelector('#nm-btn-nsfw').addEventListener('click', async () => {
        const baseStory = getBaseStoryName(getContext());
        await executeSlashCommandsWithOptions(`/go ${baseStory}-nsfw`);
        await executeSlashCommandsWithOptions('/profile NSFW - Value (DeepSeek V4.1 Heretic)');
    });
    strip.querySelector('#nm-btn-handover').addEventListener('click', packHandoverToNsfw);
    strip.querySelector('#nm-btn-return').addEventListener('click', returnSummaryToSfw);
    strip.querySelector('#nm-btn-nsfw-detour').addEventListener('click', () => triggerScopedDetour('nsfw'));
}

async function refreshChaptersDropdown() {
    const select = document.getElementById('nm-chapter-select');
    if (!select) return;
    const storyName = getBaseStoryName(getContext());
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
                    <strong style="min-width:130px;">${cfg.label}:</strong>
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
        <div class="nm-drawer-title">Novel Manager & 2-Mode Handover Engine</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">
            <select class="nm-select" id="nm-chapter-select" style="min-width:140px;"><option>Loading...</option></select>
            <button class="nm-btn" id="nm-action-tick">Tick Off-Screen World</button>
            <button class="nm-btn" id="nm-action-audit">Blind Reader Audit</button>
            <button class="nm-btn" id="nm-action-lint">Run Prose Lint</button>
            <button class="nm-btn" id="nm-action-discover">Discover Models (NanoGPT + CPA)</button>
            <button class="nm-btn" id="nm-action-media-card">Build Media Card</button>
            <button class="nm-btn" id="nm-action-video">Generate Video (NanoGPT)</button>
        </div>
        <div id="nm-tiers-display" style="font-size:0.78rem;">Loading tiers...</div>
    `;
    container.appendChild(panel);

    panel.querySelector('#nm-action-tick').addEventListener('click', async () => {
        const ctx = getContext();
        const storyName = getBaseStoryName(ctx);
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
        const storyName = getBaseStoryName(getContext());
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
        const storyName = getBaseStoryName(getContext());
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
        const m = data.models || {};
        cachedModels = [...(m.cliproxy || []), ...(m.nanogpt_uncensored || []), ...(m.groq || [])];
        await renderTiersUI(cachedModels);
        if (m.nanogpt_details) {
            const summary = [
                `Uncensored Text (cheapest first): ${(m.nanogpt_uncensored || []).slice(0, 12).join(', ') || 'none'}`,
                `Uncensored Image: ${(m.nanogpt_image || []).slice(0, 10).join(', ') || 'none'}`,
                `Video: ${(m.nanogpt_video || []).slice(0, 10).join(', ') || 'none'}`
            ].join('\n\n');
            showProposalModal('Live Uncensored NanoGPT Models', summary);
        }
    });

    panel.querySelector('#nm-action-media-card').addEventListener('click', async () => {
        const sourceTitle = window.prompt('Source franchise (manga, anime, movie, novel):');
        const characterName = sourceTitle ? window.prompt('Character name:') : '';
        if (!sourceTitle || !characterName) return;
        const toneNotes = window.prompt('Optional tone / kink / scenario notes:') || '';
        const res = await fetch('/api/plugins/st-cli-bridge/novel/media-sheet', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ sourceTitle, characterName, toneNotes, saveToCharacters: true })
        });
        const data = await res.json();
        showProposalModal(`Character Card: ${characterName}`, data.saved_file ? `Saved to ${data.saved_file}\n\n${data.sheet}` : (data.sheet || data.error));
    });

    panel.querySelector('#nm-action-video').addEventListener('click', async () => {
        const prompt = window.prompt('Video scene prompt:');
        if (!prompt) return;
        const model = window.prompt('NanoGPT video model slug (leave blank for tier default):') || '';
        const res = await fetch('/api/plugins/st-cli-bridge/novel/generate-video', {
            method: 'POST',
            headers: apiHeaders(true),
            body: JSON.stringify({ prompt, model: model || undefined })
        });
        const data = await res.json();
        showProposalModal('NanoGPT Video Job', JSON.stringify(data, null, 2));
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
    console.log('[novel-manager-st] Loaded 2-mode SFW/NSFW handover & NanoGPT bridge.');
});
