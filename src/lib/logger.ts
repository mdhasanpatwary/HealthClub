/**
 * Structured application logger with environment-aware log levels,
 * PII sanitization, production JSON formatting, and telemetry listener support.
 */

export type LogLevel = "DEBUG" | "INFO" | "WARN" | "ERROR" | "FATAL";

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  error?: unknown;
  context?: unknown;
}

export type LogListener = (entry: LogEntry) => void;

const LOG_LEVELS: Record<LogLevel, number> = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
  FATAL: 4,
};

const currentLevel: LogLevel =
  process.env.NODE_ENV === "production" ? "WARN" : "DEBUG";

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVELS[level] >= LOG_LEVELS[currentLevel];
}

/**
 * Strips sensitive keys like passwords, tokens, and secrets from logged data.
 */
export function sanitizeData(data: unknown): unknown {
  if (data === null || data === undefined) return data;
  if (typeof data !== "object") return data;

  if (Array.isArray(data)) {
    return data.map(sanitizeData);
  }

  const sanitized: Record<string, unknown> = {};
  const sensitiveKeys = [
    "password",
    "token",
    "code",
    "verificationcode",
    "secret",
    "cookie",
    "authorization",
    "apikey",
  ];

  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    if (sensitiveKeys.includes(key.toLowerCase())) {
      sanitized[key] = "[REDACTED]";
    } else if (typeof value === "object") {
      sanitized[key] = sanitizeData(value);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

function serializeError(err: unknown): Record<string, unknown> | string {
  if (err instanceof Error) {
    return {
      name: err.name,
      message: err.message,
      stack: err.stack,
      ...(("digest" in err && (err as { digest: string }).digest) ? { digest: (err as { digest: string }).digest } : {}),
      ...(("code" in err && (err as { code: unknown }).code) ? { code: (err as { code: unknown }).code } : {}),
    };
  }
  if (typeof err === "object" && err !== null) {
    return sanitizeData(err) as Record<string, unknown>;
  }
  return String(err);
}

const logListeners: LogListener[] = [];
let isNotifyingListeners = false;

/**
 * Registers a callback to receive error and fatal log events for telemetry/observability.
 */
export function addLogListener(listener: LogListener): () => void {
  logListeners.push(listener);
  return () => {
    const idx = logListeners.indexOf(listener);
    if (idx !== -1) logListeners.splice(idx, 1);
  };
}

function notifyListeners(entry: LogEntry): void {
  if (isNotifyingListeners || logListeners.length === 0) return;
  isNotifyingListeners = true;
  try {
    for (const listener of logListeners) {
      try {
        listener(entry);
      } catch {
        // Listener dispatch errors must never disrupt logging
      }
    }
  } finally {
    isNotifyingListeners = false;
  }
}

function formatProductionLog(
  level: LogLevel,
  message: string,
  error?: unknown,
  context?: unknown
): string {
  const payload: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    level,
    message,
    service: "healthclub-web",
  };

  if (error !== undefined) {
    payload.error = serializeError(error);
  }

  if (context !== undefined) {
    payload.context = sanitizeData(context);
  }

  return JSON.stringify(payload);
}

export const logger = {
  debug(message: string, context?: unknown) {
    if (shouldLog("DEBUG")) {
      if (process.env.NODE_ENV === "production") {
        console.debug(formatProductionLog("DEBUG", message, undefined, context));
      } else {
        console.debug(`[DEBUG] ${message}`, context ? sanitizeData(context) : "");
      }
    }
  },

  info(message: string, context?: unknown) {
    if (shouldLog("INFO")) {
      if (process.env.NODE_ENV === "production") {
        console.info(formatProductionLog("INFO", message, undefined, context));
      } else {
        console.info(`[INFO] ${message}`, context ? sanitizeData(context) : "");
      }
    }
  },

  warn(message: string, context?: unknown) {
    if (shouldLog("WARN")) {
      if (process.env.NODE_ENV === "production") {
        console.warn(formatProductionLog("WARN", message, undefined, context));
      } else {
        console.warn(`[WARN] ${message}`, context ? sanitizeData(context) : "");
      }
    }
  },

  error(message: string, error?: unknown, context?: unknown) {
    if (shouldLog("ERROR")) {
      if (process.env.NODE_ENV === "production") {
        console.error(formatProductionLog("ERROR", message, error, context));
      } else {
        console.error(
          `[ERROR] ${message}`,
          error instanceof Error ? error.stack || error.message : error,
          context ? sanitizeData(context) : ""
        );
      }

      notifyListeners({
        timestamp: new Date().toISOString(),
        level: "ERROR",
        message,
        error,
        context,
      });
    }
  },

  fatal(message: string, error?: unknown, context?: unknown) {
    if (shouldLog("FATAL")) {
      if (process.env.NODE_ENV === "production") {
        console.error(formatProductionLog("FATAL", message, error, context));
      } else {
        console.error(
          `[FATAL] ${message}`,
          error instanceof Error ? error.stack || error.message : error,
          context ? sanitizeData(context) : ""
        );
      }

      notifyListeners({
        timestamp: new Date().toISOString(),
        level: "FATAL",
        message,
        error,
        context,
      });
    }
  },
};
