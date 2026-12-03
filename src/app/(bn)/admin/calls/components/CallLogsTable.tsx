"use client";

import { useState } from "react";
import {
  Search,
  Phone,
  PhoneCall,
  Copy,
  FileSpreadsheet,
  Smartphone,
  Monitor,
  Stethoscope,
  Activity,
  Building2,
  UserCheck,
  Crown,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";
import { toBanglaNums } from "@/lib/utils";
import { CallLogItem } from "@/app/actions/callTrackingActions";
import { toast } from "sonner";

interface CallLogsTableProps {
  logs: CallLogItem[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  loading?: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  search: string;
  onSearchChange: (search: string) => void;
  entityType: string;
  onEntityTypeChange: (type: string) => void;
  period: string;
  onPeriodChange: (period: string) => void;
  memberFilter?: string;
  onMemberFilterChange?: (filter: string) => void;
}

export function CallLogsTable({
  logs,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  loading,
  onPageChange,
  onPageSizeChange,
  search,
  onSearchChange,
  entityType,
  onEntityTypeChange,
  period,
  onPeriodChange,
  memberFilter,
  onMemberFilterChange,
}: CallLogsTableProps) {
  const [exporting, setExporting] = useState(false);

  const handleExportCsv = () => {
    if (logs.length === 0) {
      toast.error("এক্সপোর্ট করার মতো কোনো কল রেকর্ড নেই।");
      return;
    }

    setExporting(true);
    try {
      const headers = [
        "আইডি",
        "তারিখ ও সময়",
        "ইন্টারেকশন ধরন",
        "এনটিটি ধরন",
        "ডাক্তার / প্রতিষ্ঠানের নাম",
        "ফোন নম্বর",
        "কল টাইপ",
        "কলার টাইপ",
        "মেম্বার নাম",
        "মেম্বার ফোন",
        "মেম্বার টায়ার",
        "মেম্বার আইডি",
        "উৎস পেজ",
      ];

      const rows = logs.map((log) => [
        log.id,
        new Date(log.createdAt).toLocaleString("bn-BD"),
        log.sourceComponent?.includes(":copy") || log.sourceComponent === "copy"
          ? "কপি (Copy)"
          : "সরাসরি কল (Direct Call)",
        log.entityType,
        `"${log.entityName.replace(/"/g, '""')}"`,
        `"${log.phoneNumber}"`,
        log.phoneType || "serial",
        log.isMember ? "মেম্বার" : "সাধারণ ভিজিটর",
        `"${log.memberName ? log.memberName.replace(/"/g, '""') : ""}"`,
        `"${log.memberPhone || ""}"`,
        `"${
          !log.isMember
            ? ""
            : (log.memberTier || "free").toLowerCase() === "premium"
            ? "প্রিমিয়াম"
            : (log.memberTier || "free").toLowerCase() === "founding"
            ? "ফাউন্ডিং"
            : "ফ্রি"
        }"`,
        `"${log.memberId || ""}"`,
        `"${log.sourcePage || ""}"`,
      ]);

      const csvContent =
        "data:text/csv;charset=utf-8,\uFEFF" +
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute(
        "download",
        `healthclub_call_logs_${new Date().toISOString().split("T")[0]}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("কল লগ CSV সফলভাবে ডাউনলোড হয়েছে!");
    } catch {
      toast.error("CSV ফাইল তৈরি করতে সমস্যা হয়েছে।");
    } finally {
      setExporting(false);
    }
  };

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

  const getCallerBadge = (log: CallLogItem) => {
    if (!log.isMember) {
      return (
        <Badge
          variant="secondary"
          className="bg-muted text-muted-foreground text-[10px] font-medium px-1.5 py-0"
        >
          ভিজিটর
        </Badge>
      );
    }

    const tier = (log.memberTier || "free").toLowerCase();

    if (tier === "premium") {
      return (
        <Badge
          variant="outline"
          className="border-amber-500/40 text-amber-700 dark:text-amber-400 bg-amber-50/70 dark:bg-amber-950/40 font-bold text-[10px] px-1.5 py-0 inline-flex items-center gap-1"
          title={log.memberId ? `মেম্বার আইডি: ${log.memberId}` : undefined}
        >
          <Crown className="h-2.5 w-2.5 text-amber-500" />
          <span>প্রিমিয়াম মেম্বার</span>
        </Badge>
      );
    }

    if (tier === "founding") {
      return (
        <Badge
          variant="outline"
          className="border-blue-500/40 text-blue-700 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/40 font-bold text-[10px] px-1.5 py-0 inline-flex items-center gap-1"
          title={log.memberId ? `মেম্বার আইডি: ${log.memberId}` : undefined}
        >
          <Sparkles className="h-2.5 w-2.5 text-blue-600" />
          <span>ফাউন্ডিং মেম্বার</span>
        </Badge>
      );
    }

    return (
      <Badge
        variant="outline"
        className="border-emerald-500/40 text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40 font-bold text-[10px] px-1.5 py-0 inline-flex items-center gap-1"
        title={log.memberId ? `মেম্বার আইডি: ${log.memberId}` : undefined}
      >
        <UserCheck className="h-2.5 w-2.5 text-emerald-600" />
        <span>ফ্রি মেম্বার</span>
      </Badge>
    );
  };

  const formatTimestamp = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleString("bn-BD", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      });
    } catch {
      return "-";
    }
  };

  return (
    <Card className="rounded-3xl border-border/80 shadow-xs overflow-hidden">
      <CardHeader className="p-5 sm:p-6 border-b border-border/60 bg-muted/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
              রিয়েল-টাইম কল হিস্ট্রি ও ডিটেইলস
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
              মোট {toBanglaNums(totalItems)} টি কল রেকর্ডের বিস্তারিত সময়ানুক্রমিক তালিকা
            </CardDescription>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              disabled={exporting || logs.length === 0}
              className="rounded-xl border-border/80 text-xs font-bold gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
              <span>{exporting ? "এক্সপোর্ট হচ্ছে..." : "CSV এক্সপোর্ট"}</span>
            </Button>
          </div>
        </div>

        {/* Toolbar: Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ডাক্তার, হাসপাতাল বা ফোন নম্বর দিয়ে খুঁজুন..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 h-10 rounded-xl text-xs sm:text-sm bg-background border-border/80"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={memberFilter || "all"}
              onChange={(e) => onMemberFilterChange?.(e.target.value)}
              className="h-10 px-3 rounded-xl text-xs font-semibold bg-background border border-border/80 text-foreground cursor-pointer"
            >
              <option value="all">সকল কলার</option>
              <option value="member">মেম্বারদের কল</option>
              <option value="guest">সাধারণ ভিজিটর</option>
            </select>

            <select
              value={entityType}
              onChange={(e) => onEntityTypeChange(e.target.value)}
              className="h-10 px-3 rounded-xl text-xs font-semibold bg-background border border-border/80 text-foreground cursor-pointer"
            >
              <option value="all">সকল ধরন</option>
              <option value="doctor">ডাক্তার</option>
              <option value="diagnostic">ডায়াগনস্টিক</option>
              <option value="hospital">হাসপাতাল</option>
            </select>

            <select
              value={period}
              onChange={(e) => onPeriodChange(e.target.value)}
              className="h-10 px-3 rounded-xl text-xs font-semibold bg-background border border-border/80 text-foreground cursor-pointer"
            >
              <option value="all">সর্বমোট সময়</option>
              <option value="today">আজ</option>
              <option value="week">এই সপ্তাহ</option>
              <option value="month">এই মাস</option>
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="p-12 text-center text-sm text-muted-foreground space-y-3">
            <div className="inline-block h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p>কল লগ লোড হচ্ছে...</p>
          </div>
        ) : logs.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/60 flex items-center justify-center text-muted-foreground">
              <Phone className="h-6 w-6 opacity-40" />
            </div>
            <p className="text-sm font-bold text-foreground">
              কোনো কল লগ পাওয়া যায়নি
            </p>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              অনুসন্ধানের শর্ত পরিবর্তন করে দেখুন অথবা ইউজারদের ডায়াল করার পর কল রেকর্ড জমা হবে।
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/40 text-muted-foreground text-[11px] font-mono uppercase tracking-wider border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">সময় ও তারিখ</th>
                  <th className="py-3 px-4">কলার (Caller)</th>
                  <th className="py-3 px-4">এনটিটি ও ক্যাটাগরি</th>
                  <th className="py-3 px-4">ডায়ালকৃত ফোন</th>
                  <th className="py-3 px-4 hidden md:table-cell">উৎস পেজ (Source)</th>
                  <th className="py-3 px-4 hidden lg:table-cell">ডিভাইস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 font-sans">
                {logs.map((log) => {
                  const isMobile =
                    log.userAgent?.toLowerCase().includes("mobile") ||
                    log.userAgent?.toLowerCase().includes("android") ||
                    log.userAgent?.toLowerCase().includes("iphone");

                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono text-xs text-foreground whitespace-nowrap">
                        {formatTimestamp(log.createdAt)}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {log.isMember ? (
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              {getCallerBadge(log)}
                            </div>
                            <div className="text-xs font-bold text-foreground truncate max-w-[140px]">
                              {log.memberName || "নাম অপ্রকাশিত"}
                            </div>
                            {log.memberPhone && (
                              <div className="text-[11px] font-mono text-muted-foreground">
                                {log.memberPhone}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-muted-foreground text-xs">
                            {getCallerBadge(log)}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-bold text-foreground">
                          {log.entityName}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          {getEntityBadge(log.entityType)}
                          {log.phoneType && (
                            <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                              {log.phoneType}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <a
                            href={`tel:${log.phoneNumber.replace(/[^0-9]/g, "")}`}
                            className="hover:text-primary transition-colors inline-flex items-center gap-1 text-foreground font-semibold"
                          >
                            <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span>{log.phoneNumber}</span>
                          </a>
                          {log.sourceComponent?.includes(":copy") || log.sourceComponent === "copy" ? (
                            <Badge
                              variant="outline"
                              className="text-[10px] py-0 px-1.5 border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 font-semibold gap-1"
                              title="ইউজার নাম্বারটি কপি করেছেন"
                            >
                              <Copy className="h-2.5 w-2.5" />
                              <span>কপি</span>
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-[10px] py-0 px-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold gap-1"
                              title="ইউজার সরাসরি কল বাটনে চাপ দিয়েছেন"
                            >
                              <PhoneCall className="h-2.5 w-2.5" />
                              <span>কল</span>
                            </Badge>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 hidden md:table-cell text-xs text-muted-foreground max-w-xs truncate font-mono">
                        {log.sourcePage ? (
                          <span title={log.sourcePage} className="hover:text-foreground">
                            {log.sourcePage}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>

                      <td className="py-3.5 px-4 hidden lg:table-cell text-xs text-muted-foreground whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          {isMobile ? (
                            <>
                              <Smartphone className="h-3.5 w-3.5 text-blue-500" />
                              <span>মোবাইল</span>
                            </>
                          ) : (
                            <>
                              <Monitor className="h-3.5 w-3.5 text-slate-500" />
                              <span>ডেস্কটপ</span>
                            </>
                          )}
                        </div>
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
            itemLabel="টি কল রেকর্ড"
            disabled={loading}
          />
        )}
      </CardContent>
    </Card>
  );
}
