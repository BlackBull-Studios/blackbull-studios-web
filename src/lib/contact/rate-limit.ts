/**
 * Minimal sliding-window rate limiter kept in memory. It protects a single instance;
 * in a multi-instance or serverless production setup back it with a shared store
 * (e.g. Redis/Upstash) or an edge firewall rule.
 */
export interface RateLimiter {
  check(key: string, now?: number): { allowed: boolean; retryAfterMs: number };
  reset(): void;
}

export function createRateLimiter(options: {
  max: number;
  windowMs: number;
  maxKeys?: number;
}): RateLimiter {
  const hits = new Map<string, number[]>();
  const maxKeys = options.maxKeys ?? 10_000;

  return {
    check(key, now = Date.now()) {
      const windowStart = now - options.windowMs;
      const recent = (hits.get(key) ?? []).filter((t) => t > windowStart);

      if (recent.length >= options.max) {
        hits.set(key, recent);
        return { allowed: false, retryAfterMs: recent[0]! + options.windowMs - now };
      }

      recent.push(now);
      hits.delete(key);
      hits.set(key, recent);
      // Evict the oldest keys to bound memory usage.
      while (hits.size > maxKeys) {
        const oldest = hits.keys().next().value as string;
        hits.delete(oldest);
      }
      return { allowed: true, retryAfterMs: 0 };
    },
    reset() {
      hits.clear();
    },
  };
}

export function clientKeyFromHeaders(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "anonymous";
}
