"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNum } from "@/lib/utils";
import { Wallet, CalendarCheck, Receipt, Building2 } from "lucide-react";
import { HospitalBillStats } from "@/app/actions/hospitalBillActions";

interface HospitalBillStatsCardsProps {
  stats: HospitalBillStats;
  loading?: boolean;
}

export function HospitalBillStatsCards({ stats, loading = false }: HospitalBillStatsCardsProps) {
  const cards = [
    {
      title: "সর্বমোট সংগৃহীত বিল",
      value: `৳${formatNum(stats.totalAmount.toLocaleString("en-US"))}`,
      subtitle: "হাসপাতাল ও ডায়াগনস্টিক থেকে প্রাপ্ত মোট রাজস্ব",
      icon: Wallet,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      title: "চলতি মাসের বিল",
      value: `৳${formatNum(stats.thisMonthAmount.toLocaleString("en-US"))}`,
      subtitle: `${formatNum(stats.thisMonthEntries)} টি এন্ট্রি থেকে সংগ্রহ`,
      icon: CalendarCheck,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10 border-blue-500/20",
    },
    {
      title: "মোট বিল এন্ট্রি",
      value: `${formatNum(stats.totalEntries)} টি`,
      subtitle: "সিস্টেমে সংরক্ষিত মোট পেমেন্ট রেকর্ড",
      icon: Receipt,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-500/10 border-purple-500/20",
    },
    {
      title: "অংশীদার প্রতিষ্ঠান",
      value: `${formatNum(stats.partnerCount)} টি`,
      subtitle: "যাদের থেকে এ পর্যন্ত বিল আদায় হয়েছে",
      icon: Building2,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-500/10 border-amber-500/20",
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
