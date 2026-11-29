import { AdminRole } from "@/services/db";

export type AdminPermissionKey =
  | "manage_staff"
  | "manage_settings"
  | "view_analytics"
  | "bulk_import"
  | "manage_members"
  | "approve_renewals"
  | "view_transactions"
  | "manage_transactions"
  | "manage_partners"
  | "manage_partner_requests"
  | "manage_doctors"
  | "manage_blogs"
  | "manage_health_tips"
  | "manage_emergency"
  | "send_broadcast"
  | "manage_notifications"
  | "manage_messages"
  | "view_pwa"
  | "manage_reviews"
  | "manage_products";

export interface RoleConfig {
  role: AdminRole;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  badgeClass: string;
  allowedRoutes: string[];
  permissions: AdminPermissionKey[];
}

export const ROLE_CONFIGS: Record<AdminRole, RoleConfig> = {
  super_admin: {
    role: "super_admin",
    titleBn: "সুপার এডমিন",
    titleEn: "Super Admin",
    descriptionBn: "সম্পূর্ণ সিস্টেম অ্যাক্সেস, স্টাফ ম্যানেজমেন্ট, সেটিংস ও আর্থিক অ্যানালিটিক্স",
    descriptionEn: "Full system control, staff management, system settings & financial reports",
    badgeClass: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
    allowedRoutes: [
      "/admin",
      "/admin/members",
      "/admin/renewals",
      "/admin/transactions",
      "/admin/hospital-bills",
      "/admin/expenses",
      "/admin/calls",
      "/admin/analytics",
      "/admin/doctors",
      "/admin/blogs",
      "/admin/products",
      "/admin/partners",
      "/admin/partner-requests",
      "/admin/reviews",
      "/admin/emergency",
      "/admin/health-tips",
      "/admin/broadcast",
      "/admin/notifications",
      "/admin/messages",
      "/admin/pwa",
      "/admin/import",
      "/admin/settings",
      "/admin/settings/backup",
      "/admin/staff",
    ],
    permissions: [
      "manage_staff",
      "manage_settings",
      "view_analytics",
      "bulk_import",
      "manage_members",
      "approve_renewals",
      "view_transactions",
      "manage_transactions",
      "manage_partners",
      "manage_partner_requests",
      "manage_doctors",
      "manage_blogs",
      "manage_health_tips",
      "manage_emergency",
      "send_broadcast",
      "manage_notifications",
      "manage_messages",
      "view_pwa",
      "manage_reviews",
      "manage_products",
    ],
  },
  content_moderator: {
    role: "content_moderator",
    titleBn: "কন্টেন্ট মডারেটর",
    titleEn: "Content Moderator",
    descriptionBn: "ডাক্তার, ব্লগ, প্রোডাক্ট শপ, স্বাস্থ্য টিপস, রিভিউ মডারেশন, জরুরি সেবা ও ব্রডকাস্ট ক্যাম্পেইন পরিচালনা",
    descriptionEn: "Manage doctors, blogs, product shop, health tips, review moderation, emergency services & broadcast campaigns",
    badgeClass: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
    allowedRoutes: [
      "/admin",
      "/admin/doctors",
      "/admin/blogs",
      "/admin/products",
      "/admin/health-tips",
      "/admin/reviews",
      "/admin/emergency",
      "/admin/broadcast",
      "/admin/notifications",
      "/admin/messages",
    ],
    permissions: [
      "manage_doctors",
      "manage_blogs",
      "manage_products",
      "manage_health_tips",
      "manage_emergency",
      "manage_reviews",
      "send_broadcast",
      "manage_notifications",
      "manage_messages",
    ],
  },
  support_staff: {
    role: "support_staff",
    titleBn: "সাপোর্ট স্টাফ",
    titleEn: "Support Staff",
    descriptionBn: "মেম্বার তালিকা, নবায়ন অনুমোদন, লেনদেন লগ ও গ্রাহক বার্তা পরিচালনা",
    descriptionEn: "Handle members, renewals, discount logs, partner requests & messages",
    badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    allowedRoutes: [
      "/admin",
      "/admin/members",
      "/admin/renewals",
      "/admin/transactions",
      "/admin/hospital-bills",
      "/admin/expenses",
      "/admin/calls",
      "/admin/partners",
      "/admin/partner-requests",
      "/admin/reviews",
      "/admin/notifications",
      "/admin/messages",
    ],
    permissions: [
      "manage_members",
      "approve_renewals",
      "view_transactions",
      "manage_partners",
      "manage_partner_requests",
      "manage_reviews",
      "manage_notifications",
      "manage_messages",
    ],
  },
  shop_owner: {
    role: "shop_owner",
    titleBn: "শপ ওনার",
    titleEn: "Shop Owner",
    descriptionBn: "শুধুমাত্র প্রোডাক্ট শপ মডিউল পরিচালনা, নতুন পণ্য যোগ, সম্পাদনা, ডিলিট ও ইনভেন্টরি নিয়ন্ত্রণ",
    descriptionEn: "Exclusive access to shop module: add, edit, delete products & manage inventory",
    badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    allowedRoutes: [
      "/admin/products",
    ],
    permissions: [
      "manage_products",
    ],
  },
};

/**
 * Checks if a given role is allowed to access an admin route path.
 */
export function canAccessAdminRoute(role: AdminRole | undefined, pathname: string): boolean {
  if (!role) return false;
  const config = ROLE_CONFIGS[role];
  if (!config) return false;

  // Super admin can access everything
  if (role === "super_admin") return true;

  // Clean pathname query strings or trailing slashes
  const cleanPath = pathname.split("?")[0].replace(/\/$/, "");

  // Shop owner has exclusive access only to the shop module
  if (role === "shop_owner") {
    return cleanPath === "/admin/products" || cleanPath.startsWith("/admin/products/");
  }

  // /admin is always accessible for other roles
  if (cleanPath === "/admin" || cleanPath === "") return true;

  return config.allowedRoutes.some((route) => {
    return cleanPath === route || cleanPath.startsWith(route + "/");
  });
}

/**
 * Checks if a given role has a specific capability permission.
 */
export function hasAdminPermission(
  role: AdminRole | undefined,
  permission: AdminPermissionKey
): boolean {
  if (!role) return false;
  const config = ROLE_CONFIGS[role];
  if (!config) return false;
  return config.permissions.includes(permission);
}

export function getRoleLabel(role: AdminRole): string {
  const config = ROLE_CONFIGS[role];
  if (!config) return role;
  return config.titleBn;
}

/**
 * Checks if a user object represents an administrator.
 * Validates against:
 * 1. Admin ID prefix (`admin_...`)
 * 2. Dedicated admin session role (`role === 'admin'`)
 * 3. Configured root admin email
 */
export function isAdminUser(
  user: { id?: string; email?: string; role?: string; adminRole?: AdminRole } | null | undefined
): boolean {
  if (!user) return false;
  if (user.id && user.id.startsWith("admin_")) return true;
  if (user.role === "admin" || Boolean(user.adminRole)) return true;
  const rootAdminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "healthclubfeni@gmail.com").toLowerCase();
  if (user.email && user.email.toLowerCase() === rootAdminEmail) return true;
  return false;
}
