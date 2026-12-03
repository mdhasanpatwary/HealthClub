"use client";

import { Search, Users, Sparkles, Crown, AlertTriangle, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MemberActivityFilter, MemberSortOption } from "@/app/actions/memberAdminActions";
import { toBanglaNums } from "@/lib/utils";

interface MemberActivityFilterToolbarProps {
  memberSearch: string;
  setMemberSearch: (val: string) => void;
  tierFilter: "all" | "free" | "premium";
  onTierFilterChange: (tier: "all" | "free" | "premium") => void;
  statusFilter: "all" | "active" | "inactive" | "pending_approval";
  onStatusFilterChange: (status: "all" | "active" | "inactive" | "pending_approval") => void;
  activityFilter: MemberActivityFilter;
  onActivityFilterChange: (activity: MemberActivityFilter) => void;
  sortBy: MemberSortOption;
  onSortByChange: (sort: MemberSortOption) => void;
  totalItems: number;
  onPageReset: () => void;
}

export function MemberActivityFilterToolbar({
  memberSearch,
  setMemberSearch,
  tierFilter,
  onTierFilterChange,
  statusFilter,
  onStatusFilterChange,
  activityFilter,
  onActivityFilterChange,
  sortBy,
  onSortByChange,
  totalItems,
  onPageReset,
}: MemberActivityFilterToolbarProps) {
  return (
    <div className="space-y-3 pt-3 border-t border-border/60">
      {/* Row 1: Search + Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Box */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="নাম, ফোন বা মেম্বার আইডি দিয়ে খুঁজুন..."
            value={memberSearch}
            onChange={(e) => {
              setMemberSearch(e.target.value);
              onPageReset();
            }}
            className="pl-9 h-9 border-border bg-background text-xs sm:text-sm"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs font-semibold text-muted-foreground whitespace-nowrap">সর্টিং:</span>
          <select
            value={sortBy}
            onChange={(e) => {
              onSortByChange(e.target.value as MemberSortOption);
              onPageReset();
            }}
            className="h-9 px-3 py-1 text-xs font-medium rounded-lg border border-border bg-background text-foreground shadow-xs focus:ring-1 focus:ring-primary focus:outline-hidden cursor-pointer"
          >
            <option value="newest">নতুন নিবন্ধিত (ডিফল্ট)</option>
            <option value="recent_active">সর্বশেষ অনলাইন / সক্রিয়</option>
            <option value="most_active">সর্বাধিক লগইন (সবচেয়ে সক্রিয়)</option>
            <option value="least_active">সবচেয়ে কম সক্রিয়</option>
            <option value="vanished">ভ্যানিশ মেম্বার আগে</option>
          </select>
        </div>
      </div>

      {/* Row 2: Filter Pills (Tier, Status, Activity) */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Activity Filter Pills */}
        <div className="flex items-center gap-1 p-1 bg-muted/60 rounded-xl border border-border/60 overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("all");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "all"
                ? "bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900 shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-background/60"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>সব কার্যক্রম</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("online");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "online"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-emerald-600 hover:bg-background/60"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${activityFilter === "online" ? "bg-white" : "bg-emerald-500 animate-pulse"}`} />
            <span>অনলাইন</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("active_today");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "active_today"
                ? "bg-teal-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-teal-600 hover:bg-background/60"
            }`}
          >
            <span>আজ সক্রিয়</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("active_7d");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "active_7d"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-blue-600 hover:bg-background/60"
            }`}
          >
            <span>৭ দিনে</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("active_30d");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "active_30d"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-indigo-600 hover:bg-background/60"
            }`}
          >
            <span>৩০ দিনে</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("inactive_30d");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "inactive_30d"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-amber-600 hover:bg-background/60"
            }`}
          >
            <span>৩০+ দিন নিষ্ক্রিয়</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onActivityFilterChange("vanished");
              onPageReset();
            }}
            title="মেম্বারশিপ নিয়ে আর কখনো সিস্টেমে লগইন করেনি"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activityFilter === "vanished"
                ? "bg-rose-600 text-white shadow-xs"
                : "text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            }`}
          >
            <AlertTriangle className="h-3 w-3 text-current" />
            <span>⚠️ ভ্যানিশ মেম্বার</span>
          </button>
        </div>

        {/* Tier Pills */}
        <div className="flex items-center gap-1 p-1 bg-muted/60 rounded-xl border border-border/60 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              onTierFilterChange("all");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              tierFilter === "all"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-background/60"
            }`}
          >
            <span>সব প্ল্যান</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onTierFilterChange("free");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              tierFilter === "free"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-background/60"
            }`}
          >
            <Sparkles className="h-3 w-3 text-emerald-200" />
            <span>ফ্রি</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onTierFilterChange("premium");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              tierFilter === "premium"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-background/60"
            }`}
          >
            <Crown className="h-3 w-3 text-amber-200" />
            <span>প্রিমিয়াম</span>
          </button>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-1 p-1 bg-muted/60 rounded-xl border border-border/60 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              onStatusFilterChange("all");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              statusFilter === "all"
                ? "bg-slate-700 text-white dark:bg-slate-200 dark:text-slate-900 shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-background/60"
            }`}
          >
            <span>সব স্ট্যাটাস</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onStatusFilterChange("active");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              statusFilter === "active"
                ? "bg-green-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-green-600 hover:bg-background/60"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusFilter === "active" ? "bg-white" : "bg-green-500"}`} />
            <span>সক্রিয়</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onStatusFilterChange("inactive");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              statusFilter === "inactive"
                ? "bg-rose-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-rose-600 hover:bg-background/60"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusFilter === "inactive" ? "bg-white" : "bg-rose-500"}`} />
            <span>নিষ্ক্রিয়</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onStatusFilterChange("pending_approval");
              onPageReset();
            }}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              statusFilter === "pending_approval"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-amber-600 hover:bg-background/60"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusFilter === "pending_approval" ? "bg-white" : "bg-amber-500"}`} />
            <span>পেন্ডিং</span>
          </button>
        </div>

        {totalItems > 0 && (
          <span className="text-[11px] font-mono text-muted-foreground px-2 py-1 bg-muted/40 rounded-lg border border-border/40 ml-auto">
            মোট: {toBanglaNums(totalItems)} জন
          </span>
        )}
      </div>
    </div>
  );
}
