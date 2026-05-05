# horizon-cache-proxy

A drop-in caching proxy for Stellar Horizon API calls with configurable per-route TTLs.

## Why

Horizon has rate limits and latency. This proxy sits in front of it, caches responses in-memory, and returns cached data with an `X-Cache: HIT/MISS` header — no changes needed in your dApp.

## Quick Start

```bash
cp .env.example .env
npm install
npm run build
npm start
```

Then point your app at `http://localhost:3000` instead of `https://horizon.stellar.org`.

## Docker

```bash
docker compose up
```

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Proxy listen port |
| `HORIZON_URL` | `https://horizon.stellar.org` | Upstream Horizon URL |
| `DEFAULT_TTL` | `10` | Fallback TTL in seconds |
| `TTL_LEDGERS` | `5` | TTL for `/ledgers` |
| `TTL_TRANSACTIONS` | `5` | TTL for `/transactions` |
| `TTL_ACCOUNTS` | `30` | TTL for `/accounts` |
| `TTL_ASSETS` | `60` | TTL for `/assets` |
| `TTL_ORDER_BOOK` | `3` | TTL for `/order_book` |
| `TTL_FEE_STATS` | `5` | TTL for `/fee_stats` |

## Response Headers

- `X-Cache: HIT` — served from cache
- `X-Cache: MISS` — fetched from Horizon and cached
