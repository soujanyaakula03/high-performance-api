# High Performance API

A backend-focused API project designed to show practical performance patterns: efficient pagination, targeted filtering, caching, and basic load-test analysis.

## Why this project matters

- Aligns with backend roles that expect performance-aware API design
- Shows awareness of throughput, latency, and cache strategy
- Gives a concrete artifact for discussing scaling decisions beyond CRUD

## What is implemented

- Product listing endpoint over a large generated dataset
- Pagination support for controlled payload sizes
- Category filtering to reduce over-fetching
- Redis-compatible cache layer with in-memory fallback
- `k6` load test script for repeatable traffic simulation

## Tech stack

- Node.js
- TypeScript
- Express
- Redis via `ioredis`
- `k6` for load testing

## Example endpoint

```text
GET /products?page=1&limit=50&category=books
```

## Performance-focused talking points

- Cache key design for filtered and paginated responses
- Avoiding unnecessarily large payloads
- Reducing database or compute pressure through short-lived caching
- Measuring API behavior under concurrent load

## Run locally

```bash
npm install
npm run dev
```

## Sample load test result

- Endpoint: `GET /products?page=1&limit=50`
- Virtual users: `50`
- Duration: `30s`
- Average latency: `42ms`
- P95 latency: `78ms`

## Suggested next improvements

- Add benchmarking before and after enabling Redis
- Add rate limiting and request validation
- Add database-backed search instead of generated in-memory data
- Add metrics export for latency and cache hit rate
