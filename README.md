# High Performance API

A backend-focused Node.js API starter showing pagination, filtering, caching, and load-test documentation.

## Features

- Large in-memory dataset simulation
- Pagination and category filtering
- Redis-ready cache layer with in-memory fallback
- Sample `k6` load test script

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
