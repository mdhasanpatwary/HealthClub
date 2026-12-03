"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNum } from "@/lib/utils";
import { Wallet, Calendar, Receipt, TrendingDown } from "lucide-react";
import { ExpenseStats } from "@/app/actions/expenseActions";

interface ExpenseStatsCardsProps {
  stats: ExpenseStats;
  loading?: boolean;
}

export function ExpenseStatsCards({ stats, loading = false }: ExpenseStatsCardsProps) {
  const isProfit = (stats.netBalance ?? 0) >= 0;

  const cards = [
    {
      title: "প্রকৃত নিট ক্যাশ ব্যালেন্স (Net Balance)",
      value: `৳${formatNum((stats.netBalance ?? 0).toLocaleString("en-US"))}`,
      subtitle: `মোট রাজস্ব ৳${formatNum((stats.totalRevenue ?? 0).toLocaleString("en-US"))} − মোট ব্যয় ৳${formatNum(stats.totalAmount.toLocaleString("en-US"))}`,
      icon: Wallet,
      color: isProfit ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
      bgColor: isProfit ? "bg-emerald-500/10 border-emerald-500/20" : "bg-rose-500/10 border-rose-500/20",
    },
    {
      title: "সর্বমোট পরিচালন ব্যয়",
      value: `৳${formatNum(stats.totalAmount.toLocaleString("en-US"))}`,
      subtitle: `সিস্টেমে মোট ${formatNum(stats.totalEntries)} টি ব্যয়ের ভাউচার`,
      icon: TrendingDown,
      color: "text-rose-600 dark:text-rose-400",
      bgColor: "bg-rose-500/10 border-rose-500/20",
    },
    {
      title: "চলতি মাসের মোট খরচ",
      value: `৳${formatNum(stats.thisMonthAmount.toLocaleString("en-US"))}`,
      subtitle: `${formatNum(stats.thisMonthEntries)} টি এন্ট্রি থেকে হিসাবকৃত`,
      icon: Calendar,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-500/10 border-amber-500/20",
    },
    {
      title: "আজকের খরচ",
      value: `৳${formatNum(stats.todayAmount.toLocaleString("en-US"))}`,
      subtitle: `${formatNum(stats.todayEntries)} টি ভাউচার লিপিবদ্ধ`,
      icon: Receipt,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10 border-blue-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} className="border border-border/80 shadow-xs transition-shadow hover:shadow-md">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
                {loading ? (
                  <Skeleton className="h-7 w-28 my-1" />
                ) : (
                  <p className="text-2xl font-bold tracking-tight text-foreground">{card.value}</p>
                )}
                <p className="text-[11px] text-muted-foreground">{card.subtitle}</p>
              </div>
              <div className={`p-3 rounded-xl border ${card.bgColor} ${card.color} shrink-0`}>
                <Icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
