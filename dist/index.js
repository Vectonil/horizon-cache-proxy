"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const config_1 = require("./config");
const horizonRouter_1 = __importDefault(require("./horizonRouter"));
const adminRouter_1 = __importDefault(require("./adminRouter"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, express_rate_limit_1.default)({
    windowMs: 60000,
    max: config_1.config.rateLimit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "too many requests" },
}));
app.use("/", adminRouter_1.default);
app.use("/", horizonRouter_1.default);
app.listen(config_1.config.port, () => {
    console.log(`horizon-cache-proxy running on port ${config_1.config.port}`);
    console.log(`Proxying to: ${config_1.config.horizonUrl}`);
});
exports.default = app;
