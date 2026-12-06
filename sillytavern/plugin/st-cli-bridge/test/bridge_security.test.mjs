import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { atomicWriteFileSync, resolveInside, safeName } from '../lib/config.mjs';
import { registerMediaRoutes } from '../routes/media.mjs';

test('safeName rejects traversal, separators, empty strings, and Windows device names', () => {
    assert.equal(safeName('iron-and-blood'), 'iron-and-blood');
    for (const bad of ['', '   ', '..', '.', '../evil', 'a/b', 'a\\b', 'CON', 'nul.txt', 'COM1']) {
        assert.throws(() => safeName(bad), /Invalid identifier/);
    }
});

test('resolveInside allows nested paths and blocks directory escape', () => {
    const base = path.resolve(os.tmpdir(), 'nm-jail-test');
    const inside = resolveInside(base, 'story/ch01.md');
    assert.ok(inside.startsWith(base + path.sep));
    assert.throws(() => resolveInside(base, '../escape.txt'), /Path traversal blocked/);
});

test('atomicWriteFileSync writes UTF-8 without BOM', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'nm-atomic-'));
    try {
        const target = path.join(tmpDir, 'out.json');
        atomicWriteFileSync(target, JSON.stringify({ ok: true }), 'utf8');
        const buf = fs.readFileSync(target);
        assert.equal(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf, false);
        assert.deepEqual(JSON.parse(buf.toString('utf8')), { ok: true });
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
});

test('/media/web-lookup blocks loopback and non-http schemes against SSRF', async () => {
    const postRoutes = new Map();
    const mockRouter = {
        post(routePath, handler) {
            postRoutes.set(routePath, handler);
        },
        get() {}
    };
    registerMediaRoutes(mockRouter);
    const handler = postRoutes.get('/media/web-lookup');
    assert.ok(typeof handler === 'function');

    for (const blockedUrl of ['http://127.0.0.1:8005/', 'http://localhost:8317/v1', 'file:///etc/passwd']) {
        let statusCode = 200;
        let body = null;
        const mockRes = {
            status(code) {
                statusCode = code;
                return this;
            },
            json(payload) {
                body = payload;
                return this;
            }
        };
        await handler({ body: { url: blockedUrl } }, mockRes);
        assert.equal(statusCode, 500);
        assert.ok(body?.error, `Expected SSRF block error for ${blockedUrl}`);
    }
});
