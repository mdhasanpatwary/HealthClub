import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { cache } from "react";
import { logger } from "@/lib/logger";
import { AdminRole } from "@/services/db";
import {
  withMemoryCache,
  invalidateMemoryCache,
  invalidateMemoryCacheByTag,
} from "@/lib/memoryCache";
import { hasAdminPermission, AdminPermissionKey } from "@/lib/permissions";

export function getSessionSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    const isBuild =
      process.env.NEXT_PHASE === "phase-production-build" ||
      process.env.npm_lifecycle_event === "build" ||
      Boolean(process.env.NEXT_IS_BUILD) ||
      process.argv.some((arg) => typeof arg === "string" && arg.includes("build"));
    if (isBuild) {
      return new TextEncoder().encode("health-club-build-phase-fallback-secret-32-chars");
    }
    if (process.env.NODE_ENV === "production") {
      throw new Error("CRITICAL SECURITY ERROR: SESSION_SECRET is not configured in production environment variables.");
    }
    logger.warn("⚠️ [SECURITY WARNING] SESSION_SECRET is not set in .env. Please configure a 32+ byte secret key.");
    return new TextEncoder().encode("health-club-dev-only-ephemeral-secret-32-chars!!");
  }
  return new TextEncoder().encode(secret);
}

let _cachedKey: Uint8Array | null = null;
let _cachedSecretValue: string | null = null;
function getEncodedKey(): Uint8Array {
  const envSecret = process.env.SESSION_SECRET;
  if (envSecret) {
    if (!_cachedKey || _cachedSecretValue !== envSecret) {
      _cachedKey = new TextEncoder().encode(envSecret);
      _cachedSecretValue = envSecret;
    }
    return _cachedKey;
  }
  return getSessionSecret();
}

export interface SessionPayload {
  userId: string;
  role: "user" | "admin" | "partner" | "partner_staff";
  adminRole?: AdminRole;
  adminName?: string;
  adminEmail?: string;
  staffId?: string;
  staffName?: string;
  deskName?: string;
  staffRole?: "cashier" | "manager";
  partnerId?: string;
  staffUpdatedAt?: number;
  impersonatorAdminId?: string;
  impersonatorAdminRole?: AdminRole;
  impersonatorAdminName?: string;
  expiresAt: Date;
}

/**
 * Encrypts the session payload into a signed JWT.
 */
export async function encrypt(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload, expiresAt: payload.expiresAt.toISOString() })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getEncodedKey());
}

/**
 * Decrypts and verifies a JWT session token.
 */
export async function decrypt(session: string | undefined = ""): Promise<SessionPayload | null> {
  if (!session) return null;
  try {
    const { payload } = await jwtVerify(session, getEncodedKey(), {
      algorithms: ["HS256"],
    });
    return {
      userId: payload.userId as string,
      role: payload.role as "user" | "admin" | "partner" | "partner_staff",
      adminRole: payload.adminRole as AdminRole | undefined,
      adminName: payload.adminName as string | undefined,
      adminEmail: payload.adminEmail as string | undefined,
      staffId: payload.staffId as string | undefined,
      staffName: payload.staffName as string | undefined,
      deskName: payload.deskName as string | undefined,
      staffRole: payload.staffRole as ("cashier" | "manager") | undefined,
      partnerId: payload.partnerId as string | undefined,
      staffUpdatedAt: typeof payload.staffUpdatedAt === "number" ? payload.staffUpdatedAt : undefined,
      impersonatorAdminId: payload.impersonatorAdminId as string | undefined,
      impersonatorAdminRole: payload.impersonatorAdminRole as AdminRole | undefined,
      impersonatorAdminName: payload.impersonatorAdminName as string | undefined,
      expiresAt: new Date(payload.expiresAt as string),
    };
  } catch {
    return null;
  }
}

/**
 * Validates that an active partner staff account is still enabled, exists, and
 * has not had their status deactivated, their organization contract revoked,
 * or password reset after token issuance.
 */
const verifyActivePartnerStaff = cache(
  async (
    staffId: string,
    tokenStaffUpdatedAt?: number
  ): Promise<boolean> => {
    return withMemoryCache(
      `auth:staff:${staffId}:${tokenStaffUpdatedAt ?? 0}`,
      async () => {
        try {
          const { prisma } = await import("@/lib/prisma");
          const staff = await prisma.partnerStaff.findUnique({
            where: { id: staffId },
            select: {
              id: true,
              isActive: true,
              updatedAt: true,
              partner: { select: { id: true, isPartner: true } },
            },
          });

          if (!staff || !staff.isActive || staff.partner?.isPartner === false) {
            return false;
          }

          if (tokenStaffUpdatedAt) {
            const dbUpdatedAt = staff.updatedAt.getTime();
            // Allow 1000ms clock skew / tolerance for token generation precision
            if (dbUpdatedAt > tokenStaffUpdatedAt + 1000) {
              return false;
            }
          }

          return true;
        } catch (error) {
          logger.error("[AUTH] Error verifying active partner staff session:", error);
          return false;
        }
      },
      { ttlMs: 30_000, tags: [`auth:staff:${staffId}`] }
    );
  }
);

