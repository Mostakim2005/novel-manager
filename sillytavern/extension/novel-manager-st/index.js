import { getContext, saveChatConditional } from '../../../chat.js';
import { executeSlashCommandsWithOptions } from '../../../slash-commands.js';

let currentTierSelection = 'workhorse'; // 'workhorse', 'prose', 'nsfw'
let currentWindowSize = 6;

function showProposalModal(title, content, onApply) {
    const overlay = document.createElement('div');
    overlay.className = 'nm-modal-overlay';
    overlay.innerHTML = `
        <div class="nm-modal-content">
            <h3 style="margin: 0; color: #88c0d0;">${title}</h3>
            <div class="nm-modal-body">${content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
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
    const storyName = context?.characterId || 'example-story';

    const sendBtn = document.getElementById('send_but');
    if (sendBtn) sendBtn.innerText = 'Routing Detour...';

    try {
        const resp = await fetch('/api/plugins/st-cli-bridge/novel/detour', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                tier,
                storyName,
                messages: chat.slice(-currentWindowSize),
                userPrompt,
                includeSnapshot: true
            })
        });

        if (!resp.ok) {
            const err = await resp.text();
            alert(`Scoped Detour failed: ${err}`);
            return;
        }

        const data = await resp.json();
        const reply = data.reply;

        if (userPrompt && textarea) {
            await executeSlashCommandsWithOptions(`/send ${userPrompt}`);
            textarea.value = '';
        }

        if (reply) {
            const charName = context?.name2 || 'Assistant';
            await executeSlashCommandsWithOptions(`/sendas name="${charName}" ${reply}`);
            saveChatConditional();
        }
    } catch (e) {
        alert(`Error executing Scoped Detour: ${e.message}`);
    } finally {
        if (sendBtn) sendBtn.innerText = 'Send';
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
        <button type="button" class="nm-btn nm-btn-prose" id="nm-btn-prose" title="Scoped Sonnet 5.5 detour (Lean Context)">Prose Boost (Scoped)</button>
        <button type="button" class="nm-btn nm-btn-nsfw" id="nm-btn-nsfw" title="Scoped Groq 120B/70B uncensored detour">Explicit / NSFW (Scoped)</button>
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

    const btnWorkhorse = strip.querySelector('#nm-btn-workhorse');
    const btnProse = strip.querySelector('#nm-btn-prose');
    const btnNsfw = strip.querySelector('#nm-btn-nsfw');
    const winSelect = strip.querySelector('#nm-window-select');

    winSelect.addEventListener('change', (e) => {
        currentWindowSize = parseInt(e.target.value, 10) || 6;
    });

    btnWorkhorse.addEventListener('click', () => {
        currentTierSelection = 'workhorse';
        btnWorkhorse.classList.add('active');
        btnProse.classList.remove('active');
        btnNsfw.classList.remove('active');
    });

    btnProse.addEventListener('click', () => {
        triggerScopedDetour('prose');
    });

    btnNsfw.addEventListener('click', () => {
        triggerScopedDetour('nsfw');
    });
}

function initDrawerSettings() {
    const container = document.getElementById('extensions_settings');
    if (!container || document.getElementById('nm-drawer-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'nm-drawer-panel';
    panel.className = 'nm-drawer-section';
    panel.innerHTML = `
        <div class="nm-drawer-title">Novel Manager & Story Engine</div>
        <p style="font-size: 0.8rem; color: #d8dee9; margin-bottom: 8px;">
            Dynamic model tier management, Scoped Detours, and Showrunner pipeline actions.
        </p>
        <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px;">
            <button class="nm-btn" id="nm-action-tick">Tick Off-Screen World</button>
            <button class="nm-btn" id="nm-action-audit">Blind Reader Audit</button>
            <button class="nm-btn" id="nm-action-lint">Run Prose Lint</button>
        </div>
        <div id="nm-tiers-display" style="font-size: 0.78rem;">Loading tiers...</div>
    `;

    container.appendChild(panel);

    // Bind pipeline actions
    panel.querySelector('#nm-action-tick').addEventListener('click', async () => {
        const context = getContext();
        const storyName = context?.characterId || 'example-story';
        const res = await fetch('/api/plugins/st-cli-bridge/novel/tick-clocks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ storyName })
        });
        const data = await res.json();
        showProposalModal('Off-Screen World Proposal', data.proposal || data.error || 'No response');
    });

    panel.querySelector('#nm-action-audit').addEventListener('click', async () => {
        const context = getContext();
        const storyName = context?.characterId || 'example-story';
        const res = await fetch('/api/plugins/st-cli-bridge/novel/audit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ storyName, chapterDraft: 'Audit trigger from active session' })
        });
        const data = await res.json();
        showProposalModal('Blind Reader Audit Findings', data.audit || data.error || 'No response');
    });

    panel.querySelector('#nm-action-lint').addEventListener('click', async () => {
        const res = await fetch('/api/plugins/st-cli-bridge/novel/lint', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chapterPath: 'C:/Users/kazir/Documents/Agentic Harness/Novel Manager/story/example-story/chapters/ch01.md' })
        });
        const data = await res.json();
        showProposalModal('Prose Lint Results', data.output || data.error || 'Clean! No lint issues.');
    });

    // Load tiers
    fetch('/api/plugins/st-cli-bridge/tiers')
        .then(r => r.json())
        .then(data => {
            const disp = document.getElementById('nm-tiers-display');
            if (!disp) return;
            const rows = Object.entries(data.tiers || {}).map(([k, v]) => `
                <div class="nm-tier-row">
                    <span><strong>${v.label}:</strong> ${v.model} (${v.gateway})</span>
                </div>
            `).join('');
            disp.innerHTML = rows;
        })
        .catch(err => {
            const disp = document.getElementById('nm-tiers-display');
            if (disp) disp.innerHTML = `Error loading tiers: ${err.message}`;
        });
}

jQuery(() => {
    setTimeout(() => {
        injectChatbarStrip();
        initDrawerSettings();
    }, 1500);

    // Watch for chat reloads
    const observer = new MutationObserver(() => {
        injectChatbarStrip();
        initDrawerSettings();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    console.log('[novel-manager-st] Extension loaded successfully.');
});
