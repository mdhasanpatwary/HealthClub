"use client";

import Link from "next/link";
import {
  Trophy,
  Stethoscope,
  Activity,
  Building2,
  Phone,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";
import { toBanglaNums } from "@/lib/utils";
import { CallLeaderboardItem } from "@/app/actions/callTrackingActions";

function formatCalledDate(isoString: string) {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString("bn-BD", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  } catch {
    return "-";
  }
}

interface CallLeaderboardTableProps {
  items: CallLeaderboardItem[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  maxCalls?: number;
  loading?: boolean;
  selectedPeriod: string;
  onPeriodChange: (period: string) => void;
  selectedType: string;
  onTypeChange: (type: string) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
}

export function CallLeaderboardTable({
  items,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  maxCalls,
  loading,
  selectedPeriod,
  onPeriodChange,
  selectedType,
  onTypeChange,
  onPageChange,
  onPageSizeChange,
}: CallLeaderboardTableProps) {
  const effectiveMaxCalls =
    maxCalls && maxCalls > 0
      ? maxCalls
      : items.length > 0
      ? Math.max(...items.map((i) => i.callCount), 1)
      : 1;

  const periods = [
    { value: "all", label: "সর্বমোট" },
    { value: "month", label: "এই মাস" },
    { value: "week", label: "এই সপ্তাহ" },
    { value: "today", label: "আজ" },
  ];

  const types = [
    { value: "all", label: "সকল প্রতিষ্ঠান ও ডাক্তার" },
    { value: "doctor", label: "ডাক্তারগণ", icon: Stethoscope },
    { value: "diagnostic", label: "ডায়াগনস্টিক", icon: Activity },
    { value: "hospital", label: "হাসপাতাল", icon: Building2 },
  ];

  const getEntityBadge = (type: string) => {
    switch (type) {
      case "doctor":
        return (
          <Badge variant="outline" className="border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 text-[10px]">
            <Stethoscope className="h-3 w-3 mr-1" />
            ডাক্তার
          </Badge>
        );
      case "diagnostic":
        return (
          <Badge variant="outline" className="border-sky-500/30 text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40 text-[10px]">
            <Activity className="h-3 w-3 mr-1" />
            ডায়াগনস্টিক
          </Badge>
        );
      case "hospital":
        return (
          <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-[10px]">
            <Building2 className="h-3 w-3 mr-1" />
            হাসপাতাল
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-[10px]">
            অন্যান্য
          </Badge>
        );
    }
  };

  return (
    <Card className="rounded-3xl border-border/80 shadow-xs overflow-hidden">
      <CardHeader className="p-5 sm:p-6 border-b border-border/60 bg-muted/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Trophy className="h-5 w-5" />
              </div>
              <CardTitle className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
                কল পারফরম্যান্স লিডারবোর্ড
              </CardTitle>
            </div>
            <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
              ওয়েবসাইট থেকে কে কতগুলো কল পেলেন তার বিস্তারিত তালিকা ও তুলনামূলক র‍্যাংকিং{totalItems > 0 && ` (মোট ${toBanglaNums(totalItems)} টি)`}
            </CardDescription>
          </div>

          {/* Timeframe Filter Buttons */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/60 border border-border/60 self-start sm:self-auto">
            {periods.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => onPeriodChange(p.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedPeriod === p.value
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Entity Type Filter Tabs */}
        <div className="flex items-center gap-2 pt-3 overflow-x-auto no-scrollbar">
          {types.map((t) => {
            const Icon = t.icon;
            const active = selectedType === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => onTypeChange(t.value)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  active
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "bg-background hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="p-12 text-center text-sm text-muted-foreground space-y-3">
            <div className="inline-block h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p>লিডারবোর্ড তথ্য লোড হচ্ছে...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/60 flex items-center justify-center text-muted-foreground">
              <Phone className="h-6 w-6 opacity-40" />
            </div>
            <p className="text-sm font-bold text-foreground">
              এই সময়ে কোনো কল রেকর্ড পাওয়া যায়নি
            </p>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              ইউজাররা ডাক্তার বা পার্টনার সেন্টারের নম্বরে ডায়াল করার সাথে সাথে এখানে স্বয়ংক্রিয়ভাবে লিডারবোর্ড তৈরি হবে।
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/40 text-muted-foreground text-[11px] font-mono uppercase tracking-wider border-b border-border/60">
                <tr>
                  <th className="py-3 px-4 w-14 text-center">র‍্যাংক</th>
                  <th className="py-3 px-4">ডাক্তার / প্রতিষ্ঠানের নাম</th>
                  <th className="py-3 px-4 hidden md:table-cell">ক্যাটাগরি</th>
                  <th className="py-3 px-4 hidden sm:table-cell">ফোন নম্বর</th>
                  <th className="py-3 px-4 text-right sm:text-left">প্রাপ্ত কল সংখ্যা</th>
                  <th className="py-3 px-4 text-right hidden lg:table-cell">সর্বশেষ কল</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 font-sans">
                {items.map((item, idx) => {
                  const rank = (currentPage - 1) * pageSize + idx + 1;
                  const percent = Math.min(100, Math.round((item.callCount / effectiveMaxCalls) * 100));

                  const linkHref =
                    item.entityType === "doctor"
                      ? item.entitySlug
                        ? `/consultants/${item.entitySlug}`
                        : "/consultants"
                      : item.entitySlug
                      ? `/partner-hospitals/${item.entitySlug}`
                      : "/partner-hospitals";

                  return (
                    <tr
                      key={item.key}
                      className="hover:bg-muted/30 transition-colors group"
                    >
                      <td className="py-3.5 px-4 text-center font-heading font-extrabold">
                        {rank === 1 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-amber-500 text-white shadow-2xs">
                            🥇
                          </span>
                        ) : rank === 2 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-slate-300 dark:bg-slate-700 text-foreground shadow-2xs">
                            🥈
                          </span>
                        ) : rank === 3 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-amber-700/80 text-white shadow-2xs">
                            🥉
                          </span>
                        ) : (
                          <span className="text-muted-foreground text-xs font-mono">
                            {toBanglaNums(rank)}
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={linkHref}
                            prefetch={false}
                            target="_blank"
                            className="font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1 group-hover:underline"
                          >
                            <span>{item.entityName}</span>
                            <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                          </Link>
                        </div>
                        <div className="flex items-center gap-2 mt-1 md:hidden">
                          {getEntityBadge(item.entityType)}
                          <span className="text-[11px] text-muted-foreground font-mono">
                            {item.latestPhone}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 hidden md:table-cell">
                        {getEntityBadge(item.entityType)}
                      </td>

                      <td className="py-3.5 px-4 hidden sm:table-cell font-mono text-xs text-muted-foreground">
                        <a
                          href={`tel:${item.latestPhone.replace(/[^0-9]/g, "")}`}
                          className="hover:text-primary transition-colors inline-flex items-center gap-1"
                        >
                          <Phone className="h-3 w-3 opacity-60" />
                          <span>{item.latestPhone}</span>
                        </a>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 justify-end sm:justify-start">
                          <span className="font-heading font-extrabold text-sm sm:text-base text-foreground">
                            {toBanglaNums(item.callCount)}{" "}
                            <span className="text-xs font-normal text-muted-foreground font-sans">
                              টি কল
                            </span>
                          </span>

                          <div className="w-20 sm:w-28 h-2 bg-muted rounded-full overflow-hidden hidden sm:block">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right hidden lg:table-cell text-xs text-muted-foreground font-mono">
                        {formatCalledDate(item.lastCalledAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {totalItems > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            pageSizeOptions={[10, 20, 50, 100]}
            itemLabel="টি প্রতিষ্ঠান/ডাক্তার"
            disabled={loading}
          />
        )}
      </CardContent>
    </Card>
  );
}
