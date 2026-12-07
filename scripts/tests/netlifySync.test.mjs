import assert from 'node:assert/strict';
import path from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import esbuild from 'esbuild';
import { createNetlifyGitHubSyncHandler } from '../../netlify/functions/github-sync.ts';
import { SlidingWindowRateLimiter } from '../../server/github/rateLimit.ts';
import { clearGitHubSyncCache } from '../../server/github/syncProfile.ts';

const originalFetch = globalThis.fetch;
const originalAllowedOrigins = process.env.ALLOWED_ORIGINS;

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
  globalThis.fetch = async (url) => {
    const target = String(url);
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
    if (target.includes('/events/public')) return jsonResponse([]);
    if (target.includes('/contributions')) return htmlResponse('<html>no calendar</html>');
    return jsonResponse({}, 404);
  };
}

beforeEach(() => {
  clearGitHubSyncCache();
  installUpstreamMock();
  delete process.env.ALLOWED_ORIGINS;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  clearGitHubSyncCache();
  if (originalAllowedOrigins === undefined) {
    delete process.env.ALLOWED_ORIGINS;
  } else {
    process.env.ALLOWED_ORIGINS = originalAllowedOrigins;
  }
});

describe('Netlify github-sync function', () => {
  it('bundles cleanly with esbuild (matching Netlify node_bundler = esbuild)', async () => {
    const result = await esbuild.build({
      entryPoints: [path.resolve(process.cwd(), 'netlify/functions/github-sync.ts')],
      bundle: true,
      platform: 'node',
      format: 'esm',
      target: 'node22',
      write: false,
      logLevel: 'silent',
    });
    assert.equal(result.errors.length, 0);
    assert.ok(result.outputFiles[0]?.text.length > 0);
  });

  it('handles query-param and path-based usernames, validates input, and emits CDN + security headers', async () => {
    const handler = createNetlifyGitHubSyncHandler(
      new SlidingWindowRateLimiter({ windowMs: 60_000, maxRequests: 10 })
    );

    const bad = await handler(
      new Request('https://gitdeck.netlify.app/.netlify/functions/github-sync?username=bad%20user!!')
    );
    assert.equal(bad.status, 400);
    assert.equal(bad.headers.get('cache-control'), 'no-store');
    assert.equal(bad.headers.get('x-content-type-options'), 'nosniff');

    const first = await handler(
      new Request('https://gitdeck.netlify.app/.netlify/functions/github-sync?username=octocat'),
      { ip: '198.51.100.5' }
    );
    assert.equal(first.status, 200);
    assert.equal(first.headers.get('x-cache'), 'MISS');
    assert.equal(
      first.headers.get('netlify-cdn-cache-control'),
      'public, s-maxage=300, stale-while-revalidate=60'
    );
    const body = await first.json();
    assert.equal(body.username, 'octocat');

    const second = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat'),
      { ip: '198.51.100.5' }
    );
    assert.equal(second.status, 200);
    assert.equal(second.headers.get('x-cache'), 'HIT');
  });

  it('enforces method checks and same-origin / ALLOWED_ORIGINS CORS policy', async () => {
    process.env.ALLOWED_ORIGINS = 'https://custom.example.com';
    const handler = createNetlifyGitHubSyncHandler(
      new SlidingWindowRateLimiter({ windowMs: 60_000, maxRequests: 10 })
    );

    const blocked = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat', {
        headers: { origin: 'https://evil.example.net' },
      })
    );
    assert.equal(blocked.status, 403);

    const preflight = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat', {
        method: 'OPTIONS',
        headers: { origin: 'https://custom.example.com' },
      })
    );
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('access-control-allow-origin'), 'https://custom.example.com');

    const post = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat', { method: 'POST' })
    );
    assert.equal(post.status, 405);
    assert.equal(post.headers.get('allow'), 'GET, OPTIONS');
  });

  it('ignores spoofed X-Forwarded-For headers and rate-limits strictly by Netlify client IP', async () => {
    const handler = createNetlifyGitHubSyncHandler(
      new SlidingWindowRateLimiter({ windowMs: 60_000, maxRequests: 2 })
    );

    const r1 = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat', {
        headers: {
          'x-nf-client-connection-ip': '203.0.113.9',
          'x-forwarded-for': '198.51.100.1',
        },
      })
    );
    assert.equal(r1.status, 200);

    const r2 = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat', {
        headers: {
          'x-nf-client-connection-ip': '203.0.113.9',
          'x-forwarded-for': '198.51.100.2',
        },
      })
    );
    assert.equal(r2.status, 200);

    // Spoofing a new X-Forwarded-For must NOT bypass Netlify IP rate limiting
    const r3 = await handler(
      new Request('https://gitdeck.netlify.app/api/github/octocat', {
        headers: {
          'x-nf-client-connection-ip': '203.0.113.9',
          'x-forwarded-for': '198.51.100.3',
        },
      })
    );
    assert.equal(r3.status, 429);
    assert.ok(Number(r3.headers.get('retry-after')) >= 1);
  });
});
