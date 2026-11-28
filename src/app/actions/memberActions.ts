"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { Member, PublicMemberVerification, Transaction } from "@/services/db";
import { hashPassword, generateSecurePassword } from "@/lib/crypto";
import { getSessionUser, setSessionUser } from "@/lib/session";
import { sendWelcomeEmail } from "@/lib/mail";
import { logger } from "@/lib/logger";
import { SITE_URL } from "@/lib/siteConfig";
import { updateTag } from "next/cache";
import { isMemberTxAllowedAction, getCachedPaymentSettings } from "./systemSettingsActions";
import { TRANSACTION_SELECT_FIELDS, mapPrismaTransaction } from "@/lib/transactionFormat";
import {
  checkRateLimit,
  getClientIp,
  RATE_LIMIT_RULES,
} from "@/lib/rateLimit";

import {
  memberRegistrationSchema,
  adminAddMemberSchema,
} from "@/lib/validations/member";
import { ensureStorageUrl } from "@/services/storageService";
import { MEMBER_DETAIL_SELECT_FIELDS, mapPrismaMember } from "@/lib/memberFormat";

function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "healthclubfeni@gmail.com").trim().toLowerCase();
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}


// --- MEMBERS ACTIONS ---

export async function addMemberAction(
  member: Omit<Member, "id" | "status" | "joinedDate" | "expiryDate" | "totalSaved"> & { password?: string }
): Promise<Member | { error: string }> {
  const ip = await getClientIp();
  const session = await getSessionUser();
  const isAdmin = session?.role === "admin";

  if (!isAdmin) {
    const rateLimit = checkRateLimit(
      `register:${ip}`,
      RATE_LIMIT_RULES.REGISTRATION_PER_IP.limit,
      RATE_LIMIT_RULES.REGISTRATION_PER_IP.windowMs
    );
    if (!rateLimit.success) {
      return { error: rateLimit.message || "খুব বেশি রেজিস্ট্রেশন অনুরোধ করা হয়েছে। অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন।" };
    }

    const parsed = memberRegistrationSchema.safeParse(member);
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message || "সঠিক তথ্য দিন।" };
    }
  } else {
    const parsed = adminAddMemberSchema.safeParse(member);
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message || "সঠিক তথ্য দিন।" };
    }
  }

  const normalizedEmail = member.email ? member.email.trim().toLowerCase() : null;
  const normalizedPhone = member.phone ? member.phone.trim() : "";
  const rootAdminEmail = getAdminEmail();

  if (normalizedEmail && normalizedEmail === rootAdminEmail) {
    return { error: "এই ইমেইল অ্যাড্রেসটি দিয়ে সাধারণ অ্যাকাউন্ট তৈরি করা যাবে না।" };
  }

  try {
    const [existingAdmin, existingMember] = await withDbRetry(() =>
      Promise.all([
        prisma.adminUser.findFirst({
          where: {
            OR: [
              { phone: normalizedPhone },
              ...(normalizedEmail ? [{ email: normalizedEmail }] : []),
            ],
          },
          select: { id: true },
        }),
        prisma.member.findFirst({
          where: {
            OR: [
              { phone: normalizedPhone },
              ...(normalizedEmail ? [{ email: { equals: normalizedEmail, mode: "insensitive" as const } }] : []),
            ],
          },
          select: { phone: true, email: true },
        }),
      ])
    );

    if (existingAdmin) {
      return { error: "এই ইমেইল বা মোবাইল নম্বরটি দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।" };
    }

    if (existingMember) {
      if (existingMember.phone === normalizedPhone) {
        return { error: "এই মোবাইল নম্বরটি দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।" };
      }
      if (normalizedEmail && existingMember.email?.trim().toLowerCase() === normalizedEmail) {
        return { error: "এই ইমেইল অ্যাড্রেসটি দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।" };
      }
    }
  } catch (error: unknown) {
    logger.error("Error checking existing member in addMemberAction:", error);
    return { error: "ডাটাবেজ সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।" };
  }


  let rawPassword = member.password?.trim();
  if (!rawPassword || rawPassword.length < 6) {
    if (isAdmin) {
      rawPassword = generateSecurePassword(10);
    } else {
      return { error: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" };
    }
  }
  const hashedPassword = hashPassword(rawPassword);

  // If Admin is adding a member directly, insert into database immediately as verified
  if (isAdmin) {
    const year = new Date().getFullYear();
    const rand = crypto.randomUUID().slice(0, 8).toUpperCase();
    const newId = `HC-${year}-${rand}`;
    const isFreeTier = member.tier === "free" || member.tier === "founding";
    const joined = new Date();
    const expiry = new Date();
    if (isFreeTier) {
      // Free digital card is lifetime valid (50 years into the future - no renewal fee)
      expiry.setFullYear(joined.getFullYear() + 50);
    } else {
      // Premium tier valid for 1 year
      expiry.setFullYear(joined.getFullYear() + 1);
    }

    const profilePicUrl = (await ensureStorageUrl(member.profilePictureUrl, "members", newId)) || null;

    try {
      const m = await withDbRetry(() =>
        prisma.member.create({
          data: {
            id: newId,
            name: member.name,
            phone: normalizedPhone,
            email: normalizedEmail,
            password: hashedPassword,
            tier: member.tier,
            status: "active",
            joinedDate: joined,
            expiryDate: expiry,
            qrCodeUrl:
              member.qrCodeUrl && !member.qrCodeUrl.includes("api.qrserver.com")
                ? member.qrCodeUrl
                : `/api/qr?size=200x200&data=${encodeURIComponent(`${SITE_URL}/verify/${newId}`)}`,
            totalSaved: 0,
            address: member.address || null,
            birthDate: member.birthDate ? new Date(member.birthDate) : null,
            profession: member.profession || null,
            profilePictureUrl: profilePicUrl,
            emailVerified: true,
            discountAmount: member.discountAmount ?? 0,
            authProvider: "credentials",
            lastLoginMethod: "credentials",
          },
        })
      );

      // Post-commit side-effect: Isolate cache invalidation
      try {
        updateTag("admin-stats");
      } catch (tagErr) {
        logger.warn("[addMemberAction:admin] Non-critical cache invalidation error:", tagErr);
      }

      return {
        ...m,
        email: m.email || undefined,
        joinedDate: formatDate(m.joinedDate),
        expiryDate: formatDate(m.expiryDate),
        address: m.address || undefined,
        birthDate: m.birthDate ? formatDate(m.birthDate) : undefined,
        profession: m.profession || undefined,
        profilePictureUrl: m.profilePictureUrl || undefined,
        discountAmount: m.discountAmount,
        lastLoginAt: m.lastLoginAt ? m.lastLoginAt.toISOString() : undefined,
        lastActiveAt: m.lastActiveAt ? m.lastActiveAt.toISOString() : undefined,
        loginCount: m.loginCount ?? 0,
      } as Member;
    } catch (error: unknown) {
      logger.error("Error in addMemberAction (admin):", error);
      return { error: "সদস্য যোগ করতে সমস্যা হয়েছে।" };
    }
  }

  // Public User Registration: Insert into DB directly, establish session, and eliminate high-friction blocking email OTP wall
  try {
    const year = new Date().getFullYear();
    const rand = crypto.randomUUID().slice(0, 8).toUpperCase();
    const newId = `HC-${year}-${rand}`;
    const isFreeTier = member.tier === "free" || member.tier === "founding";
    const joined = new Date();
    const expiry = new Date();
    if (isFreeTier) {
      // Free digital card is lifetime valid (50 years into the future - no renewal fee)
      expiry.setFullYear(joined.getFullYear() + 50);
    } else {
      // Premium tier valid for 1 year
      expiry.setFullYear(joined.getFullYear() + 1);
    }

    const paymentSettings = await getCachedPaymentSettings();
    const standardFee = isFreeTier ? 0 : parseInt(paymentSettings.premiumFee || "500", 10);
    const isFree = isFreeTier || standardFee === 0;
    const initialStatus = isFree ? "active" : "inactive";

    const finalProfilePicture = member.profilePictureUrl
      ? (await ensureStorageUrl(member.profilePictureUrl, "members", newId)) || null
      : null;

    const createdMember = await withDbRetry(() =>
      prisma.member.create({
        data: {
          id: newId,
          name: member.name,
          phone: normalizedPhone,
          email: normalizedEmail,
          password: hashedPassword,
          tier: member.tier,
          status: initialStatus,
          joinedDate: joined,
          expiryDate: expiry,
          qrCodeUrl: `/api/qr?size=200x200&data=${encodeURIComponent(`${SITE_URL}/verify/${newId}`)}`,
          totalSaved: 0,
          address: member.address || null,
          birthDate: member.birthDate ? new Date(member.birthDate) : null,
          profession: member.profession || null,
          profilePictureUrl: finalProfilePicture,
          emailVerified: true,
          discountAmount: 0,
          authProvider: "credentials",
          lastLoginMethod: "credentials",
          lastLoginAt: joined,
          lastActiveAt: joined,
          loginCount: 1,
        },
      })
    );

    // Post-commit side-effects: Isolate cache invalidation and session setting
    // The member is already committed in the DB, so ancillary side-effects
    // must never trigger the outer catch and falsely claim registration failed.
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[addMemberAction:public] Non-critical cache invalidation error:", tagErr);
    }

    // Automatically establish session for immediate dashboard access
    try {
      await setSessionUser(createdMember.id, "user");
    } catch (sessionErr) {
      logger.error("[SIGNUP] Non-fatal error establishing session for new member:", sessionErr);
    }

    // Optional asynchronous welcome email (non-blocking)
    if (createdMember.email) {
      sendWelcomeEmail(createdMember.email, createdMember.name, newId, createdMember.tier).catch((e) => {
        logger.warn("[SIGNUP] Welcome email failed to send (non-critical):", e);
      });
    }

    return {
      ...createdMember,
      email: createdMember.email || undefined,
      joinedDate: formatDate(createdMember.joinedDate),
      expiryDate: formatDate(createdMember.expiryDate),
      address: createdMember.address || undefined,
      birthDate: createdMember.birthDate ? formatDate(createdMember.birthDate) : undefined,
      profession: createdMember.profession || undefined,
      profilePictureUrl: createdMember.profilePictureUrl || undefined,
      discountAmount: createdMember.discountAmount,
      lastLoginAt: createdMember.lastLoginAt ? createdMember.lastLoginAt.toISOString() : undefined,
      lastActiveAt: createdMember.lastActiveAt ? createdMember.lastActiveAt.toISOString() : undefined,
      loginCount: createdMember.loginCount ?? 0,
    } as Member;
  } catch (error: unknown) {
    logger.error("Error in addMemberAction (public):", error);
    return { error: "রেজিস্ট্রেশন করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।" };
  }
}

