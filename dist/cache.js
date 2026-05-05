"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTTL = exports.flushCache = exports.getStats = exports.recordError = exports.getStale = exports.setCached = exports.getCached = void 0;
const node_cache_1 = __importDefault(require("node-cache"));
const config_1 = require("./config");
const cache = new node_cache_1.default({ stdTTL: config_1.config.defaultTTL, useClones: false });
// Stale store: no TTL expiry — holds last known good responses
const staleCache = new node_cache_1.default({ stdTTL: 0, useClones: false });
const stats = { hits: 0, misses: 0, staleHits: 0, errors: 0 };
function getCached(key) {
    const val = cache.get(key);
    if (val !== undefined) {
        stats.hits++;
        return val;
    }
    stats.misses++;
    return undefined;
}
exports.getCached = getCached;
function setCached(key, value, ttl) {
    cache.set(key, value, ttl ?? config_1.config.defaultTTL);
    staleCache.set(key, value); // always update stale store
}
exports.setCached = setCached;
function getStale(key) {
    const val = staleCache.get(key);
    if (val !== undefined)
        stats.staleHits++;
    return val;
}
exports.getStale = getStale;
function recordError() { stats.errors++; }
exports.recordError = recordError;
function getStats() {
    return {
        ...stats,
        keys: cache.keys().length,
        hitRate: stats.hits + stats.misses > 0
            ? ((stats.hits / (stats.hits + stats.misses)) * 100).toFixed(1) + "%"
            : "N/A",
    };
}
exports.getStats = getStats;
function flushCache() {
    cache.flushAll();
}
exports.flushCache = flushCache;
function getTTL(path) {
    for (const [pattern, ttl] of Object.entries(config_1.config.ttlRules)) {
        if (path.startsWith(pattern))
            return ttl;
    }
    return config_1.config.defaultTTL;
}
exports.getTTL = getTTL;
