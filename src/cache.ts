import NodeCache from "node-cache";
import { config } from "./config";

const cache = new NodeCache({ stdTTL: config.defaultTTL, useClones: false });

export function getCached<T>(key: string): T | undefined {
  return cache.get<T>(key);
}

export function setCached<T>(key: string, value: T, ttl?: number): void {
  cache.set(key, value, ttl ?? config.defaultTTL);
}

export function getTTL(path: string): number {
  for (const [pattern, ttl] of Object.entries(config.ttlRules)) {
    if (path.startsWith(pattern)) return ttl;
  }
  return config.defaultTTL;
}