export async function getPublicMemberVerificationAction(
  memberId: string
): Promise<PublicMemberVerification | null> {
  try {
    const m = await withDbRetry(() =>
      prisma.member.findUnique({
        where: { id: memberId },
        select: {
          id: true,
          name: true,
          tier: true,
          status: true,
          expiryDate: true,
        },
      })
    );
    if (!m) return null;

    const expiryDate = new Date(m.expiryDate);
    expiryDate.setHours(23, 59, 59, 999);
    const isExpired = expiryDate < new Date();

    return {
      id: m.id,
      name: m.name,
      tier: m.tier,
      status: m.status,
      expiryDate: formatDate(m.expiryDate),
      isExpired,
    };
  } catch (error) {
    logger.error("Error in getPublicMemberVerificationAction:", error);
    return null;
  }
}

export async function getMemberByIdAction(idOrPhone: string): Promise<Member | null> {
  const session = await getSessionUser();
  if (!session) return null;

  try {
    const clean = idOrPhone.trim();
    const isEmail = clean.includes("@");

    const m = await withDbRetry(() =>
      prisma.member.findFirst({
        where: {
          OR: [
            { id: clean },
            { phone: clean },
            ...(isEmail ? [{ email: { equals: clean, mode: "insensitive" as const } }] : []),
          ],
        },
        select: MEMBER_DETAIL_SELECT_FIELDS,
      })
    );

    if (!m) return null;

    if (session.role !== "admin" && session.userId !== m.id) {
      return null;
    }

    return mapPrismaMember(m);
  } catch (error) {
    logger.error("Error in getMemberByIdAction:", error);
    return null;
  }
}

