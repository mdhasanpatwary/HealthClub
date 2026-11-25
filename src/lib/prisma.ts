import { PrismaClient } from "@/generated/client/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { logger } from "@/lib/logger";

const globalForPrisma = global as unknown as {
  prisma?: PrismaClient;
  pool?: pg.Pool;
};

// Database connection string is resolved dynamically inside getPrismaClient() to support
// edge environments where process.env is injected per-request.

const isProduction = process.env.NODE_ENV === "production";
const isBuild =
  process.env.NEXT_PHASE === "phase-production-build" ||
  process.env.npm_lifecycle_event === "build" ||
  Boolean(process.env.NEXT_IS_BUILD) ||
  process.argv.some((arg) => typeof arg === "string" && arg.includes("build"));

// Connection pool sizing:
// - Build phase (Next.js static site generation): 6 connections per worker prevents pending queue timeouts.
// - Production serverless runtime (Vercel/Node): 2 connections per container (min: 0) to prevent Supavisor connection exhaustion during concurrent crawler bursts.
// - Local development: 10 connections for snappy hot-reload.
const maxPoolSize = process.env.PG_MAX_POOL_SIZE
  ? parseInt(process.env.PG_MAX_POOL_SIZE, 10)
  : isBuild
  ? 6
  : isProduction
  ? 2
  : 10;

// Connection timeout:
// 60s during build (SSG headroom) and 8s during runtime.
// Prevents connection timeouts during cross-region TLS handshakes while failing well within Vercel execution limits.
const connectionTimeoutMillis = process.env.PG_CONNECTION_TIMEOUT_MS
  ? parseInt(process.env.PG_CONNECTION_TIMEOUT_MS, 10)
  : isBuild
  ? 60_000
  : 8_000;

// Idle timeout:
// 60s during build preserves warm TLS connections across static page generations; 10s in runtime
// so idle connection slots are aggressively returned to Supavisor/PgBouncer.
const idleTimeoutMillis = process.env.PG_IDLE_TIMEOUT_MS
  ? parseInt(process.env.PG_IDLE_TIMEOUT_MS, 10)
  : isBuild
  ? 60_000
  : 10_000;

// Statement & Query timeout:
// Cancels queries running longer than 5s in production runtime to prevent hung functions.
// statement_timeout runs on PostgreSQL server; query_timeout runs on the client driver to prevent hung sockets.
const statementTimeoutMillis = process.env.PG_STATEMENT_TIMEOUT_MS
  ? parseInt(process.env.PG_STATEMENT_TIMEOUT_MS, 10)
  : isBuild
  ? 60_000
  : 5_000;

// Lock timeout: abort statements that wait longer than 3s to acquire a lock in production runtime
const lockTimeoutMillis = isBuild ? 30_000 : 3_000;

// Idle in transaction timeout: terminates transactions left idle/uncommitted after 4s
const idleInTransactionTimeoutMillis = isBuild ? 60_000 : 4_000;

// Max connection recycling: recycle socket after 7,500 operations to prevent memory leaks in warm lambdas
const maxUses = process.env.PG_MAX_USES
  ? parseInt(process.env.PG_MAX_USES, 10)
  : 7_500;

const globalWithKey = globalForPrisma as {
  prisma?: PrismaClient;
  pool?: pg.Pool;
  currentPoolKey?: string;
};

