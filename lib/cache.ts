import { getRedis } from '@/lib/redis';

export const CACHE_TTL_SECONDS = 60;
const CACHE_TIMEOUT_MS = 750;

async function withCacheTimeout<T>(operation: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Cache timeout')), CACHE_TIMEOUT_MS);
  });

  try {
    return await Promise.race([operation, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function userCacheKey(googleSub: string) {
  return `TravelRight:Users:${googleSub}`;
}

export function chatListCacheKey(userId: string) {
  return `TravelRight:Chats:list:${userId}`;
}

export function chatCacheKey(userId: string, chatId: string) {
  return `TravelRight:Chats:chat:${userId}:${chatId}`;
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const redis = getRedis();
  if (!redis) return null;

  try {
    const value = await withCacheTimeout(redis.get<T>(key));
    return value ?? null;
  } catch (err) {
    console.warn('Cache get failed:', err);
    return null;
  }
}

export async function cacheSet(key: string, value: unknown): Promise<void> {
  const redis = getRedis();
  if (!redis) return;

  try {
    await withCacheTimeout(redis.set(key, value, { ex: CACHE_TTL_SECONDS }));
  } catch (err) {
    console.warn('Cache set failed:', err);
  }
}

export async function cacheDel(...keys: string[]): Promise<void> {
  const redis = getRedis();
  if (!redis || keys.length === 0) return;

  try {
    await withCacheTimeout(redis.del(...keys));
  } catch (err) {
    console.warn('Cache delete failed:', err);
  }
}
