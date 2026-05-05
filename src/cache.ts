import NodeCache from "node-cache";
import { config } from "./config";

const cache = new NodeCache({ stdTTL: config.defaultTTL, useClones: false });
// Stale store: no TTL expiry — holds last known good responses
const staleCache = new NodeCache({ stdTTL: 0, useClones: false });

const stats = { hits: 0, misses: 0, staleHits: 0, errors: 0 };

export function getCached<T>(key: string): T | undefined {
  const val = cache.get<T>(key);
  if (val !== undefined) { stats.hits++; return val; }
  stats.misses++;
  return undefined;
}

export function setCached<T>(key: string, value: T, ttl?: number): void {
  cache.set(key, value, ttl ?? config.defaultTTL);
  staleCache.set(key, value); // always update stale store
}

export function getStale<T>(key: string): T | undefined {
  const val = staleCache.get<T>(key);
  if (val !== undefined) stats.staleHits++;
  return val;
}

export function recordError(): void { stats.errors++; }

export function getStats() {
  return {
    ...stats,
    keys: cache.keys().length,
    hitRate: stats.hits + stats.misses > 0
      ? ((stats.hits / (stats.hits + stats.misses)) * 100).toFixed(1) + "%"
      : "N/A",
  };
}

export function flushCache(): void {
  cache.flushAll();
}

export function getTTL(path: string): number {
  for (const [pattern, ttl] of Object.entries(config.ttlRules)) {
    if (path.startsWith(pattern)) return ttl;
  }
  return config.defaultTTL;
}
