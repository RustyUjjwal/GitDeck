export interface RateLimitDecision {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

export interface RateLimiterOptions {
  windowMs?: number;
  maxRequests?: number;
  maxTrackedKeys?: number;
}

export type TrustProxyValue = boolean | number | string;

/**
 * Parses Express's `trust proxy` configuration from the TRUST_PROXY env var.
 * Defaults to `false` so spoofed `X-Forwarded-For` headers are ignored unless
 * explicitly configured behind a trusted reverse proxy (e.g. `TRUST_PROXY=1`).
 */
export function parseTrustProxySetting(raw?: string): TrustProxyValue {
  const cleaned = (raw || '').trim();
  if (!cleaned) return false;

  const lower = cleaned.toLowerCase();
  if (lower === 'false' || lower === '0' || lower === 'off' || lower === 'no') {
    return false;
  }
  if (lower === 'true' || lower === 'on' || lower === 'yes') {
    return true;
  }
  if (/^-?\d+$/.test(cleaned)) {
    const hops = Number.parseInt(cleaned, 10);
    return hops > 0 ? hops : false;
  }
  return cleaned;
}

/**
 * Bounded per-client sliding-window rate limiter to protect upstream GitHub quota.
 * Note: In-memory per process; multi-instance deployments should enforce shared limits at the edge/proxy.
 */
export class SlidingWindowRateLimiter {
  windowMs: number;
  maxRequests: number;
  maxTrackedKeys: number;
  buckets: Map<string, number[]>;

  constructor(options: RateLimiterOptions = {}) {
    this.windowMs = options.windowMs ?? 60_000;
    this.maxRequests = options.maxRequests ?? 20;
    this.maxTrackedKeys = options.maxTrackedKeys ?? 1000;
    this.buckets = new Map();
  }

  check(key: string, now: number = Date.now()): RateLimitDecision {
    const normalizedKey = (key || 'unknown').slice(0, 128);
    const windowStart = now - this.windowMs;
    const existing = this.buckets.get(normalizedKey) ?? [];
    const recent = existing.filter((ts) => ts > windowStart);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0] ?? now;
      const resetAt = oldest + this.windowMs;
      const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
      this.buckets.set(normalizedKey, recent);
      return {
        allowed: false,
        limit: this.maxRequests,
        remaining: 0,
        resetAt,
        retryAfterSeconds,
      };
    }

    recent.push(now);
    if (!this.buckets.has(normalizedKey) && this.buckets.size >= this.maxTrackedKeys) {
      this.prune(now);
      if (this.buckets.size >= this.maxTrackedKeys) {
        const oldestKey = this.buckets.keys().next().value;
        if (oldestKey !== undefined) {
          this.buckets.delete(oldestKey);
        }
      }
    }
    this.buckets.delete(normalizedKey);
    this.buckets.set(normalizedKey, recent);

    const oldest = recent[0] ?? now;
    return {
      allowed: true,
      limit: this.maxRequests,
      remaining: Math.max(0, this.maxRequests - recent.length),
      resetAt: oldest + this.windowMs,
      retryAfterSeconds: 0,
    };
  }

  prune(now: number = Date.now()): void {
    const windowStart = now - this.windowMs;
    for (const [k, timestamps] of this.buckets.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        this.buckets.delete(k);
      } else {
        this.buckets.set(k, recent);
      }
    }
  }

  clear(): void {
    this.buckets.clear();
  }
}

/**
 * Resolves the normalized client IP from Express's `req.ip` (which only trusts
 * `X-Forwarded-For` when `app.set('trust proxy', ...)` is explicitly enabled)
 * with fallback to the raw socket address.
 */
export function resolveClientIp(reqIp?: string, remoteAddress?: string): string {
  const candidate = (reqIp || remoteAddress || '').trim();
  if (!candidate) return 'local';
  return candidate.replace(/^::ffff:/i, '');
}
