import "server-only";
import { getSessionUser, SessionPayload } from "@/lib/session";
import { logger } from "@/lib/logger";
import { telemetry } from "@/lib/telemetry";
import { hasAdminPermission, AdminPermissionKey } from "@/lib/permissions";
import { checkRateLimit, getClientIp, RateLimitRule } from "@/lib/rateLimit";
import { AdminRole } from "@/services/db";
import { withDbRetry } from "@/lib/prisma";

export { withDbRetry };

export type ActionSuccess<T> = {
  success: true;
  error?: undefined;
} & T;

export type ActionFailure = {
  success: false;
  error: string;
  message?: string;
  code?: string;
  [key: string]: unknown;
};

export type ActionResult<T = Record<string, unknown>> = ActionSuccess<T> | ActionFailure;

/**
 * Creates a standard successful ActionResult.
 */
export function successResult<T extends Record<string, unknown>>(data?: T): ActionResult<T> {
  return { success: true, ...(data as T) };
}

/**
 * Creates a standard failed ActionResult with a localized error message.
 */
export function failureResult<T extends Record<string, unknown> = Record<string, unknown>>(
  error: string,
  extra?: Record<string, unknown>
): ActionResult<T> {
  return { success: false, error, message: error, ...(extra || {}) } as ActionResult<T>;
}

export interface ActionContext {
  clientIp: string;
  session?: SessionPayload;
}

export interface AuthActionContext extends ActionContext {
  session: SessionPayload;
}

export interface AdminActionContext extends ActionContext {
  session: SessionPayload & { role: "admin" };
}

export interface PartnerActionContext extends ActionContext {
  session: SessionPayload & { role: "partner" | "partner_staff" };
}

export interface ActionClientOptions {
  rateLimit?: {
    rule: RateLimitRule;
    keyPrefix?: string;
  };
  retryDb?: boolean;
}

/**
 * Creates a public safe action with centralized try/catch, error logging, and optional rate limiting.
 */
export function createSafeAction<TArgs extends unknown[], TResult extends Record<string, unknown>>(
  actionName: string,
  handler: (ctx: ActionContext, ...args: TArgs) => Promise<TResult | ActionResult<TResult>>,
  options?: ActionClientOptions
) {
  return async (...args: TArgs): Promise<ActionResult<TResult>> => {
    const ctx: ActionContext = { clientIp: "unknown" };
    try {
      const clientIp = await getClientIp().catch(() => "unknown");
      ctx.clientIp = clientIp;

      // Rate limit check if configured
      if (options?.rateLimit) {
        const rateKey = `${options.rateLimit.keyPrefix || actionName}:${clientIp}`;
        const limitRes = checkRateLimit(
          rateKey,
          options.rateLimit.rule.limit,
          options.rateLimit.rule.windowMs
        );
        if (!limitRes.success) {
          return { success: false, error: limitRes.message, message: limitRes.message };
        }
      }

      const res = options?.retryDb
        ? await withDbRetry(() => handler(ctx, ...args))
        : await handler(ctx, ...args);
      if (res && typeof res === "object" && "success" in res) {
        if ((res as { success: boolean }).success === false) {
          const errObj = res as { error?: string; message?: string };
          const errText = errObj.error || errObj.message || "অপারেশন ব্যর্থ হয়েছে।";
          return {
            ...res,
            success: false,
            error: errText,
            message: errObj.message || errText,
          } as ActionResult<TResult>;
        }
        return res as ActionResult<TResult>;
      }
      return { success: true, ...res } as ActionResult<TResult>;
    } catch (err: unknown) {
      telemetry.captureActionException(actionName, err, {
        clientIp: ctx.clientIp,
        userId: ctx.session?.userId,
        role: ctx.session?.role,
      });
      logger.error(`[ServerAction:${actionName}] Unhandled exception:`, err, {
        clientIp: ctx.clientIp,
        userId: ctx.session?.userId,
        role: ctx.session?.role,
      });
      const errorMessage =
        err instanceof Error ? err.message : "সার্ভার ত্রুটি। দয়া করে আবার চেষ্টা করুন।";
      return { success: false, error: errorMessage, message: errorMessage };
    }
  };
}

/**
 * Creates an authenticated action requiring a valid session cookie.
 */
export function createAuthAction<TArgs extends unknown[], TResult extends Record<string, unknown>>(
  actionName: string,
  handler: (ctx: AuthActionContext, ...args: TArgs) => Promise<TResult | ActionResult<TResult>>,
  options?: ActionClientOptions
) {
  return createSafeAction<TArgs, TResult>(
    actionName,
    async (baseCtx, ...args) => {
      const session = await getSessionUser();
      if (!session || !session.userId) {
        return {
          success: false,
          error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে লগইন করুন।",
        };
      }
      baseCtx.session = session;
      return handler({ ...baseCtx, session }, ...args);
    },
    options
  );
}

/**
 * Creates an admin action requiring admin role and optional RBAC permissions or sub-roles.
 */
export function createAdminAction<TArgs extends unknown[], TResult extends Record<string, unknown>>(
  actionName: string,
  handler: (ctx: AdminActionContext, ...args: TArgs) => Promise<TResult | ActionResult<TResult>>,
  options?: ActionClientOptions & {
    permission?: AdminPermissionKey;
    allowedRoles?: AdminRole[];
  }
) {
  return createSafeAction<TArgs, TResult>(
    actionName,
    async (baseCtx, ...args) => {
      const session = await getSessionUser();
      if (!session || !session.userId) {
        return {
          success: false,
          error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে অ্যাডমিন লগইন করুন।",
        };
      }
      if (session.role !== "admin") {
        return {
          success: false,
          error: "এই কাজের জন্য অ্যাডমিন অনুমতি প্রয়োজন।",
        };
      }

      const adminRole = session.adminRole || "super_admin";
      if (options?.allowedRoles && options.allowedRoles.length > 0) {
        if (!options.allowedRoles.includes(adminRole)) {
          return {
            success: false,
            error: "আপনার অ্যাডমিন রোলের এই অ্যাক্সেসের অনুমতি নেই।",
          };
        }
      }

      if (options?.permission) {
        if (!hasAdminPermission(adminRole, options.permission)) {
          return {
            success: false,
            error: "আপনার এই অপারেশন পরিচালনার প্রশাসনিক অনুমতি নেই।",
          };
        }
      }

      baseCtx.session = session;
      return handler(
        { ...baseCtx, session: session as SessionPayload & { role: "admin" } },
        ...args
      );
    },
    options
  );
}

/**
 * Creates a partner action requiring active partner or partner_staff credentials.
 */
export function createPartnerAction<TArgs extends unknown[], TResult extends Record<string, unknown>>(
  actionName: string,
  handler: (ctx: PartnerActionContext, ...args: TArgs) => Promise<TResult | ActionResult<TResult>>,
  options?: ActionClientOptions
) {
  return createSafeAction<TArgs, TResult>(
    actionName,
    async (baseCtx, ...args) => {
      const session = await getSessionUser();
      if (!session || !session.userId) {
        return {
          success: false,
          error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে পার্টনার লগইন করুন।",
        };
      }
      if (session.role !== "partner" && session.role !== "partner_staff") {
        return {
          success: false,
          error: "এই কাজের জন্য পার্টনার পোর্টাল অ্যাক্সেস প্রয়োজন।",
        };
      }
      baseCtx.session = session;
      return handler(
        {
          ...baseCtx,
          session: session as SessionPayload & { role: "partner" | "partner_staff" },
        },
        ...args
      );
    },
    options
  );
}
