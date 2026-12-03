"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Sparkles,
  BarChart3,
  Table as TableIcon,
  RefreshCw,
  UserCheck,
  ArrowRight,
  Award,
} from "lucide-react";
import { toBanglaNums } from "@/lib/utils";
import { toast } from "sonner";
import { getMonthlyMemberGrowthAction } from "@/app/actions/adminMemberGrowthActions";
import { MonthlyMemberGrowthData } from "@/types/memberGrowth";
import { MonthlyMemberGrowthChart } from "./MonthlyMemberGrowthChart";
import { MonthlyMemberGrowthTable } from "./MonthlyMemberGrowthTable";
import { DailyMemberGrowthView } from "./daily-growth/DailyMemberGrowthView";

type RangeFilter = "6m" | "12m" | "all";
type ViewMode = "chart" | "table";
type TabView = "monthly" | "daily";

export function MonthlyMemberGrowthCard() {
  const [tabView, setTabView] = useState<TabView>("monthly");
  const [data, setData] = useState<MonthlyMemberGrowthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [range, setRange] = useState<RangeFilter>("6m");
  const [viewMode, setViewMode] = useState<ViewMode>("chart");

  const loadGrowthData = useCallback(async (activeRange: RangeFilter) => {
    try {
      const res = await getMonthlyMemberGrowthAction(activeRange);
      if (res.success && res.data) {
        setData(res.data);
      } else {
        toast.error(res.error || "মাসিক সদস্য প্রবৃদ্ধি ডেটা লোড করতে ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভারের সাথে সংযোগ স্থাপন করা সম্ভব হয়নি।");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadGrowthData(range);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [range, loadGrowthData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadGrowthData(range);
    toast.success("মাসিক সদস্য প্রবৃদ্ধি ডেটা আপডেট করা হয়েছে।");
  };

  const handleRangeChange = (newRange: RangeFilter) => {
    if (newRange === range) return;
    setRange(newRange);
    setLoading(true);
  };

  if (loading && !data && tabView === "monthly") {
    return (
      <Card className="border-border/80 shadow-xs rounded-3xl bg-card">
        <CardHeader className="p-5 sm:p-6 pb-4 border-b border-border/40">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-6 w-64" />
              <Skeleton className="h-4 w-96" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-8 w-24 rounded-xl" />
              <Skeleton className="h-8 w-20 rounded-xl" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-64 w-full rounded-2xl" />
        </CardContent>
      </Card>
    );
  }

  const months = data?.months || [];
  const summary = data?.summary;
  const maxMonthlyCount = Math.max(...months.map((m) => m.totalCount), 1);

  return (
    <Card className="border-border/80 shadow-xs rounded-3xl bg-card overflow-hidden">
      {/* 1. Top Global Navigation Tab: Monthly vs Daily */}
      <div className="px-5 sm:px-6 pt-4 pb-2 border-b border-border/30 bg-muted/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center p-1 bg-muted/60 dark:bg-slate-900/80 rounded-2xl border border-border/60">
          <button
            type="button"
            onClick={() => setTabView("monthly")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              tabView === "monthly"
                ? "bg-primary text-white shadow-xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            <span>মাসিক গ্রোথ</span>
          </button>
          <button
            type="button"
            onClick={() => setTabView("daily")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              tabView === "daily"
                ? "bg-primary text-white shadow-xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>চলতি মাসের দৈনিক রিপোর্ট</span>
          </button>
        </div>

        {tabView === "monthly" ? (
          <span className="text-[11px] text-muted-foreground hidden md:inline">
            গত ৬ থেকে ১২ মাসের তুলনা
          </span>
        ) : (
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium hidden md:inline flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            প্রতিদিনের মেম্বার যোগের লাইভ হিসাব
          </span>
        )}
      </div>

      {tabView === "monthly" ? (
        <>
          {/* Monthly Header with Controls */}
          <CardHeader className="p-5 sm:p-6 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 bg-muted/20">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base sm:text-lg font-bold font-heading text-secondary dark:text-white flex items-center gap-2">
                    মাসিক সদস্য বৃদ্ধি ও তুলনা
                    <Badge variant="outline" className="text-[11px] font-mono border-primary/30 text-primary bg-primary/5">
                      MoM Comparison
                    </Badge>
                  </CardTitle>
                </div>
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                কোন মাসে কতজন সদস্য যোগ হয়েছেন এবং পূর্ববর্তী মাসের তুলনায় প্রবৃদ্ধির হার বিশ্লেষণ
              </CardDescription>
            </div>

            {/* Controls: Time Range, View Toggle, Refresh */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Range Switcher */}
              <div className="flex items-center p-1 bg-muted/60 dark:bg-slate-900/80 rounded-2xl border border-border/60">
                <button
                  type="button"
                  onClick={() => handleRangeChange("6m")}
                  className={`px-3 py-1 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                    range === "6m"
                      ? "bg-primary text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  ৬ মাস
                </button>
                <button
                  type="button"
                  onClick={() => handleRangeChange("12m")}
                  className={`px-3 py-1 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                    range === "12m"
                      ? "bg-primary text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  ১২ মাস
                </button>
                <button
                  type="button"
                  onClick={() => handleRangeChange("all")}
                  className={`px-3 py-1 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                    range === "all"
                      ? "bg-primary text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  সব সময়
                </button>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center p-1 bg-muted/60 dark:bg-slate-900/80 rounded-2xl border border-border/60">
                <button
                  type="button"
                  onClick={() => setViewMode("chart")}
                  title="চার্ট ভিউ"
                  className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                    viewMode === "chart"
                      ? "bg-primary text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BarChart3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  title="টেবিল ভিউ"
                  className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                    viewMode === "table"
                      ? "bg-primary text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <TableIcon className="h-4 w-4" />
                </button>
              </div>

              {/* Refresh Button */}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={refreshing}
                className="h-8 px-2.5 rounded-xl text-xs gap-1 cursor-pointer border-border/70"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">রিফ্রেশ</span>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6 space-y-6">
            {/* Top Monthly KPI Summary Cards */}
            {summary && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* KPI 1: This Month New (With Deep Link to Daily Report) */}
                <div className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-2 relative group">
                  <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                      চলতি মাসে নতুন
                    </span>
                    {summary.momGrowthPercentage > 0 ? (
                      <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px] px-1.5 py-0 font-mono gap-0.5">
                        <TrendingUp className="h-3 w-3" />
                        +{toBanglaNums(summary.momGrowthPercentage)}%
                      </Badge>
                    ) : summary.momGrowthPercentage < 0 ? (
                      <Badge className="bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30 text-[10px] px-1.5 py-0 font-mono gap-0.5">
                        <TrendingDown className="h-3 w-3" />
                        {toBanglaNums(summary.momGrowthPercentage)}%
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0 font-mono text-muted-foreground gap-0.5">
                        <Minus className="h-3 w-3" />
                        ০%
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
                      {toBanglaNums(summary.currentMonthNew)}
                    </span>
                    <span className="text-xs text-muted-foreground">জন সদস্য</span>
                  </div>
                  <div className="flex items-center justify-between gap-1 pt-1 border-t border-border/40">
                    <p className="text-[11px] text-muted-foreground truncate">
                      {summary.momGrowthCount >= 0
                        ? `গত মাসের চেয়ে +${toBanglaNums(summary.momGrowthCount)} জন বৃদ্ধি`
                        : `গত মাসের চেয়ে ${toBanglaNums(Math.abs(summary.momGrowthCount))} জন কম`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setTabView("daily")}
                      className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer shrink-0"
                    >
                      দৈনিক হিসাব →
                    </button>
                  </div>
                </div>

                {/* KPI 2: Last Month New */}
                <div className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-2">
                  <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-blue-500" />
                      গত মাসে মোট যোগ
                    </span>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
                      আগের মাস
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
                      {toBanglaNums(summary.previousMonthNew)}
                    </span>
                    <span className="text-xs text-muted-foreground">জন সদস্য</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">পূর্ববর্তী মাসের সদস্য সংখ্যা</p>
                </div>

                {/* KPI 3: Monthly Average */}
                <div className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-2">
                  <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-purple-500" />
                      মাসিক গড় প্রবৃদ্ধি
                    </span>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
                      গড় হার
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
                      {toBanglaNums(summary.averageMonthlyNew)}
                    </span>
                    <span className="text-xs text-muted-foreground">জন/মাস</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    নির্বাচিত {range === "6m" ? "৬ মাসের" : range === "12m" ? "১২ মাসের" : "সব সময়ের"} গড়
                  </p>
                </div>

                {/* KPI 4: Peak Registration Month */}
                <div className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-2">
                  <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
                    <span className="flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-amber-500" />
                      শীর্ষ রেকর্ড মাস
                    </span>
                    <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[10px] px-1.5 py-0 font-mono">
                      সর্বোচ্চ
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-600 dark:text-amber-400">
                      {toBanglaNums(summary.peakMonth?.count ?? 0)}
                    </span>
                    <span className="text-xs text-muted-foreground">জন</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {summary.peakMonth?.monthLabelBn || "তথ্য নেই"}
                  </p>
                </div>
              </div>
            )}

            {/* Monthly Visualization: Chart or Table */}
            {months.length === 0 ? (
              <div className="py-16 text-center text-xs text-muted-foreground">
                কোনো সদস্য রেজিস্ট্রেশন রেকর্ড পাওয়া যায়নি।
              </div>
            ) : viewMode === "chart" ? (
              <MonthlyMemberGrowthChart
                months={months}
                maxMonthlyCount={maxMonthlyCount}
                peakMonthKey={summary?.peakMonth?.monthKey}
                peakMonthSummary={summary?.peakMonth}
              />
            ) : (
              <MonthlyMemberGrowthTable
                months={months}
                peakMonthKey={summary?.peakMonth?.monthKey}
              />
            )}

            {/* Bottom Footer Links & Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border/40 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4 text-primary" />
                <span>
                  নির্বাচিত সময়ে মোট নতুন সদস্য:{" "}
                  <strong className="text-foreground font-mono">
                    {toBanglaNums(summary?.totalNewInPeriod ?? 0)} জন
                  </strong>{" "}
                  (সর্বমোট সদস্য: {toBanglaNums(data?.totalAllTimeMembers ?? 0)} জন)
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTabView("daily")}
                  className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  চলতি মাসের দৈনিক রিপোর্ট
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  prefetch={false}
                  href="/admin/members"
                  className="text-primary hover:underline font-semibold flex items-center gap-1 group"
                >
                  মেম্বার তালিকা দেখুন
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </CardContent>
        </>
      ) : (
        /* Daily Member Growth View */
        <div className="p-5 sm:p-6 space-y-6">
          <DailyMemberGrowthView onSwitchToMonthly={() => setTabView("monthly")} />
        </div>
      )}
    </Card>
  );
}
