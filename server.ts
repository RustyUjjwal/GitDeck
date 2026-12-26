import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadLocalEnv, resolveServerOptions } from './server/env.ts';
import { parseTrustProxySetting } from './server/github/rateLimit.ts';
import { githubSyncRouter } from './server/github/syncRoute.ts';
import { applySecurityHeaders, createApiCorsMiddleware } from './server/middleware/security.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const loadedEnvFiles = loadLocalEnv(__dirname);

  const distPath = path.resolve(__dirname, 'dist');
  const indexHtmlPath = path.join(distPath, 'index.html');
  const hasDistBuild = fs.existsSync(indexHtmlPath);
  const { port, host, useViteDev } = resolveServerOptions(
    process.argv.slice(2),
    process.env,
    hasDistBuild
  );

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

  const server = app.listen(port, host, () => {
    const modeLabel = useViteDev ? 'development' : 'production';
    const localUrl = `http://localhost:${port}`;
    console.log(`GitDeck (${modeLabel}) running at ${localUrl}`);
    if (host === '0.0.0.0') {
      console.log(`  Listening on http://${host}:${port}`);
    }
    if (loadedEnvFiles.length > 0) {
      console.log(`  Loaded env: ${loadedEnvFiles.join(', ')}`);
    }
    console.log(
      `  GitHub sync: ${process.env.GITHUB_TOKEN?.trim() ? 'token configured (5,000 req/hr + GraphQL)' : 'public API (no token required)'}`
    );
  });

  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(
        `Port ${port} is already in use. Stop the other process or run with PORT=${port + 1}.`
      );
    } else {
      console.error('Failed to start GitDeck server:', err);
    }
    process.exit(1);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 3000).unref();
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start GitDeck server:', err);
  process.exit(1);
});
