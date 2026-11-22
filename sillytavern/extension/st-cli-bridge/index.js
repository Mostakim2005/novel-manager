import { getRequestHeaders } from '../../../../script.js';
import { executeSlashCommandsWithOptions } from '../../../slash-commands.js';

const POLL_INTERVAL = 1000;
let isPolling = false;

async function pollCommands() {
    if (isPolling) return;
    isPolling = true;
    try {
        const resp = await fetch('/api/plugins/st-cli-bridge/poll', {
            headers: getRequestHeaders()
        });
        if (resp.ok) {
            const data = await resp.json();
            if (data.pending && data.command) {
                const { id, cmd } = data.command;
                try {
                    const result = await executeSlashCommandsWithOptions(cmd);
                    await fetch(`/api/plugins/st-cli-bridge/result/${encodeURIComponent(id)}`, {
                        method: 'POST',
                        headers: { ...getRequestHeaders(), 'Content-Type': 'application/json' },
                        body: JSON.stringify({ result: result ?? 'OK' })
                    });
                } catch (cmdErr) {
                    await fetch(`/api/plugins/st-cli-bridge/result/${encodeURIComponent(id)}`, {
                        method: 'POST',
                        headers: { ...getRequestHeaders(), 'Content-Type': 'application/json' },
                        body: JSON.stringify({ error: String(cmdErr) })
                    });
                }
            }
        }
    } catch (_) {
        // Silently wait for next cycle
    } finally {
        isPolling = false;
    }
}

jQuery(() => {
    setInterval(pollCommands, POLL_INTERVAL);
    console.log('[st-cli-bridge] Live extension bridge loaded with CSRF support.');
});
