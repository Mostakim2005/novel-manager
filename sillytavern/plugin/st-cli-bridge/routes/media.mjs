import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { atomicWriteFileSync, getNanoGptKey, ST_ROOT } from '../lib/config.mjs';

const execFileAsync = promisify(execFile);
const PYTHON_EXE = process.env.PYTHON_EXE
    || (fs.existsSync('C:\\Users\\kazir\\AppData\\Local\\Python\\pythoncore-3.15-64\\python.exe')
        ? 'C:\\Users\\kazir\\AppData\\Local\\Python\\pythoncore-3.15-64\\python.exe'
        : 'python');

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
    atomicWriteFileSync(fullPath, buffer, null);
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

    // Free, stateless local web search & URL scraping (uses local Python httpx/bs4; zero paid API cost, never logged)
    router.post('/media/web-lookup', async (req, res) => {
        try {
            const { query = '', url = '', maxChars = 4500 } = req.body || {};
            const targetUrl = String(url || '').trim();
            const searchQuery = String(query || '').trim();
            if (!targetUrl && !searchQuery) {
                return res.status(400).json({ error: 'Provide either a URL to scrape or a search query.' });
            }

            const pyScript = `
import ipaddress, json, re, socket, sys, urllib.parse
import httpx
from bs4 import BeautifulSoup

mode = sys.argv[1]
arg = sys.argv[2]
limit = int(sys.argv[3])
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"}

def validate_public_url(raw_url: str) -> str:
    parsed = urllib.parse.urlparse(raw_url)
    if parsed.scheme.lower() not in ("http", "https") or not parsed.hostname:
        raise ValueError("Only http:// and https:// URLs with a valid host are allowed.")
    host = parsed.hostname.strip().lower()
    if host in ("localhost", "localhost.localdomain") or host.endswith(".local") or host.endswith(".internal"):
        raise ValueError(f"Blocked internal/local hostname: {host}")
    try:
        addr_infos = socket.getaddrinfo(host, parsed.port or (443 if parsed.scheme == "https" else 80), type=socket.SOCK_STREAM)
    except socket.gaierror as exc:
        raise ValueError(f"DNS resolution failed for {host}: {exc}") from exc
    if not addr_infos:
        raise ValueError(f"No IP addresses resolved for {host}")
    for info in addr_infos:
        ip_str = info[4][0].split("%")[0]
        ip_obj = ipaddress.ip_address(ip_str)
        if not ip_obj.is_global or ip_obj.is_loopback or ip_obj.is_private or ip_obj.is_link_local or ip_obj.is_multicast or ip_obj.is_reserved or ip_obj.is_unspecified:
            raise ValueError(f"Blocked non-public IP address for {host}: {ip_str}")
    return raw_url

with httpx.Client(follow_redirects=False, timeout=15.0, headers=headers) as client:
    if mode == "url":
        current_url = validate_public_url(arg)
        r = None
        for _ in range(5):
            r = client.get(current_url)
            if r.is_redirect and r.headers.get("location"):
                next_url = urllib.parse.urljoin(str(r.url), r.headers["location"])
                current_url = validate_public_url(next_url)
                continue
            break
        if r is None or r.is_redirect:
            raise ValueError("Too many redirects while fetching URL.")
        r.raise_for_status()
        soup = BeautifulSoup(r.text, "html.parser")
        for tag in soup(["script", "style", "nav", "footer", "header", "noscript", "aside"]):
            tag.decompose()
        title = soup.title.get_text(" ", strip=True) if soup.title else current_url
        text = re.sub(r"\\s+", " ", soup.get_text(" ", strip=True)).strip()
        print(json.dumps({"title": title, "content": text[:limit]}, ensure_ascii=False))
    else:
        q = urllib.parse.quote_plus(arg)
        r = client.get(f"https://html.duckduckgo.com/html/?q={q}")
        r.raise_for_status()
        soup = BeautifulSoup(r.text, "html.parser")
        results = []
        for res_el in soup.select(".result")[:6]:
            a = res_el.select_one(".result__a")
            sn = res_el.select_one(".result__snippet")
            if a:
                results.append({
                    "title": a.get_text(" ", strip=True),
                    "url": a.get("href", ""),
                    "snippet": sn.get_text(" ", strip=True) if sn else ""
                })
        print(json.dumps({"results": results}, ensure_ascii=False))
`;
            const mode = targetUrl ? 'url' : 'search';
            const arg = targetUrl || searchQuery;
            const capped = Math.max(500, Math.min(8000, Number(maxChars) || 4500));
            const { stdout } = await execFileAsync(PYTHON_EXE, ['-c', pyScript, mode, arg, String(capped)], {
                timeout: 20000
            });
            res.json({ success: true, mode, ...JSON.parse(stdout || '{}') });
        } catch (e) {
            res.status(500).json({ error: String(e.message || e) });
        }
    });
}
