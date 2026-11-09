"use server";

import { prisma } from "@/lib/prisma";
import { Member, AdminRole } from "@/services/db";
import { hashPassword, verifyPassword } from "@/lib/crypto";
import { setSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { checkRateLimit, resetRateLimit, getClientIp, RATE_LIMIT_RULES } from "@/lib/rateLimit";
import { timingSafeEqual } from "crypto";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "healthclubfeni@gmail.com";

function safeCompareSecret(input: string, expected?: string): boolean {
  if (!input || !expected) return false;
  const inputBuf = Buffer.from(input, "utf-8");
  const expectedBuf = Buffer.from(expected, "utf-8");
  if (inputBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(inputBuf, expectedBuf);
}

function formatDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export async function loginAdminAction(
  identifier: string,
  passwordInput: string
): Promise<{ success: boolean; member?: Member; message?: string; error?: string }> {
  try {
    const ip = await getClientIp();
    const normalizedIdentifier = identifier.trim().toLowerCase();

    // 1. IP-level rate limiting for admin login
    const ipLimit = checkRateLimit(
      `admin_login_ip:${ip}`,
      RATE_LIMIT_RULES.ADMIN_LOGIN_PER_IP.limit,
      RATE_LIMIT_RULES.ADMIN_LOGIN_PER_IP.windowMs
    );
    if (!ipLimit.success) {
      logger.warn(`Admin login rate limit exceeded for IP: ${ip}`);
      return { success: false, error: "RATE_LIMITED", message: ipLimit.message };
    }

    // 2. Account-level rate limiting for admin login
    const idLimit = checkRateLimit(
      `admin_login_id:${normalizedIdentifier}`,
      RATE_LIMIT_RULES.ADMIN_LOGIN_PER_IDENTIFIER.limit,
      RATE_LIMIT_RULES.ADMIN_LOGIN_PER_IDENTIFIER.windowMs
    );
    if (!idLimit.success) {
      logger.warn(`Admin login rate limit exceeded for identifier: ${normalizedIdentifier}`);
      return { success: false, error: "RATE_LIMITED", message: idLimit.message };
    }

    const isEmail = identifier.includes("@");

    // 1. Search AdminUser table first
    let adminUser = isEmail
      ? await prisma.adminUser.findUnique({
          where: { email: normalizedIdentifier },
          select: { id: true, name: true, email: true, phone: true, password: true, role: true, isActive: true },
        })
      : await prisma.adminUser.findUnique({
          where: { phone: identifier.trim() },
          select: { id: true, name: true, email: true, phone: true, password: true, role: true, isActive: true },
        });

    if (!adminUser && !isEmail) {
      adminUser = await prisma.adminUser.findUnique({
        where: { id: identifier.trim() },
        select: { id: true, name: true, email: true, phone: true, password: true, role: true, isActive: true },
      });
    }

    // 2. Auto-seed initial root super_admin ONLY if admin_users table is empty and credentials match configured setup secret
    if (!adminUser) {
      const totalAdminUsers = await prisma.adminUser.count();
      const rootAdminEmail = ADMIN_EMAIL.trim().toLowerCase();
      if (
        totalAdminUsers === 0 &&
        (normalizedIdentifier === rootAdminEmail || identifier.trim() === "01711112222")
      ) {
        const initialAdminSecret =
          process.env.INITIAL_ADMIN_PASSWORD ||
          process.env.ADMIN_INITIAL_PASSWORD ||
          process.env.ADMIN_SETUP_SECRET ||
          (process.env.NODE_ENV !== "production" ? "dev-admin-setup-2026" : undefined);

        if (!initialAdminSecret) {
          logger.error(
            "[SECURITY] admin_users table is empty. In production, configure INITIAL_ADMIN_PASSWORD or ADMIN_SETUP_SECRET in environment variables to bootstrap the root super_admin."
          );
        } else if (safeCompareSecret(passwordInput, initialAdminSecret)) {
          logger.info(`[SECURITY] Bootstrapping initial root super_admin account for ${rootAdminEmail}`);
          adminUser = await prisma.adminUser.create({
            data: {
              id: "admin_root",
              name: "Super Admin",
              email: rootAdminEmail,
              phone: identifier.trim().startsWith("01") ? identifier.trim() : "01711112222",
              password: hashPassword(passwordInput),
              role: "super_admin",
              isActive: true,
              lastLoginAt: new Date(),
            },
            select: { id: true, name: true, email: true, phone: true, password: true, role: true, isActive: true },
          });
        }
      }
    }

    if (!adminUser) {
      return { success: false, error: "INVALID_CREDENTIALS", message: "অ্যাডমিন ব্যবহারকারী খুঁজে পাওয়া যায়নি অথবা লগইন তথ্য সঠিক নয়।" };
    }

    if (!adminUser.isActive) {
      return { success: false, error: "ACCOUNT_DEACTIVATED", message: "আপনার এডমিন অ্যাকাউন্টটি নিষ্ক্রিয় করা হয়েছে। কর্তৃপক্ষের সাথে যোগাযোগ করুন।" };
    }

    if (!verifyPassword(passwordInput, adminUser.password)) {
      return { success: false, error: "INVALID_CREDENTIALS", message: "লগইন তথ্য অথবা পাসওয়ার্ড সঠিক নয়।" };
    }

    resetRateLimit(`admin_login_id:${normalizedIdentifier}`);

    await prisma.adminUser.update({
      where: { id: adminUser.id },
      data: { lastLoginAt: new Date() },
      select: { id: true },
    });

    await setSessionUser(adminUser.id, "admin", {
      adminRole: adminUser.role as AdminRole,
      adminName: adminUser.name,
      adminEmail: adminUser.email,
    });

    return {
      success: true,
      member: {
        id: adminUser.id,
        name: adminUser.name,
        phone: adminUser.phone || "",
        email: adminUser.email,
        tier: "founding",
        status: "active",
        joinedDate: formatDate(new Date()),
        expiryDate: "2099-12-31",
        totalSaved: 0,
        emailVerified: true,
        role: "admin",
        adminRole: adminUser.role as AdminRole,
      } as Member,
    };
  } catch (error) {
    logger.error("Error in loginAdminAction:", error);
    return {
      success: false,
      error: "SERVER_ERROR",
      message: "লগইন করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।",
    };
  }
}
