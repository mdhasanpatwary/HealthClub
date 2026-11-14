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
  Crown,
  UserCheck,
  ArrowRight,
  Award,
} from "lucide-react";
import { toBanglaNums, formatNum } from "@/lib/utils";
import { toast } from "sonner";
import { getMonthlyMemberGrowthAction } from "@/app/actions/adminMemberGrowthActions";
import { MonthlyMemberGrowthData } from "@/types/memberGrowth";
import { MonthlyMemberGrowthTable } from "./MonthlyMemberGrowthTable";

type RangeFilter = "6m" | "12m" | "all";
type ViewMode = "chart" | "table";

export function MonthlyMemberGrowthCard() {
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

  if (loading && !data) {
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
      {/* 1. Header with Controls */}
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
        {/* 2. Top KPI Summary Cards */}
        {summary && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* KPI 1: This Month New */}
            <div className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-2">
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
              <p className="text-[11px] text-muted-foreground">
                {summary.momGrowthCount >= 0
                  ? `গত মাসের চেয়ে +${toBanglaNums(summary.momGrowthCount)} জন বৃদ্ধি`
                  : `গত মাসের চেয়ে ${toBanglaNums(Math.abs(summary.momGrowthCount))} জন কম`}
              </p>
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

        {/* 3. Main Visualization: Chart or Table */}
        {months.length === 0 ? (
          <div className="py-16 text-center text-xs text-muted-foreground">
            কোনো সদস্য রেজিস্ট্রেশন রেকর্ড পাওয়া যায়নি।
          </div>
        ) : viewMode === "chart" ? (
          /* Visual Monthly Bar Chart */
          <div className="space-y-4">
            <div className="h-64 sm:h-72 w-full flex items-end justify-between gap-2 sm:gap-4 pt-10 pb-2 px-1 sm:px-3 border-b border-border/60">
              {months.map((point) => {
                const heightPercent = maxMonthlyCount > 0 ? Math.max((point.totalCount / maxMonthlyCount) * 100, 4) : 4;
                const isPeak = summary?.peakMonth && point.monthKey === summary.peakMonth.monthKey && point.totalCount > 0;
                const premiumRatio = point.totalCount > 0 ? (point.premiumCount / point.totalCount) * 100 : 0;
                const freeRatio = 100 - premiumRatio;

                return (
                  <div
                    key={point.monthKey}
                    className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                  >
                    {/* Hover Tooltip */}
                    <div className="absolute -top-24 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[11px] py-2 px-3 rounded-xl shadow-xl pointer-events-none whitespace-nowrap z-20 border border-slate-700 space-y-0.5">
                      <p className="font-bold flex items-center justify-between gap-3">
                        <span>{point.monthLabelBn}</span>
                        {isPeak && <span className="text-[10px] text-amber-400 font-normal">★ শীর্ষ মাস</span>}
                      </p>
                      <p className="text-emerald-400 font-mono font-bold">
                        মোট নতুন: {formatNum(point.totalCount)} জন
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-300 pt-0.5">
                        <span className="flex items-center gap-1">
                          <Crown className="h-2.5 w-2.5 text-indigo-400" />
                          প্রিমিয়াম: {formatNum(point.premiumCount)}
                        </span>
                        <span>•</span>
                        <span className="text-emerald-300">
                          ফ্রি: {formatNum(point.freeCount)}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 pt-0.5 border-t border-slate-700/60">
                        {point.previousMonthCount > 0
                          ? `আগের মাসের চেয়ে ${point.momChangePercentage >= 0 ? "+" : ""}${formatNum(point.momChangePercentage)}% (${point.momChangeCount >= 0 ? "+" : ""}${formatNum(point.momChangeCount)} জন)`
                          : point.totalCount > 0
                          ? "প্রথম রেকর্ড মাস"
                          : "০ জন নতুন"}
                      </p>
                    </div>

                    {/* Top Value Label & MoM Pill */}
                    <div className="flex flex-col items-center gap-0.5 mb-2">
                      {point.totalCount > 0 && point.previousMonthCount > 0 && (
                        <span
                          className={`text-[9px] font-mono px-1 py-0 rounded font-semibold hidden md:inline ${
                            point.momChangePercentage > 0
                              ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                              : point.momChangePercentage < 0
                              ? "text-rose-600 dark:text-rose-400 bg-rose-500/10"
                              : "text-slate-500 bg-slate-500/10"
                          }`}
                        >
                          {point.momChangePercentage > 0 ? "+" : ""}
                          {toBanglaNums(point.momChangePercentage)}%
                        </span>
                      )}
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-foreground group-hover:text-primary transition-colors">
                        {formatNum(point.totalCount)}
                      </span>
                    </div>

                    {/* Segmented Bar (Free + Premium) */}
                    <div className="w-full max-w-[48px] bg-muted/50 dark:bg-slate-800/80 rounded-t-2xl overflow-hidden flex flex-col justify-end h-full">
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className="w-full rounded-t-2xl transition-all duration-500 ease-out group-hover:brightness-110 flex flex-col justify-end overflow-hidden"
                      >
                        {/* Premium portion on top */}
                        {point.premiumCount > 0 && (
                          <div
                            style={{ height: `${premiumRatio}%` }}
                            className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 transition-all"
                            title={`প্রিমিয়াম: ${point.premiumCount}`}
                          />
                        )}
                        {/* Free portion on bottom */}
                        <div
                          style={{ height: point.premiumCount > 0 ? `${freeRatio}%` : "100%" }}
                          className="w-full bg-gradient-to-t from-emerald-600 to-teal-400 transition-all"
                          title={`ফ্রি: ${point.freeCount}`}
                        />
                      </div>
                    </div>

                    {/* Month Label */}
                    <div className="mt-2 text-center truncate max-w-full">
                      <span className="text-[10px] sm:text-xs text-muted-foreground font-medium group-hover:text-foreground transition-colors block truncate">
                        {point.shortMonthBn}
                      </span>
                      {isPeak && (
                        <span className="text-[9px] font-bold text-amber-500 block">
                          ★
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chart Legend & Insights */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>ফ্রি মেম্বার</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  <span>প্রিমিয়াম মেম্বার</span>
                </span>
              </div>

              {summary?.peakMonth && summary.peakMonth.count > 0 && (
                <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20 text-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    শীর্ষ মাস: {summary.peakMonth.monthLabelBn} ({toBanglaNums(summary.peakMonth.count)} জন)
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Table Comparison View */
          <MonthlyMemberGrowthTable months={months} peakMonthKey={summary?.peakMonth?.monthKey} />
        )}

        {/* 4. Bottom Footer Links & Stats */}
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
    </Card>
  );
}
