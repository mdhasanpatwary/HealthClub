"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Flame,
  UserX,
  ChevronDown,
  ChevronUp,
  LayoutDashboard,
  Eye,
  AlertTriangle,
  User,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Member } from "@/services/db";
import { MemberActivityInsights as InsightsType } from "@/app/actions/memberActivityAdminActions";
import { MemberActivityFilter, MemberSortOption } from "@/app/actions/memberAdminActions";
import { toBanglaNums } from "@/lib/utils";
import { formatRelativeActivityBn } from "@/lib/activityFormat";

interface MemberActivityInsightsProps {
  insights: InsightsType | null;
  activeFilter: MemberActivityFilter;
  onSelectFilter: (filter: MemberActivityFilter, sort?: MemberSortOption) => void;
  onViewMember: (member: Member) => void;
  onViewDashboard?: (member: Member) => void;
  loading?: boolean;
}

export function MemberActivityInsights({
  insights,
  activeFilter,
  onSelectFilter,
  onViewMember,
  onViewDashboard,
  loading = false,
}: MemberActivityInsightsProps) {
  const [expandedDetails, setExpandedDetails] = useState(false);

  if (loading && !insights) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl bg-muted/60 animate-pulse border border-border/60" />
        ))}
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className="space-y-4">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 1. Online Now & Active Today */}
        <Card
          onClick={() => onSelectFilter("online", "recent_active")}
          className={`cursor-pointer transition-all border hover:border-emerald-500/80 shadow-xs hover:shadow-md ${
            activeFilter === "online" ? "ring-2 ring-emerald-500 bg-emerald-500/5" : "bg-card"
          }`}
        >
          <CardContent className="p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">অনলাইনে আছেন</span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                {toBanglaNums(insights.onlineNowCount)}
              </span>
              <span className="text-xs text-muted-foreground">জন</span>
            </div>
            <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1 border-t border-border/50">
              <span>আজ সক্রিয়:</span>
              <span className="font-mono font-bold text-foreground">
                {toBanglaNums(insights.activeTodayCount)} জন
              </span>
            </div>
          </CardContent>
        </Card>

        {/* 2. Regular 7-Day & 30-Day Active */}
        <Card
          onClick={() => onSelectFilter("active_7d", "recent_active")}
          className={`cursor-pointer transition-all border hover:border-blue-500/80 shadow-xs hover:shadow-md ${
            activeFilter === "active_7d" ? "ring-2 ring-blue-500 bg-blue-500/5" : "bg-card"
          }`}
        >
          <CardContent className="p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">সক্রিয় (৭ দিনে)</span>
              <Flame className="h-4 w-4 text-blue-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-blue-600 dark:text-blue-400">
                {toBanglaNums(insights.active7dCount)}
              </span>
              <span className="text-xs text-muted-foreground">জন</span>
            </div>
            <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1 border-t border-border/50">
              <span>৩০ দিনে সক্রিয়:</span>
              <span className="font-mono font-bold text-foreground">
                {toBanglaNums(insights.active30dCount)} জন
              </span>
            </div>
          </CardContent>
        </Card>

        {/* 3. Vanished / Never Logged In */}
        <Card
          onClick={() => onSelectFilter("vanished", "vanished")}
          className={`cursor-pointer transition-all border hover:border-rose-500/80 shadow-xs hover:shadow-md ${
            activeFilter === "vanished" ? "ring-2 ring-rose-500 bg-rose-500/5" : "bg-card"
          }`}
        >
          <CardContent className="p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                ভ্যানিশ / নিখোঁজ
              </span>
              <AlertTriangle className="h-4 w-4 text-rose-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-rose-600 dark:text-rose-400">
                {toBanglaNums(insights.vanishedCount)}
              </span>
              <span className="text-xs text-rose-500 font-medium">জন</span>
            </div>
            <div className="text-[11px] text-muted-foreground pt-1 border-t border-border/50 truncate">
              কখনো লগইন করেনি
            </div>
          </CardContent>
        </Card>

        {/* 4. Inactive 30+ Days */}
        <Card
          onClick={() => onSelectFilter("inactive_30d", "least_active")}
          className={`cursor-pointer transition-all border hover:border-amber-500/80 shadow-xs hover:shadow-md ${
            activeFilter === "inactive_30d" ? "ring-2 ring-amber-500 bg-amber-500/5" : "bg-card"
          }`}
        >
          <CardContent className="p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">৩০+ দিন নিষ্ক্রিয়</span>
              <UserX className="h-4 w-4 text-amber-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">
                {toBanglaNums(insights.inactive30dCount)}
              </span>
              <span className="text-xs text-muted-foreground">জন</span>
            </div>
            <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1 border-t border-border/50">
              <span>মোট মেম্বার:</span>
              <span className="font-mono font-bold text-foreground">
                {toBanglaNums(insights.totalMembers)} জন
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expand / Collapse Toggle for Top Lists */}
      <div className="flex items-center justify-between px-1">
        <div className="text-xs text-muted-foreground">
          ফিল্টার সক্রিয় করতে কার্ডে ক্লিক করুন অথবা নিচে সেরা সক্রিয় ও নিষ্ক্রিয় তালিকা দেখুন
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpandedDetails(!expandedDetails)}
          className="text-xs font-semibold gap-1 text-primary hover:text-primary-dark"
        >
          <span>{expandedDetails ? "তালিকা লুকান" : "সেরা সক্রিয় ও নিষ্ক্রিয় মেম্বার বিশ্লেষণ"}</span>
          {expandedDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </Button>
      </div>

      {/* Expanded Most Active & Most Inactive Columns */}
      {expandedDetails && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in-50 duration-200">
          {/* Most Active Members */}
          <Card className="border-border">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-emerald-500" />
                  <span className="font-bold text-sm text-foreground">সবচেয়ে সক্রিয় মেম্বার</span>
                </div>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => onSelectFilter("all", "most_active")}
                  className="text-[11px] h-auto p-0 text-primary cursor-pointer"
                >
                  সব দেখুন &rarr;
                </Button>
              </div>

              <div className="space-y-2">
                {insights.mostActiveMembers.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">সক্রিয় মেম্বারের ডেটা নেই</p>
                ) : (
                  insights.mostActiveMembers.map((m, idx) => (
                    <div
                      key={m.id}
                      onClick={() => onViewMember(m)}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/60 transition-colors cursor-pointer border border-transparent hover:border-border/60"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xs font-bold text-muted-foreground font-mono w-4">
                          {toBanglaNums(idx + 1)}.
                        </span>
                        <div className="h-7 w-7 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                          {m.profilePictureUrl ? (
                            <Image
                              src={m.profilePictureUrl}
                              alt={m.name}
                              width={28}
                              height={28}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            m.name?.charAt(0) || <User className="h-3.5 w-3.5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">{m.name}</p>
                          <p className="text-[10px] text-muted-foreground font-mono">{m.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <span className="inline-block px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200">
                            {toBanglaNums(m.loginCount || 0)} বার লগইন
                          </span>
                          <span className="block text-[9px] text-muted-foreground">
                            {formatRelativeActivityBn(m.lastActiveAt)}
                          </span>
                        </div>
                        {onViewDashboard && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewDashboard(m);
                            }}
                            title="ইউজার ড্যাশবোর্ডে প্রবেশ করুন"
                            className="h-7 w-7 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                          >
                            <LayoutDashboard className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Most Inactive / Vanished Members */}
          <Card className="border-border">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <UserX className="h-4 w-4 text-rose-500" />
                  <span className="font-bold text-sm text-foreground">সবচেয়ে নিষ্ক্রিয় / ভ্যানিশ মেম্বার</span>
                </div>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => onSelectFilter("vanished", "vanished")}
                  className="text-[11px] h-auto p-0 text-rose-600 cursor-pointer"
                >
                  সব দেখুন &rarr;
                </Button>
              </div>

              <div className="space-y-2">
                {insights.mostInactiveMembers.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">নিষ্ক্রিয় মেম্বারের ডেটা নেই</p>
                ) : (
                  insights.mostInactiveMembers.map((m, idx) => (
                    <div
                      key={m.id}
                      onClick={() => onViewMember(m)}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/60 transition-colors cursor-pointer border border-transparent hover:border-border/60"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xs font-bold text-muted-foreground font-mono w-4">
                          {toBanglaNums(idx + 1)}.
                        </span>
                        <div className="h-7 w-7 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                          {m.name?.charAt(0) || <User className="h-3.5 w-3.5" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">{m.name}</p>
                          <p className="text-[10px] text-muted-foreground font-mono">{m.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <span className="inline-block px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200">
                            {m.loginCount && m.loginCount > 0
                              ? `${toBanglaNums(m.loginCount)} বার লগইন`
                              : "০ বার (ভ্যানিশ)"}
                          </span>
                          <span className="block text-[9px] text-muted-foreground">
                            {m.lastActiveAt
                              ? formatRelativeActivityBn(m.lastActiveAt)
                              : `যোগদান: ${m.joinedDate}`}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewMember(m);
                          }}
                          title="মেম্বারের বিস্তারিত দেখুন"
                          className="h-7 w-7 text-muted-foreground hover:text-foreground"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
