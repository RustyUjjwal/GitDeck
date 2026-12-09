import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { InMemoryTtlCache } from '../../server/github/cache.ts';
import {
  parseTrustProxySetting,
  resolveClientIp,
  SlidingWindowRateLimiter,
} from '../../server/github/rateLimit.ts';
import { clearGitHubSyncCache, fetchSyncedGitHubProfile } from '../../server/github/syncProfile.ts';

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

const SAMPLE_USER = {
  login: 'octocat',
  name: 'The Octocat',
  bio: 'Building tools',
  location: 'San Francisco',
  company: '@github',
  blog: 'github.blog',
  avatar_url: '',
  followers: 100,
  public_repos: 12,
  created_at: '2020-01-01T00:00:00Z',
};

const SAMPLE_REPOS = [
  {
    name: 'gitdeck',
    description: 'SVG README studio',
    stargazers_count: 50,
    language: 'TypeScript',
    fork: false,
    html_url: 'https://github.com/octocat/gitdeck',
    pushed_at: '2026-01-01T00:00:00Z',
    size: 400,
  },
];

beforeEach(() => {
  clearGitHubSyncCache();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  clearGitHubSyncCache();
});

describe('fetchSyncedGitHubProfile', () => {
  it('rejects invalid GitHub usernames with 400', async () => {
    const res = await fetchSyncedGitHubProfile('bad user!!');
    assert.equal(res.status, 400);
  });

  it('distinguishes genuine rate-limit 403 (maps to 429) from non-rate-limit 403', async () => {
    const futureReset = String(Math.floor(Date.now() / 1000) + 180);
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target.includes('/users/octocat') && !target.includes('/repos') && !target.includes('/events')) {
        return jsonResponse(
          { message: 'API rate limit exceeded' },
          403,
          { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': futureReset }
        );
      }
      return jsonResponse([], 200);
    };

    const rateLimited = await fetchSyncedGitHubProfile('octocat', '', { bypassCache: true });
    assert.equal(rateLimited.status, 429);
    assert.ok(String(rateLimited.body.error).includes('rate limit'));
    assert.ok(typeof rateLimited.retryAfterSeconds === 'number' && rateLimited.retryAfterSeconds > 0);

    // Non-rate-limit 403 (e.g. forbidden/SSO) must NOT be misreported as a rate limit
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target.includes('/users/octocat') && !target.includes('/repos') && !target.includes('/events')) {
        return jsonResponse(
          { message: 'Resource not accessible by integration' },
          403,
          { 'x-ratelimit-remaining': '58' }
        );
      }
      return jsonResponse([], 200);
    };

    const forbidden = await fetchSyncedGitHubProfile('octocat', '', { bypassCache: true });
    assert.equal(forbidden.status, 403);
    assert.ok(!String(forbidden.body.error).toLowerCase().includes('rate limit'));
  });

  it('rolls back an expired 401 token to public unauthenticated requests', async () => {
    let sawUnauthCall = false;
    globalThis.fetch = async (url, init) => {
      const auth = init?.headers && typeof init.headers === 'object' ? init.headers.Authorization : undefined;
      const target = String(url);
      if (auth) {
        return jsonResponse({ message: 'Bad credentials' }, 401);
      }
      sawUnauthCall = true;
      if (target.endsWith('/users/octocat')) return jsonResponse(SAMPLE_USER);
      if (target.includes('/repos')) return jsonResponse(SAMPLE_REPOS);
      if (target.includes('/events/public')) return jsonResponse([]);
      if (target.includes('/contributions')) return htmlResponse('<html>no calendar</html>');
      return jsonResponse({}, 404);
    };

    const res = await fetchSyncedGitHubProfile('octocat', 'ghp_expired_token', { bypassCache: true });
    assert.equal(res.status, 200);
    assert.equal(sawUnauthCall, true);
    assert.equal(res.body.username, 'octocat');
  });

  it('uses official GraphQL API first when a token is provided and skips HTML scraping', async () => {
    let scrapedHtml = false;
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target === 'https://api.github.com/graphql') {
        return jsonResponse({
          data: {
            user: {
              pullRequests: { totalCount: 42 },
              contributionsCollection: {
                contributionCalendar: {
                  totalContributions: 310,
                  weeks: [
                    {
                      contributionDays: [
                        { date: '2026-01-01', contributionCount: 4 },
                        { date: '2026-01-02', contributionCount: 6 },
                      ],
                    },
                  ],
                },
              },
            },
          },
        });
      }
      if (target.includes('/contributions')) {
        scrapedHtml = true;
        return htmlResponse('');
      }
      if (target.endsWith('/users/octocat')) return jsonResponse(SAMPLE_USER);
      if (target.includes('/repos')) return jsonResponse(SAMPLE_REPOS);
      if (target.includes('/events/public')) return jsonResponse([]);
      return jsonResponse({}, 404);
    };

    const res = await fetchSyncedGitHubProfile('octocat', 'ghp_valid_token', { bypassCache: true });
    assert.equal(res.status, 200);
    assert.equal(scrapedHtml, false);
    assert.equal(res.body.contributionsAvailable, true);
    assert.equal(res.body.contributionsSource, 'graphql');
    assert.equal(res.body.pullRequests, 42);
    assert.equal(res.body.contributions.totalContributions, 310);
    assert.equal(res.body.contributions.currentStreak, 2);
  });

  it('returns unavailable flag with zeroed metrics and no invented commits/PRs when contributions fail', async () => {
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target.endsWith('/users/octocat')) return jsonResponse(SAMPLE_USER);
      if (target.includes('/repos')) return jsonResponse(SAMPLE_REPOS);
      if (target.includes('/events/public')) return jsonResponse([]);
      if (target.includes('/contributions')) return htmlResponse('<html>changed markup</html>', 200);
      return jsonResponse({}, 404);
    };

    const res = await fetchSyncedGitHubProfile('octocat', '', { bypassCache: true });
    assert.equal(res.status, 200);
    assert.equal(res.body.contributionsAvailable, false);
    assert.equal(res.body.contributionsSource, 'unavailable');
    assert.equal(res.body.contributions.totalContributions, 0);
    assert.equal(res.body.contributions.longestStreak, 0);
    assert.ok(res.body.contributions.weeklyBars.every((v) => v === 0));
    // Must not fabricate fake commit messages or PR percentages
    assert.deepEqual(res.body.recentCommits, []);
    assert.equal(res.body.pullRequests, 0);
  });

  it('caches successful responses and deduplicates concurrent in-flight requests', async () => {
    let userFetchCount = 0;
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target.endsWith('/users/octocat')) {
        userFetchCount += 1;
        await new Promise((r) => setTimeout(r, 15));
        return jsonResponse(SAMPLE_USER);
      }
      if (target.includes('/repos')) return jsonResponse(SAMPLE_REPOS);
      if (target.includes('/events/public')) return jsonResponse([]);
      if (target.includes('/contributions')) return htmlResponse('<html></html>');
      return jsonResponse({}, 404);
    };

    const [r1, r2] = await Promise.all([
      fetchSyncedGitHubProfile('octocat'),
      fetchSyncedGitHubProfile('OctoCat'),
    ]);
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(userFetchCount, 1, 'Concurrent calls for same user should share one upstream fetch');

    const r3 = await fetchSyncedGitHubProfile('octocat');
    assert.equal(r3.status, 200);
    assert.equal(r3.cached, true);
    assert.equal(userFetchCount, 1, 'Subsequent call within TTL should hit in-memory cache');
  });

  it('prioritizes GraphQL pinned repositories when includePinnedRepos is enabled', async () => {
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target === 'https://api.github.com/graphql') {
        return jsonResponse({
          data: {
            user: {
              followers: { totalCount: 105 },
              pullRequests: { totalCount: 19 },
              contributionsCollection: {
                contributionCalendar: {
                  totalContributions: 12,
                  weeks: [
                    {
                      contributionDays: [{ date: '2026-01-01', contributionCount: 12 }],
                    },
                  ],
                },
              },
              pinnedItems: {
                nodes: [
                  {
                    name: 'pinned-showcase',
                    description: 'Pinned repo',
                    stargazerCount: 9,
                    url: 'https://github.com/octocat/pinned-showcase',
                    primaryLanguage: { name: 'Rust', color: '#dea584' },
                  },
                ],
              },
            },
          },
        });
      }
      if (target.endsWith('/users/octocat')) return jsonResponse(SAMPLE_USER);
      if (target.includes('/repos')) return jsonResponse(SAMPLE_REPOS);
      if (target.includes('/events/public')) return jsonResponse([]);
      return jsonResponse({}, 404);
    };

    const res = await fetchSyncedGitHubProfile('octocat', 'ghp_valid_token', {
      bypassCache: true,
      includePinnedRepos: true,
      fetchAvatar: false,
    });
    assert.equal(res.status, 200);
    assert.equal(res.body.tracks[0].name, 'pinned-showcase');
    assert.equal(res.body.tracks[1].name, 'gitdeck');
    assert.equal(res.body.followers, 105);
    assert.equal(res.meta?.repoStars['pinned-showcase'], 9);
    assert.equal(res.meta?.repoStars.gitdeck, 50);
  });

  it('extracts public profile fields including bio, name, location, status/role, website, email, twitter, and linkedin', async () => {
    globalThis.fetch = async (url) => {
      const target = String(url);
      if (target === 'https://api.github.com/graphql') {
        return jsonResponse({
          data: {
            user: {
              status: { message: 'Shipping GitDeck v2' },
              socialAccounts: {
                nodes: [
                  { provider: 'LINKEDIN', url: 'https://www.linkedin.com/in/octocat' },
                  { provider: 'TWITTER', url: 'https://x.com/octocat_gql' },
                ],
              },
              followers: { totalCount: 120 },
              pullRequests: { totalCount: 15 },
              contributionsCollection: {
                contributionCalendar: {
                  totalContributions: 50,
                  weeks: [{ contributionDays: [{ date: '2026-01-01', contributionCount: 50 }] }],
                },
              },
            },
          },
        });
      }
      if (target.endsWith('/users/octocat')) {
        return jsonResponse({
          ...SAMPLE_USER,
          company: null,
          twitter_username: 'octocat',
          email: 'octocat@github.com',
        });
      }
      if (target.includes('/repos')) return jsonResponse(SAMPLE_REPOS);
      if (target.includes('/events/public')) return jsonResponse([]);
      return jsonResponse({}, 404);
    };

    const res = await fetchSyncedGitHubProfile('octocat', 'ghp_valid_token', {
      bypassCache: true,
      fetchAvatar: false,
    });
    assert.equal(res.status, 200);
    assert.equal(res.body.displayName, 'The Octocat');
    assert.equal(res.body.bio, 'Building tools');
    assert.equal(res.body.location, 'San Francisco');
    assert.equal(res.body.role, 'Shipping GitDeck v2');
    assert.equal(res.body.website, 'https://github.blog');
    assert.equal(res.body.twitter, '@octocat');
    assert.equal(res.body.linkedin, 'https://www.linkedin.com/in/octocat');
    assert.equal(res.body.email, 'octocat@github.com');
    assert.deepEqual(res.meta?.publicProfile, {
      displayName: 'The Octocat',
      bio: 'Building tools',
      location: 'San Francisco',
      role: 'Shipping GitDeck v2',
      website: 'https://github.blog',
      twitter: '@octocat',
      linkedin: 'https://www.linkedin.com/in/octocat',
      email: 'octocat@github.com',
    });
  });

  it('returns HTTP 504 with a clear message when upstream GitHub requests time out', async () => {
    globalThis.fetch = async () => {
      const err = new Error('The operation was aborted due to timeout');
      err.name = 'TimeoutError';
      throw err;
    };

    const res = await fetchSyncedGitHubProfile('octocat', '', { bypassCache: true });
    assert.equal(res.status, 504);
    assert.ok(String(res.body.error).toLowerCase().includes('timed out'));
  });
});

