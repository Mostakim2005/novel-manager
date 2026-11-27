import fs from 'node:fs';
import path from 'node:path';
import { getNanoGptKey, ST_ROOT } from '../lib/config.mjs';

function resolveUserKey(req) {
    const userDir = req?.user?.directories?.root;
    if (userDir) {
        const secPath = path.join(userDir, 'secrets.json');
        try {
            if (fs.existsSync(secPath)) {
                const sec = JSON.parse(fs.readFileSync(secPath, 'utf8'));
                if (typeof sec.api_key_nanogpt === 'string' && sec.api_key_nanogpt.trim()) {
                    return sec.api_key_nanogpt.trim();
                }
            }
        } catch (_) {}
    }
    return getNanoGptKey();
}

function saveMediaFile(req, subfolder, filename, buffer) {
    const baseDir = req?.user?.directories?.userImages || path.join(ST_ROOT, 'data', 'sfw-nsfw-novel', 'user', 'images');
    const outDir = path.join(baseDir, subfolder);
    fs.mkdirSync(outDir, { recursive: true });
    const safeFile = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
    const fullPath = path.join(outDir, safeFile);
    fs.writeFileSync(fullPath, buffer);
    return fullPath;
}

export function registerMediaRoutes(router) {
    // Stage 1 or Stage 2 Image / Reference-Image Edit via NanoGPT (stateless)
    router.post('/media/image', async (req, res) => {
        try {
            const key = resolveUserKey(req);
            if (!key) return res.status(400).json({ error: 'NanoGPT API key not found' });

            const {
                model = 'nsfw-gen-illustrious',
                prompt,
                negative_prompt = '',
                imageDataUrl = '',
                referenceImages = [],
                size = '1024x1024'
            } = req.body || {};

            if (!prompt) return res.status(400).json({ error: 'Missing image prompt' });

            const payload = { model, prompt, size };
            if (negative_prompt) payload.negative_prompt = negative_prompt;
            const refs = [];
            if (imageDataUrl) refs.push(imageDataUrl);
            if (Array.isArray(referenceImages)) refs.push(...referenceImages.filter(Boolean));
            if (refs.length === 1) {
                payload.imageDataUrl = refs[0];
            } else if (refs.length > 1) {
                payload.imageDataUrls = refs;
            }

            const upstream = await fetch('https://nano-gpt.com/api/generate-image', {
                method: 'POST',
                headers: { 'x-api-key': key, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(90000)
            });
            const data = await upstream.json();
            if (!upstream.ok) return res.status(upstream.status).json({ error: data });

            const b64 = data?.data?.[0]?.b64_json;
            const url = data?.data?.[0]?.url;
            let savedPath = null;
            if (b64) {
                const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
                savedPath = saveMediaFile(req, 'nanogpt-studio', `img-${stamp}.png`, Buffer.from(b64, 'base64'));
            }

            res.json({ success: true, model, b64_json: b64 || null, url: url || null, saved_path: savedPath });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    // Progressive Video Pipeline (Stage 1 short 480p 5s -> Stage 2 longer 720p/1080p)
    router.post('/media/video', async (req, res) => {
        try {
            const key = resolveUserKey(req);
            if (!key) return res.status(400).json({ error: 'NanoGPT API key not found' });

            const {
                model = 'wavespeed-ai/ltx-2.3-spicy/image-to-video',
                prompt,
                imageUrl = '',
                resolution = '480p',
                duration = '5'
            } = req.body || {};

            if (!prompt) return res.status(400).json({ error: 'Missing video prompt' });

            const payload = { model, prompt, resolution, duration: String(duration) };
            if (imageUrl) payload.image_url = imageUrl;

            const upstream = await fetch('https://nano-gpt.com/api/generate-video', {
                method: 'POST',
                headers: { 'x-api-key': key, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(20000)
            });
            const data = await upstream.json();
            if (!upstream.ok) return res.status(upstream.status).json({ error: data });
            res.json({ success: true, model, ...data });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });

    router.get('/media/video-status', async (req, res) => {
        try {
            const key = resolveUserKey(req);
            if (!key) return res.status(400).json({ error: 'NanoGPT API key not found' });
            const { runId, model } = req.query || {};
            if (!runId) return res.status(400).json({ error: 'Missing runId' });

            const qs = new URLSearchParams({ runId: String(runId) });
            if (model) qs.set('model', String(model));
            const upstream = await fetch(`https://nano-gpt.com/api/generate-video/status?${qs.toString()}`, {
                headers: { 'x-api-key': key, Accept: 'application/json' },
                signal: AbortSignal.timeout(15000)
            });
            const data = await upstream.json();
            res.status(upstream.ok ? 200 : upstream.status).json(data);
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });
}
