/**
 * Telemetry and Exception Monitoring Utility.
 * Provides centralized error capturing for Server Actions, Client Components,
 * API Routes, and Next.js Error Boundaries with Sentry, OpenTelemetry,
 * Server Sinks, and diagnostic ring-buffer support.
 */

import { logger, addLogListener, sanitizeData } from "@/lib/logger";

export interface TelemetryContext {
  userId?: string;
  role?: string;
  route?: string;
  action?: string;
  clientIp?: string;
  digest?: string;
  boundary?: string;
  [key: string]: unknown;
}

export interface TelemetryBreadcrumb {
  category?: string;
  message: string;
  data?: Record<string, unknown>;
  level?: "info" | "warn" | "error" | "debug";
  timestamp?: number;
}

export interface TelemetryExceptionRecord {
  id: string;
  timestamp: string;
  message: string;
  name?: string;
  stack?: string;
  digest?: string;
  context?: TelemetryContext;
}

export interface TelemetryServerPayload {
  type: "exception" | "event" | "message";
  timestamp: string;
  message: string;
  level: "info" | "warn" | "error" | "fatal";
  error?: {
    name?: string;
    message: string;
    stack?: string;
    digest?: string;
  };
  context?: TelemetryContext;
  data?: Record<string, unknown>;
}

export type TelemetryServerSink = (payload: TelemetryServerPayload) => Promise<void> | void;

// In-memory diagnostic ring buffer for recent server-side exceptions (max 50)
const MAX_RING_BUFFER_SIZE = 50;
const serverExceptionBuffer: TelemetryExceptionRecord[] = [];
const registeredServerSinks: TelemetryServerSink[] = [];

let isInternalLogging = false;

function serializeErrorDetails(err: unknown): {
  name?: string;
  message: string;
  stack?: string;
  digest?: string;
} {
  if (err instanceof Error) {
    return {
      name: err.name,
      message: err.message,
      stack: err.stack,
      ...(("digest" in err && (err as { digest: string }).digest)
        ? { digest: (err as { digest: string }).digest }
        : {}),
    };
  }
  return {
    message: String(err),
  };
}

function pushToRingBuffer(
  message: string,
  err?: unknown,
  context?: TelemetryContext
): TelemetryExceptionRecord {
  const serialized = err ? serializeErrorDetails(err) : undefined;
  const record: TelemetryExceptionRecord = {
    id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    message,
    name: serialized?.name,
    stack: serialized?.stack,
    digest: serialized?.digest || context?.digest,
    context: context ? (sanitizeData(context) as TelemetryContext) : undefined,
  };

  serverExceptionBuffer.push(record);
  if (serverExceptionBuffer.length > MAX_RING_BUFFER_SIZE) {
    serverExceptionBuffer.shift();
  }

  return record;
}

/**
 * Dispatches server-side telemetry asynchronously and non-blockingly.
 * Never awaits or blocks the executing Server Action or API handler.
 */
function dispatchServerTelemetry(payload: TelemetryServerPayload): void {
  if (typeof window !== "undefined") return;

  // Run in a detached asynchronous microtask
  Promise.resolve()
    .then(async () => {
      // 1. Dispatch to global Sentry server instance if available (e.g. via @sentry/nextjs)
      try {
        const globalScope = globalThis as unknown as {
          Sentry?: {
            captureException?: (err: unknown, extra?: Record<string, unknown>) => void;
            captureMessage?: (msg: string, level?: string) => void;
            addBreadcrumb?: (b: Record<string, unknown>) => void;
          };
        };

        if (globalScope.Sentry) {
          if (payload.type === "exception" && typeof globalScope.Sentry.captureException === "function") {
            const err = payload.error ? new Error(payload.error.message) : new Error(payload.message);
            if (payload.error?.stack) err.stack = payload.error.stack;
            globalScope.Sentry.captureException(err, { extra: payload.context as Record<string, unknown> });
          } else if (typeof globalScope.Sentry.captureMessage === "function") {
            globalScope.Sentry.captureMessage(payload.message, payload.level);
          }
        }
      } catch {
        // Ignore Sentry server dispatch errors
      }

      // 2. Dispatch to custom registered server sinks
      for (const sink of registeredServerSinks) {
        try {
          await sink(payload);
        } catch {
          // Individual sink errors must never disrupt other sinks
        }
      }

      // 3. Optional remote HTTP telemetry webhook (if configured in environment)
      const webhookUrl = process.env.TELEMETRY_WEBHOOK_URL;
      if (webhookUrl && webhookUrl.startsWith("http")) {
        try {
          await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(3000),
          });
        } catch {
          // Remote webhook failure ignored to avoid infinite loops
        }
      }
    })
    .catch(() => {
      // Top-level unhandled rejection protection for detached telemetry
    });
}

