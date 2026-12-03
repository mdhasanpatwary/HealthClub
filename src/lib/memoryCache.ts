import { updateTag, revalidateTag, revalidatePath } from "next/cache";

/**
 * Lightweight, zero-ISR in-memory cache for Next.js server runtime.
 *
 * Provides container-level in-memory caching with TTL and tag-based invalidation.
 * Stores data directly in Node.js process memory without calling Next.js Data Cache
 * or Vercel KV infrastructure, completely eliminating Vercel ISR Write & Read Units (0 units).
 */

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
  tags: string[];
}

const memoryStore = new Map<string, CacheEntry<unknown>>();
const tagToKeysMap = new Map<string, Set<string>>();

const DEFAULT_TTL_MS = 5 * 60 * 1000; // 5 minutes default
const CLEANUP_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_CACHE_ENTRIES = 500; // LRU cap preventing unbounded memory growth from scanner probing
let lastCleanup = Date.now();

function pruneExpiredEntries(): void {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;

  Array.from(memoryStore.entries()).forEach(([key, entry]) => {
    if (entry.expiresAt <= now) {
      // Remove from tag index
      for (let i = 0; i < entry.tags.length; i++) {
        const tag = entry.tags[i];
        const keySet = tagToKeysMap.get(tag);
        if (keySet) {
          keySet.delete(key);
          if (keySet.size === 0) tagToKeysMap.delete(tag);
        }
      }
      memoryStore.delete(key);
    }
  });
}

export interface MemoryCacheOptions {
  ttlMs?: number;
  tags?: string[];
}

/**
 * Gets an item from in-memory cache if present and unexpired.
 */
export function getMemoryCache<T>(key: string): T | null {
  const entry = memoryStore.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    invalidateMemoryCache(key);
    return null;
  }
  // Refresh recency for LRU eviction order
  memoryStore.delete(key);
  memoryStore.set(key, entry);
  return entry.data as T;
}

/**
 * Sets an item in in-memory cache with specified TTL and optional tags.
 */
export function setMemoryCache<T>(
  key: string,
  data: T,
  options?: MemoryCacheOptions
): void {
  pruneExpiredEntries();
  const ttlMs = options?.ttlMs ?? DEFAULT_TTL_MS;
  const tags = options?.tags ?? [];
  const expiresAt = Date.now() + ttlMs;

  // Clean old tags if key already existed
  const oldEntry = memoryStore.get(key);
  if (oldEntry) {
    for (let i = 0; i < oldEntry.tags.length; i++) {
      tagToKeysMap.get(oldEntry.tags[i])?.delete(key);
    }
  }

  // Register in tag index
  for (let i = 0; i < tags.length; i++) {
    const tag = tags[i];
    let keySet = tagToKeysMap.get(tag);
    if (!keySet) {
      keySet = new Set<string>();
      tagToKeysMap.set(tag, keySet);
    }
    keySet.add(key);
  }

  // Evict least-recently-used entry if capacity is reached
  if (!memoryStore.has(key) && memoryStore.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memoryStore.keys().next().value;
    if (oldestKey) {
      invalidateMemoryCache(oldestKey);
    }
  }

  memoryStore.set(key, { data, expiresAt, tags });
}

/**
 * Executes fetcher and caches the result in process memory.
 * Completely replaces unstable_cache to achieve 0 Vercel ISR Write units.
 */
export async function withMemoryCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options?: MemoryCacheOptions
): Promise<T> {
  if (options?.ttlMs === 0) {
    return fetcher();
  }

  const cached = getMemoryCache<T>(key);
  if (cached !== null) {
    return cached;
  }

  const fresh = await fetcher();
  setMemoryCache(key, fresh, options);
  return fresh;
}

/**
 * Invalidates a specific key from the memory cache.
 */
export function invalidateMemoryCache(key: string): void {
  const entry = memoryStore.get(key);
  if (entry) {
    for (let i = 0; i < entry.tags.length; i++) {
      const tag = entry.tags[i];
      const keySet = tagToKeysMap.get(tag);
      if (keySet) {
        keySet.delete(key);
        if (keySet.size === 0) tagToKeysMap.delete(tag);
      }
    }
    memoryStore.delete(key);
  }
}

/**
 * Invalidates all cache entries associated with a specific tag.
 */
export function invalidateMemoryCacheByTag(tag: string): void {
  const keySet = tagToKeysMap.get(tag);
  if (!keySet) return;

  Array.from(keySet).forEach((key) => {
    memoryStore.delete(key);
  });
  tagToKeysMap.delete(tag);
}

/**
 * Invalidates all keys starting with a prefix.
 */
export function invalidateMemoryCacheByPrefix(prefix: string): void {
  Array.from(memoryStore.keys()).forEach((key) => {
    if (key.startsWith(prefix)) {
      invalidateMemoryCache(key);
    }
  });
}

/**
 * Clears the entire memory store.
 */
export function clearAllMemoryCache(): void {
  memoryStore.clear();
  tagToKeysMap.clear();
}

export interface SurgicalRevalidationOptions {
  tags?: string | string[];
  paths?: string | string[];
}

/**
 * Surgically invalidates memory cache, next/cache tags, and explicit paths.
 * Adheres strictly to zero broad invalidation rules (no revalidatePath('/', 'layout')).
 */
export function surgicallyRevalidateCache(options: SurgicalRevalidationOptions): void {
  const { tags, paths } = options;

  if (tags) {
    const tagList = Array.isArray(tags) ? tags : [tags];
    for (const tag of tagList) {
      if (!tag) continue;
      invalidateMemoryCacheByTag(tag);
      try {
        updateTag(tag);
      } catch {
        // Fallback to revalidateTag when called outside a Server Action context
        try {
          revalidateTag(tag, "max");
        } catch {
          // Safe fallback
        }
      }
    }
  }

  if (paths) {
    const pathList = Array.isArray(paths) ? paths : [paths];
    for (const p of pathList) {
      if (!p) continue;
      try {
        revalidatePath(p);
      } catch {
        // Safe fallback
      }
    }
  }
}
