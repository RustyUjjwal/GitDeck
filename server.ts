import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseTrustProxySetting } from './server/github/rateLimit.ts';
import { githubSyncRouter } from './server/github/syncRoute.ts';
import { applySecurityHeaders, createApiCorsMiddleware } from './server/middleware/security.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', parseTrustProxySetting(process.env.TRUST_PROXY));
  app.use(applySecurityHeaders);
  app.use(express.json({ limit: '4mb' }));

  app.use('/api', createApiCorsMiddleware(process.env.ALLOWED_ORIGINS));
  app.use('/api/github', githubSyncRouter);
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  const distPath = path.resolve(__dirname, 'dist');
  const indexHtmlPath = path.join(distPath, 'index.html');
  const hasDistBuild = fs.existsSync(indexHtmlPath);
  const useViteDev =
    process.env.NODE_ENV === 'development' ||
    (process.env.NODE_ENV !== 'production' && !hasDistBuild);

  if (useViteDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    if (!hasDistBuild) {
      console.error(
        `Missing production build at ${indexHtmlPath}. Run "npm run build" before starting in production.`
      );
      process.exit(1);
    }
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(indexHtmlPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GitDeck running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start GitDeck server:', err);
  process.exit(1);
});
