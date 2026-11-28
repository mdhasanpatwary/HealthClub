"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { Member } from "@/services/db";
import { hashPassword, generateSecurePassword } from "@/lib/crypto";
import { setSessionUser } from "@/lib/session";
import { verifyPendingGoogleToken, PendingGoogleUser } from "@/lib/googleAuth";
import { mapPrismaMember } from "@/lib/memberFormat";
import { logger } from "@/lib/logger";
import { checkRateLimit, getClientIp, RATE_LIMIT_RULES } from "@/lib/rateLimit";
import { SITE_URL } from "@/lib/siteConfig";
import { sendWelcomeEmail } from "@/lib/mail";
import { updateTag } from "next/cache";
import { getCachedPaymentSettings } from "./systemSettingsActions";

const completeGoogleRegistrationSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+8801|8801|01)[3-9]\d{8}$/, "সঠিক ১১ ডিজিটের বাংলাদেশী মোবাইল নম্বর দিন (যেমন: 018XXXXXXXX)"),
  tier: z.enum(["free", "premium"]).default("free"),
  address: z.string().trim().max(250, "ঠিকানা সর্বোচ্চ ২৫০ অক্ষরের মধ্যে হতে হবে।").optional().or(z.literal("")),
  birthDate: z.string().trim().optional().or(z.literal("")),
  profession: z.string().trim().max(100, "পেশা সর্বোচ্চ ১০০ অক্ষরের মধ্যে হতে হবে।").optional().or(z.literal("")),
});

export type CompleteGoogleRegistrationInput = z.infer<typeof completeGoogleRegistrationSchema>;

/**
 * Normalizes any Bangladeshi phone format into canonical 11-digit 01XXXXXXXXX format.
 */
function normalizeBangladeshiPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.startsWith("8801") && digits.length === 13) {
    return digits.slice(2);
  }
  if (digits.startsWith("01") && digits.length === 11) {
    return digits;
  }
  return rawPhone.trim();
}

/**
 * Retrieves and validates the pending Google OAuth user data stored in the HttpOnly cookie.
 */
export async function getPendingGoogleUserAction(): Promise<{
  success: boolean;
  user?: PendingGoogleUser;
  error?: string;
}> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("hc_google_pending")?.value;

    if (!token) {
      return {
        success: false,
        error: "গুগল সেশনের মেয়াদ শেষ হয়েছে। অনুগ্রহ করে আবার 'গুগল দিয়ে প্রবেশ করুন' বাটনে চাপুন।",
      };
    }

    const verified = await verifyPendingGoogleToken(token);
    if (!verified) {
      return {
        success: false,
        error: "অবৈধ বা মেয়াদোত্তীর্ণ গুগল সেশন। অনুগ্রহ করে আবার চেষ্টা করুন।",
      };
    }

    return { success: true, user: verified };
  } catch (error) {
    logger.error("[Google Auth Action] Error getting pending user:", error);
    return { success: false, error: "সার্ভার ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।" };
  }
}

/**
 * Finalizes member registration for a user authenticated via Google by capturing
 * their mandatory mobile number and creating their active membership.
 */
