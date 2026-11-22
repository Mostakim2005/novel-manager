import express from 'express';
import { registerBridgeRoutes } from './routes/bridge.mjs';
import { registerNovelRoutes } from './routes/novel.mjs';

export const info = {
    id: 'st-cli-bridge',
    name: 'ST CLI Bridge & Novel Manager',
    description: 'Enables external CLI, coding agent control, and novel-manager multi-agent orchestration'
};

export async function init(router) {
    router.use(express.json({ limit: '5mb' }));
    registerBridgeRoutes(router, info);
    registerNovelRoutes(router);
    console.log('[st-cli-bridge] Loaded modular bridge & novel routes.');
}
