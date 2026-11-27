"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { Member, AdminRole } from "@/services/db";
import { verifyPassword } from "@/lib/crypto";
import { getSessionUser, setSessionUser, clearSessionUser, verifyActiveAdminUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import {
  checkRateLimit,
  checkPersistentRateLimit,
  resetPersistentRateLimit,
  getClientIp,
  RATE_LIMIT_RULES,
} from "@/lib/rateLimit";
import { loginAdminAction as loginAdminActionImpl } from "./adminAuthActions";

const MEMBER_SESSION_SELECT = {
  id: true,
  name: true,
  phone: true,
  email: true,
  tier: true,
  status: true,
  joinedDate: true,
  expiryDate: true,
  totalSaved: true,
  address: true,
  birthDate: true,
  profession: true,
  emailVerified: true,
  bkashTxnId: true,
  lastLoginAt: true,
  lastActiveAt: true,
  loginCount: true,
  authProvider: true,
  lastLoginMethod: true,
} as const;

const MEMBER_AUTH_SELECT = {
  ...MEMBER_SESSION_SELECT,
  password: true,
} as const;

function formatDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function toSafeMember(m: {
  joinedDate: Date;
  expiryDate: Date;
  birthDate?: Date | null;
  [key: string]: unknown;
}): Member {
  const safe = { ...m } as unknown as Partial<Member>;
  delete safe.password;
  delete safe.verificationCode;
  return {
    ...safe,
    email: safe.email || undefined,
    joinedDate: formatDate(m.joinedDate),
    expiryDate: formatDate(m.expiryDate),
    address: safe.address || undefined,
    birthDate: m.birthDate ? formatDate(m.birthDate) : undefined,
    profession: safe.profession || undefined,
    profilePictureUrl: safe.profilePictureUrl || undefined,
    lastLoginAt: m.lastLoginAt ? (m.lastLoginAt instanceof Date ? m.lastLoginAt.toISOString() : String(m.lastLoginAt)) : undefined,
    lastActiveAt: m.lastActiveAt ? (m.lastActiveAt instanceof Date ? m.lastActiveAt.toISOString() : String(m.lastActiveAt)) : undefined,
    loginCount: typeof m.loginCount === "number" ? m.loginCount : 0,
    authProvider: ((m as { authProvider?: string | null }).authProvider as Member["authProvider"]) || "credentials",
    lastLoginMethod: ((m as { lastLoginMethod?: string | null }).lastLoginMethod as Member["lastLoginMethod"]) || "credentials",
  } as Member;
}

export async function loginMemberAction(
  identifier: string,
  passwordInput: string
): Promise<{ success: boolean; member?: Member; message?: string; error?: string }> {
  try {
    const ip = await getClientIp();
    const cleanId = identifier.trim().toLowerCase();

    // 1. IP-level rate limiting (15 attempts / 10 mins)
    const ipLimit = checkRateLimit(
      `login_ip:${ip}`,
      RATE_LIMIT_RULES.LOGIN_PER_IP.limit,
      RATE_LIMIT_RULES.LOGIN_PER_IP.windowMs
    );
    if (!ipLimit.success) {
      return { success: false, error: "RATE_LIMITED", message: ipLimit.message };
    }

    // 2. Account-level rate limiting (5 attempts / 10 mins) with persistent multi-instance synchronization
    const idLimit = await checkPersistentRateLimit(
      `login_id:${cleanId}`,
      RATE_LIMIT_RULES.LOGIN_PER_IDENTIFIER.limit,
      RATE_LIMIT_RULES.LOGIN_PER_IDENTIFIER.windowMs
    );
    if (!idLimit.success) {
      return { success: false, error: "RATE_LIMITED", message: idLimit.message };
    }

    const trimmedId = identifier.trim();
    const isEmail = trimmedId.includes("@");
    let m = isEmail
      ? await prisma.member.findFirst({
          where: { email: { equals: cleanId, mode: "insensitive" } },
          select: MEMBER_AUTH_SELECT,
        })
      : await prisma.member.findUnique({ where: { phone: trimmedId }, select: MEMBER_AUTH_SELECT });

    if (!m && !isEmail) {
      m = await prisma.member.findUnique({ where: { id: trimmedId }, select: MEMBER_AUTH_SELECT });
    }

    if (!m) {
      const adminExists = await prisma.adminUser.findFirst({
        where: {
          OR: [
            { email: cleanId },
            { phone: identifier.trim() },
            { id: identifier.trim() },
          ],
        },
        select: { id: true },
      });
      if (adminExists) {
        return {
          success: false,
          error: "ADMIN_ACCOUNT",
          message: "এটি একটি এডমিন অ্যাকাউন্ট। এডমিন লগইন করতে /login/admin এ যান।",
        };
      }
      return { success: false, error: "INVALID_CREDENTIALS", message: "মেম্বারশিপ আইডি, ফোন নম্বর বা পাসওয়ার্ড সঠিক নয়।" };
    }

    const isValid = verifyPassword(passwordInput, m.password);
    if (!isValid) {
      return { success: false, error: "INVALID_CREDENTIALS", message: "মেম্বারশিপ আইডি, ফোন নম্বর বা পাসওয়ার্ড সঠিক নয়।" };
    }

    await resetPersistentRateLimit(`login_id:${cleanId}`);

    const now = new Date();
    await prisma.member.update({
      where: { id: m.id },
      data: {
        lastLoginAt: now,
        lastActiveAt: now,
        loginCount: { increment: 1 },
        lastLoginMethod: "credentials",
      },
    }).catch((err) => {
      logger.warn(`Failed to update lastLoginAt for member ${m.id}:`, err);
    });

    const safeMember = toSafeMember({
      ...m,
      lastLoginAt: now,
      lastActiveAt: now,
      loginCount: ((m as { loginCount?: number }).loginCount || 0) + 1,
    });

    await setSessionUser(safeMember.id, "user");
    return { success: true, member: safeMember };
  } catch (error) {
    logger.error("Error in loginMemberAction:", error);
    return { success: false, error: "SERVER_ERROR", message: "লগইন করতে সমস্যা হয়েছে।" };
  }
}

export async function loginAdminAction(
  identifier: string,
  passwordInput: string
): Promise<{ success: boolean; member?: Member; message?: string; error?: string }> {
  return loginAdminActionImpl(identifier, passwordInput);
}

export async function logoutMemberAction(): Promise<boolean> {
  try {
    const session = await getSessionUser();
    // If this session is an admin currently impersonating, revert to the admin session rather than terminating it
    if (session?.impersonatorAdminId) {
      const admin = await verifyActiveAdminUser(session.impersonatorAdminId, session.impersonatorAdminRole);
      if (admin) {
        await setSessionUser(admin.id, "admin", {
          adminRole: admin.role,
          adminName: admin.name,
          adminEmail: admin.email,
        });
        logger.info(`[AUTH] Impersonation session reverted to admin ${admin.id} during logoutMemberAction.`);
        return true;
      }
    }

    await clearSessionUser();
    return true;
  } catch (error) {
    logger.error("Error in logoutMemberAction:", error);
    return false;
  }
}

export async function getCurrentSessionMemberAction(): Promise<Member | null> {
  try {
    const session = await getSessionUser();
    if (!session || !session.userId) {
      try {
        const cookieStore = await cookies();
        cookieStore.delete("hc_session_hint");
      } catch {}
      return null;
    }

    try {
      const cookieStore = await cookies();
      if (!cookieStore.has("hc_session_hint")) {
        cookieStore.set("hc_session_hint", "1", {
          httpOnly: false,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          expires: session.expiresAt,
          path: "/",
        });
      }
    } catch {}

    if (session.role === "admin") {
      const admin = await prisma.adminUser.findUnique({
        where: { id: session.userId },
        select: { id: true, name: true, email: true, phone: true, role: true, isActive: true },
      });
      if (!admin || !admin.isActive) return null;
      return {
        id: admin.id,
        name: admin.name,
        phone: admin.phone || "",
        email: admin.email,
        tier: "founding",
        status: "active",
        joinedDate: "2024-01-01",
        expiryDate: "2099-12-31",
        totalSaved: 0,
        emailVerified: true,
        role: "admin",
        adminRole: admin.role as AdminRole,
      } as Member;
    }

    const m = await prisma.member.findUnique({
      where: { id: session.userId },
      select: MEMBER_SESSION_SELECT,
    });
    if (!m) return null;
    return toSafeMember(m);
  } catch (error) {
    logger.error("Error in getCurrentSessionMemberAction:", error);
    return null;
  }
}
