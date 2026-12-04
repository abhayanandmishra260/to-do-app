import { redis } from "@/lib/redis";
export const TODOS_CACHE_KEY = "todos:all:v1";
// Get data from Redis
export async function getCache(key) {
  try {
    const value = await redis.get(key);

    if (value === null || value === undefined) {
      return null;
    }

    // Handle JSON strings and already-deserialized values
    return typeof value === "string"
      ? JSON.parse(value)
      : value;

  } catch (error) {
    console.error("Redis GET cache error:", error);
    return null;
  }
}

// Store data in Redis
export async function setCache(key, value, ttl = 60) {
  try {
    await redis.set(key, JSON.stringify(value), {
      ex: ttl,
    });
  } catch (error) {
    console.error("Redis SET cache error:", error);
  }
}

// Delete data from Redis
export async function deleteCache(key) {
  try {
    await redis.del(key);
  } catch (error) {
    console.error("Redis DELETE cache error:", error);
  }
}