describe('InMemoryTtlCache & SlidingWindowRateLimiter', () => {
  it('evicts expired entries and bounds cache size', () => {
    const cache = new InMemoryTtlCache({ ttlMs: 1000, maxEntries: 2 });
    cache.set('a', 1, 100);
    cache.set('b', 2, 100);
    cache.set('c', 3, 100);
    assert.equal(cache.get('a', 200), undefined);
    assert.equal(cache.get('b', 200), 2);
    assert.equal(cache.get('c', 200), 3);
    assert.equal(cache.get('b', 1500), undefined);
  });

  it('parses TRUST_PROXY safely, normalizes client IPs, and enforces sliding-window rate limits', () => {
    assert.equal(parseTrustProxySetting(undefined), false);
    assert.equal(parseTrustProxySetting(''), false);
    assert.equal(parseTrustProxySetting('false'), false);
    assert.equal(parseTrustProxySetting('0'), false);
    assert.equal(parseTrustProxySetting('1'), 1);
    assert.equal(parseTrustProxySetting('2'), 2);
    assert.equal(parseTrustProxySetting('true'), true);
    assert.equal(parseTrustProxySetting('loopback'), 'loopback');

    assert.equal(resolveClientIp('::ffff:203.0.113.5', '127.0.0.1'), '203.0.113.5');
    assert.equal(resolveClientIp(undefined, '::ffff:127.0.0.1'), '127.0.0.1');
    assert.equal(resolveClientIp('', ''), 'local');

    const limiter = new SlidingWindowRateLimiter({ windowMs: 10_000, maxRequests: 2 });
    const d1 = limiter.check('1.2.3.4', 1000);
    const d2 = limiter.check('1.2.3.4', 2000);
    const d3 = limiter.check('1.2.3.4', 3000);
    const d4 = limiter.check('1.2.3.4', 12_000);

    assert.equal(d1.allowed, true);
    assert.equal(d1.remaining, 1);
    assert.equal(d2.allowed, true);
    assert.equal(d2.remaining, 0);
    assert.equal(d3.allowed, false);
    assert.equal(d3.retryAfterSeconds, 8);
    assert.equal(d4.allowed, true);
  });
});
