import { Router, Request, Response } from "express";
import { getStats, flushCache } from "./cache";

const router = Router();

router.get("/cache/stats", (_req: Request, res: Response) => {
  res.json(getStats());
});

router.post("/cache/purge", (_req: Request, res: Response) => {
  flushCache();
  res.json({ message: "cache purged" });
});

export default router;
