"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  Sparkles,
  BarChart3,
  Table as TableIcon,
  RefreshCw,
  UserCheck,
  ArrowRight,
  Award,
  Users,
  Filter,
} from "lucide-react";
import { toBanglaNums } from "@/lib/utils";
import { toast } from "sonner";
import { getDailyMemberGrowthAction } from "@/app/actions/adminDailyMemberGrowthActions";
import { DailyMemberGrowthData } from "@/types/memberGrowth";
import { DailyMemberGrowthChart } from "./DailyMemberGrowthChart";
import { DailyMemberGrowthTable } from "./DailyMemberGrowthTable";

interface DailyMemberGrowthViewProps {
  initialMonthKey?: string;
  onSwitchToMonthly?: () => void;
}

export function DailyMemberGrowthView({
  initialMonthKey,
  onSwitchToMonthly,
}: DailyMemberGrowthViewProps) {
  const [data, setData] = useState<DailyMemberGrowthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<string>(initialMonthKey || "");
  const [viewMode, setViewMode] = useState<"chart" | "table">("chart");
  const [filterMode, setFilterMode] = useState<"all" | "elapsed">("all");

  const loadDailyData = useCallback(async (monthKeyToLoad?: string) => {
    try {
      const res = await getDailyMemberGrowthAction(monthKeyToLoad || undefined);
      if (res.success && res.data) {
        setData(res.data);
        if (!selectedMonth) {
          setSelectedMonth(res.data.selectedMonthKey);
        }
      } else {
        toast.error(res.error || "দৈনিক সদস্য প্রবৃদ্ধি ডেটা লোড করতে ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভারের সাথে সংযোগ স্থাপন করা সম্ভব হয়নি।");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedMonth]);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadDailyData(selectedMonth);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [selectedMonth, loadDailyData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDailyData(selectedMonth);
    toast.success("দৈনিক সদস্য প্রবৃদ্ধি ডেটা আপডেট করা হয়েছে।");
  };

  const handleMonthChange = (newMonth: string) => {
    if (newMonth === selectedMonth) return;
    setSelectedMonth(newMonth);
    setLoading(true);
  };

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  const summary = data?.summary;
  const days = data?.days || [];
  const isCurrentMonth = data?.isCurrentMonth ?? false;

  return (
    <div className="space-y-6">
      {/* 1. Header Toolbar: Month Selector, Filter & Mode Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-muted/30 border border-border/60">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Month Selector Dropdown */}
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-primary shrink-0" />
            <select
              value={selectedMonth || data?.selectedMonthKey}
              onChange={(e) => handleMonthChange(e.target.value)}
              className="text-xs font-semibold bg-card text-foreground border border-border/80 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer shadow-2xs"
            >
              {(data?.availableMonths || []).map((m) => (
                <option key={m.monthKey} value={m.monthKey}>
                  {m.labelBn} {m.isCurrentMonth ? "(চলতি মাস)" : ""}
                </option>
              ))}
            </select>
          </div>

          {isCurrentMonth && (
            <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px] px-2 py-0.5 font-medium">
              চলতি মাসের হিসাব
            </Badge>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Filter Mode Toggle (All Days vs Up To Today) */}
          {isCurrentMonth && (
            <div className="flex items-center p-1 bg-muted/60 dark:bg-slate-900/80 rounded-xl border border-border/60">
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  filterMode === "all"
                    ? "bg-primary text-white shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                সব দিন ({toBanglaNums(summary?.daysInMonth ?? 30)})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("elapsed")}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  filterMode === "elapsed"
                    ? "bg-primary text-white shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Filter className="h-3 w-3" />
                আজ পর্যন্ত ({toBanglaNums(summary?.elapsedDays ?? 1)})
              </button>
            </div>
          )}

          {/* View Mode Toggle: Chart vs Table */}
          <div className="flex items-center p-1 bg-muted/60 dark:bg-slate-900/80 rounded-xl border border-border/60">
            <button
              type="button"
              onClick={() => setViewMode("chart")}
              title="দৈনিক চার্ট ভিউ"
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "chart"
                  ? "bg-primary text-white shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BarChart3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              title="দৈনিক টেবিল ভিউ"
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-primary text-white shadow-2xs"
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
      </div>

      {/* 2. Top Daily KPI Summary Cards */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1: Today's Additions */}
          <div className="p-4 rounded-2xl border border-border/70 bg-card/70 space-y-2 relative overflow-hidden">
            {isCurrentMonth && (
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
            )}
            <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                {isCurrentMonth ? "আজ নতুন যোগ" : "মাস সমাপ্ত"}
              </span>
              {isCurrentMonth ? (
                <Badge className="bg-emerald-500 text-white text-[10px] px-1.5 py-0 font-mono">
                  আজ
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
                  রেকর্ড
                </Badge>
              )}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                {toBanglaNums(summary.todayCount)}
              </span>
              <span className="text-xs text-muted-foreground">জন সদস্য</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {isCurrentMonth ? "আজকের মোট সদস্য বৃদ্ধি" : `${summary.monthLabelBn}-এর ডেটা`}
            </p>
          </div>

          {/* KPI 2: Total Month New Members */}
          <div className="p-4 rounded-2xl border border-border/70 bg-card/70 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-blue-500" />
                চলতি মাসে মোট
              </span>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
                {summary.monthLabelBn}
              </Badge>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
                {toBanglaNums(summary.totalMonthNew)}
              </span>
              <span className="text-xs text-muted-foreground">জন সদস্য</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              ফ্রি: {toBanglaNums(summary.freeCount)} জন • প্রিমিয়াম: {toBanglaNums(summary.premiumCount)} জন
            </p>
          </div>

          {/* KPI 3: Daily Average */}
          <div className="p-4 rounded-2xl border border-border/70 bg-card/70 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-purple-500" />
                দৈনিক গড় বৃদ্ধি
              </span>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
                গড় হার
              </Badge>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
                {toBanglaNums(summary.dailyAverage)}
              </span>
              <span className="text-xs text-muted-foreground">জন/দিন</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {isCurrentMonth
                ? `চলতি মাসের ${toBanglaNums(summary.elapsedDays)} দিনের গড়`
                : `পুরো মাসের গড়`}
            </p>
          </div>

          {/* KPI 4: Peak Day of the Month */}
          <div className="p-4 rounded-2xl border border-border/70 bg-card/70 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-amber-500" />
                শীর্ষ রেকর্ড দিন
              </span>
              <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[10px] px-1.5 py-0 font-mono">
                সর্বোচ্চ
              </Badge>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-600 dark:text-amber-400">
                {toBanglaNums(summary.peakDay?.count ?? 0)}
              </span>
              <span className="text-xs text-muted-foreground">জন</span>
            </div>
            <p className="text-[11px] text-muted-foreground truncate">
              {summary.peakDay?.dateLabelBn || "তথ্য নেই"}
            </p>
          </div>
        </div>
      )}

      {/* 3. Main Daily Visualization: Chart or Table */}
      {viewMode === "chart" ? (
        <DailyMemberGrowthChart
          days={days}
          peakDayKey={summary?.peakDay?.dayKey}
          filterMode={filterMode}
        />
      ) : (
        <DailyMemberGrowthTable
          days={days}
          peakDayKey={summary?.peakDay?.dayKey}
          filterMode={filterMode}
        />
      )}

      {/* 4. Footer Summary & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border/40 text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4 text-primary" />
          <span>
            {summary?.monthLabelBn}-এ নতুন সদস্য যোগ হওয়া সক্রিয় দিন:{" "}
            <strong className="text-foreground font-mono">
              {toBanglaNums(summary?.activeDaysCount ?? 0)}/{toBanglaNums(summary?.elapsedDays ?? 0)} দিন
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onSwitchToMonthly && (
            <button
              type="button"
              onClick={onSwitchToMonthly}
              className="text-muted-foreground hover:text-foreground font-medium underline underline-offset-4 cursor-pointer"
            >
              মাসিক তুলনা ভিউয়ে ফিরে যান
            </button>
          )}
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
    </div>
  );
}
