import { headers } from "next/headers";
import { logger } from "@/lib/logger";
import { toBanglaNums } from "@/lib/utils";

export interface RateLimitSuccess {
  success: true;
  remaining: number;
  resetSeconds: 0;
  message?: string;
}

export interface RateLimitFailure {
  success: false;
  remaining: 0;
  resetSeconds: number;
  message: string;
}

export type RateLimitResult = RateLimitSuccess | RateLimitFailure;

export interface RateLimitRule {
  limit: number;
  windowMs: number;
}

// In-memory sliding-window log store
interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
let lastCleanup = Date.now();

/**
 * Prunes expired timestamps from the memory store to prevent memory bloat.
 */
function cleanupStore() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;

  for (const [key, entry] of rateLimitStore.entries()) {
    const validTimestamps = entry.timestamps.filter((ts) => now - ts < 60 * 60 * 1000);
    if (validTimestamps.length === 0) {
      rateLimitStore.delete(key);
    } else {
      entry.timestamps = validTimestamps;
    }
  }
}

const IP_REGEX = /^(?:(?:\d{1,3}\.){3}\d{1,3}|[a-fA-F0-9:]{2,39})$/;

function sanitizeIp(rawIp?: string | null): string | null {
  if (!rawIp || typeof rawIp !== "string") return null;
  const trimmed = rawIp.trim();
  if (IP_REGEX.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * Safely extracts client IP address from Next.js request headers.
 * Defends against client header spoofing by prioritizing trusted edge proxy headers
 * (Cloudflare 'cf-connecting-ip', Vercel 'x-vercel-forwarded-for', 'x-real-ip')
 * over untrusted 'x-forwarded-for'.
 */
export async function getClientIp(): Promise<string> {
  try {
    const headerList = await headers();

    // 1. Cloudflare edge verified client IP (unspoofable through Cloudflare proxy)
    const cfIp = sanitizeIp(headerList.get("cf-connecting-ip"));
    if (cfIp) return cfIp;

    // 2. Vercel edge verified client IP (unspoofable on Vercel platform)
    const vercelIp = sanitizeIp(headerList.get("x-vercel-forwarded-for"));
    if (vercelIp) return vercelIp;

    // 3. Trusted reverse proxy Real-IP
    const realIp = sanitizeIp(headerList.get("x-real-ip"));
    if (realIp) return realIp;

    // 4. Fallback to X-Forwarded-For (take the first client IP if present)
    const forwarded = headerList.get("x-forwarded-for");
    if (forwarded) {
      const firstIp = sanitizeIp(forwarded.split(",")[0]?.trim());
      if (firstIp) return firstIp;
    }

    return "127.0.0.1";
  } catch (error) {
    logger.warn("Could not retrieve client IP from headers:", error);
    return "127.0.0.1";
  }
}

/**
 * Formats seconds into Bengali text (e.g. "১ মিনিট ৩০ সেকেন্ড" or "৪৫ সেকেন্ড").
 */
export function formatBanglaTime(seconds: number): string {
  if (seconds < 60) {
    return `${toBanglaNums(seconds)} সেকেন্ড`;
  }
  const mins = Math.floor(seconds / 60);
  const remSecs = seconds % 60;
  if (remSecs === 0) {
    return `${toBanglaNums(mins)} মিনিট`;
  }
  return `${toBanglaNums(mins)} মিনিট ${toBanglaNums(remSecs)} সেকেন্ড`;
}

/**
 * Core sliding-window rate limit checker.
 *
 * @param key Unique identifier (e.g., `login:ip:192.168.1.1` or `contact:ip`)
 * @param limit Maximum allowed requests in the time window
 * @param windowMs Time window in milliseconds
 * @param customMessage Optional custom error prefix in Bengali
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  customMessage?: string
): RateLimitResult {
  cleanupStore();

  const now = Date.now();
  const windowStart = now - windowMs;

  let entry = rateLimitStore.get(key);
  if (!entry) {
    entry = { timestamps: [] };
    rateLimitStore.set(key, entry);
  }

  // Filter out timestamps outside the sliding window
  entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

  if (entry.timestamps.length >= limit) {
    const oldestTimestamp = entry.timestamps[0];
    const retryAfterMs = Math.max(1000, oldestTimestamp + windowMs - now);
    const resetSeconds = Math.ceil(retryAfterMs / 1000);
    const timeText = formatBanglaTime(resetSeconds);

    const defaultMsg = `অনেক বেশি অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে ${timeText} পর আবার চেষ্টা করুন।`;

    return {
      success: false,
      remaining: 0,
      resetSeconds,
      message: customMessage ? `${customMessage} (${timeText} পর আবার চেষ্টা করুন)` : defaultMsg,
    };
  }

  // Record this request timestamp
  entry.timestamps.push(now);

  return {
    success: true,
    remaining: limit - entry.timestamps.length,
    resetSeconds: 0,
  };
}

/**
 * Reset rate limit entry for a specific key (e.g., after a successful login).
 */
export function resetRateLimit(key: string): void {
  rateLimitStore.delete(key);
}

/**
 * Distributed rate limiter with PostgreSQL database persistence fallback.
 * Checks fast in-memory sliding window first (0 ms, 0 DB query).
 * Falls back to database token persistence on sensitive auth & payment flows
 * so protection remains enforced across multiple decoupled serverless instances.
 */
export async function checkPersistentRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  customMessage?: string
): Promise<RateLimitResult> {
  const memResult = checkRateLimit(key, limit, windowMs, customMessage);
  if (!memResult.success) {
    return memResult;
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const rateLimitKey = `rl:${key}`;
    const now = Date.now();
    const windowStart = now - windowMs;

    const record = await prisma.systemSetting.findUnique({
      where: { key: rateLimitKey },
    });

    let timestamps: number[] = [];
    if (record?.value) {
      try {
        const parsed = JSON.parse(record.value);
        if (Array.isArray(parsed)) {
          timestamps = parsed.filter((ts: number) => typeof ts === "number" && ts > windowStart);
        }
      } catch {
        timestamps = [];
      }
    }

    if (timestamps.length >= limit) {
      const oldestTimestamp = timestamps[0];
      const retryAfterMs = Math.max(1000, oldestTimestamp + windowMs - now);
      const resetSeconds = Math.ceil(retryAfterMs / 1000);
      const timeText = formatBanglaTime(resetSeconds);
      const defaultMsg = `অনেক বেশি অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে ${timeText} পর আবার চেষ্টা করুন।`;

      return {
        success: false,
        remaining: 0,
        resetSeconds,
        message: customMessage ? `${customMessage} (${timeText} পর আবার চেষ্টা করুন)` : defaultMsg,
      };
    }

    timestamps.push(now);

    await prisma.systemSetting.upsert({
      where: { key: rateLimitKey },
      create: { key: rateLimitKey, value: JSON.stringify(timestamps) },
      update: { value: JSON.stringify(timestamps) },
    });

    return {
      success: true,
      remaining: limit - timestamps.length,
      resetSeconds: 0,
    };
  } catch (error) {
    logger.warn("[RATE_LIMIT] Database rate limit fallback error, falling back to memory:", error);
    return memResult;
  }
}

/**
 * Reset persistent rate limit entry across both memory and database.
 */
export async function resetPersistentRateLimit(key: string): Promise<void> {
  resetRateLimit(key);
  try {
    const { prisma } = await import("@/lib/prisma");
    await prisma.systemSetting.deleteMany({
      where: { key: `rl:${key}` },
    });
  } catch {
    // silent
  }
}

/**
 * Pre-configured rate limiting rules for different sensitive actions.
 */
export const RATE_LIMIT_RULES = {
  // Member & Admin Login
  LOGIN_PER_IP: { limit: 15, windowMs: 10 * 60 * 1000 },
  LOGIN_PER_IDENTIFIER: { limit: 5, windowMs: 10 * 60 * 1000 },
  ADMIN_LOGIN_PER_IP: { limit: 5, windowMs: 15 * 60 * 1000 },
  ADMIN_LOGIN_PER_IDENTIFIER: { limit: 5, windowMs: 15 * 60 * 1000 },

  // Registration & Onboarding
  REGISTRATION_PER_IP: { limit: 5, windowMs: 30 * 60 * 1000 },
  PARTNER_REQUEST_PER_IP: { limit: 5, windowMs: 30 * 60 * 1000 },

  // Password Reset
  PASSWORD_RESET_REQ: { limit: 3, windowMs: 10 * 60 * 1000 },
  PASSWORD_RESET_CONFIRM: { limit: 5, windowMs: 10 * 60 * 1000 },

  // Public Submissions
  CONTACT_MESSAGE_PER_IP: { limit: 5, windowMs: 15 * 60 * 1000 },
  EMERGENCY_SUBMISSION_PER_IP: { limit: 5, windowMs: 15 * 60 * 1000 },
  PARTNER_LOGIN_PER_IP: { limit: 10, windowMs: 10 * 60 * 1000 },
  PARTNER_LOGIN_PER_IDENTIFIER: { limit: 5, windowMs: 10 * 60 * 1000 },

  // Payment Submissions
  PAYMENT_SUBMISSION_PER_IP: { limit: 10, windowMs: 15 * 60 * 1000 },
  PAYMENT_SUBMISSION_PER_MEMBER: { limit: 5, windowMs: 15 * 60 * 1000 },

  // PWA Telemetry & Web Push
  PWA_TELEMETRY_PER_IP: { limit: 30, windowMs: 10 * 60 * 1000 },
  PWA_INSTALL_PER_IP: { limit: 15, windowMs: 10 * 60 * 1000 },
  PUSH_SUBSCRIPTION_PER_IP: { limit: 15, windowMs: 10 * 60 * 1000 },
} as const;
