"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { HEALTH_TIPS_ARTICLES } from "@/data/healthTipsData";
import { BLOG_POSTS } from "@/data/blog/blogPosts";

const ADMIN_STATS_TAG = "admin-stats";

const DEFAULT_STATS = {
  totalMembers: 0,
  activeMembers: 0,
  inactiveMembers: 0,
  pendingMembers: 0,
  foundingMembers: 0,
  premiumMembers: 0,
  expiringMembers: 0,
  newMembersThisMonth: 0,
  partnerCount: 0,
  partnerHospitals: 0,
  partnerDiagnostics: 0,
  partnerPharmacies: 0,
  pendingPartnerRequests: 0,
  pendingRenewals: 0,
  contactMessagesCount: 0,
  totalSaved: 0,
  thisMonthSaved: 0,
  totalTransactions: 0,
  thisMonthTransactions: 0,
  revenue: 0,
  pwaInstalls: 0,
  pwaActive: 0,
  doctorsCount: 0,
  activeDoctorsCount: 0,
  pendingDoctorsCount: 0,
  emergencyDonorsCount: 0,
  pendingDonorsCount: 0,
  ambulancesCount: 0,
  pendingAmbulancesCount: 0,
  healthTipsCount: 0,
  reviewsCount: 0,
  pendingReviewsCount: 0,
  blogPostsCount: 0,
  productsCount: 0,
  staffCount: 0,
  hospitalBillsCount: 0,
  hospitalBillsTotalAmount: 0,
  expensesCount: 0,
  expensesTotalAmount: 0,
  thisMonthExpensesAmount: 0,
  callLogsCount: 0,
  todayCallsCount: 0,
  topPartners: [] as Array<{ id: string; name: string; totalSaved: number; transactionCount: number }>,
};

/**
 * Inner function that runs queries and parses settings.
 * Cached in-memory with TTL and invalidated via the "admin-stats" tag on mutations.
 * Completely eliminates Vercel ISR Write Units (0 units).
 */