export interface VerifiedPartnerMember {
  id: string;
  name: string;
  phone: string;
  email: string;
  tier: string;
  status: string;
  expiryDate: string;
  totalSaved: number;
  profilePictureUrl: string;
  isExpired: boolean;
}

export async function verifyMemberForPartnerAction(
  memberId: string
): Promise<{ success: boolean; member?: VerifiedPartnerMember; message?: string; errorKey?: string }> {
  const session = await getSessionUser();
  if (!session || (session.role !== "partner" && session.role !== "partner_staff")) {
    return { success: false, message: "অননুমোদিত অ্যাক্সেস।", errorKey: "partner.errors.unauthorized" };
  }

  try {
    const data = await withDbRetry(() =>
      prisma.member.findUnique({
        where: { id: memberId },
        select: {
          id: true,
          name: true,
          phone: true,
          email: true,
          tier: true,
          status: true,
          expiryDate: true,
          totalSaved: true,
          profilePictureUrl: true,
        },
      })
    );

    if (!data) {
      return { success: false, message: "মেম্বারশিপ আইডি পাওয়া যায়নি।", errorKey: "partner.errors.memberNotFound" };
    }

    const expiryDate = new Date(data.expiryDate);
    expiryDate.setHours(23, 59, 59, 999);
    const isExpired = expiryDate < new Date();

    return {
      success: true,
      member: {
        id: data.id,
        name: data.name,
        phone: data.phone,
        email: data.email || "",
        tier: data.tier,
        status: data.status,
        expiryDate: formatDate(data.expiryDate),
        totalSaved: data.totalSaved,
        profilePictureUrl: data.profilePictureUrl || "",
        isExpired,
      },
    };
  } catch (error) {
    logger.error("Error in verifyMemberForPartnerAction:", error);
    return { success: false, message: "মেম্বার যাচাই করতে সমস্যা হয়েছে।", errorKey: "common.error.server" };
  }
}

