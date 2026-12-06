/**
 * Lightweight in-memory rate limiting and TTL caching helpers for public API routes.
 */

export interface LimiterResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

export function extractClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

export function createSlidingWindowLimiter(options: { maxRequests: number; windowMs: number }) {
  const { maxRequests, windowMs } = options;
  const buckets = new Map<string, number[]>();

  function pruneStale(now: number) {
    if (buckets.size <= 500) return;
    const cutoff = now - windowMs;
    for (const [k, timestamps] of buckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        buckets.delete(k);
      } else {
        buckets.set(k, fresh);
      }
    }
  }

  return {
    check(key: string, now = Date.now()): LimiterResult {
      const safeKey = key || 'unknown';
      const cutoff = now - windowMs;
      const existing = buckets.get(safeKey) || [];
      const active = existing.filter((ts) => ts > cutoff);

      if (active.length >= maxRequests) {
        buckets.set(safeKey, active);
        const oldest = active[0] ?? now;
        const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
        return { allowed: false, remaining: 0, retryAfterSec };
      }

      active.push(now);
      buckets.set(safeKey, active);
      pruneStale(now);
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - active.length),
        retryAfterSec: 0,
      };
    },
    reset() {
      buckets.clear();
    },
  };
}

export function createTtlCache<T>(options: { ttlMs: number; maxEntries: number }) {
  const { ttlMs, maxEntries } = options;
  const store = new Map<string, { value: T; expiresAt: number }>();

  return {
    get(key: string, now = Date.now()): T | undefined {
      const entry = store.get(key);
      if (!entry) return undefined;
      if (entry.expiresAt <= now) {
        store.delete(key);
        return undefined;
      }
      return entry.value;
    },
    set(key: string, value: T, now = Date.now()): void {
      if (store.has(key)) {
        store.delete(key);
      } else if (store.size >= maxEntries) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) {
          store.delete(oldestKey);
        }
      }
      store.set(key, { value, expiresAt: now + ttlMs });
    },
    clear(): void {
      store.clear();
    },
  };
}
