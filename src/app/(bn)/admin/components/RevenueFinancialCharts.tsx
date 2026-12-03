"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MonthlyFinancialPoint } from "@/types/revenueAnalytics";
import { formatNum } from "@/lib/utils";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  Building2,
  CreditCard,
  HeartHandshake,
  Receipt,
  Sparkles,
} from "lucide-react";

interface RevenueFinancialChartsProps {
  monthlyFinancials: MonthlyFinancialPoint[];
}

type ChartMetric = "netIncome" | "totalIncome" | "expenses" | "hospitalBills" | "subscription" | "savings" | "billed" | "transactions";

export function RevenueFinancialCharts({
  monthlyFinancials,
}: RevenueFinancialChartsProps) {
  const [metric, setMetric] = useState<ChartMetric>("netIncome");

  // Determine active metric values
  const getMetricValue = (m: MonthlyFinancialPoint): number => {
    switch (metric) {
      case "netIncome":
        return m.netIncome;
      case "totalIncome":
        return m.totalIncome;
      case "expenses":
        return m.expenses;
      case "hospitalBills":
        return m.hospitalBillsRevenue;
      case "subscription":
        return m.subscriptionRevenue;
      case "savings":
        return m.memberSavings;
      case "billed":
        return m.medicalBilled;
      case "transactions":
        return m.transactionCount;
    }
  };

  const getMetricLabel = (): string => {
    switch (metric) {
      case "netIncome":
        return "প্রকৃত নিট আয় (মোট রাজস্ব − ব্যয়) (৳)";
      case "totalIncome":
        return "মোট রাজস্ব আয় (হাসপাতাল বিল + সাবস্ক্রিপশন) (৳)";
      case "expenses":
        return "পরিচালন ব্যয় (৳)";
      case "hospitalBills":
        return "হাসপাতাল থেকে প্রাপ্ত বিল (৳)";
      case "subscription":
        return "পেইড মেম্বার সাবস্ক্রিপশন (৳)";
      case "savings":
        return "সদস্য ডিসকাউন্ট সাশ্রয় (৳)";
      case "billed":
        return "গ্রস মেডিকেল বিলিং (হাসপাতাল টার্নওভার) (৳)";
      case "transactions":
        return "রোগী লেনদেন সংখ্যা";
    }
  };

  const getMetricGradient = (): string => {
    switch (metric) {
      case "netIncome":
        return "bg-gradient-to-t from-emerald-600 via-emerald-500 to-teal-400";
      case "totalIncome":
        return "bg-gradient-to-t from-teal-600 via-cyan-500 to-sky-400";
      case "expenses":
        return "bg-gradient-to-t from-rose-600 via-rose-500 to-pink-400";
      case "hospitalBills":
        return "bg-gradient-to-t from-blue-600 via-blue-500 to-indigo-400";
      case "subscription":
        return "bg-gradient-to-t from-indigo-600 via-indigo-500 to-purple-400";
      case "savings":
        return "bg-gradient-to-t from-teal-600 via-teal-500 to-emerald-400";
      case "billed":
        return "bg-gradient-to-t from-slate-600 via-slate-500 to-zinc-400";
      case "transactions":
        return "bg-gradient-to-t from-purple-600 via-purple-500 to-pink-400";
    }
  };

  const values = monthlyFinancials.map(getMetricValue);
  const maxValue = Math.max(...values, 1);
  const totalMetricSum = values.reduce((sum, v) => sum + v, 0);

  // Identify peak month
  const peakMonth = monthlyFinancials.reduce((prev, curr) =>
    getMetricValue(curr) > getMetricValue(prev) ? curr : prev,
    monthlyFinancials[0] || null
  );

  return (
    <Card className="border-border/80 shadow-xs rounded-3xl bg-card">
      <CardHeader className="p-5 pb-3 sm:p-6 sm:pb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border/40">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <BarChart3 className="h-4 w-4" />
            </div>
            <CardTitle className="text-base sm:text-lg font-bold font-heading text-secondary dark:text-white">
              মাসিক আর্থিক ও রাজস্ব প্রবৃদ্ধি ট্রেন্ড
            </CardTitle>
          </div>
          <CardDescription className="text-xs text-muted-foreground">
            হাসপাতাল বিল কালেকশন, মেম্বার সাবস্ক্রিপশন ও রোগীর চিকিৎসা সাশ্রয়ের মাসভিত্তিক পূর্ণাঙ্গ চিত্র
          </CardDescription>
        </div>

        {/* Metric Selector Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-muted/60 dark:bg-slate-900/80 p-1.5 rounded-2xl border border-border/60">
          <Button
            type="button"
            variant={metric === "netIncome" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("netIncome")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "netIncome"
                ? "bg-emerald-600 text-white shadow-xs hover:bg-emerald-700"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TrendingUp className="h-3 w-3 mr-1.5" />
            নিট লাভ (Net)
          </Button>

          <Button
            type="button"
            variant={metric === "totalIncome" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("totalIncome")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "totalIncome"
                ? "bg-teal-600 text-white shadow-xs hover:bg-teal-700"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Wallet className="h-3 w-3 mr-1.5" />
            মোট রাজস্ব
          </Button>

          <Button
            type="button"
            variant={metric === "expenses" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("expenses")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "expenses"
                ? "bg-rose-600 text-white shadow-xs hover:bg-rose-700"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TrendingDown className="h-3 w-3 mr-1.5" />
            পরিচালন ব্যয়
          </Button>

          <Button
            type="button"
            variant={metric === "hospitalBills" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("hospitalBills")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "hospitalBills"
                ? "bg-blue-600 text-white shadow-xs hover:bg-blue-700"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Building2 className="h-3 w-3 mr-1.5" />
            হাসপাতাল বিল
          </Button>

          <Button
            type="button"
            variant={metric === "subscription" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("subscription")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "subscription"
                ? "bg-indigo-600 text-white shadow-xs hover:bg-indigo-700"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CreditCard className="h-3 w-3 mr-1.5" />
            সাবস্ক্রিপশন
          </Button>

          <Button
            type="button"
            variant={metric === "savings" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("savings")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "savings"
                ? "bg-teal-600 text-white shadow-xs hover:bg-teal-700"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <HeartHandshake className="h-3 w-3 mr-1.5" />
            সাশ্রয়
          </Button>

          <Button
            type="button"
            variant={metric === "billed" ? "default" : "ghost"}
            size="sm"
            onClick={() => setMetric("billed")}
            className={`h-8 px-3 text-xs font-semibold rounded-xl cursor-pointer ${
              metric === "billed"
                ? "bg-slate-700 text-white shadow-xs hover:bg-slate-800"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Receipt className="h-3 w-3 mr-1.5" />
            বিলিং ভলিউম
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-5 sm:p-6 space-y-6">
        {monthlyFinancials.length === 0 ? (
          <div className="py-16 text-center text-xs text-muted-foreground">
            কোনো আর্থিক রেকর্ড পাওয়া যায়নি।
          </div>
        ) : (
          <div className="space-y-4">
            {/* Chart Area */}
            <div className="h-64 sm:h-76 w-full flex items-end justify-between gap-2 sm:gap-4 pt-10 pb-2 px-1 sm:px-3 border-b border-border/60">
              {monthlyFinancials.map((point) => {
                const val = getMetricValue(point);
                const heightPercent = maxValue > 0 ? Math.max((val / maxValue) * 100, 4) : 4;
                const isPeak = peakMonth && point.monthKey === peakMonth.monthKey && val > 0;

                return (
                  <div
                    key={point.monthKey}
                    className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                  >
                    {/* Tooltip on Hover */}
                    <div className="absolute -top-24 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[11px] py-2 px-3 rounded-xl shadow-xl pointer-events-none whitespace-nowrap z-20 border border-slate-700">
                      <p className="font-bold border-b border-slate-700 pb-1 mb-1">{point.monthLabelBn}</p>
                      <p className="text-emerald-400 font-mono font-semibold">
                        মোট আয়: ৳{formatNum(point.totalIncome)}
                      </p>
                      <p className="text-blue-300 font-mono text-[10px]">
                        • হাসপাতাল বিল: ৳{formatNum(point.hospitalBillsRevenue)}
                      </p>
                      <p className="text-indigo-300 font-mono text-[10px]">
                        • সাবস্ক্রিপশন: ৳{formatNum(point.subscriptionRevenue)}
                      </p>
                      <p className="text-slate-400 text-[10px] pt-0.5">
                        নতুন সদস্য: {formatNum(point.newMembersCount)} জন | লেনদেন: {formatNum(point.transactionCount)} টি
                      </p>
                    </div>

                    {/* Value above Bar */}
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-muted-foreground group-hover:text-primary transition-colors mb-2 truncate max-w-full">
                      {metric === "transactions" ? formatNum(val) : `৳${formatNum(val)}`}
                    </span>

                    {/* Bar Pillar */}
                    <div className="w-full max-w-[56px] bg-muted/50 dark:bg-slate-800/80 rounded-t-2xl overflow-hidden flex flex-col justify-end h-full">
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={`w-full rounded-t-2xl transition-all duration-500 ease-out group-hover:brightness-110 ${getMetricGradient()}`}
                      />
                    </div>

                    {/* Month Label */}
                    <div className="mt-2 text-center truncate max-w-full">
                      <span className="text-[10px] sm:text-xs text-muted-foreground font-medium group-hover:text-foreground transition-colors block truncate">
                        {point.monthLabelBn.split(" ")[0]}
                      </span>
                      {isPeak && (
                        <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 hidden sm:inline">
                          ★
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Insights Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>
                  সর্বমোট {getMetricLabel()}:{" "}
                  <strong className="text-foreground font-mono">
                    {metric === "transactions"
                      ? `${formatNum(totalMetricSum)} টি`
                      : `৳${formatNum(totalMetricSum)}`}
                  </strong>
                </span>
              </div>

              {peakMonth && getMetricValue(peakMonth) > 0 && (
                <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {`শীর্ষ মাস: ${peakMonth.monthLabelBn} (${
                      metric === "transactions"
                        ? formatNum(getMetricValue(peakMonth)) + " টি"
                        : "৳" + formatNum(getMetricValue(peakMonth))
                    })`}
                  </span>
                </div>
              )}

              <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                রিয়েলটাইম ড্যাশবোর্ড
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
