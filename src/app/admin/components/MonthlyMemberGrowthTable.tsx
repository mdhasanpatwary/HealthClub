"use client";

import { Calendar, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toBanglaNums } from "@/lib/utils";
import { MonthlyMemberGrowthItem } from "@/types/memberGrowth";

interface MonthlyMemberGrowthTableProps {
  months: MonthlyMemberGrowthItem[];
  peakMonthKey?: string | null;
}

export function MonthlyMemberGrowthTable({
  months,
  peakMonthKey,
}: MonthlyMemberGrowthTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border/70">
      <table className="w-full text-xs text-left">
        <thead className="bg-muted/50 text-muted-foreground font-semibold border-b border-border/60">
          <tr>
            <th className="py-3 px-4">মাস</th>
            <th className="py-3 px-4 text-center">নতুন সদস্য</th>
            <th className="py-3 px-4 text-center">ফ্রি মেম্বার</th>
            <th className="py-3 px-4 text-center">প্রিমিয়াম</th>
            <th className="py-3 px-4 text-center">পূর্ববর্তী মাসের তুলনা (MoM)</th>
            <th className="py-3 px-4 text-right">ক্রমপুঞ্জিত মোট</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {months.map((row) => (
            <tr key={row.monthKey} className="hover:bg-muted/30 transition-colors">
              <td className="py-3 px-4 font-semibold text-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                {row.monthLabelBn}
                {peakMonthKey === row.monthKey && (
                  <Badge className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 text-[9px] px-1 py-0">
                    পিক
                  </Badge>
                )}
              </td>
              <td className="py-3 px-4 text-center font-bold font-mono text-foreground">
                {toBanglaNums(row.totalCount)} জন
              </td>
              <td className="py-3 px-4 text-center font-mono text-emerald-600 dark:text-emerald-400">
                {toBanglaNums(row.freeCount)}
              </td>
              <td className="py-3 px-4 text-center font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                {toBanglaNums(row.premiumCount)}
              </td>
              <td className="py-3 px-4 text-center font-mono">
                {row.previousMonthCount > 0 ? (
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold text-[11px] ${row.momChangePercentage > 0
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : row.momChangePercentage < 0
                          ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                          : "bg-muted text-muted-foreground"
                      }`}
                  >
                    {row.momChangePercentage > 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : row.momChangePercentage < 0 ? (
                      <TrendingDown className="h-3 w-3" />
                    ) : (
                      <Minus className="h-3 w-3" />
                    )}
                    {row.momChangePercentage > 0 ? "+" : ""}
                    {toBanglaNums(row.momChangePercentage)}% (
                    {row.momChangeCount > 0 ? "+" : ""}
                    {toBanglaNums(row.momChangeCount)})
                  </span>
                ) : (
                  <span className="text-muted-foreground text-[10px]">—</span>
                )}
              </td>
              <td className="py-3 px-4 text-right font-mono text-muted-foreground">
                {toBanglaNums(row.cumulativeCount)} জন
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

