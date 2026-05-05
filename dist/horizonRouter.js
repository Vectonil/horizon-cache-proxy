"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cache_1 = require("./cache");
const config_1 = require("./config");
const router = (0, express_1.Router)();
// In-flight request deduplication: key -> promise
const inflight = new Map();
router.get("*", async (req, res) => {
    const cacheKey = req.originalUrl;
    const cached = (0, cache_1.getCached)(cacheKey);
    if (cached) {
        res.setHeader("X-Cache", "HIT");
        return res.json(cached);
    }
    // Deduplicate concurrent requests for the same uncached key
    let fetchPromise = inflight.get(cacheKey);
    if (!fetchPromise) {
        fetchPromise = fetch(`${config_1.config.horizonUrl}${req.originalUrl}`)
            .then(async (upstream) => {
            if (!upstream.ok)
                throw Object.assign(new Error("upstream error"), { status: upstream.status, body: await upstream.json() });
            return upstream.json();
        })
            .finally(() => inflight.delete(cacheKey));
        inflight.set(cacheKey, fetchPromise);
    }
    try {
        const data = await fetchPromise;
        (0, cache_1.setCached)(cacheKey, data, (0, cache_1.getTTL)(req.path));
        res.setHeader("X-Cache", "MISS");
        return res.json(data);
    }
    catch (err) {
        (0, cache_1.recordError)();
        const stale = (0, cache_1.getStale)(cacheKey);
        if (stale) {
            res.setHeader("X-Cache", "STALE");
            return res.json(stale);
        }
        const status = err.status ?? 502;
        return res.status(status).json(err.body ?? { error: "upstream unavailable" });
    }
});
exports.default = router;
