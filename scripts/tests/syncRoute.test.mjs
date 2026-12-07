import assert from 'node:assert/strict';
import http from 'node:http';
import { afterEach, beforeEach, describe, it } from 'node:test';
import express from 'express';
import { parseTrustProxySetting, SlidingWindowRateLimiter } from '../../server/github/rateLimit.ts';
import { clearGitHubSyncCache } from '../../server/github/syncProfile.ts';
import { createGitHubSyncRouter } from '../../server/github/syncRoute.ts';
import { applySecurityHeaders, createApiCorsMiddleware } from '../../server/middleware/security.ts';

const originalFetch = globalThis.fetch;

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html' },
  });
}

function installUpstreamMock() {
  globalThis.fetch = async (url, init) => {
    const target = String(url);
    if (target.startsWith('http://127.0.0.1:')) {
      return originalFetch(url, init);
    }
    if (target.endsWith('/users/octocat')) {
      return jsonResponse({
        login: 'octocat',
        name: 'The Octocat',
        bio: 'Building tools',
        location: 'San Francisco',
        company: '@github',
        blog: 'github.blog',
        avatar_url: '',
        followers: 42,
        public_repos: 10,
        created_at: '2020-01-01T00:00:00Z',
      });
    }
    if (target.includes('/repos')) {
      return jsonResponse([
        {
          name: 'gitdeck',
          description: 'SVG studio',
          stargazers_count: 15,
          language: 'TypeScript',
          fork: false,
          html_url: 'https://github.com/octocat/gitdeck',
          pushed_at: '2026-01-01T00:00:00Z',
          size: 120,
        },
      ]);
    }
    if (target.includes('/events/public')) {
      return jsonResponse([]);
    }
    if (target.includes('/contributions')) {
      return htmlResponse('<html>no calendar</html>');
    }
    return jsonResponse({}, 404);
  };
}

async function startTestServer({ trustProxy, maxRequests = 2 }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', parseTrustProxySetting(trustProxy));
  app.use(applySecurityHeaders);
  app.use('/api', createApiCorsMiddleware(''));
  app.use(
    '/api/github',
    createGitHubSyncRouter(new SlidingWindowRateLimiter({ windowMs: 60_000, maxRequests }))
  );

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  return {
    baseUrl,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

beforeEach(() => {
  clearGitHubSyncCache();
  installUpstreamMock();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  clearGitHubSyncCache();
});

describe('Express /api/github/:username route', () => {
  it('returns 400 for invalid usernames, caches 200 responses, and sets security headers', async () => {
    const srv = await startTestServer({ trustProxy: '', maxRequests: 10 });
    try {
      const bad = await originalFetch(`${srv.baseUrl}/api/github/bad%20user!!`);
      assert.equal(bad.status, 400);
      assert.equal(bad.headers.get('cache-control'), 'no-store');
      assert.equal(bad.headers.get('x-content-type-options'), 'nosniff');

      const first = await originalFetch(`${srv.baseUrl}/api/github/octocat`);
      assert.equal(first.status, 200);
      assert.equal(first.headers.get('x-cache'), 'MISS');
      assert.equal(first.headers.get('cache-control'), 'public, max-age=300');
      const payload = await first.json();
      assert.equal(payload.username, 'octocat');

      const second = await originalFetch(`${srv.baseUrl}/api/github/octocat`);
      assert.equal(second.status, 200);
      assert.equal(second.headers.get('x-cache'), 'HIT');
    } finally {
      await srv.close();
    }
  });

  it('ignores spoofed X-Forwarded-For headers when trust proxy is disabled (default)', async () => {
    const srv = await startTestServer({ trustProxy: '', maxRequests: 2 });
    try {
      const r1 = await originalFetch(`${srv.baseUrl}/api/github/octocat`, {
        headers: { 'X-Forwarded-For': '198.51.100.1' },
      });
      assert.equal(r1.status, 200);
      assert.equal(r1.headers.get('x-ratelimit-remaining'), '1');

      const r2 = await originalFetch(`${srv.baseUrl}/api/github/octocat`, {
        headers: { 'X-Forwarded-For': '198.51.100.2' },
      });
      assert.equal(r2.status, 200);
      assert.equal(r2.headers.get('x-ratelimit-remaining'), '0');

      // Rotating X-Forwarded-For must NOT bypass the per-IP rate limit
      const r3 = await originalFetch(`${srv.baseUrl}/api/github/octocat`, {
        headers: { 'X-Forwarded-For': '198.51.100.3' },
      });
      assert.equal(r3.status, 429);
      assert.equal(r3.headers.get('x-ratelimit-remaining'), '0');
      assert.ok(Number(r3.headers.get('retry-after')) >= 1);
      assert.equal(r3.headers.get('cache-control'), 'no-store');
    } finally {
      await srv.close();
    }
  });

  it('respects X-Forwarded-For client IPs only when TRUST_PROXY is explicitly configured', async () => {
    const srv = await startTestServer({ trustProxy: '1', maxRequests: 1 });
    try {
      const clientA = await originalFetch(`${srv.baseUrl}/api/github/octocat`, {
        headers: { 'X-Forwarded-For': '198.51.100.10' },
      });
      assert.equal(clientA.status, 200);

      const clientARepeat = await originalFetch(`${srv.baseUrl}/api/github/octocat`, {
        headers: { 'X-Forwarded-For': '198.51.100.10' },
      });
      assert.equal(clientARepeat.status, 429);

      const clientB = await originalFetch(`${srv.baseUrl}/api/github/octocat`, {
        headers: { 'X-Forwarded-For': '198.51.100.20' },
      });
      assert.equal(clientB.status, 200);
    } finally {
      await srv.close();
    }
  });
});
