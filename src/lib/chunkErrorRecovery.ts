/**
 * Chunk Load Error & Deployment Skew Auto-Recovery Utility.
 * 
 * When a new production deployment occurs on Vercel, previous content-hashed JavaScript
 * and CSS chunks are rotated. If a user is viewing an older cached HTML page (from Cloudflare
 * or browser cache), client hydration or dynamic component imports may fail with ChunkLoadError.
 * 
 * This utility detects such errors and automatically executes a throttled hard reload to
 * transparently fetch the fresh deployment without disrupting user experience with an error screen.
 */

import { safeStorage } from "@/lib/safeStorage";

const CHUNK_RELOAD_KEY = "hc_chunk_auto_reload_ts";
const RELOAD_COOLDOWN_MS = 15000; // 15s cooldown to prevent infinite reload loops

/**
 * Checks whether an error is a ChunkLoadError or dynamic module import failure.
 */
export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;

  const err = error as Error & { digest?: string };
  const name = err.name || "";
  const message = (err.message || String(error)).toLowerCase();

  return (
    name === "ChunkLoadError" ||
    message.includes("loading chunk") ||
    message.includes("loading css chunk") ||
    message.includes("failed to fetch dynamically imported module") ||
    message.includes("error loading dynamically imported module") ||
    message.includes("importing a module script failed") ||
    message.includes("failed to load resource: net::err_")
  );
}

/**
 * Attempts an automatic single-time hard reload if a ChunkLoadError is detected.
 * Returns true if an auto-reload was initiated, false otherwise.
 */
export function handleChunkErrorAutoRecovery(error: unknown): boolean {
  if (typeof window === "undefined") return false;

  if (isChunkLoadError(error)) {
    try {
      const lastReloadStr = safeStorage.getSessionItem<string>(CHUNK_RELOAD_KEY, "0");
      const lastReload = Number(lastReloadStr) || 0;
      const now = Date.now();

      // Only perform auto-reload if we haven't reloaded for this reason in the last 15 seconds
      if (now - lastReload > RELOAD_COOLDOWN_MS) {
        safeStorage.setSessionItem(CHUNK_RELOAD_KEY, String(now));
        // Hard reload from server bypassing HTTP browser cache
        window.location.reload();
        return true;
      }
    } catch {
      // In case sessionStorage is completely restricted, fallback to single reload
      window.location.reload();
      return true;
    }
  }

  return false;
}
