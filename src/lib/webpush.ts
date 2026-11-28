import webpush from "web-push";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";

export interface VapidKeys {
  publicKey: string;
  privateKey: string;
}

export interface WebPushPayload {
  title: string;
  body: string;
  url?: string;
  icon?: string;
  badge?: string;
  tag?: string;
  badgeCount?: number;
  data?: Record<string, unknown>;
  requireInteraction?: boolean;
}

const DEFAULT_VAPID_SUBJECT =
  process.env.VAPID_SUBJECT || "mailto:healthclubfeni@gmail.com";

let cachedVapidKeys: VapidKeys | null = null;
let isWebPushConfigured = false;
let purgedLegacyDbVapid = false;

/**
 * Retrieves VAPID keys strictly from environment variables.
 * In development or testing where environment variables are missing, generates
 * safe ephemeral in-memory keys for the session.
 * CRITICAL SECURITY: Never stores or exposes the private key in the database (system_settings).
 */
export async function getOrGenerateVapidKeys(): Promise<VapidKeys> {
  // 1. Check in-memory cache
  if (cachedVapidKeys) {
    return cachedVapidKeys;
  }

  // 2. One-time cleanup of legacy database-stored vapid_keys to eliminate residual secret leakage
  if (!purgedLegacyDbVapid) {
    purgedLegacyDbVapid = true;
    try {
      await prisma.systemSetting.deleteMany({
        where: { key: "vapid_keys" },
      });
    } catch {
      // Silent ignore in build phase or offline environments
    }
  }

  // 3. Check environment variables
  const envPublic = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const envPrivate = process.env.VAPID_PRIVATE_KEY;

  if (envPublic?.trim() && envPrivate?.trim()) {
    cachedVapidKeys = {
      publicKey: envPublic.trim(),
      privateKey: envPrivate.trim(),
    };
    return cachedVapidKeys;
  }

  // 4. Fallback: Warn in production; generate ephemeral in-memory keys for development
  if (process.env.NODE_ENV === "production") {
    logger.error(
      "CRITICAL SECURITY CONFIGURATION ERROR: VAPID_PRIVATE_KEY or NEXT_PUBLIC_VAPID_PUBLIC_KEY is not configured in production environment variables."
    );
  } else {
    logger.warn(
      "⚠️ [SECURITY WARNING] VAPID keys not configured in environment variables. Generating ephemeral in-memory fallback keys for non-production."
    );
  }

  // Generate ephemeral in-memory fallback keys (NEVER persisted to database)
  const generated = webpush.generateVAPIDKeys();
  cachedVapidKeys = {
    publicKey: generated.publicKey,
    privateKey: generated.privateKey,
  };
  return cachedVapidKeys;
}

/**
 * Ensures web-push is initialized with valid VAPID details.
 */
export async function configureWebPush(): Promise<VapidKeys> {
  const keys = await getOrGenerateVapidKeys();
  if (!isWebPushConfigured) {
    webpush.setVapidDetails(
      DEFAULT_VAPID_SUBJECT,
      keys.publicKey,
      keys.privateKey
    );
    isWebPushConfigured = true;
  }
  return keys;
}

/**
 * Dispatches a push notification to a single subscriber.
 * Automatically prunes expired endpoints (HTTP 404/410).
 */
export async function sendWebPushNotification(
  subscription: {
    endpoint: string;
    p256dh: string;
    auth: string;
  },
  payload: WebPushPayload
): Promise<{
  success: boolean;
  statusCode?: number;
  error?: string;
  expired?: boolean;
}> {
  try {
    await configureWebPush();

    const pushSubscription: webpush.PushSubscription = {
      endpoint: subscription.endpoint,
      keys: {
        p256dh: subscription.p256dh,
        auth: subscription.auth,
      },
    };

    const pushPayloadString = JSON.stringify({
      title: payload.title,
      body: payload.body,
      icon: payload.icon || "/icons/icon-192.png",
      badge: payload.badge || "/icons/icon-192.png",
      url: payload.url || "/",
      tag: payload.tag || "general-notice",
      requireInteraction: payload.requireInteraction ?? false,
      data: {
        url: payload.url || "/",
        ...payload.data,
      },
    });

    const MAX_PUSH_RETRIES = 1;
    for (let attempt = 0; attempt <= MAX_PUSH_RETRIES; attempt++) {
      try {
        const response = await webpush.sendNotification(
          pushSubscription,
          pushPayloadString,
          {
            TTL: 86400, // 24 hours
            urgency: "high",
            timeout: 8000, // 8-second strict timeout
          } as webpush.RequestOptions
        );

        return {
          success: true,
          statusCode: response.statusCode,
        };
      } catch (err: unknown) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const error = err as any;
        const statusCode = error?.statusCode;

        // Prune unsubscribed or expired endpoints (404 Not Found, 410 Gone) - never retry
        if (statusCode === 404 || statusCode === 410) {
          try {
            await prisma.pushSubscription.deleteMany({
              where: { endpoint: subscription.endpoint },
            });
            logger.info(
              `[webpush] Pruned dead push subscription (status ${statusCode}): ${subscription.endpoint.slice(0, 30)}...`
            );
          } catch (pruneErr) {
            logger.error("[webpush] Error pruning dead subscription:", pruneErr);
          }

          return {
            success: false,
            statusCode,
            error: "Subscription has expired or been revoked.",
            expired: true,
          };
        }

        // Retry on transient 5xx server errors or transient socket timeouts
        const isTransient = !statusCode || statusCode >= 500;
        if (isTransient && attempt < MAX_PUSH_RETRIES) {
          logger.warn(`[webpush] Attempt ${attempt + 1} transient error (${error?.message || error}), retrying in 500ms...`);
          await new Promise((r) => setTimeout(r, 500));
          continue;
        }

        logger.error("[webpush] sendWebPushNotification failed:", error?.message || error);
        return {
          success: false,
          statusCode,
          error: error?.message || "Failed to deliver push notification",
        };
      }
    }

    return {
      success: false,
      error: "Push notification failed after retries",
    };
  } catch (outerErr: unknown) {
    logger.error("[webpush] Configuration or initialization error:", outerErr);
    return {
      success: false,
      error: outerErr instanceof Error ? outerErr.message : "WebPush initialization error",
    };
  }
}
