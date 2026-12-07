import { Router } from 'express';
import { resolveClientIp, SlidingWindowRateLimiter } from './rateLimit.ts';
import { fetchSyncedGitHubProfile } from './syncProfile.ts';

export const githubSyncRateLimiter = new SlidingWindowRateLimiter({
  windowMs: 60_000,
  maxRequests: 20,
  maxTrackedKeys: 1000,
});

export function createGitHubSyncRouter(
  limiter: SlidingWindowRateLimiter = githubSyncRateLimiter
): Router {
  const router = Router();

  router.get('/:username', async (req, res) => {
    const clientIp = resolveClientIp(req.ip, req.socket?.remoteAddress);
    const decision = limiter.check(clientIp);

    res.setHeader('X-RateLimit-Limit', String(decision.limit));
    res.setHeader('X-RateLimit-Remaining', String(decision.remaining));
    res.setHeader('X-RateLimit-Reset', String(Math.ceil(decision.resetAt / 1000)));

    if (!decision.allowed) {
      res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      res.setHeader('Cache-Control', 'no-store');
      res.status(429).json({
        error: `Too many sync requests. Please wait ${decision.retryAfterSeconds}s and try again.`,
      });
      return;
    }

    const result = await fetchSyncedGitHubProfile(
      req.params.username || '',
      process.env.GITHUB_TOKEN
    );

    if (result.retryAfterSeconds) {
      res.setHeader('Retry-After', String(result.retryAfterSeconds));
    }
    res.setHeader('X-Cache', result.cached ? 'HIT' : 'MISS');
    res.setHeader('Cache-Control', result.status === 200 ? 'public, max-age=300' : 'no-store');
    res.status(result.status).json(result.body);
  });

  return router;
}

export const githubSyncRouter = createGitHubSyncRouter(githubSyncRateLimiter);
