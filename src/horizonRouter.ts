import { Router, Request, Response } from "express";
import { getCached, setCached, getTTL, getStale, recordError } from "./cache";
import { config } from "./config";

const router = Router();

// In-flight request deduplication: key -> promise
const inflight = new Map<string, Promise<object>>();

router.get("*", async (req: Request, res: Response) => {
  const cacheKey = req.originalUrl;

  const cached = getCached<object>(cacheKey);
  if (cached) {
    res.setHeader("X-Cache", "HIT");
    return res.json(cached);
  }

  // Deduplicate concurrent requests for the same uncached key
  let fetchPromise = inflight.get(cacheKey);
  if (!fetchPromise) {
    fetchPromise = fetch(`${config.horizonUrl}${req.originalUrl}`)
      .then(async (upstream) => {
        if (!upstream.ok) throw Object.assign(new Error("upstream error"), { status: upstream.status, body: await upstream.json() });
        return upstream.json() as Promise<object>;
      })
      .finally(() => inflight.delete(cacheKey));
    inflight.set(cacheKey, fetchPromise);
  }

  try {
    const data = await fetchPromise;
    setCached(cacheKey, data, getTTL(req.path));
    res.setHeader("X-Cache", "MISS");
    return res.json(data);
  } catch (err: any) {
    recordError();
    const stale = getStale<object>(cacheKey);
    if (stale) {
      res.setHeader("X-Cache", "STALE");
      return res.json(stale);
    }
    const status = err.status ?? 502;
    return res.status(status).json(err.body ?? { error: "upstream unavailable" });
  }
});

export default router;
