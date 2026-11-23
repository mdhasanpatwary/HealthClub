"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn, toBanglaNums } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Building,
  Heart,
  UserCheck,
  Building2,
  TrendingUp,
  Clock,
  ArrowRight,
  Stethoscope,
  Sparkles,
  Wallet,
  PhoneCall,
} from "lucide-react";
import { AdminEcosystemGrid } from "./AdminEcosystemGrid";
import { AdminSubAnalyticsGrid } from "./AdminSubAnalyticsGrid";

export interface AdminStatsData {
  totalMembers: number;
  activeMembers: number;
  inactiveMembers: number;
  pendingMembers?: number;
  foundingMembers: number;
  premiumMembers: number;
  expiringMembers: number;
  newMembersThisMonth: number;
  partnerCount: number;
  partnerHospitals: number;
  partnerDiagnostics: number;
  partnerPharmacies: number;
  pendingPartnerRequests: number;
  pendingRenewals: number;
  contactMessagesCount: number;
  totalSaved: number;
  thisMonthSaved: number;
  totalTransactions: number;
  thisMonthTransactions: number;
  revenue: number;
  pwaInstalls?: number;
  pwaActive?: number;
  doctorsCount?: number;
  activeDoctorsCount?: number;
  pendingDoctorsCount?: number;
  emergencyDonorsCount?: number;
  pendingDonorsCount?: number;
  ambulancesCount?: number;
  pendingAmbulancesCount?: number;
  healthTipsCount?: number;
  reviewsCount?: number;
  pendingReviewsCount?: number;
  blogPostsCount?: number;
  productsCount?: number;
  staffCount?: number;
  hospitalBillsCount?: number;
  hospitalBillsTotalAmount?: number;
  callLogsCount?: number;
  todayCallsCount?: number;
  topPartners: Array<{ id: string; name: string; totalSaved: number; transactionCount: number }>;
}

interface AdminStatsGridProps {
  stats: AdminStatsData;
  onSelectTab?: (tab: string) => void;
}

