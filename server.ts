import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { isAllowedCorsOrigin, SERVER_CONFIG } from './backend/config/env.ts';
import { apiRouter } from './backend/routes/apiRouter.ts';
import { attachLiveWebSocketServer } from './backend/services/liveService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
const app = express();
const server = http.createServer(app);

// Configured CORS middleware for local dev, AI Studio previews, and Render/Cloud Run deployments
app.use((req, res, next) => {
const origin = req.headers.origin;
if (origin && isAllowedCorsOrigin(origin)) {
res.setHeader('Access-Control-Allow-Origin', origin);
res.setHeader('Vary', 'Origin');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}
if (req.method === 'OPTIONS') {
res.sendStatus(204);
return;
}
next();
});

app.use(express.json({ limit: '12mb' }));

// Lightweight request diagnostic logger (method, path, status, latency — never secrets/PII)
app.use('/api', (req, res, next) => {
const start = Date.now();
res.on('finish', () => {
const durationMs = Date.now() - start;
console.log([API] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms));
});
next();
});

app.use('/api', apiRouter);
attachLiveWebSocketServer(server);

if (process.env.NODE_ENV !== 'production') {
const { createServer: createViteServer } = await import('vite');
const vite = await createViteServer({
server: { middlewareMode: true },
appType: 'spa',
});
app.use(vite.middlewares);
} else {
const distDir = path.resolve(__dirname, 'dist');
app.use(express.static(distDir));
app.get('*', (_req, res) => {
res.sendFile(path.join(distDir, 'index.html'));
});
}

server.listen(SERVER_CONFIG.port, '0.0.0.0', () => {
console.log(Third Eye Assistive AI server running on http://0.0.0.0:${SERVER_CONFIG.port});
});
}

startServer().catch((err) => {
console.error('Failed to start server:', err);
process.exit(1);
});