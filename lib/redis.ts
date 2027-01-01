import { Redis } from '@upstash/redis';

let redis: Redis | null | undefined;

export function getRedis(): Redis | null {
  if (redis !== undefined) return redis;

  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    redis = null;
    return redis;
  }

  try {
    redis = Redis.fromEnv();
    return redis;
  } catch {
    redis = null;
    return redis;
  }
}
