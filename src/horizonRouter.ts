import { Router, Request, Response } from "express";
import { getCached, setCached, getTTL } from "./cache";
import { config } from "./config";

const router = Router();

router.get("*", async (req: Request, res: Response) => {
  const cacheKey = req.originalUrl;
  const cached = getCached<object>(cacheKey);

  if (cached) {
    res.setHeader("X-Cache", "HIT");
    return res.json(cached);
  }

  const upstreamUrl = `${config.horizonUrl}${req.originalUrl}`;
  const upstream = await fetch(upstreamUrl);

  if (!upstream.ok) {
    return res.status(upstream.status).json(await upstream.json());
  }

  const data = await upstream.json();
  setCached(cacheKey, data, getTTL(req.path));

  res.setHeader("X-Cache", "MISS");
  return res.json(data);
});

export default router;