/**
 * Validates that an active primary partner organization is still enabled, exists,
 * and has not had their partnership agreement revoked (isPartner !== false).
 * Memoized with React cache() and withMemoryCache to prevent redundant DB roundtrips.
 */
export const verifyActivePartner = cache(
  async (partnerId: string): Promise<boolean> => {
    return withMemoryCache(
      `auth:partner:${partnerId}`,
      async () => {
        try {
          const { prisma } = await import("@/lib/prisma");
          const partner = await prisma.partner.findUnique({
            where: { id: partnerId },
            select: { id: true, isPartner: true },
          });

          if (!partner || partner.isPartner === false) {
            return false;
          }

          return true;
        } catch (error) {
          logger.error("[AUTH] Error verifying active partner session:", error);
          return false;
        }
      },
      { ttlMs: 30_000, tags: [`auth:partner:${partnerId}`] }
    );
  }
);

/**
 * Validates that an active admin account is still enabled, exists, and
 * has not been deactivated, demoted, or deleted.
 * Memoized with React cache() and withMemoryCache to prevent redundant DB roundtrips.
 */
export const verifyActiveAdminUser = cache(
  async (
    userId: string,
    sessionAdminRole?: AdminRole
  ): Promise<{ id: string; role: AdminRole; name: string; email: string } | null> => {
    return withMemoryCache(
      `auth:admin:${userId}:${sessionAdminRole ?? ""}`,
      async () => {
        try {
          const { prisma } = await import("@/lib/prisma");
          const admin = await prisma.adminUser.findUnique({
            where: { id: userId },
            select: { id: true, isActive: true, role: true, name: true, email: true },
          });

          if (!admin || !admin.isActive) {
            return null;
          }

          const validRoles: AdminRole[] = ["super_admin", "content_moderator", "support_staff", "shop_owner"];
          if (!validRoles.includes(admin.role as AdminRole)) {
            return null;
          }

          // Role verification: If the admin was demoted or their role in DB no longer matches sessionAdminRole
          if (sessionAdminRole && admin.role !== sessionAdminRole) {
            return null;
          }

          return {
            id: admin.id,
            role: admin.role as AdminRole,
            name: admin.name,
            email: admin.email,
          };
        } catch (error) {
          logger.error("[AUTH] Error verifying active admin user session:", error);
          return null;
        }
      },
      { ttlMs: 30_000, tags: [`auth:admin:${userId}`] }
    );
  }
);

/**
 * Validates that a member account exists in the database and has not been
 * suspended, banned, or deleted. Members in 'active', 'inactive' (awaiting payment),
 * 'pending_approval', or 'pending_payment' are valid account holders.
 * Memoized with React cache() and withMemoryCache to eliminate repeat DB queries.
 */
export const verifyActiveMemberUser = cache(
  async (userId: string): Promise<boolean> => {
    return withMemoryCache(
      `auth:member:${userId}`,
      async () => {
        try {
          const { prisma } = await import("@/lib/prisma");
          const member = await prisma.member.findUnique({
            where: { id: userId },
            select: { id: true, status: true },
          });

          if (!member) {
            return false;
          }

          if (member.status === "suspended" || member.status === "banned" || member.status === "deleted") {
            return false;
          }

          return true;
        } catch (error) {
          logger.error("[AUTH] Error verifying active member user session:", error);
          return false;
        }
      },
      { ttlMs: 30_000, tags: [`auth:member:${userId}`] }
    );
  }
);

/**
 * Creates a secure HttpOnly cookie session for the logged-in user.
 */
export async function setSessionUser(
  userId: string,
  role: "user" | "admin" | "partner" | "partner_staff" = "user",
  metadata?: {
    adminRole?: AdminRole;
    adminName?: string;
    adminEmail?: string;
    staffId?: string;
    staffName?: string;
    deskName?: string;
    staffRole?: "cashier" | "manager";
    partnerId?: string;
    staffUpdatedAt?: number;
    impersonatorAdminId?: string;
    impersonatorAdminRole?: AdminRole;
    impersonatorAdminName?: string;
  }
) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 1 week
  const session = await encrypt({
    userId,
    role,
    ...metadata,
    expiresAt,
  });
  const cookieStore = await cookies();

  cookieStore.set("session", session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });

  // Client-readable companion indicator cookie to trigger non-blocking client hydration
  cookieStore.set("hc_session_hint", "1", {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });
}

