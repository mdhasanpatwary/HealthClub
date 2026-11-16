"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { formatNum } from "@/lib/utils";
import { Building2 } from "lucide-react";

interface PartnerRevenueBreakdownProps {
  breakdown: Array<{
    partnerId: string;
    partnerName: string;
    totalAmount: number;
    count: number;
  }>;
  totalRevenue: number;
}

export function PartnerRevenueBreakdown({
  breakdown,
  totalRevenue,
}: PartnerRevenueBreakdownProps) {
  if (!breakdown || breakdown.length === 0) return null;

  return (
    <Card className="border-border shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-primary" />
          <CardTitle className="text-base font-bold text-foreground">
            হাসপাতালভিত্তিক মোট আদায় র‍্যাঙ্কিং
          </CardTitle>
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          কোন প্রতিষ্ঠান থেকে এ পর্যন্ত মোট কত টাকা রেফারেল বিল আদায় হয়েছে
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {breakdown.slice(0, 6).map((item) => {
          const percentage = totalRevenue > 0 ? Math.round((item.totalAmount / totalRevenue) * 100) : 0;
          return (
            <div key={item.partnerId} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground truncate max-w-[220px]">
                  {item.partnerName}
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  ৳{formatNum(item.totalAmount.toLocaleString("en-US"))}{" "}
                  <span className="text-[10px] font-normal text-muted-foreground">
                    ({formatNum(item.count)} টি বিল • {formatNum(percentage)}%)
                  </span>
                </span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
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