const fetchAdminStatsInternal = async () => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const in30Days = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const past30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // 1. Single parameterized SQL query for all scalar counts & aggregates
    const [countsResult, topPartnerGroups, settings] = await Promise.all([
      prisma.$queryRaw<
        Array<{
          total_members: bigint;
          active_members: bigint;
          inactive_members: bigint;
          pending_members: bigint;
          founding_members: bigint;
          premium_members: bigint;
          expiring_members: bigint;
          new_members_this_month: bigint;
          partner_count: bigint;
          partner_hospitals: bigint;
          partner_diagnostics: bigint;
          partner_pharmacies: bigint;
          pending_partner_requests: bigint;
          pending_renewals: bigint;
          contact_messages_count: bigint;
          total_transactions: bigint;
          this_month_transactions: bigint;
          total_saved: bigint;
          this_month_saved: bigint;
          active_premium_count: bigint;
          active_founding_count: bigint;
          total_renewed_count: bigint;
          pwa_installs: bigint;
          pwa_active: bigint;
          doctors_count: bigint;
          active_doctors_count: bigint;
          pending_doctors_count: bigint;
          emergency_donors_count: bigint;
          pending_donors_count: bigint;
          ambulances_count: bigint;
          pending_ambulances_count: bigint;
          reviews_count: bigint;
          pending_reviews_count: bigint;
          blog_posts_count: bigint;
          products_count: bigint;
          staff_count: bigint;
          hospital_bills_count: bigint;
          hospital_bills_total_amount: bigint;
          expenses_count: bigint;
          expenses_total_amount: bigint;
          this_month_expenses_amount: bigint;
          call_logs_count: bigint;
          today_calls_count: bigint;
        }>
      >`WITH
          m_stats AS (
            SELECT
              COUNT(*) AS total_members,
              COUNT(*) FILTER (WHERE status = 'active') AS active_members,
              COUNT(*) FILTER (WHERE status = 'inactive') AS inactive_members,
              COUNT(*) FILTER (WHERE status NOT IN ('active', 'inactive') OR status IS NULL) AS pending_members,
              COUNT(*) FILTER (WHERE tier != 'premium' OR tier IS NULL) AS founding_members,
              COUNT(*) FILTER (WHERE tier = 'premium') AS premium_members,
              COUNT(*) FILTER (WHERE status = 'active' AND expiry_date >= ${now} AND expiry_date <= ${in30Days}) AS expiring_members,
              COUNT(*) FILTER (WHERE COALESCE(created_at, joined_date) >= ${startOfMonth}) AS new_members_this_month,
              COUNT(*) FILTER (WHERE renewal_status = 'pending') AS pending_renewals,
              COUNT(*) FILTER (WHERE tier = 'premium' AND status = 'active' AND expiry_date >= ${now}) AS active_premium_count,
              COUNT(*) FILTER (WHERE tier IN ('founding', 'free') AND status = 'active' AND expiry_date >= ${now}) AS active_founding_count,
              COUNT(*) FILTER (WHERE tier = 'premium' AND (expiry_date > (joined_date + INTERVAL '1 year') OR renewal_status = 'approved')) AS total_renewed_count
            FROM members
          ),
          p_stats AS (
            SELECT
              COUNT(*) AS partner_count,
              COUNT(*) FILTER (WHERE LOWER(TRIM(category)) = 'hospital') AS partner_hospitals,
              COUNT(*) FILTER (WHERE LOWER(TRIM(category)) = 'diagnostic') AS partner_diagnostics,
              COUNT(*) FILTER (WHERE LOWER(TRIM(category)) = 'pharmacy') AS partner_pharmacies
            FROM partners
          ),
          t_stats AS (
            SELECT
              COUNT(*) AS total_transactions,
              COUNT(*) FILTER (WHERE COALESCE(date, created_at) >= ${startOfMonth}) AS this_month_transactions,
              COALESCE(SUM(saved), 0) AS total_saved,
              COALESCE(SUM(saved) FILTER (WHERE COALESCE(date, created_at) >= ${startOfMonth}), 0) AS this_month_saved
            FROM transactions
          ),
          pwa_stats AS (
            SELECT
              COUNT(*) FILTER (WHERE is_standalone = TRUE) AS pwa_installs,
              COUNT(*) FILTER (WHERE is_standalone = TRUE AND last_active_at >= ${past30Days}) AS pwa_active
            FROM pwa_installations
          ),
          d_stats AS (
            SELECT
              COUNT(*) AS doctors_count,
              COUNT(*) FILTER (WHERE is_active = TRUE) AS active_doctors_count,
              COUNT(*) FILTER (WHERE is_active = FALSE) AS pending_doctors_count
            FROM doctors
          ),
          bd_stats AS (
            SELECT
              COUNT(*) AS emergency_donors_count,
              COUNT(*) FILTER (WHERE status = 'pending') AS pending_donors_count
            FROM blood_donors
          ),
          amb_stats AS (
            SELECT
              COUNT(*) AS ambulances_count,
              COUNT(*) FILTER (WHERE status = 'pending') AS pending_ambulances_count
            FROM ambulance_services
          ),
          rev_stats AS (
            SELECT
              COUNT(*) AS reviews_count,
              COUNT(*) FILTER (WHERE status = 'pending') AS pending_reviews_count
            FROM reviews
          )
        SELECT
          m.*,
          p.*,
          (SELECT COUNT(*) FROM partner_requests WHERE status = 'pending') AS pending_partner_requests,
          (SELECT COUNT(*) FROM contact_messages) AS contact_messages_count,
          t.*,
          pwa.*,
          d.*,
          bd.*,
          amb.*,
          rev.*,
          (SELECT COUNT(*) FROM blog_posts) AS blog_posts_count,
          (SELECT COUNT(*) FROM products) AS products_count,
          (SELECT COUNT(*) FROM admin_users) AS staff_count,
          (SELECT COUNT(*) FROM hospital_bills) AS hospital_bills_count,
          (SELECT COALESCE(SUM(amount), 0) FROM hospital_bills) AS hospital_bills_total_amount,
          (SELECT COUNT(*) FROM expenses) AS expenses_count,
          (SELECT COALESCE(SUM(amount), 0) FROM expenses) AS expenses_total_amount,
          (SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE date >= ${startOfMonth}) AS this_month_expenses_amount,
          (SELECT COUNT(*) FROM call_logs) AS call_logs_count,
          (SELECT COUNT(*) FROM call_logs WHERE created_at >= ${todayStart}) AS today_calls_count
        FROM m_stats m, p_stats p, t_stats t, pwa_stats pwa, d_stats d, bd_stats bd, amb_stats amb, rev_stats rev`,
      // 2. Top partners query
      prisma.transaction.groupBy({
        by: ["partnerId", "partnerName"],
        _sum: { saved: true },
        _count: { id: true },
        orderBy: { _sum: { saved: "desc" } },
        take: 3,
      }),
      // 3. System settings for dynamic pricing and health tips count
      prisma.systemSetting.findMany({
        where: { key: { in: ["health_tips_count", "premium_fee", "founding_fee"] } },
        select: { key: true, value: true },
      }),
    ]);

    const row = countsResult[0];
    const totalMembers = Number(row?.total_members ?? 0);
    const activeMembers = Number(row?.active_members ?? 0);

    const topPartners = topPartnerGroups.map((p) => ({
      id: p.partnerId,
      name: p.partnerName,
      totalSaved: p._sum.saved || 0,
      transactionCount: p._count.id || 0,
    }));

    // Emergency Donors and Ambulances from relational tables
    const emergencyDonorsCount = Number(row?.emergency_donors_count ?? 0);
    const pendingDonorsCount = Number(row?.pending_donors_count ?? 0);
    const ambulancesCount = Number(row?.ambulances_count ?? 0);
    const pendingAmbulancesCount = Number(row?.pending_ambulances_count ?? 0);

    // Calculate Health Tips count without pulling multi-megabyte article JSON blobs
    const healthTipsSetting = settings.find((s) => s.key === "health_tips_count");
    let healthTipsCount = HEALTH_TIPS_ARTICLES.length;
    if (healthTipsSetting?.value) {
      const parsedCount = parseInt(healthTipsSetting.value, 10);
      if (!isNaN(parsedCount) && parsedCount > 0) {
        healthTipsCount = parsedCount;
      }
    }

    // Dynamic subscription revenue calculation matching analytics action
    const premiumFeeSetting = settings.find((s) => s.key === "premium_fee");
    const foundingFeeSetting = settings.find((s) => s.key === "founding_fee");
    const premiumFee = premiumFeeSetting ? parseInt(premiumFeeSetting.value, 10) || 500 : 500;
    const foundingFee = foundingFeeSetting ? parseInt(foundingFeeSetting.value, 10) || 0 : 0;

    const activePremiumCount = Number(row?.active_premium_count ?? 0);
    const activeFoundingCount = Number(row?.active_founding_count ?? 0);

    const revenue =
      activePremiumCount * premiumFee +
      activeFoundingCount * foundingFee;

    // Blog posts count fallback to static registry if DB has no records yet
    let blogPostsCount = Number(row?.blog_posts_count ?? 0);
    if (blogPostsCount === 0) {
      blogPostsCount = BLOG_POSTS.length;
    }

    return {
      totalMembers,
      activeMembers,
      inactiveMembers: Number(row?.inactive_members ?? 0),
      pendingMembers: Number(row?.pending_members ?? 0),
      foundingMembers: Number(row?.founding_members ?? 0),
      premiumMembers: Number(row?.premium_members ?? 0),
      expiringMembers: Number(row?.expiring_members ?? 0),
      newMembersThisMonth: Number(row?.new_members_this_month ?? 0),
      partnerCount: Number(row?.partner_count ?? 0),
      partnerHospitals: Number(row?.partner_hospitals ?? 0),
      partnerDiagnostics: Number(row?.partner_diagnostics ?? 0),
      partnerPharmacies: Number(row?.partner_pharmacies ?? 0),
      pendingPartnerRequests: Number(row?.pending_partner_requests ?? 0),
      pendingRenewals: Number(row?.pending_renewals ?? 0),
      contactMessagesCount: Number(row?.contact_messages_count ?? 0),
      totalSaved: Number(row?.total_saved ?? 0),
      thisMonthSaved: Number(row?.this_month_saved ?? 0),
      totalTransactions: Number(row?.total_transactions ?? 0),
      thisMonthTransactions: Number(row?.this_month_transactions ?? 0),
      revenue,
      pwaInstalls: Number(row?.pwa_installs ?? 0),
      pwaActive: Number(row?.pwa_active ?? 0),
      doctorsCount: Number(row?.doctors_count ?? 0),
      activeDoctorsCount: Number(row?.active_doctors_count ?? 0),
      pendingDoctorsCount: Number(row?.pending_doctors_count ?? 0),
      emergencyDonorsCount,
      pendingDonorsCount,
      ambulancesCount,
      pendingAmbulancesCount,
      healthTipsCount,
      reviewsCount: Number(row?.reviews_count ?? 0),
      pendingReviewsCount: Number(row?.pending_reviews_count ?? 0),
      blogPostsCount,
      productsCount: Number(row?.products_count ?? 0),
      staffCount: Number(row?.staff_count ?? 0),
      hospitalBillsCount: Number(row?.hospital_bills_count ?? 0),
      hospitalBillsTotalAmount: Number(row?.hospital_bills_total_amount ?? 0),
      expensesCount: Number(row?.expenses_count ?? 0),
      expensesTotalAmount: Number(row?.expenses_total_amount ?? 0),
      thisMonthExpensesAmount: Number(row?.this_month_expenses_amount ?? 0),
      callLogsCount: Number(row?.call_logs_count ?? 0),
      todayCallsCount: Number(row?.today_calls_count ?? 0),
      topPartners,
    };
};

const getCachedAdminStats = () =>
  withMemoryCache("admin-stats-v3", fetchAdminStatsInternal, {
    ttlMs: 2 * 60 * 1000,
    tags: [ADMIN_STATS_TAG],
  });

export async function getStatsAction() {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return DEFAULT_STATS;

  try {
    return await getCachedAdminStats();
  } catch (error) {
    logger.error("Error in getStatsAction:", error);
    return DEFAULT_STATS;
  }
}
