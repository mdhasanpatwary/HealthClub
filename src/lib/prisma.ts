import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { logger } from "@/lib/logger";

const globalForPrisma = global as unknown as {
  prisma?: PrismaClient;
  pool?: pg.Pool;
  currentPoolKey?: string;
};

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production";
}

function isBuildPhase(): boolean {
  return (
    process.env.NEXT_PHASE === "phase-production-build" ||
    process.env.npm_lifecycle_event === "build" ||
    Boolean(process.env.NEXT_IS_BUILD) ||
    process.argv.some((arg) => typeof arg === "string" && arg.includes("build"))
  );
}


function getPoolSettings() {
  const isProd = isProductionRuntime();
  const isBuild = isBuildPhase();

  const maxPoolSize = process.env.PG_MAX_POOL_SIZE
    ? parseInt(process.env.PG_MAX_POOL_SIZE, 10)
    : isBuild
    ? 6
    : isProd
    ? 2
    : 10;

  const connectionTimeoutMillis = process.env.PG_CONNECTION_TIMEOUT_MS
    ? parseInt(process.env.PG_CONNECTION_TIMEOUT_MS, 10)
    : isBuild
    ? 60_000
    : 8_000;

  const idleTimeoutMillis = process.env.PG_IDLE_TIMEOUT_MS
    ? parseInt(process.env.PG_IDLE_TIMEOUT_MS, 10)
    : isBuild
    ? 60_000
    : 10_000;

  const statementTimeoutMillis = process.env.PG_STATEMENT_TIMEOUT_MS
    ? parseInt(process.env.PG_STATEMENT_TIMEOUT_MS, 10)
    : isBuild
    ? 60_000
    : 5_000;

  const lockTimeoutMillis = isBuild ? 30_000 : 3_000;
  const idleInTransactionTimeoutMillis = isBuild ? 60_000 : 4_000;
  const maxUses = process.env.PG_MAX_USES ? parseInt(process.env.PG_MAX_USES, 10) : 7_500;

  return {
    isProd,
    isBuild,
    maxPoolSize,
    connectionTimeoutMillis,
    idleTimeoutMillis,
    statementTimeoutMillis,
    lockTimeoutMillis,
    idleInTransactionTimeoutMillis,
    maxUses,
  };
}

function resolveConnectionConfig(preferDirect = false): {
  connectionString: string;
  isLocalDb: boolean;
} {
  let connectionString = preferDirect
    ? process.env.DIRECT_URL || process.env.DATABASE_URL || ""
    : process.env.DATABASE_URL || process.env.DIRECT_URL || "";

  if (!connectionString) {
    throw new Error(
      "[Prisma] DATABASE_URL and DIRECT_URL are not configured in environment variables."
    );
  }

  const isLocalDb =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1") ||
    connectionString.includes(".local") ||
    connectionString.includes("sslmode=disable");

  // If using Supabase pooler on port 6543 (transaction mode), ensure ?pgbouncer=true is present
  if (
    !isLocalDb &&
    connectionString.includes("pooler.supabase.com:6543") &&
    !connectionString.includes("pgbouncer=true")
  ) {
    const separator = connectionString.includes("?") ? "&" : "?";
    connectionString = `${connectionString}${separator}pgbouncer=true`;
  }

  return { connectionString, isLocalDb };
}

function createPrismaFromPool(pool: pg.Pool, isProd: boolean): PrismaClient {
  const adapter = new PrismaPg(pool, {
    disposeExternalPool: false,
    onPoolError: (err) => {
      logger.error("[PrismaPg:Adapter] Pool error:", err);
    },
    onConnectionError: (err) => {
      logger.error("[PrismaPg:Adapter] Connection error:", err);
    },
  });

  return new PrismaClient({
    adapter,
    log: isProd ? ["error"] : ["error", "warn"],
  });
}

