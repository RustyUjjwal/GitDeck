import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applySecurityHeaders,
  createApiCorsMiddleware,
  isOriginAllowed,
  parseAllowedOrigins,
} from '../../server/middleware/security.ts';

function createMockRes() {
  const headers = new Map();
  let statusCode = 200;
  let body = null;
  let ended = false;
  return {
    headers,
    get statusCode() {
      return statusCode;
    },
    get body() {
      return body;
    },
    get ended() {
      return ended;
    },
    setHeader(name, value) {
      headers.set(name.toLowerCase(), value);
    },
    status(code) {
      statusCode = code;
      return this;
    },
    json(payload) {
      body = payload;
      ended = true;
      return this;
    },
    end() {
      ended = true;
      return this;
    },
  };
}

describe('server security middleware', () => {
  it('sets baseline security headers without blocking iframe embedding', () => {
    const res = createMockRes();
    let calledNext = false;
    applySecurityHeaders({}, res, () => {
      calledNext = true;
    });

    assert.equal(calledNext, true);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.ok(res.headers.get('permissions-policy'));
    assert.equal(res.headers.get('x-frame-options'), undefined);
  });

  it('parses valid HTTP/HTTPS allowed origins and ignores malformed entries', () => {
    const origins = parseAllowedOrigins('https://example.com/, http://localhost:3000, not-a-url, javascript:alert(1)');
    assert.deepEqual([...origins].sort(), ['http://localhost:3000', 'https://example.com']);
  });

  it('allows same-origin and explicitly allowlisted origins while blocking arbitrary cross-origin API requests', () => {
    const allowlist = parseAllowedOrigins('https://studio.example.com');
    assert.equal(isOriginAllowed(undefined, 'localhost:3000', allowlist), true);
    assert.equal(isOriginAllowed('http://localhost:3000', 'localhost:3000', allowlist), true);
    assert.equal(isOriginAllowed('https://studio.example.com', 'api.example.com', allowlist), true);
    assert.equal(isOriginAllowed('https://evil.example.net', 'localhost:3000', allowlist), false);

    const cors = createApiCorsMiddleware('https://studio.example.com');

    // Disallowed cross-origin -> 403
    const blockedRes = createMockRes();
    let nextCalled = false;
    cors(
      { method: 'GET', headers: { origin: 'https://evil.example.net', host: 'localhost:3000' } },
      blockedRes,
      () => {
        nextCalled = true;
      }
    );
    assert.equal(nextCalled, false);
    assert.equal(blockedRes.statusCode, 403);

    // Allowed preflight OPTIONS -> 204
    const preflightRes = createMockRes();
    cors(
      { method: 'OPTIONS', headers: { origin: 'https://studio.example.com', host: 'api.example.com' } },
      preflightRes,
      () => {
        nextCalled = true;
      }
    );
    assert.equal(preflightRes.statusCode, 204);
    assert.equal(preflightRes.headers.get('access-control-allow-origin'), 'https://studio.example.com');
  });

  it('ignores spoofed x-forwarded-host unless Express trust proxy is enabled', () => {
    const cors = createApiCorsMiddleware('');

    // trust proxy disabled -> spoofed x-forwarded-host matching evil origin must be rejected
    const untrustedRes = createMockRes();
    let untrustedNext = false;
    cors(
      {
        method: 'GET',
        app: { get: () => false },
        headers: {
          origin: 'https://evil.example.net',
          host: 'localhost:3000',
          'x-forwarded-host': 'evil.example.net',
        },
      },
      untrustedRes,
      () => {
        untrustedNext = true;
      }
    );
    assert.equal(untrustedNext, false);
    assert.equal(untrustedRes.statusCode, 403);

    // trust proxy enabled -> x-forwarded-host from trusted reverse proxy is honored
    const trustedRes = createMockRes();
    let trustedNext = false;
    cors(
      {
        method: 'GET',
        app: { get: () => 1 },
        headers: {
          origin: 'https://app.example.com',
          host: '127.0.0.1:3000',
          'x-forwarded-host': 'app.example.com',
        },
      },
      trustedRes,
      () => {
        trustedNext = true;
      }
    );
    assert.equal(trustedNext, true);
    assert.equal(trustedRes.headers.get('access-control-allow-origin'), 'https://app.example.com');
  });
});