// Hook logger errors into telemetry observability
addLogListener((entry) => {
  if (entry.level === "ERROR" || entry.level === "FATAL") {
    if (isInternalLogging) return;

    pushToRingBuffer(entry.message, entry.error, entry.context as TelemetryContext);

    dispatchServerTelemetry({
      type: "exception",
      timestamp: entry.timestamp,
      message: entry.message,
      level: entry.level === "FATAL" ? "fatal" : "error",
      error: entry.error ? serializeErrorDetails(entry.error) : undefined,
      context: entry.context as TelemetryContext,
    });
  }
});

/**
 * Returns recent server-side exceptions recorded in the diagnostic ring buffer.
 * Accessible for admin health check diagnostics.
 */
export function getRecentServerExceptions(): TelemetryExceptionRecord[] {
  return [...serverExceptionBuffer];
}

/**
 * Clears the diagnostic ring buffer.
 */
export function clearRecentServerExceptions(): void {
  serverExceptionBuffer.length = 0;
}

/**
 * Registers an observer callback for server-side telemetry events.
 */
export function registerServerSink(sink: TelemetryServerSink): () => void {
  registeredServerSinks.push(sink);
  return () => {
    const idx = registeredServerSinks.indexOf(sink);
    if (idx !== -1) registeredServerSinks.splice(idx, 1);
  };
}

