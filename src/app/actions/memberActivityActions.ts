"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";

const THROTTLE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

/**
 * Throttled activity updater to record when a member is actively using the system.
 * Throttled to at most one write per 5 minutes per user to protect database performance.
 * Impersonating admins do not trigger activity updates.
 */
export async function touchMemberActivityAction(): Promise<{ success: boolean }> {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "user" || !session.userId) {
      return { success: false };
    }

    // Do not touch member activity if an admin is inspecting via impersonation
    if (session.impersonatorAdminId) {
      return { success: false };
    }

    const member = await prisma.member.findUnique({
      where: { id: session.userId },
      select: { id: true, lastActiveAt: true },
    });

    if (!member) {
      return { success: false };
    }

    const now = new Date();
    if (member.lastActiveAt) {
      const diff = now.getTime() - new Date(member.lastActiveAt).getTime();
      if (diff < THROTTLE_WINDOW_MS) {
        return { success: true };
      }
    }

    await prisma.member.update({
      where: { id: member.id },
      data: { lastActiveAt: now },
    });

    return { success: true };
  } catch (error) {
    logger.warn("[ACTIVITY] Failed to touch member activity:", error);
    return { success: false };
  }
}
