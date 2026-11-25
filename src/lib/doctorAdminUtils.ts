import { updateTag, revalidatePath } from "next/cache";
import { invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { getSessionUser } from "@/lib/session";
import { hasAdminPermission } from "@/lib/permissions";
import { notifyDoctorUpdatedToIndexNow } from "@/lib/seo/indexNowHelper";
import { logger } from "@/lib/logger";

export const DOCTORS_TAG = "doctors";

export function bustDoctorCaches(slugOrId?: string, department?: string) {
  invalidateMemoryCacheByTag(DOCTORS_TAG);
  invalidateMemoryCacheByTag("admin-stats");
  updateTag(DOCTORS_TAG);
  updateTag("admin-stats");
  revalidatePath("/consultants");
  revalidatePath("/api/doctors-cards");
  revalidatePath("/admin/doctors");
  if (slugOrId) {
    revalidatePath(`/consultants/${slugOrId}`);
    notifyDoctorUpdatedToIndexNow(slugOrId, department).catch((err) => {
      logger.warn(`[IndexNow] Doctor ping failed for ${slugOrId}:`, err);
    });
  }
}

export async function verifyDoctorAdmin(): Promise<boolean> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return false;
  const role = session.adminRole || "super_admin";
  return hasAdminPermission(role, "manage_doctors");
}

export function normalizeDoctorCleanKey(name?: string | null): string {
  return (name || "")
    .replace(/^(ডাঃ|ডা\.|ডাক্তার|সহকারী অধ্যাপক ডা\.|সহকারী অধ্যাপক ডাঃ|অধ্যাপক ডা\.|অধ্যাপক ডাঃ)\s*/i, "")
    .replace(/\s+/g, "")
    .toLowerCase();
}