export interface MemberDashboardBootstrapData {
  user: Member | null;
  transactions: Transaction[];
  allowMemberTx: boolean;
}

/**
 * Consolidated single-roundtrip bootstrap action for the member dashboard.
 * Eliminates 3 concurrent Server Action cold starts into 1 fast response.
 */
export async function getMemberDashboardBootstrapAction(
  memberId?: string
): Promise<MemberDashboardBootstrapData> {
  const session = await getSessionUser();
  if (!session) {
    return { user: null, transactions: [], allowMemberTx: false };
  }

  const clean = (memberId || "").trim() || (session.role === "user" ? session.userId : "");
  if (!clean) {
    return { user: null, transactions: [], allowMemberTx: false };
  }

  const isAdmin = session.role === "admin";
  if (!isAdmin && session.userId !== clean) {
    return { user: null, transactions: [], allowMemberTx: false };
  }

  try {
    const isEmail = clean.includes("@");
    const [memberData, txData, allowed] = await withDbRetry(() =>
      Promise.all([
        prisma.member.findFirst({
          where: {
            OR: [
              { id: clean },
              { phone: clean },
              ...(isEmail ? [{ email: { equals: clean, mode: "insensitive" as const } }] : []),
            ],
          },
          select: MEMBER_DETAIL_SELECT_FIELDS,
        }),
        prisma.transaction.findMany({
          where: { memberId: clean },
          orderBy: { createdAt: "desc" },
          take: 20,
          select: TRANSACTION_SELECT_FIELDS,
        }),
        isMemberTxAllowedAction().catch(() => false),
      ])
    );

    return {
      user: memberData ? mapPrismaMember(memberData) : null,
      transactions: txData.map(mapPrismaTransaction),
      allowMemberTx: allowed,
    };
  } catch (error) {
    logger.error("Error in getMemberDashboardBootstrapAction:", error);
    return { user: null, transactions: [], allowMemberTx: false };
  }
}
