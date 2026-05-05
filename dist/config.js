"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
require("dotenv/config");
exports.config = {
    port: parseInt(process.env.PORT ?? "3000"),
    horizonUrl: process.env.HORIZON_URL ?? "https://horizon.stellar.org",
    defaultTTL: parseInt(process.env.DEFAULT_TTL ?? "10"),
    rateLimit: parseInt(process.env.RATE_LIMIT ?? "120"), // requests per minute
    ttlRules: {
        "/ledgers": parseInt(process.env.TTL_LEDGERS ?? "5"),
        "/transactions": parseInt(process.env.TTL_TRANSACTIONS ?? "5"),
        "/accounts": parseInt(process.env.TTL_ACCOUNTS ?? "30"),
        "/assets": parseInt(process.env.TTL_ASSETS ?? "60"),
        "/order_book": parseInt(process.env.TTL_ORDER_BOOK ?? "3"),
        "/fee_stats": parseInt(process.env.TTL_FEE_STATS ?? "5"),
    },
};
