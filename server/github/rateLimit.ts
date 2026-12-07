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

/**
 * Bounded per-client sliding-window rate limiter to protect upstream GitHub quota.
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

export function extractClientIp(
  forwardedForHeader: string | string[] | undefined,
  remoteAddress?: string
): string {
  const rawForwarded = Array.isArray(forwardedForHeader)
    ? forwardedForHeader[0]
    : forwardedForHeader;
  if (typeof rawForwarded === 'string' && rawForwarded.trim()) {
    const first = rawForwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return remoteAddress?.trim() || 'local';
}
