import { eventSource, event_types, getRequestHeaders } from '../../../../script.js';
import { getContext } from '../../../extensions.js';
import { executeSlashCommandsWithOptions } from '../../../slash-commands.js';

let currentWindowSize = 6;
let cachedModels = [];

function applyUiMode(mode) {
    const isBasic = mode !== 'advanced';
    document.body.classList.toggle('nm-basic-mode', isBasic);
    localStorage.setItem('nm_ui_mode', isBasic ? 'basic' : 'advanced');
    const btn = document.getElementById('nm-btn-ui-mode');
    if (btn) {
        btn.textContent = isBasic ? 'Mode: Basic' : 'Mode: Advanced';
        btn.classList.toggle('active', !isBasic);
    }
}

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

function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function showProposalModal(title, content, options = {}) {
    const { onApply, applyLabel = 'Apply Changes', copyText = null } = typeof options === 'function'
        ? { onApply: options }
        : options;

    const prevFocus = document.activeElement;
    const overlay = document.createElement('div');
    overlay.className = 'nm-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
        <div class="nm-modal-content">
            <h3 style="margin: 0; color: #88c0d0;">${escapeHtml(title)}</h3>
            <div class="nm-modal-body">${escapeHtml(content)}</div>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                ${copyText ? '<button class="nm-btn active" id="nm-modal-copy">Copy for NSFW Account</button>' : ''}
                <button class="nm-btn" id="nm-modal-cancel">Close</button>
                ${onApply ? `<button class="nm-btn active" id="nm-modal-apply">${escapeHtml(applyLabel)}</button>` : ''}
            </div>
        </div>
    `;
    const closeModal = () => {
        document.removeEventListener('keydown', onKeyDown);
        overlay.remove();
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    };
    const onKeyDown = (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            closeModal();
        }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(overlay);
    const cancelBtn = overlay.querySelector('#nm-modal-cancel');
    cancelBtn.addEventListener('click', closeModal);
    cancelBtn.focus();
    if (copyText) {
        overlay.querySelector('#nm-modal-copy').addEventListener('click', async () => {
            await navigator.clipboard?.writeText(copyText);
            overlay.querySelector('#nm-modal-copy').textContent = 'Copied!';
        });
    }
    if (onApply) {
        overlay.querySelector('#nm-modal-apply').addEventListener('click', () => {
            onApply();
            closeModal();
        });
    }
}

async function packHandoverForNsfwAccount() {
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
        showProposalModal(`SFW -> NSFW Handover Packet (${baseStory})`, handoverText, {
            copyText: handoverText
        });
    } catch (e) {
        alert(`Handover error: ${e.message}`);
    }
}

function pasteSfwReturnDelta() {
    const delta = window.prompt('Paste the SFW Return Summary from your NSFW account:');
    if (!delta) return;
    const box = document.getElementById('send_textarea');
    if (box) {
        box.value = `[CONTINUATION AFTER ISOLATED SCENE — SFW DELTA]\n${delta}\n\nContinue the main story cleanly from here.`;
    }
}

function injectChatbarStrip() {
    if (document.querySelector('.nm-detour-strip')) return;
    const form = document.getElementById('send_form') || document.getElementById('form_sheld');
    if (!form) return;

    const strip = document.createElement('div');
    strip.className = 'nm-detour-strip';
    strip.innerHTML = `
        <div class="nm-strip-row">
            <span class="nm-detour-label">SFW Models:</span>
            <button type="button" class="nm-btn nm-btn-workhorse active" id="nm-btn-hydrogen" title="Default co-author driver: Gemini 4 Hydrogen with Medium reasoning effort (via free local CLIProxy)">Hydrogen Med</button>
            <button type="button" class="nm-btn" id="nm-btn-neon" title="Faster everyday scene driver: Gemini 4 Neon with Medium reasoning effort (via free local CLIProxy)">Neon Med</button>
            <button type="button" class="nm-btn" id="nm-btn-sonnet" title="Sharp character dialogue & prose polish: Claude Sonnet 5.5 Medium (via free local CLIProxy)">Sonnet Med</button>
            <button type="button" class="nm-btn" id="nm-btn-opus" title="Heavy plotting & nuanced scenes: Claude Opus 5.5 Medium (via free local CLIProxy)">Opus Med</button>
        </div>
        <div class="nm-strip-row">
            <span class="nm-detour-label">Workflow:</span>
            <button type="button" class="nm-btn nm-btn-prose" id="nm-btn-handover" title="Uses background helper to pack the last N turns + live snapshot into a ~450-word brief you can copy into your NSFW account">Pack Handover &rarr; NSFW</button>
            <button type="button" class="nm-btn" id="nm-btn-return" title="Paste the non-explicit SFW emotional/canon summary from your NSFW account to continue the story cleanly">Paste SFW Return</button>
            <button type="button" class="nm-btn" id="nm-btn-ui-mode" title="Basic hides extra SillyTavern sliders/drawers; Advanced shows everything">Mode: Basic</button>
            <span style="margin-left: auto; display: flex; align-items: center; gap: 4px;">
                <label for="nm-window-select" style="font-size: 0.74rem; color: #88c0d0;" title="How many recent chat turns are included when packing a Handover">Window:</label>
                <select class="nm-select" id="nm-window-select" title="Number of recent turns packed into a Handover">
                    <option value="6" selected>Last 6 turns</option>
                    <option value="8">Last 8 turns</option>
                    <option value="12">Last 12 turns</option>
                </select>
            </span>
        </div>
    `;
    form.insertBefore(strip, form.firstChild);

    const modelBtns = ['nm-btn-hydrogen', 'nm-btn-neon', 'nm-btn-sonnet', 'nm-btn-opus'];
    const activateModelBtn = (id, profileName) => {
        modelBtns.forEach(b => document.getElementById(b)?.classList.remove('active'));
        document.getElementById(id)?.classList.add('active');
        executeSlashCommandsWithOptions(`/profile ${profileName}`);
    };

    strip.querySelector('#nm-window-select').addEventListener('change', (e) => {
        currentWindowSize = parseInt(e.target.value, 10) || 6;
    });
    strip.querySelector('#nm-btn-hydrogen').addEventListener('click', () => activateModelBtn('nm-btn-hydrogen', 'Hydrogen - Medium'));
    strip.querySelector('#nm-btn-neon').addEventListener('click', () => activateModelBtn('nm-btn-neon', 'Neon - Medium'));
    strip.querySelector('#nm-btn-sonnet').addEventListener('click', () => activateModelBtn('nm-btn-sonnet', 'Sonnet 5.5 - Medium'));
    strip.querySelector('#nm-btn-opus').addEventListener('click', () => activateModelBtn('nm-btn-opus', 'Opus 5.5 - Medium'));
    strip.querySelector('#nm-btn-handover').addEventListener('click', packHandoverForNsfwAccount);
    strip.querySelector('#nm-btn-return').addEventListener('click', pasteSfwReturnDelta);
    strip.querySelector('#nm-btn-ui-mode').addEventListener('click', () => {
        const next = document.body.classList.contains('nm-basic-mode') ? 'advanced' : 'basic';
        applyUiMode(next);
    });
    applyUiMode(localStorage.getItem('nm_ui_mode') || 'basic');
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
        select.replaceChildren();
        if (chapters.length) {
            for (const c of chapters) {
                const opt = document.createElement('option');
                opt.value = c;
                opt.textContent = c;
                select.appendChild(opt);
            }
        } else {
            const opt = document.createElement('option');
            opt.value = '';
            opt.textContent = 'No chapters yet';
            select.appendChild(opt);
        }
    } catch (_) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = 'Unavailable';
        select.replaceChildren(opt);
    }
}

async function renderTiersUI(modelsList = []) {
    const disp = document.getElementById('nm-tiers-display');
    if (!disp) return;
    try {
        const data = await (await fetch('/api/plugins/st-cli-bridge/tiers', { headers: apiHeaders(false) })).json();
        const tiers = data.tiers || {};
        disp.replaceChildren();
        for (const [key, cfg] of Object.entries(tiers)) {
            const row = document.createElement('div');
            row.className = 'nm-tier-row';
            row.style.cssText = 'display:flex;align-items:center;gap:6px;margin-bottom:6px;';

            const strong = document.createElement('strong');
            strong.style.minWidth = '130px';
            strong.textContent = `${cfg.label}:`;

            const sel = document.createElement('select');
            sel.className = 'nm-select nm-tier-select';
            sel.dataset.tier = key;
            sel.style.flex = '1';

            for (const m of Array.from(new Set([cfg.model, ...modelsList]))) {
                const opt = document.createElement('option');
                opt.value = m;
                opt.textContent = m;
                opt.selected = m === cfg.model;
                sel.appendChild(opt);
            }

            sel.addEventListener('change', async (e) => {
                const tier = e.target.dataset.tier;
                const model = e.target.value;
                await fetch('/api/plugins/st-cli-bridge/tiers/update', {
                    method: 'POST',
                    headers: apiHeaders(true),
                    body: JSON.stringify({ tier, model })
                });
            });

            row.appendChild(strong);
            row.appendChild(sel);
            disp.appendChild(row);
        }
    } catch (err) {
        disp.textContent = `Error loading tiers: ${err.message}`;
    }
}

function initDrawerSettings() {
    const container = document.getElementById('extensions_settings');
    if (!container || document.getElementById('nm-drawer-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'nm-drawer-panel';
    panel.className = 'nm-drawer-section';
    panel.innerHTML = `
        <div class="nm-drawer-title">Novel Manager (SFW Co-Author Workspace)</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">
            <select class="nm-select" id="nm-chapter-select" style="min-width:140px;"><option>Loading...</option></select>
            <button class="nm-btn" id="nm-action-tick">Tick Off-Screen World</button>
            <button class="nm-btn" id="nm-action-audit">Blind Reader Audit</button>
            <button class="nm-btn" id="nm-action-lint">Run Prose Lint</button>
            <button class="nm-btn" id="nm-action-discover">Discover CLIProxy Models</button>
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
        cachedModels = [...(m.cliproxy || [])];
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
    console.log('[novel-manager-st] Loaded SFW Co-Author workspace & handover packer.');
});
