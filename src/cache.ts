import Redis from "ioredis";

type CacheValue = string | null;

const memoryStore = new Map<string, string>();
const redisUrl = process.env.REDIS_URL;
const redis = redisUrl ? new Redis(redisUrl) : null;

export async function getCache(key: string): Promise<CacheValue> {
  if (redis) {
    return redis.get(key);
  }
  return memoryStore.get(key) ?? null;
}

export async function setCache(key: string, value: string): Promise<void> {
  if (redis) {
    await redis.set(key, value, "EX", 30);
    return;
  }
  memoryStore.set(key, value);
}
