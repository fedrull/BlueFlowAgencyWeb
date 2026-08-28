const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

/**
 * Best-effort in-memory rate limiter, keyed by a caller-supplied string
 * (typically the request IP). This lives in the server process's memory,
 * so on serverless platforms running multiple concurrent instances it
 * isn't a hard global guarantee — but it stops naive rapid-fire spam from
 * a single source without needing a database or external service, which
 * is the goal here.
 */
export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);

  // Prevent unbounded memory growth if many distinct IPs hit the route.
  if (hits.size > 5000) {
    const oldestKey = hits.keys().next().value;
    if (oldestKey) hits.delete(oldestKey);
  }

  return recent.length > MAX_REQUESTS;
}