export const telemetry = {
  /**
   * Captures and records an unexpected runtime exception with context.
   */
  captureException(error: unknown, context?: TelemetryContext): void {
    // 1. Structured console logging (with internal guard to prevent recursive loop)
    isInternalLogging = true;
    try {
      logger.error("Runtime exception captured by telemetry:", error, context);
    } finally {
      isInternalLogging = false;
    }

    // 2. Server-side recording & dispatch
    const record = pushToRingBuffer(
      error instanceof Error ? error.message : String(error),
      error,
      context
    );

    dispatchServerTelemetry({
      type: "exception",
      timestamp: record.timestamp,
      message: record.message,
      level: "error",
      error: error ? serializeErrorDetails(error) : undefined,
      context,
    });

    // 3. Client-side Sentry / Google Analytics monitoring hook if available on window
    if (typeof window !== "undefined") {
      try {
        const win = window as unknown as {
          Sentry?: {
            captureException: (err: unknown, extra?: { extra: Record<string, unknown> }) => void;
          };
          gtag?: (command: string, action: string, params: Record<string, unknown>) => void;
        };

        if (win.Sentry && typeof win.Sentry.captureException === "function") {
          win.Sentry.captureException(error, context ? { extra: context } : undefined);
        }

        // Send exception metric to GA4 if active
        if (win.gtag && typeof win.gtag === "function") {
          win.gtag("event", "exception", {
            description: error instanceof Error ? error.message : String(error),
            fatal: false,
            ...context,
          });
        }
      } catch (err) {
        logger.warn("Telemetry dispatch error:", err);
      }
    }
  },

  /**
   * Convenience helper for Server Actions and API routes to capture unhandled exceptions with full context.
   */
  captureActionException(actionName: string, error: unknown, context?: TelemetryContext): void {
    this.captureException(error, {
      action: actionName,
      ...context,
    });
  },

  /**
   * Records a business or system message for monitoring.
   */
  captureMessage(
    message: string,
    level: "info" | "warn" | "error" = "info",
    context?: TelemetryContext
  ): void {
    if (level === "error") {
      logger.error(message, undefined, context);
    } else if (level === "warn") {
      logger.warn(message, context);
    } else {
      logger.info(message, context);
    }

    dispatchServerTelemetry({
      type: "message",
      timestamp: new Date().toISOString(),
      message,
      level,
      context,
    });
  },

  /**
   * Captures and records a structured telemetry event (e.g. failure points, security events, payment disputes).
   */
  captureEvent(
    eventName: string,
    data?: Record<string, unknown>,
    level: "info" | "warn" | "error" = "info",
    context?: TelemetryContext
  ): void {
    const combinedContext = {
      ...(data && { data }),
      ...context,
    };

    if (level === "error") {
      logger.error(`[TELEMETRY_EVENT] ${eventName}`, undefined, combinedContext);
    } else if (level === "warn") {
      logger.warn(`[TELEMETRY_EVENT] ${eventName}`, combinedContext);
    } else {
      logger.info(`[TELEMETRY_EVENT] ${eventName}`, combinedContext);
    }

    dispatchServerTelemetry({
      type: "event",
      timestamp: new Date().toISOString(),
      message: eventName,
      level,
      data,
      context,
    });

    if (typeof window !== "undefined") {
      try {
        const win = window as unknown as {
          Sentry?: {
            captureMessage: (msg: string, level?: string) => void;
            addBreadcrumb: (breadcrumb: Record<string, unknown>) => void;
          };
          gtag?: (command: string, action: string, params: Record<string, unknown>) => void;
        };

        if (win.Sentry) {
          if (typeof win.Sentry.addBreadcrumb === "function") {
            win.Sentry.addBreadcrumb({
              category: "telemetry_event",
              message: eventName,
              data: combinedContext,
              level,
            });
          }
          if (level === "error" && typeof win.Sentry.captureMessage === "function") {
            win.Sentry.captureMessage(`[Telemetry Event] ${eventName}`, "error");
          }
        }

        if (win.gtag && typeof win.gtag === "function") {
          win.gtag("event", eventName, {
            event_category: "telemetry",
            level,
            ...data,
            ...context,
          });
        }
      } catch (err) {
        logger.warn("Telemetry dispatch error:", err);
      }
    }
  },

  /**
   * Records a diagnostic breadcrumb for tracking the lifecycle of an action.
   */
  addBreadcrumb(breadcrumb: TelemetryBreadcrumb): void {
    const level = breadcrumb.level || "info";
    const crumb = {
      ...breadcrumb,
      timestamp: breadcrumb.timestamp || Date.now(),
    };

    if (level === "error") {
      logger.error(
        `[BREADCRUMB] ${crumb.category ? `[${crumb.category}] ` : ""}${crumb.message}`,
        undefined,
        crumb.data
      );
    } else if (level === "warn") {
      logger.warn(
        `[BREADCRUMB] ${crumb.category ? `[${crumb.category}] ` : ""}${crumb.message}`,
        crumb.data
      );
    } else {
      logger.debug(
        `[BREADCRUMB] ${crumb.category ? `[${crumb.category}] ` : ""}${crumb.message}`,
        crumb.data
      );
    }

    if (typeof window !== "undefined") {
      try {
        const win = window as unknown as {
          Sentry?: {
            addBreadcrumb: (b: Record<string, unknown>) => void;
          };
        };
        if (win.Sentry && typeof win.Sentry.addBreadcrumb === "function") {
          win.Sentry.addBreadcrumb({
            category: crumb.category || "custom",
            message: crumb.message,
            data: crumb.data,
            level: crumb.level || "info",
            timestamp: (crumb.timestamp || Date.now()) / 1000,
          });
        }
      } catch {
        // Ignore client breadcrumb dispatch errors
      }
    }
  },
};
