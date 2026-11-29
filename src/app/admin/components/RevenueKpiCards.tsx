"use client";

import { Card, CardContent } from "@/components/ui/card";
import { RevenueKpis } from "@/types/revenueAnalytics";
import { formatNum } from "@/lib/utils";
import {
  Wallet,
  Building2,
  CreditCard,
  Users,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Receipt,
  HelpCircle,
} from "lucide-react";

interface RevenueKpiCardsProps {
  kpis: RevenueKpis;
}

export function RevenueKpiCards({ kpis }: RevenueKpiCardsProps) {
  const cards = [
    {
      title: "প্রকৃত নিট আয় (Net Profit)",
      value: `৳${formatNum(kpis.totalNetIncome)}`,
      icon: Wallet,
      subtitle: `মোট রাজস্ব: ৳${formatNum(kpis.totalGrossRevenue)} − ব্যয়: ৳${formatNum(kpis.totalExpenses)}`,
      badge: `চলতি মাসে নিট ৳${formatNum(kpis.thisMonthNetIncome)}`,
      tooltip: "প্রকৃত নিট আয় = মোট রাজস্ব আয় (হাসপাতাল বিল কালেকশন + পেইড মেম্বারশিপ ফি) বিয়োগ মোট পরিচালন ব্যয়।",
      gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
      borderColor: "border-emerald-500/40 dark:border-emerald-500/30",
      iconBg: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
      textColor: "text-emerald-700 dark:text-emerald-300",
      isPrimaryHero: true,
    },
    {
      title: "মোট পরিচালন ব্যয়",
      value: `৳${formatNum(kpis.totalExpenses)}`,
      icon: TrendingDown,
      subtitle: `চলতি মাসে: ৳${formatNum(kpis.thisMonthExpenses)} (${formatNum(kpis.totalExpensesCount)} টি ভাউচার এন্ট্রি)`,
      badge: "অফিস ও পরিচালন ব্যয়",
      tooltip: "অফিস ভাড়া, কর্মী বেতন, মার্কেটিং, সার্ভার ও অন্যান্য পরিচালন ব্যয়ের সর্বমোট যোগফল।",
      gradient: "from-rose-500/15 via-rose-500/5 to-transparent",
      borderColor: "border-rose-500/30",
      iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
      textColor: "text-rose-700 dark:text-rose-300",
    },
    {
      title: "হাসপাতাল থেকে প্রাপ্ত বিল",
      value: `৳${formatNum(kpis.totalHospitalBillsRevenue)}`,
      icon: Building2,
      subtitle: `চলতি মাসে: ৳${formatNum(kpis.thisMonthHospitalBillsRevenue)} (${formatNum(kpis.totalHospitalBillsCount)} টি বিল এন্ট্রি)`,
      badge: "অংশীদার বিল কালেকশন",
      tooltip: "অংশীদার হাসপাতাল ও ডায়াগনস্টিক সেন্টার থেকে হেলথ ক্লাবে সংগৃহীত মোট রেফারেল ও পার্টনারশিপ বিল।",
      gradient: "from-blue-500/15 via-blue-500/5 to-transparent",
      borderColor: "border-blue-500/30",
      iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
      textColor: "text-blue-700 dark:text-blue-300",
    },
    {
      title: "পেইড মেম্বারশিপ রাজস্ব",
      value: `৳${formatNum(kpis.totalSubscriptionRevenue)}`,
      icon: CreditCard,
      subtitle: `${formatNum(kpis.activePremiumCount)} জন সক্রিয় পেইড মেম্বার (৳৫০০/বছর)`,
      badge: `চলতি মাসে ৳${formatNum(kpis.thisMonthSubscriptionRevenue)}`,
      tooltip: "সক্রিয় প্রিমিয়াম পেইড সদস্যদের বার্ষিক ফি ও সফল নবায়ন ফি থেকে হেলথ ক্লাবের সংগৃহীত রাজস্ব।",
      gradient: "from-indigo-500/15 via-indigo-500/5 to-transparent",
      borderColor: "border-indigo-500/30",
      iconBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
      textColor: "text-indigo-700 dark:text-indigo-300",
    },
  ];

  return (
    <div className="space-y-4">
      {/* 4 Main Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card
              key={idx}
              className={`relative overflow-hidden border ${card.borderColor} shadow-xs hover:shadow-md transition-all duration-200 bg-card`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} pointer-events-none`} />
              <CardContent className="p-5 relative z-10 flex flex-col justify-between h-full space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-muted-foreground block">
                        {card.title}
                      </span>
                      <span
                        title={card.tooltip}
                        className="cursor-help text-muted-foreground/70 hover:text-foreground inline-flex items-center"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-secondary dark:text-white tracking-tight">
                      {card.value}
                    </h3>
                  </div>
                  <div className={`p-3 rounded-2xl ${card.iconBg} shadow-xs shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="pt-2.5 border-t border-border/50 flex flex-col gap-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`font-semibold px-2 py-0.5 rounded-full text-[10px] shrink-0 bg-muted/80 ${card.textColor}`}>
                      {card.badge}
                    </span>
                  </div>

                  {card.isPrimaryHero ? (
                    <div className="flex items-center gap-1.5 text-[11px] font-mono flex-wrap pt-0.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 font-semibold">
                        <TrendingUp className="h-3 w-3 shrink-0" />
                        রাজস্ব: ৳{formatNum(kpis.totalGrossRevenue)}
                      </span>
                      <span className="text-muted-foreground font-sans font-bold">−</span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 font-semibold">
                        <TrendingDown className="h-3 w-3 shrink-0" />
                        ব্যয়: ৳{formatNum(kpis.totalExpenses)}
                      </span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-muted-foreground leading-snug">
                      {card.subtitle}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Secondary Metric Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-2xl bg-muted/40 dark:bg-slate-900/50 border border-border/70 text-xs">
        <div className="flex items-center gap-2.5 px-2">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground">মোট মেম্বার নেটওয়ার্ক</p>
            <p className="font-bold font-mono text-foreground text-sm">
              {formatNum(kpis.totalMembersCount)} জন
              <span className="text-[10px] font-normal text-muted-foreground ml-1">
                ({formatNum(kpis.activePremiumCount)} পেইড)
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
            <RotateCcw className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground">নবায়ন রিটেনশন রেট</p>
            <p className="font-bold font-mono text-foreground text-sm">
              {formatNum(kpis.renewalRetentionRate)}%
              <span className="text-[10px] font-normal text-muted-foreground ml-1">
                ({formatNum(kpis.totalRenewedCount)} নবায়িত)
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
            <Receipt className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground">হাসপাতাল বিলিং ভলিউম</p>
            <p className="font-bold font-mono text-foreground text-sm">
              ৳{formatNum(kpis.totalMedicalBilled)}
              <span className="text-[10px] font-normal text-muted-foreground ml-1">
                (টার্নওভার)
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2">
          <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 shrink-0">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground">গড় মেডিকেল বিল</p>
            <p className="font-bold font-mono text-foreground text-sm">
              ৳{formatNum(kpis.averageBillPerTransaction)}
              <span className="text-[10px] font-normal text-muted-foreground ml-1">
                / রোগী
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
