"use client";

import { Wifi, AlertCircle, Clock, CheckCircle2 } from "lucide-react";
import { Member } from "@/services/db";
import {
  isMemberCurrentlyOnline,
  isMemberVanished,
  formatRelativeActivityBn,
  formatFullDateTimeBn,
} from "@/lib/activityFormat";
import { toBanglaNums } from "@/lib/utils";

interface MemberActivityBadgeProps {
  member: Member;
  compact?: boolean;
}

export function MemberActivityBadge({ member, compact = false }: MemberActivityBadgeProps) {
  const isOnline = isMemberCurrentlyOnline(member.lastActiveAt);
  const vanished = isMemberVanished(member.lastLoginAt, member.loginCount);
  const loginCount = member.loginCount || 0;

  if (vanished) {
    return (
      <div className="flex flex-col items-start gap-1">
        <span
          title="এই ব্যবহারকারী মেম্বারশিপ নেওয়ার পর সিস্টেমে আর কখনো লগইন করেননি"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60"
        >
          <AlertCircle className="h-3 w-3 text-rose-500 shrink-0" />
          <span>কখনো লগইন করেনি</span>
        </span>
        {!compact && (
          <span className="text-[10px] text-muted-foreground font-mono">
            ভ্যানিশ মেম্বার
          </span>
        )}
      </div>
    );
  }

  if (isOnline) {
    return (
      <div className="flex flex-col items-start gap-1">
        <span
          title={`সর্বশেষ সক্রিয়: ${formatFullDateTimeBn(member.lastActiveAt)}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Wifi className="h-3 w-3 text-emerald-600 shrink-0" />
          <span>অনলাইনে আছেন</span>
        </span>
        {!compact && (
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <CheckCircle2 className="h-2.5 w-2.5 text-emerald-600 shrink-0" />
            <span>লগইন: {toBanglaNums(loginCount)} বার</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-0.5">
      <div
        title={`সর্বশেষ অনলাইন: ${formatFullDateTimeBn(member.lastActiveAt)}\nসর্বশেষ লগইন: ${formatFullDateTimeBn(member.lastLoginAt)}`}
        className="inline-flex items-center gap-1 text-xs text-foreground font-medium"
      >
        <Clock className="h-3 w-3 text-muted-foreground shrink-0" />
        <span>{formatRelativeActivityBn(member.lastActiveAt || member.lastLoginAt)}</span>
      </div>
      {!compact && (
        <span className="text-[10px] text-muted-foreground font-mono">
          লগইন: {toBanglaNums(loginCount)} বার
        </span>
      )}
    </div>
  );
}
