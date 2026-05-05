import express from "express";
import rateLimit from "express-rate-limit";
import { config } from "./config";
import horizonRouter from "./horizonRouter";
import adminRouter from "./adminRouter";

const app = express();
app.use(express.json());

app.use(
  rateLimit({
    windowMs: 60_000,
    max: config.rateLimit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "too many requests" },
  })
);

app.use("/", adminRouter);
app.use("/", horizonRouter);

app.listen(config.port, () => {
  console.log(`horizon-cache-proxy running on port ${config.port}`);
  console.log(`Proxying to: ${config.horizonUrl}`);
});

export default app;