/**
 * Retrieves and verifies the current session from cookies.
 * Returns the decrypted session payload, or null if invalid/missing/revoked.
 * Wrapped in React cache() so multiple server actions, layout guards, and components
 * within the same request lifecycle share the decrypted and verified session without
 * repeat cookie parsing or database checks.
 */
export const getSessionUser = cache(async (): Promise<SessionPayload | null> => {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;
  const session = await decrypt(sessionCookie);
  if (!session) return null;

  // Immediate session invalidation for member (role "user") if suspended, banned, or deleted (skip if admin is impersonating)
  if (session.role === "user" && session.userId && !session.impersonatorAdminId) {
    const isValid = await verifyActiveMemberUser(session.userId);
    if (!isValid) {
      logger.warn(`[AUTH] Revoking invalid/suspended member session for userId: ${session.userId}`);
      try {
        cookieStore.delete("session");
        cookieStore.delete("hc_session_hint");
      } catch {
        // Readonly in RSC render pass
      }
      return null;
    }
  }

  // Immediate session invalidation for primary partner if contract revoked, deactivated, or deleted
  if (session.role === "partner" && session.userId) {
    const isValid = await verifyActivePartner(session.userId);
    if (!isValid) {
      logger.warn(`[AUTH] Revoking invalid/deactivated partner session for userId: ${session.userId}`);
      try {
        cookieStore.delete("session");
        cookieStore.delete("hc_session_hint");
      } catch {
        // Readonly in RSC render pass
      }
      return null;
    }
  }

  // Immediate session invalidation for partner staff if deactivated or password reset
  if (session.role === "partner_staff" && session.staffId) {
    const isValid = await verifyActivePartnerStaff(session.staffId, session.staffUpdatedAt);
    if (!isValid) {
      logger.warn(`[AUTH] Revoking invalid/deactivated partner_staff session for staffId: ${session.staffId}`);
      try {
        cookieStore.delete("session");
        cookieStore.delete("hc_session_hint");
      } catch {
        // Readonly in RSC render pass
      }
      return null;
    }
  }

  // Immediate session invalidation for admin if deactivated, demoted, or deleted
  if (session.role === "admin" && session.userId) {
    const admin = await verifyActiveAdminUser(session.userId, session.adminRole);
    if (!admin) {
      logger.warn(`[AUTH] Revoking invalid/deactivated/demoted admin session for userId: ${session.userId}`);
      try {
        cookieStore.delete("session");
        cookieStore.delete("hc_session_hint");
      } catch {
        // Readonly in RSC render pass
      }
      return null;
    }
    // Synchronize latest active admin attributes
    session.adminRole = admin.role;
    session.adminName = admin.name;
    session.adminEmail = admin.email;
  }

  // Verify impersonator admin if present
  if (session.impersonatorAdminId) {
    const admin = await verifyActiveAdminUser(session.impersonatorAdminId, session.impersonatorAdminRole);
    if (!admin) {
      logger.warn(`[AUTH] Revoking impersonated session because impersonator admin is invalid/inactive: ${session.impersonatorAdminId}`);
      try {
        cookieStore.delete("session");
        cookieStore.delete("hc_session_hint");
      } catch {
        // Readonly in RSC render pass
      }
      return null;
    }
  }

  return session;
});

/**
 * Clears the session cookie, effectively logging out the user.
 */
export async function clearSessionUser() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  cookieStore.delete("hc_session_hint");
}

/**
 * Validates whether the active session belongs to an admin with the required permission.
 * If permission is omitted, verifies that the user is an admin.
 * Returns the session payload if authorized, or null if unauthorized.
 */
export async function assertAdminPermission(
  permission?: AdminPermissionKey
): Promise<SessionPayload | null> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return null;
  if (!permission) return session;
  const role = session.adminRole || "super_admin";
  return hasAdminPermission(role, permission) ? session : null;
}

/**
 * Instantly evicts cached admin verification records across role changes, deactivations, or deletions.
 */
export function invalidateAdminSessionCache(userId: string): void {
  invalidateMemoryCacheByTag(`auth:admin:${userId}`);
}

/**
 * Instantly evicts cached member verification records across status suspensions, profile changes, or bans.
 */
export function invalidateMemberSessionCache(userId: string): void {
  invalidateMemoryCache(`auth:member:${userId}`);
  invalidateMemoryCacheByTag(`auth:member:${userId}`);
}

/**
 * Instantly evicts cached partner organization verification records upon contract changes or deletion.
 */
export function invalidatePartnerSessionCache(partnerId: string): void {
  invalidateMemoryCache(`auth:partner:${partnerId}`);
  invalidateMemoryCacheByTag(`auth:partner:${partnerId}`);
}

/**
 * Instantly evicts cached partner staff verification records upon deactivation, role change, password reset, or deletion.
 */
export function invalidateStaffSessionCache(staffId: string): void {
  invalidateMemoryCacheByTag(`auth:staff:${staffId}`);
}