export function AdminStatsGrid({ stats, onSelectTab }: AdminStatsGridProps) {
  const router = useRouter();

  const handleNavigate = (path: string, legacyTabName?: string) => {
    if (onSelectTab && legacyTabName) {
      onSelectTab(legacyTabName);
    } else {
      router.push(path);
    }
  };

  const pendingAlertItems = [
    stats.pendingPartnerRequests > 0 && {
      key: "partner-requests", path: "/admin/partner-requests", tab: "partnerRequests",
      title: "পেন্ডিং পার্টনার আবেদন", count: stats.pendingPartnerRequests, icon: Building2,
      desc: "পর্যালোচনা করতে ক্লিক করুন", borderColor: "border-amber-300 dark:border-amber-700/50",
      bgColor: "bg-amber-500/10 hover:bg-amber-500/15", iconBg: "bg-amber-500/20 text-amber-600 dark:text-amber-400",
      badgeClass: "bg-amber-600 hover:bg-amber-700",
    },
    stats.pendingRenewals > 0 && {
      key: "renewals", path: "/admin/renewals", tab: "renewals",
      title: "নবায়ন আবেদন", count: stats.pendingRenewals, icon: Clock,
      desc: "অনুমোদন ও আপডেট করুন", borderColor: "border-indigo-300 dark:border-indigo-700/50",
      bgColor: "bg-indigo-500/10 hover:bg-indigo-500/15", iconBg: "bg-indigo-500/20 text-indigo-600 dark:text-indigo-400",
      badgeClass: "bg-indigo-600 hover:bg-indigo-700",
    },
    (stats.pendingDoctorsCount ?? 0) > 0 && {
      key: "doctors", path: "/admin/doctors", tab: "doctors",
      title: "ডাক্তার আবেদন", count: stats.pendingDoctorsCount ?? 0, icon: Stethoscope,
      desc: "পর্যালোচনা করুন", borderColor: "border-blue-300 dark:border-blue-700/50",
      bgColor: "bg-blue-500/10 hover:bg-blue-500/15", iconBg: "bg-blue-500/20 text-blue-600 dark:text-blue-400",
      badgeClass: "bg-blue-600 hover:bg-blue-700",
    },
    (stats.pendingReviewsCount ?? 0) > 0 && {
      key: "reviews", path: "/admin/reviews", tab: "reviews",
      title: "সদস্য রিভিউ", count: stats.pendingReviewsCount ?? 0, icon: Sparkles,
      desc: "মডারেশন করুন", borderColor: "border-purple-300 dark:border-purple-700/50",
      bgColor: "bg-purple-500/10 hover:bg-purple-500/15", iconBg: "bg-purple-500/20 text-purple-600 dark:text-purple-400",
      badgeClass: "bg-purple-600 hover:bg-purple-700",
    },
  ].filter(Boolean) as Array<{
    key: string; path: string; tab: string; title: string; count: number; icon: typeof Building2;
    desc: string; borderColor: string; bgColor: string; iconBg: string; badgeClass: string;
  }>;

  return (
    <div className="space-y-6">
      {/* 1. Actionable Pending Alerts Banner */}
      {pendingAlertItems.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pendingAlertItems.map((alert) => {
            const Icon = alert.icon;
            return (
              <Card
                key={alert.key}
                onClick={() => handleNavigate(alert.path, alert.tab)}
                className={cn(
                  "cursor-pointer transition-all shadow-sm group",
                  alert.borderColor,
                  alert.bgColor
                )}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2.5 rounded-xl group-hover:scale-105 transition-transform", alert.iconBg)}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm text-foreground">
                          {alert.title}
                        </span>
                        <Badge className={cn("text-xs px-1.5 py-0", alert.badgeClass)}>
                          {toBanglaNums(alert.count)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        {alert.desc}
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* 2. Main High-Level Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
        {/* Total Net Income */}
        <Link prefetch={false} href="/admin/analytics" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-emerald-400 dark:group-hover:border-emerald-700 transition-all h-full bg-card">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  সর্বমোট প্রকৃত মোট আয়
                </p>
                <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                  ৳{toBanglaNums((stats.hospitalBillsTotalAmount ?? 0) + stats.revenue)}
                </p>
                <p className="text-[11px] text-muted-foreground pt-1 flex items-center gap-1 font-mono truncate">
                  হাসপাতাল: ৳{toBanglaNums(stats.hospitalBillsTotalAmount ?? 0)} + মেম্বার: ৳{toBanglaNums(stats.revenue)}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20 group-hover:scale-105 transition-transform shrink-0">
                <Wallet className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Hospital Bills Collection */}
        <Link prefetch={false} href="/admin/hospital-bills" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-blue-400 dark:group-hover:border-blue-700 transition-all h-full bg-card">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  হাসপাতাল বিল কালেকশন
                </p>
                <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">
                  ৳{toBanglaNums(stats.hospitalBillsTotalAmount ?? 0)}
                </p>
                <p className="text-[11px] text-muted-foreground pt-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3 text-blue-500" />
                  {toBanglaNums(stats.hospitalBillsCount ?? 0)} টি বিল এন্ট্রি সংগৃহীত
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20 group-hover:scale-105 transition-transform shrink-0">
                <Building2 className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Call Tracking & Leads */}
        <Link prefetch={false} href="/admin/calls" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-indigo-400 dark:group-hover:border-indigo-700 transition-all h-full bg-card">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  কল ট্র্যাকিং ও লিড
                </p>
                <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
                  {toBanglaNums(stats.callLogsCount ?? 0)} টি
                </p>
                <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium pt-1 flex items-center gap-1">
                  <PhoneCall className="h-3 w-3" />
                  আজকের কল: +{toBanglaNums(stats.todayCallsCount ?? 0)} টি
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/20 group-hover:scale-105 transition-transform shrink-0">
                <PhoneCall className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Total Registered Members */}
        <Link prefetch={false} href="/admin/members" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-indigo-300 dark:group-hover:border-indigo-800 transition-all h-full bg-card">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  মোট নিবন্ধিত সদস্য
                </p>
                <p className="text-3xl font-extrabold text-secondary dark:text-white font-mono">
                  {toBanglaNums(stats.totalMembers)}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-0.5">
                    <UserCheck className="h-3 w-3" />
                    {toBanglaNums(stats.activeMembers)} সচল
                  </span>
                  <span className="text-muted-foreground">
                    ({toBanglaNums(stats.premiumMembers)} পেইড • {toBanglaNums(stats.foundingMembers)} ফ্রি)
                  </span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900 group-hover:scale-105 transition-transform shrink-0">
                <Users className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Total Partner Facilities */}
        <Link prefetch={false} href="/admin/partners" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-emerald-300 dark:group-hover:border-emerald-800 transition-all h-full bg-card">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  পার্টনার নেটওয়ার্ক
                </p>
                <p className="text-3xl font-extrabold text-secondary dark:text-white font-mono">
                  {toBanglaNums(stats.partnerCount)}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                  <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
                    {toBanglaNums(stats.partnerHospitals)} হাসপাতাল
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300 font-semibold">
                    {toBanglaNums(stats.partnerDiagnostics)} ডায়াগনস্টিক
                  </span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-900 group-hover:scale-105 transition-transform shrink-0">
                <Building className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Total Medical Savings */}
        <Link prefetch={false} href="/admin/transactions" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-teal-300 dark:group-hover:border-teal-800 transition-all h-full bg-card">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  মোট চিকিৎসা ছাড়
                </p>
                <p className="text-3xl font-extrabold text-primary font-mono">
                  ৳{toBanglaNums(stats.totalSaved)}
                </p>
                <p className="text-[11px] text-teal-600 dark:text-teal-400 font-medium flex items-center gap-1 pt-1">
                  <TrendingUp className="h-3 w-3" />
                  এই মাসে সেভ: ৳{toBanglaNums(stats.thisMonthSaved)}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center border border-teal-500/20 group-hover:scale-105 transition-transform shrink-0">
                <Heart className="h-6 w-6 fill-teal-500/10" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* 3. Deep-Dive Sub-Analytics Cards */}
      <AdminSubAnalyticsGrid stats={stats} />

      {/* 4. Ecosystem Quick Stats (Doctors, Blood Donors, Ambulances, Health Tips) */}
      <AdminEcosystemGrid stats={stats} />
    </div>
  );
}
