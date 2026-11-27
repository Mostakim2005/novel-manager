import express from 'express';
import { registerBridgeRoutes } from './routes/bridge.mjs';
import { registerNovelRoutes } from './routes/novel.mjs';
import { registerMediaRoutes } from './routes/media.mjs';

export const info = {
    id: 'st-cli-bridge',
    name: 'ST CLI Bridge & Novel Manager',
    description: 'Enables external CLI, coding agent control, novel-manager orchestration, and stateless NanoGPT media proxy'
};

export async function init(router) {
    router.use(express.json({ limit: '15mb' }));
    registerBridgeRoutes(router, info);
    registerNovelRoutes(router);
    registerMediaRoutes(router);
    console.log('[st-cli-bridge] Loaded bridge, novel, and stateless media routes.');
}