function getPrismaClient(): PrismaClient {
  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma;
  }

  const { connectionString, isLocalDb } = resolveConnectionConfig();
  const settings = getPoolSettings();
  const poolKey = `${connectionString}_ssl:${!isLocalDb}`;

  // Reuse pool, adapter, and PrismaClient across hot-reloads (dev) AND Node serverless cold starts (prod),
  // recreating only when connectionString or local SSL mode changes so error listeners never accumulate.
  if (!globalForPrisma.pool || globalForPrisma.currentPoolKey !== poolKey) {
    if (globalForPrisma.pool) {
      globalForPrisma.pool.removeAllListeners("error");
      globalForPrisma.pool.end().catch(() => {});
    }
    globalForPrisma.currentPoolKey = poolKey;
    globalForPrisma.pool = new pg.Pool({
      connectionString,
      min: 0, // Scale down to 0 connections when container is idle
      max: settings.maxPoolSize,
      idleTimeoutMillis: settings.idleTimeoutMillis,
      connectionTimeoutMillis: settings.connectionTimeoutMillis,
      statement_timeout: settings.statementTimeoutMillis,
      query_timeout: settings.statementTimeoutMillis,
      lock_timeout: settings.lockTimeoutMillis,
      idle_in_transaction_session_timeout: settings.idleInTransactionTimeoutMillis,
      allowExitOnIdle: true, // Allow Node.js event loop to exit cleanly in serverless
      maxUses: settings.maxUses, // Recycle connections to prevent memory accumulation in warm lambdas
      maxLifetimeSeconds: 1800, // 30-minute max lifetime per connection
      keepAlive: true, // Send TCP keep-alive packets to prevent cloud firewalls dropping idle sockets
      keepAliveInitialDelayMillis: 10_000,
      application_name: settings.isBuild
        ? "healthclub-build"
        : settings.isProd
        ? "healthclub-serverless"
        : "healthclub-dev",
      ssl: isLocalDb ? false : { rejectUnauthorized: false },
    });

    // Catch unhandled errors on idle clients to prevent Node process termination
    globalForPrisma.pool.on("error", (err) => {
      logger.error("[Prisma:pg.Pool] Unexpected idle client error:", err);
    });

    globalForPrisma.prisma = undefined;
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaFromPool(globalForPrisma.pool, settings.isProd);
  }

  return globalForPrisma.prisma;
}

// Lazy proxy so that PrismaClient and pg.Pool are only instantiated when first accessed inside a request handler,
// avoiding connection crashes during cold start or build phase before process.env is injected.
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    let client = getPrismaClient();
    if (
      !isProductionRuntime() &&
      typeof prop === "string" &&
      !prop.startsWith("$") &&
      !prop.startsWith("_") &&
      !(prop in client)
    ) {
      // Hot-reload guard: if a new model (e.g. expense) was generated while dev server was running,
      // invalidate cached PrismaClient instance so it re-instantiates with updated model delegates.
      globalForPrisma.prisma = undefined;
      client = getPrismaClient();
    }
    const val = Reflect.get(client, prop);
    return typeof val === "function" ? val.bind(client) : val;
  },
});

/**
 * Diagnostics & Pool State Information
 */
export interface DbPoolStatus {
  totalCount: number;
  idleCount: number;
  waitingCount: number;
  maxPoolSize: number;
  isPoolerPort: boolean;
  isProduction: boolean;
}

export function getDbPoolStatus(): DbPoolStatus | null {
  if (!globalForPrisma.pool) return null;
  const cs = process.env.DATABASE_URL || process.env.DIRECT_URL || "";
  const settings = getPoolSettings();
  return {
    totalCount: globalForPrisma.pool.totalCount,
    idleCount: globalForPrisma.pool.idleCount,
    waitingCount: globalForPrisma.pool.waitingCount,
    maxPoolSize: settings.maxPoolSize,
    isPoolerPort: cs.includes(":6543"),
    isProduction: settings.isProd,
  };
}

/**
 * Validates database connectivity with a lightweight ping query.
 */
export async function checkDbConnection(): Promise<{ ok: boolean; latencyMs: number; error?: string; host?: string }> {
  const start = Date.now();
  try {
    await withDbRetry(async () => {
      await prisma.$queryRaw`SELECT 1 as ping`;
    }, 2, 200);
    const { connectionString } = resolveConnectionConfig();
    const host = connectionString.includes("@") ? connectionString.split("@")[1].split("/")[0] : undefined;
    return { ok: true, latencyMs: Date.now() - start, host };
  } catch (err: unknown) {
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

/**
 * Executes a database operation with automatic retry on transient connection timeouts.
 * In production serverless runtime, limits to 1 retry (2 total attempts) with a short 250ms backoff
 * to prevent cascading connection delays and keep execution well under serverless execution limits.
 */
export async function withDbRetry<T>(
  operation: () => Promise<T>,
  retries?: number,
  delayMs?: number
): Promise<T> {
  const isProd = isProductionRuntime();
  const maxRetries = retries ?? (isProd ? 1 : 2);
  const backoffMs = delayMs ?? (isProd ? 250 : 500);
  let attempt = 0;
  while (true) {
    try {
      return await operation();
    } catch (err: unknown) {
      attempt++;
      const isTimeout =
        err instanceof Error &&
        (err.message.includes("timeout exceeded") ||
          err.message.includes("connection timeout") ||
          err.message.includes("Connection terminated") ||
          err.message.includes("ETIMEDOUT") ||
          err.message.includes("ECONNRESET") ||
          err.message.includes("Connection terminated unexpectedly") ||
          err.message.includes("remaining connection slots are reserved") ||
          err.message.includes("sorry, too many clients already") ||
          err.message.includes("canceling statement due to statement timeout"));

      if (attempt >= maxRetries || !isTimeout) {
        throw err;
      }

      logger.warn(
        `[Prisma:withDbRetry] Retrying DB operation after transient connection error (attempt ${attempt}/${maxRetries}): ${err instanceof Error ? err.message : String(err)}`
      );
      await new Promise((resolve) => setTimeout(resolve, backoffMs * attempt));
    }
  }
}
