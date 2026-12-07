export interface TtlCacheEntry<T> {
  value: T;
  expiresAt: number;
}

export interface TtlCacheOptions {
  ttlMs?: number;
  maxEntries?: number;
}

/**
 * Bounded in-memory TTL cache with in-flight request deduplication.
 * Prevents duplicate concurrent upstream requests for the same key and caps memory growth.
 */
export class InMemoryTtlCache<T> {
  ttlMs: number;
  maxEntries: number;
  store: Map<string, TtlCacheEntry<T>>;
  inFlight: Map<string, Promise<T>>;

  constructor(options: TtlCacheOptions = {}) {
    this.ttlMs = options.ttlMs ?? 5 * 60_000;
    this.maxEntries = options.maxEntries ?? 250;
    this.store = new Map();
    this.inFlight = new Map();
  }

  get(key: string, now: number = Date.now()): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt <= now) {
      this.store.delete(key);
      return undefined;
    }
    // Refresh insertion order for basic LRU eviction
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  set(key: string, value: T, now: number = Date.now()): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxEntries) {
      this.pruneExpired(now);
      while (this.store.size >= this.maxEntries) {
        const oldestKey = this.store.keys().next().value;
        if (oldestKey === undefined) break;
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, { value, expiresAt: now + this.ttlMs });
  }

  pruneExpired(now: number = Date.now()): void {
    for (const [k, entry] of this.store.entries()) {
      if (entry.expiresAt <= now) {
        this.store.delete(k);
      }
    }
  }

  async getOrFetch(
    key: string,
    fetcher: () => Promise<T>,
    shouldCache: (value: T) => boolean = () => true
  ): Promise<{ value: T; cached: boolean }> {
    const existing = this.get(key);
    if (existing !== undefined) {
      return { value: existing, cached: true };
    }

    const pending = this.inFlight.get(key);
    if (pending) {
      const value = await pending;
      return { value, cached: false };
    }

    const promise = fetcher()
      .then((value) => {
        if (shouldCache(value)) {
          this.set(key, value);
        }
        return value;
      })
      .finally(() => {
        this.inFlight.delete(key);
      });

    this.inFlight.set(key, promise);
    const value = await promise;
    return { value, cached: false };
  }

  clear(): void {
    this.store.clear();
    this.inFlight.clear();
  }
}
