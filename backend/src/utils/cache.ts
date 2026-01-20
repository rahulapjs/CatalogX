import { redis } from '../config/redis';

export async function getCache<T>(key: string): Promise<T | null> {
  const cached = await redis.get(key);
  if (!cached) return null;

  return JSON.parse(cached) as T;
}

export async function setCache(
  key: string,
  value: unknown,
  ttlSeconds: number
): Promise<void> {
  await redis.set(key, JSON.stringify(value), 'EX', ttlSeconds);
}

export async function deleteCache(key: string): Promise<void> {
  await redis.del(key);
}

export async function deleteByPattern(pattern: string): Promise<void> {
  const stream = redis.scanStream({ match: pattern });

  for await (const keys of stream) {
    if (keys.length) {
      await redis.del(...keys);
    }
  }
}
