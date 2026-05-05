"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cache_1 = require("./cache");
const router = (0, express_1.Router)();
router.get("/cache/stats", (_req, res) => {
    res.json((0, cache_1.getStats)());
});
router.post("/cache/purge", (_req, res) => {
    (0, cache_1.flushCache)();
    res.json({ message: "cache purged" });
});
exports.default = router;
