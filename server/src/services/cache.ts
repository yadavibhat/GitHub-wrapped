interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export class InMemoryCache {
  private cache = new Map<string, CacheEntry<any>>();
  private ttlMs: number;

  constructor(ttlMinutes = 10) {
    this.ttlMs = ttlMinutes * 60 * 1000;
  }

  get<T>(key: string): T | null {
    const normalizedKey = key.toLowerCase().trim();
    const entry = this.cache.get(normalizedKey);

    if (!entry) {
      console.log(`[CACHE] CACHE MISS: ${normalizedKey}`);
      return null;
    }

    const isExpired = Date.now() - entry.timestamp > this.ttlMs;
    if (isExpired) {
      console.log(`[CACHE] CACHE EXPIRED (MISS): ${normalizedKey}`);
      this.cache.delete(normalizedKey);
      return null;
    }

    console.log(`[CACHE] CACHE HIT: ${normalizedKey}`);
    return entry.data as T;
  }

  set<T>(key: string, data: T): void {
    const normalizedKey = key.toLowerCase().trim();
    this.cache.set(normalizedKey, {
      data,
      timestamp: Date.now()
    });
  }

  delete(key: string): void {
    this.cache.delete(key.toLowerCase().trim());
  }

  clear(): void {
    this.cache.clear();
  }
}

// Export a single instance to be used across the application
export const gitHubCache = new InMemoryCache(10);
