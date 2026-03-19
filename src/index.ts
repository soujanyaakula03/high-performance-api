import express from "express";

import { getCache, setCache } from "./cache";

const app = express();
const port = 4100;

const products = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
  category: ["books", "electronics", "kitchen", "fitness"][index % 4],
  price: 10 + (index % 150),
}));

app.get("/products", async (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 25);
  const category = String(req.query.category ?? "");
  const cacheKey = `products:${page}:${limit}:${category}`;

  const cached = await getCache(cacheKey);
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  const filtered = category ? products.filter((item) => item.category === category) : products;
  const start = (page - 1) * limit;
  const payload = {
    page,
    limit,
    total: filtered.length,
    items: filtered.slice(start, start + limit),
  };

  await setCache(cacheKey, JSON.stringify(payload));
  return res.json(payload);
});

app.listen(port, () => {
  console.log(`high-performance-api listening on ${port}`);
});
