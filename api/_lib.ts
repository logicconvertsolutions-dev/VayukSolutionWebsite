// Shared helpers for the API functions. Files starting with "_" are not deployed as endpoints.

const hits = new Map<string, number[]>();

// shortcut: in-memory and per server instance. Vercel reuses warm instances, so this stops one
// visitor hammering an endpoint, but not a spread-out attack. The Anthropic Console spend limit
// is the hard cap on AI cost.
export function rateLimited(key: string, limit: number, windowMs = 60 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const blocked = recent.length >= limit;
  if (!blocked) recent.push(now);
  if (hits.size > 10_000) hits.clear(); // keep memory bounded
  hits.set(key, recent);
  return blocked;
}

export const clientIp = (req: Request): string =>
  req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

export const error = (message: string, status: number) => Response.json({ error: message }, { status });