function getPrismaClient(): PrismaClient {
  if (globalWithKey.prisma) {
    return globalWithKey.prisma;
  }

  let connectionString = process.env.DATABASE_URL || process.env.DIRECT_URL;

  const isLocalDb = Boolean(
    connectionString &&
      (connectionString.includes("localhost") ||
        connectionString.includes("127.0.0.1") ||
        connectionString.includes(".local") ||
        connectionString.includes("sslmode=disable"))
  );

  // If using Supabase pooler on port 6543 (transaction mode), ensure ?pgbouncer=true is present
  if (
    connectionString &&
    !isLocalDb &&
    connectionString.includes("pooler.supabase.com:6543") &&
    !connectionString.includes("pgbouncer=true")
  ) {
    const separator = connectionString.includes("?") ? "&" : "?";
    connectionString = `${connectionString}${separator}pgbouncer=true`;
  }

  // Log diagnostic warning if remote production database is configured with direct port 5432 instead of transaction pooler
  if (isProduction && !isLocalDb && connectionString && connectionString.includes(":5432")) {
    logger.warn(
      "[Prisma:pg.Pool] DATABASE_URL is pointing to direct/session port 5432 instead of Supavisor connection pooler (port 6543 with ?pgbouncer=true). This may risk connection exhaustion under load."
    );
  }

  const poolKey = `${connectionString}_ssl:${!isLocalDb}`;

  // Reuse pool, adapter, and PrismaClient across hot-reloads (dev) AND serverless cold starts (prod),
  // recreating only when connectionString or local SSL mode changes so error listeners never accumulate.
  if (!globalWithKey.pool || globalWithKey.currentPoolKey !== poolKey) {
    if (globalWithKey.pool) {
      globalWithKey.pool.removeAllListeners("error");
      globalWithKey.pool.end().catch(() => {});
    }
    globalWithKey.currentPoolKey = poolKey;
    globalWithKey.pool = new pg.Pool({
      connectionString,
      min: 0,                         // Scale down to 0 connections when container is idle
      max: maxPoolSize,
      idleTimeoutMillis,
      connectionTimeoutMillis,
      statement_timeout: statementTimeoutMillis,
      query_timeout: statementTimeoutMillis,
      lock_timeout: lockTimeoutMillis,
      idle_in_transaction_session_timeout: idleInTransactionTimeoutMillis,
      allowExitOnIdle: true,          // Allow Node.js event loop to exit cleanly in serverless
      maxUses,                        // Recycle connections to prevent memory accumulation in warm lambdas
      maxLifetimeSeconds: 1800,       // 30-minute max lifetime per connection
      keepAlive: true,                // Send TCP keep-alive packets to prevent cloud firewalls dropping idle sockets
      keepAliveInitialDelayMillis: 10_000,
      application_name: isBuild
        ? "healthclub-build"
        : isProduction
        ? "healthclub-serverless"
        : "healthclub-dev",
      ssl: isLocalDb ? false : { rejectUnauthorized: false },
    });

    // Catch unhandled errors on idle clients to prevent Node process termination
    globalWithKey.pool.on("error", (err) => {
      logger.error("[Prisma:pg.Pool] Unexpected idle client error:", err);
    });

    globalWithKey.prisma = undefined;
  }

  if (globalWithKey.prisma) {
    return globalWithKey.prisma;
  }

  const adapter = new PrismaPg(globalWithKey.pool!, {
    disposeExternalPool: false,
    onPoolError: (err) => {
      logger.error("[PrismaPg:Adapter] Pool error:", err);
    },
    onConnectionError: (err) => {
      logger.error("[PrismaPg:Adapter] Connection error:", err);
    },
  });

  const client = new PrismaClient({
    adapter,
    log: isProduction ? ["error"] : ["error", "warn"],
  });

  globalWithKey.prisma = client;

  return client;
}

// Lazy proxy so that PrismaClient and pg.Pool are only instantiated when first accessed inside a request handler,
// avoiding connection crashes during Cloudflare Worker script evaluation before process.env is injected.
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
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
  if (!globalWithKey.pool) return null;
  const cs = process.env.DATABASE_URL || process.env.DIRECT_URL || "";
  return {
    totalCount: globalWithKey.pool.totalCount,
    idleCount: globalWithKey.pool.idleCount,
    waitingCount: globalWithKey.pool.waitingCount,
    maxPoolSize,
    isPoolerPort: cs.includes(":6543"),
    isProduction,
  };
}

/**
 * Validates database connectivity with a lightweight ping query.
 */
export async function checkDbConnection(): Promise<{ ok: boolean; latencyMs: number; error?: string }> {
  const start = Date.now();
  try {
    await withDbRetry(async () => {
      await prisma.$queryRaw`SELECT 1 as ping`;
    }, 1, 150);
    return { ok: true, latencyMs: Date.now() - start };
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
 * to prevent cascading connection delays and keep execution well under Vercel function limits.
 */
export async function withDbRetry<T>(
  operation: () => Promise<T>,
  retries = isProduction ? 1 : 2,
  delayMs = isProduction ? 250 : 500
): Promise<T> {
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

      if (attempt >= retries || !isTimeout) {
        throw err;
      }

      logger.warn(
        `[Prisma:withDbRetry] Retrying DB operation after transient connection error (attempt ${attempt}/${retries}): ${err instanceof Error ? err.message : String(err)}`
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
    }
  }
}
