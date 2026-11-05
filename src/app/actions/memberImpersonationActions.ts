"use server";

import { prisma } from "@/lib/prisma";
import { Member } from "@/services/db";
import { getSessionUser, setSessionUser, clearSessionUser, verifyActiveAdminUser } from "@/lib/session";
import { hasAdminPermission } from "@/lib/permissions";
import { logger } from "@/lib/logger";
import { MEMBER_DETAIL_SELECT_FIELDS, mapPrismaMember } from "@/lib/memberFormat";

export interface MemberImpersonationResponse {
  success: boolean;
  member?: Member;
  error?: string;
}

export interface MemberImpersonationStatus {
  isImpersonating: boolean;
  adminName?: string;
  adminId?: string;
  memberId?: string;
}

/**
 * Allows an Admin (with manage_members permission) to view any member's dashboard
 * with 1-click access without altering user passwords or manual credentials.
 */
export async function impersonateMemberAction(memberId: string): Promise<MemberImpersonationResponse> {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "admin") {
      return {
        success: false,
        error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র অ্যাডমিন এই সুবিধা ব্যবহার করতে পারবেন।",
      };
    }

    const adminRole = session.adminRole || "super_admin";
    if (!hasAdminPermission(adminRole, "manage_members")) {
      return {
        success: false,
        error: "আপনার মেম্বার ড্যাশবোর্ড দেখার অনুমতি নেই।",
      };
    }

    const clean = (memberId || "").trim();
    if (!clean) {
      return {
        success: false,
        error: "সঠিক মেম্বার আইডি দেওয়া হয়নি।",
      };
    }

    const memberData = await prisma.member.findFirst({
      where: {
        OR: [
          { id: clean },
          { phone: clean },
        ],
      },
      select: MEMBER_DETAIL_SELECT_FIELDS,
    });

    if (!memberData) {
      return {
        success: false,
        error: "মেম্বার খুঁজে পাওয়া যায়নি।",
      };
    }

    // Switch session to member while preserving original admin identification
    await setSessionUser(memberData.id, "user", {
      impersonatorAdminId: session.userId,
      impersonatorAdminRole: adminRole,
      impersonatorAdminName: session.adminName || "সুপার অ্যাডমিন",
    });

    logger.info(
      `[MEMBER_IMPERSONATION] Admin ${session.userId} (${session.adminName || "Super Admin"}) started impersonating member ${memberData.id} (${memberData.name})`
    );

    return {
      success: true,
      member: mapPrismaMember(memberData),
    };
  } catch (error) {
    logger.error("Error in impersonateMemberAction:", error);
    return {
      success: false,
      error: "মেম্বার ড্যাশবোর্ডে প্রবেশ করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।",
    };
  }
}

/**
 * Reverts an active member impersonation session back to the original Admin session.
 */
export async function stopImpersonatingMemberAction(): Promise<{
  success: boolean;
  admin?: Member;
  error?: string;
}> {
  try {
    const session = await getSessionUser();
    if (!session || !session.impersonatorAdminId) {
      return {
        success: false,
        error: "কোনো সক্রিয় ইম্পার্সোনেশন সেশন পাওয়া যায়নি।",
      };
    }

    const originalAdminId = session.impersonatorAdminId;
    const admin = await verifyActiveAdminUser(originalAdminId, session.impersonatorAdminRole);

    if (!admin) {
      await clearSessionUser();
      return {
        success: false,
        error: "মূল অ্যাডমিন অ্যাকাউন্ট নিষ্ক্রিয় বা পাওয়া যায়নি। দয়া করে পুনরায় লগইন করুন।",
      };
    }

    // Restore original admin session
    await setSessionUser(admin.id, "admin", {
      adminRole: admin.role,
      adminName: admin.name,
      adminEmail: admin.email,
    });

    logger.info(
      `[MEMBER_IMPERSONATION] Admin ${admin.id} (${admin.name}) exited member impersonation session.`
    );

    return {
      success: true,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        phone: (admin as { phone?: string }).phone || "",
        tier: "founding",
        status: "active",
        joinedDate: "2024-01-01",
        expiryDate: "2099-12-31",
        totalSaved: 0,
        emailVerified: true,
        role: "admin",
        adminRole: admin.role,
      } as Member,
    };
  } catch (error) {
    logger.error("Error in stopImpersonatingMemberAction:", error);
    return {
      success: false,
      error: "অ্যাডমিন প্যানেলে ফিরে যেতে সমস্যা হয়েছে।",
    };
  }
}

/**
 * Checks if the current request is running under an active member impersonation session.
 */
export async function getMemberImpersonationStatusAction(): Promise<MemberImpersonationStatus> {
  try {
    const session = await getSessionUser();
    if (session && session.impersonatorAdminId && session.role === "user") {
      return {
        isImpersonating: true,
        adminName: session.impersonatorAdminName || "সুপার অ্যাডমিন",
        adminId: session.impersonatorAdminId,
        memberId: session.userId,
      };
    }
    return { isImpersonating: false };
  } catch {
    return { isImpersonating: false };
  }
}

