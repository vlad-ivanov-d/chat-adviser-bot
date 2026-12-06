import { type RedisStore, redisStore } from "cache-manager-redis-yet";

export const CACHE_KEY_PREFIX = "chat-adviser-bot";

let cache: RedisStore | undefined;

/**
 * Initiates Redis store
 * @returns Redis store
 */
export const store = async (): Promise<RedisStore> => {
  cache =
    cache ??
    (await redisStore({
      keyPrefix: CACHE_KEY_PREFIX,
      password: process.env.REDIS_PASSWORD,
      socket: {
        host: process.env.REDIS_HOST ?? "localhost",
        port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379,
      },
    }));
  return cache;
};

/**
 * Removes the bot's cache keys.
 */
export const cleanupCache = async (): Promise<void> => {
  const redisCache = await store();
  const keys = await redisCache.keys(`${CACHE_KEY_PREFIX}:*`);
  if (keys.length > 0) {
    await redisCache.client.unlink(keys);
  }
};