export async function completeGoogleRegistrationAction(
  input: CompleteGoogleRegistrationInput
): Promise<{ success: boolean; member?: Member; error?: string }> {
  try {
    const ip = await getClientIp();

    // 1. IP Rate Limiting
    const rateLimit = checkRateLimit(
      `google_reg:${ip}`,
      RATE_LIMIT_RULES.REGISTRATION_PER_IP.limit,
      RATE_LIMIT_RULES.REGISTRATION_PER_IP.windowMs
    );
    if (!rateLimit.success) {
      return {
        success: false,
        error: rateLimit.message || "খুব বেশি অনুরোধ করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।",
      };
    }

    // 2. Validate input schema
    const parsed = completeGoogleRegistrationSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "সঠিক তথ্য দিন।",
      };
    }

    // 3. Verify pending Google session from cookie
    const cookieStore = await cookies();
    const pendingToken = cookieStore.get("hc_google_pending")?.value;

    if (!pendingToken) {
      return {
        success: false,
        error: "গুগল সেশনের মেয়াদ শেষ হয়েছে। অনুগ্রহ করে পুনরায় গুগল দিয়ে প্রবেশ করুন।",
      };
    }

    const googleUser = await verifyPendingGoogleToken(pendingToken);
    if (!googleUser || !googleUser.email) {
      return {
        success: false,
        error: "অবৈধ বা মেয়াদোত্তীর্ণ গুগল টোকেন। পুনরায় চেষ্টা করুন।",
      };
    }

    const normalizedEmail = googleUser.email.trim().toLowerCase();
    const normalizedPhone = normalizeBangladeshiPhone(parsed.data.phone);

    // 4. Duplicate checks in AdminUser and Member tables
    const existingAdmin = await prisma.adminUser.findFirst({
      where: {
        OR: [
          { phone: normalizedPhone },
          { email: normalizedEmail },
        ],
      },
      select: { id: true },
    });

    if (existingAdmin) {
      return {
        success: false,
        error: "এই মোবাইল নম্বর বা ইমেইলটি দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।",
      };
    }

    const existingMember = await prisma.member.findFirst({
      where: {
        OR: [
          { phone: normalizedPhone },
          { email: { equals: normalizedEmail, mode: "insensitive" } },
        ],
      },
      select: { phone: true, email: true },
    });

    if (existingMember) {
      if (existingMember.phone === normalizedPhone) {
        return {
          success: false,
          error: "এই মোবাইল নম্বরটি দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।",
        };
      }
      if (existingMember.email && existingMember.email.toLowerCase() === normalizedEmail) {
        return {
          success: false,
          error: "এই ইমেইল অ্যাড্রেসটি দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট সক্রিয় রয়েছে। অনুগ্রহ করে সরাসরি লগইন করুন।",
        };
      }
    }

    // 5. Generate unique member ID and expiration
    const year = new Date().getFullYear();
    const rand = crypto.randomUUID().slice(0, 8).toUpperCase();
    const newId = `HC-${year}-${rand}`;

    const isFreeTier = parsed.data.tier === "free";
    const joined = new Date();
    const expiry = new Date();

    if (isFreeTier) {
      // Free digital card is lifetime valid (50 years into the future)
      expiry.setFullYear(joined.getFullYear() + 50);
    } else {
      // Premium tier valid for 1 year
      expiry.setFullYear(joined.getFullYear() + 1);
    }

    const paymentSettings = await getCachedPaymentSettings();
    const standardFee = isFreeTier ? 0 : parseInt(paymentSettings.premiumFee || "500", 10);
    const initialStatus = isFreeTier || standardFee === 0 ? "active" : "inactive";

    // Auto-generate a secure background password so the user can optionally login via password later if desired
    const securePassword = generateSecurePassword(16);
    const hashedPassword = hashPassword(securePassword);

    const createdMember = await prisma.member.create({
      data: {
        id: newId,
        name: googleUser.name || "Member",
        phone: normalizedPhone,
        email: normalizedEmail,
        password: hashedPassword,
        tier: parsed.data.tier,
        status: initialStatus,
        joinedDate: joined,
        expiryDate: expiry,
        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`${SITE_URL}/verify/${newId}`)}`,
        totalSaved: 0,
        address: parsed.data.address || null,
        birthDate: parsed.data.birthDate ? new Date(parsed.data.birthDate) : null,
        profession: parsed.data.profession || null,
        profilePictureUrl: googleUser.picture || null,
        emailVerified: true,
        discountAmount: 0,
        lastLoginAt: joined,
        lastActiveAt: joined,
        loginCount: 1,
        authProvider: "google",
        lastLoginMethod: "google",
      },
    });

    // 6. Delete pending registration cookie
    try {
      cookieStore.delete("hc_google_pending");
    } catch {
      // Ignore cookie deletion failure
    }

    // 7. Post-commit side-effects: Isolate cache invalidation and session creation
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[Google Signup] Non-critical cache invalidation error:", tagErr);
    }

    // 8. Establish session immediately
    try {
      await setSessionUser(createdMember.id, "user");
    } catch (sessionErr) {
      logger.error("[Google Signup] Non-fatal error establishing session for created member:", sessionErr);
    }

    // 9. Non-blocking asynchronous welcome email
    if (createdMember.email) {
      sendWelcomeEmail(createdMember.email, createdMember.name, newId, createdMember.tier).catch((err) => {
        logger.warn("[Google Signup] Welcome email sending skipped/failed:", err);
      });
    }

    return {
      success: true,
      member: mapPrismaMember(createdMember),
    };
  } catch (error) {
    logger.error("[Google Auth Action] Error completing Google registration:", error);
    return {
      success: false,
      error: "রেজিস্ট্রেশন সম্পন্ন করা সম্ভব হয়নি। ডাটাবেজ সংযোগে ত্রুটি বা সাময়িক সমস্যা হতে পারে।",
    };
  }
}
