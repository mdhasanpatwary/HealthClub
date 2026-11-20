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
  DollarSign,
  UserCheck,
  UserX,
  Crown,
  Sparkles,
  CalendarCheck,
  AlertCircle,
  Building2,
  TrendingUp,
  Receipt,
  Award,
  Clock,
  ArrowRight,
  Smartphone,
  CheckCircle2,
  Stethoscope,
} from "lucide-react";
import { AdminEcosystemGrid } from "./AdminEcosystemGrid";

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Registered Members */}
        <Link prefetch={false} href="/admin/members" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-indigo-300 dark:group-hover:border-indigo-800 transition-all h-full">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  মোট সদস্য
                </p>
                <p className="text-3xl font-extrabold text-secondary dark:text-white font-mono">
                  {toBanglaNums(stats.totalMembers)}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-0.5">
                    <UserCheck className="h-3 w-3" />
                    {toBanglaNums(stats.activeMembers)} সচল
                  </span>
                  {stats.inactiveMembers > 0 && (
                    <span className="text-[11px] text-slate-500 font-medium flex items-center gap-0.5">
                      <UserX className="h-3 w-3" />
                      {toBanglaNums(stats.inactiveMembers)} অচল
                    </span>
                  )}
                  {(stats.pendingMembers ?? 0) > 0 && (
                    <span className="text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-0.5">
                      <Clock className="h-3 w-3" />
                      {toBanglaNums(stats.pendingMembers ?? 0)} অপেক্ষমাণ
                    </span>
                  )}
                </div>
              </div>
              <div className="h-12 w-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900 group-hover:scale-105 transition-transform">
                <Users className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Total Partner Facilities */}
        <Link prefetch={false} href="/admin/partners" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-emerald-300 dark:group-hover:border-emerald-800 transition-all h-full">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  পার্টনার নেটওয়ার্ক
                </p>
                <p className="text-3xl font-extrabold text-secondary dark:text-white font-mono">
                  {toBanglaNums(stats.partnerCount)}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
                    {toBanglaNums(stats.partnerHospitals)} হাসপাতাল
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300 font-semibold">
                    {toBanglaNums(stats.partnerDiagnostics)} ডায়াগনস্টিক
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-purple-500/10 text-purple-700 dark:text-purple-300 font-semibold">
                    {toBanglaNums(stats.partnerPharmacies)} ফার্মেসি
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
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-emerald-300 dark:group-hover:border-emerald-800 transition-all h-full">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  মোট চিকিৎসা ছাড়
                </p>
                <p className="text-3xl font-extrabold text-primary font-mono">
                  ৳{toBanglaNums(stats.totalSaved)}
                </p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1 pt-1">
                  <TrendingUp className="h-3 w-3" />
                  এই মাসে সেভ: ৳{toBanglaNums(stats.thisMonthSaved)}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-emerald-100/60 dark:bg-emerald-950/60 text-primary flex items-center justify-center border border-primary/20 group-hover:scale-105 transition-transform">
                <Heart className="h-6 w-6 fill-primary/10" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Estimated Revenue */}
        <Link prefetch={false} href="/admin/analytics" className="block group">
          <Card className="border-border shadow-sm group-hover:shadow-md group-hover:border-amber-300 dark:group-hover:border-amber-800 transition-all h-full">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider font-semibold">
                  মেম্বারশিপ রাজস্ব
                </p>
                <p className="text-3xl font-extrabold text-secondary dark:text-white font-mono">
                  ৳{toBanglaNums(stats.revenue)}
                </p>
                <p className="text-[11px] text-muted-foreground pt-1">
                  সক্রিয় সাবস্ক্রিপশন ও নবায়ন ফি
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-100 dark:border-amber-900 group-hover:scale-105 transition-transform">
                <DollarSign className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* 3. Deep-Dive Sub-Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Tier & Membership Growth Analytics */}
        <Link prefetch={false} href="/admin/members" className="block group">
          <Card className="border-border shadow-sm bg-card group-hover:border-amber-400 dark:group-hover:border-amber-700 transition-all h-full">
            <CardContent className="p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-heading text-sm font-bold text-foreground flex items-center gap-2">
                  <Crown className="h-4 w-4 text-amber-500" />
                  মেম্বারশিপ টিয়ার
                </h3>
                <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold group-hover:underline flex items-center gap-0.5">
                  ডিটেইলস
                  <ArrowRight className="h-2.5 w-2.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                    ফ্রি মেম্বার:
                  </span>
                  <span className="font-bold font-mono text-foreground">{toBanglaNums(stats.foundingMembers)}</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Crown className="h-3.5 w-3.5 text-indigo-500" />
                    প্রিমিয়াম মেম্বার:
                  </span>
                  <span className="font-bold font-mono text-foreground">{toBanglaNums(stats.premiumMembers)}</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <CalendarCheck className="h-3.5 w-3.5 text-emerald-500" />
                    চলতি মাসে নতুন:
                  </span>
                  <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">+{toBanglaNums(stats.newMembersThisMonth)}</span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
                    মেয়াদ শেষ হবে:
                  </span>
                  <span className={`font-bold font-mono ${stats.expiringMembers > 0 ? "text-rose-600 dark:text-rose-400" : "text-foreground"}`}>
                    {toBanglaNums(stats.expiringMembers)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Transaction Volume Analytics */}
        <Link prefetch={false} href="/admin/transactions" className="block group">
          <Card className="border-border shadow-sm bg-card group-hover:border-blue-400 dark:group-hover:border-blue-700 transition-all h-full">
            <CardContent className="p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-heading text-sm font-bold text-foreground flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-blue-500" />
                  ট্রানজেকশন হিসাব
                </h3>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold group-hover:underline flex items-center gap-0.5">
                  ডিটেইলস
                  <ArrowRight className="h-2.5 w-2.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">মোট লেনদেন:</span>
                  <span className="font-bold font-mono text-foreground">{toBanglaNums(stats.totalTransactions)}</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">চলতি মাসের:</span>
                  <span className="font-bold font-mono text-blue-600 dark:text-blue-400">{toBanglaNums(stats.thisMonthTransactions)}</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">চলতি মাসের ছাড়:</span>
                  <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">৳{toBanglaNums(stats.thisMonthSaved)}</span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-muted-foreground">গড় ছাড়/এন্ট্রি:</span>
                  <span className="font-bold font-mono text-foreground">
                    ৳{toBanglaNums(stats.totalTransactions > 0 ? Math.round(stats.totalSaved / stats.totalTransactions) : 0)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* PWA App Install Analytics Card */}
        <Link prefetch={false} href="/admin/pwa" className="block group">
          <Card className="border-border shadow-sm bg-card group-hover:border-emerald-400 dark:group-hover:border-emerald-700 transition-all h-full">
            <CardContent className="p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-heading text-sm font-bold text-foreground flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-emerald-500" />
                  PWA অ্যাপ ইনস্টল
                </h3>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold group-hover:underline flex items-center gap-0.5">
                  ডিটেইলস
                  <ArrowRight className="h-2.5 w-2.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">সর্বমোট PWA ইনস্টল:</span>
                  <span className="font-bold font-mono text-foreground">{toBanglaNums(stats.pwaInstalls ?? 0)}</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    সক্রিয় PWA (৩০ দিন):
                  </span>
                  <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    {toBanglaNums(stats.pwaActive ?? 0)}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">নিষ্ক্রিয়/আনইনস্টল:</span>
                  <span className="font-bold font-mono text-slate-500">
                    {toBanglaNums(Math.max(0, (stats.pwaInstalls ?? 0) - (stats.pwaActive ?? 0)))}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-muted-foreground">সক্রিয় রিটেনশন:</span>
                  <span className="font-bold font-mono text-foreground">
                    {(stats.pwaInstalls ?? 0) > 0
                      ? `${toBanglaNums(Math.round(((stats.pwaActive ?? 0) / (stats.pwaInstalls ?? 1)) * 100))}%`
                      : "০%"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Top Performing Partners by Savings */}
        <Link prefetch={false} href="/admin/analytics#partner-performance" className="block group">
          <Card className="border-border shadow-sm bg-card group-hover:border-purple-400 dark:group-hover:border-purple-700 transition-all h-full">
            <CardContent className="p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-heading text-sm font-bold text-foreground flex items-center gap-2">
                  <Award className="h-4 w-4 text-purple-500" />
                  শীর্ষ পার্টনার হাসপাতাল
                </h3>
                <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold group-hover:underline flex items-center gap-0.5">
                  ডিটেইলস
                  <ArrowRight className="h-2.5 w-2.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              {stats.topPartners && stats.topPartners.length > 0 ? (
                <div className="space-y-2 text-xs">
                  {stats.topPartners.map((partner, index) => (
                    <div key={partner.id || index} className="flex items-center justify-between py-1 border-b border-border/40 last:border-0">
                      <div className="flex items-center gap-2 truncate max-w-[130px]">
                        <span className="h-4 w-4 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400 font-bold text-[10px] flex items-center justify-center shrink-0">
                          {toBanglaNums(index + 1)}
                        </span>
                        <span className="font-medium text-foreground truncate">{partner.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400 block">
                          ৳{toBanglaNums(partner.totalSaved)}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {toBanglaNums(partner.transactionCount)} ট্রানজেকশন
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-4">
                  এখনো ট্রানজেকশন এন্ট্রি হয়নি
                </p>
              )}
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* 4. Ecosystem Quick Stats (Doctors, Blood Donors, Ambulances, Health Tips) */}
      <AdminEcosystemGrid stats={stats} />
    </div>
  );
}
