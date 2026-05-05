import express from "express";
import { config } from "./config";
import horizonRouter from "./horizonRouter";

const app = express();

app.use(express.json());
app.use("/", horizonRouter);

app.listen(config.port, () => {
  console.log(`horizon-cache-proxy running on port ${config.port}`);
  console.log(`Proxying to: ${config.horizonUrl}`);
});
