"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { formatNum } from "@/lib/utils";
import { PieChart } from "lucide-react";
import { EXPENSE_CATEGORIES } from "@/lib/validations/expense";
import { ExpenseCategoryBreakdown } from "@/dal/expenseQueries";

interface ExpenseCategoryBreakdownCardProps {
  breakdown: ExpenseCategoryBreakdown[];
  totalAmount: number;
}

export function ExpenseCategoryBreakdownCard({
  breakdown,
  totalAmount,
}: ExpenseCategoryBreakdownCardProps) {
  if (!breakdown || breakdown.length === 0) return null;

  const categoryMap = new Map<string, { label: string; color: string }>(
    EXPENSE_CATEGORIES.map((cat) => [cat.value, { label: cat.label, color: cat.color }])
  );

  return (
    <Card className="border-border shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <PieChart className="h-4 w-4 text-primary" />
          <CardTitle className="text-base font-bold text-foreground">
            খাতভিত্তিক ব্যয়ের পরিসংখ্যান
          </CardTitle>
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          কোন খাতে মোট কত টাকা ব্যয় হয়েছে এবং শতকরা হার
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {breakdown.slice(0, 8).map((item) => {
          const categoryMeta = categoryMap.get(item.category) || {
            label: item.category,
            color: "bg-muted text-foreground border-border",
          };
          const percentage = totalAmount > 0 ? Math.round((item.totalAmount / totalAmount) * 100) : 0;

          return (
            <div key={item.category} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground truncate max-w-[220px]">
                  {categoryMeta.label}
                </span>
                <span className="font-bold text-rose-600 dark:text-rose-400">
                  ৳{formatNum(item.totalAmount.toLocaleString("en-US"))}{" "}
                  <span className="text-[10px] font-normal text-muted-foreground">
                    ({formatNum(item.count)} টি ভাউচার • {formatNum(percentage)}%)
                  </span>
                </span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(percentage, 3)}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
