"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminRevenueAnalyticsData } from "@/types/revenueAnalytics";
import { getAdminRevenueAnalyticsAction } from "@/app/actions/analyticsActions";
import { RevenueKpiCards } from "./RevenueKpiCards";
import { RevenueFinancialCharts } from "./RevenueFinancialCharts";
import { RenewalRetentionBreakdown } from "./RenewalRetentionBreakdown";
import { PartnerPerformanceTable } from "./PartnerPerformanceTable";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  TrendingUp,
  RefreshCw,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { exportToCsv } from "@/lib/exportUtils";

export function RevenueAnalyticsTab() {
  const [data, setData] = useState<AdminRevenueAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const res = await getAdminRevenueAnalyticsAction();
      if (res.success && res.data) {
        setData(res.data);
      } else {
        const errorMsg = res.error || "অ্যানালিটিক্স ডেটা লোড করতে সমস্যা হয়েছে।";
        toast.error(errorMsg);
      }
    } catch {
      const errorMsg = "সার্ভারের সাথে সংযোগ স্থাপন করা সম্ভব হয়নি।";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadData();
      }
    });
    return () => {
      isMounted = false;
    };
  }, [loadData]);

  useEffect(() => {
    if (!loading && data && typeof window !== "undefined" && window.location.hash === "#partner-performance") {
      const el = document.getElementById("partner-performance");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [loading, data]);

  const handleRefresh = async () => {
    setLoading(true);
    await loadData();
  };

  const handleExportCsv = () => {
    if (!data) return;

    interface RevenueExportRow {
      month: string;
      totalIncome: number;
      hospitalBillsRevenue: number;
      subscriptionRevenue: number;
      medicalBilled: number;
      memberSavings: number;
      transactionCount: number;
      newMembersCount: number;
    }

    const rows: RevenueExportRow[] = data.monthlyFinancials.map((m) => ({
      month: m.monthLabelEn,
      totalIncome: m.totalIncome,
      hospitalBillsRevenue: m.hospitalBillsRevenue,
      subscriptionRevenue: m.subscriptionRevenue,
      medicalBilled: m.medicalBilled,
      memberSavings: m.memberSavings,
      transactionCount: m.transactionCount,
      newMembersCount: m.newMembersCount,
    }));

    const exported = exportToCsv<RevenueExportRow>(rows, "healthclub_revenue_report", [
      { header: "Month", accessor: "month" },
      { header: "Total Net Income (BDT)", accessor: "totalIncome" },
      { header: "Hospital Bills Received (BDT)", accessor: "hospitalBillsRevenue" },
      { header: "Subscription Revenue (BDT)", accessor: "subscriptionRevenue" },
      { header: "Gross Medical Billed (BDT)", accessor: "medicalBilled" },
      { header: "Member Savings (BDT)", accessor: "memberSavings" },
      { header: "Patient Visits Count", accessor: "transactionCount" },
      { header: "New Members Registered", accessor: "newMembersCount" },
    ]);
    if (!exported) return;
    toast.success("আর্থিক রিপোর্ট CSV ডাউনলোড সম্পন্ন হয়েছে।");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl bg-card border border-border/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-2xl bg-primary/10 text-primary border border-primary/20">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-heading text-secondary dark:text-white">
              আর্থিক ও রাজস্ব অ্যানালিটিক্স ড্যাশবোর্ড
            </h2>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-3xl">
            হাসপাতাল বিল কালেকশন, মেম্বার সাবস্ক্রিপশন, সর্বমোট প্রকৃত আয় ও পার্টনার হাসপাতালের পারফরম্যান্স রিপোর্ট।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={loading}
            className="rounded-xl border-border text-xs font-semibold gap-1.5 cursor-pointer hover:bg-muted"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-primary" : ""}`} />
            <span>রিফ্রেশ</span>
          </Button>

          {data && (
            <Button
              variant="default"
              size="sm"
              onClick={handleExportCsv}
              className="rounded-xl text-xs font-semibold gap-1.5 bg-primary hover:bg-primary-dark text-white cursor-pointer shadow-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>রিপোর্ট এক্সপোর্ট</span>
            </Button>
          )}
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && !data && (
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-80 w-full rounded-3xl" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-64 rounded-3xl" />
            <Skeleton className="h-64 rounded-3xl" />
          </div>
          <Skeleton className="h-72 w-full rounded-3xl" />
        </div>
      )}

      {/* Data Loaded View */}
      {data && (
        <div className="space-y-6 sm:space-y-8">
          {/* 1. Main KPI Summary Cards */}
          <RevenueKpiCards kpis={data.kpis} />

          {/* 2. Visual Revenue & Transaction Charts */}
          <RevenueFinancialCharts
            monthlyFinancials={data.monthlyFinancials}
          />

          {/* 3. Tier Distribution & Renewal Pipeline */}
          <RenewalRetentionBreakdown
            renewalMetrics={data.renewalMetrics}
            tierBreakdown={data.tierBreakdown}
          />

          {/* 4. Top Performing Partner Hospitals & Clinics */}
          <PartnerPerformanceTable
            partners={data.topPartners}
          />
        </div>
      )}
    </div>
  );
}
