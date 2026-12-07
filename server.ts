import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { githubSyncRouter } from './server/github/syncRoute.ts';
import { applySecurityHeaders, createApiCorsMiddleware } from './server/middleware/security.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(applySecurityHeaders);
  app.use(express.json({ limit: '4mb' }));

  app.use('/api', createApiCorsMiddleware(process.env.ALLOWED_ORIGINS));
  app.use('/api/github', githubSyncRouter);
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GitDeck running on http://localhost:${PORT}`);
  });
}

startServer();
