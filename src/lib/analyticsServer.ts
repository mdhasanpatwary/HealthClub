/**
 * Server-Side Analytics & GA4 Measurement Protocol Dispatches
 *
 * Handles server-side revenue conversions (e.g. verified bKash payment/renewal approvals)
 * via Google Analytics 4 Measurement Protocol.
 *
 * Directives & Safeguards:
 * - Non-blocking execution (never hold up user or admin transactions)
 * - Strict timeout (AbortSignal.timeout) to minimize serverless CPU duration
 * - Resilient error handling and zero PII transmission (sanitized)
 */

import { logger } from "@/lib/logger";

export interface ServerPurchaseParams {
  transactionId: string;
  memberId: string;
  tier: "premium" | "renewal_premium";
  value?: number;
  currency?: string;
  affiliation?: string;
  paymentType?: string;
}

/**
 * Dispatches a standard GA4 'purchase' event via the Measurement Protocol API.
 * This runs non-blocking and will never throw an exception or block caller execution.
 */
export async function sendServerPurchaseEvent(params: ServerPurchaseParams): Promise<boolean> {
  const measurementId =
    process.env.GA_MEASUREMENT_ID ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    "G-T3YQYKGPY7";

  const apiSecret = process.env.GA_API_SECRET || process.env.GA4_API_SECRET;

  if (!apiSecret) {
    if (process.env.NODE_ENV === "development") {
      logger.info("[GA4 Server Purchase] GA_API_SECRET is not set; skipping Measurement Protocol dispatch.", {
        transactionId: params.transactionId,
        memberId: params.memberId,
        tier: params.tier,
      });
    }
    return false;
  }

  const value = params.value ?? 500;
  const currency = params.currency || "BDT";
  const isRenewal = params.tier === "renewal_premium";
  const itemId = isRenewal ? "membership_renewal" : "membership_premium";
  const itemName = isRenewal
    ? "Health Club Premium Membership Renewal"
    : "Health Club Premium Membership";

  // Client ID fallback: GA4 requires a client_id string (typically <number>.<number> or UUID)
  const pseudoClientId = `${params.memberId.replace(/[^a-zA-Z0-9_-]/g, "")}.${Date.now()}`;

  const payload = {
    client_id: pseudoClientId,
    user_id: params.memberId,
    events: [
      {
        name: "purchase",
        params: {
          transaction_id: params.transactionId,
          value,
          currency,
          affiliation: params.affiliation || "Health Club Feni",
          tier: params.tier,
          payment_type: params.paymentType || "bkash",
          items: [
            {
              item_id: itemId,
              item_name: itemName,
              item_category: "Membership",
              price: value,
              quantity: 1,
            },
          ],
        },
      },
    ],
  };

  const url = `https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(3000), // Max 3s timeout to safeguard serverless Active CPU
    });

    if (!response.ok) {
      logger.warn(`[GA4 Server Purchase] Failed with status ${response.status}`, {
        status: response.status,
        statusText: response.statusText,
      });
      return false;
    }

    logger.info(`[GA4 Server Purchase] Sent successfully for transaction ${params.transactionId}`);
    return true;
  } catch (error) {
    logger.warn("[GA4 Server Purchase] Non-blocking dispatch error:", error);
    return false;
  }
}
