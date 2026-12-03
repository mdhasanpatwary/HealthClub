"use client";

import { Activity, Clock, LogIn, Wifi, AlertTriangle, CheckCircle2, PhoneCall } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Member } from "@/services/db";
import {
  isMemberCurrentlyOnline,
  isMemberVanished,
  formatRelativeActivityBn,
  formatFullDateTimeBn,
} from "@/lib/activityFormat";
import { toBanglaNums } from "@/lib/utils";

interface MemberActivityDetailCardProps {
  member: Member;
}

export function MemberActivityDetailCard({ member }: MemberActivityDetailCardProps) {
  const isOnline = isMemberCurrentlyOnline(member.lastActiveAt);
  const vanished = isMemberVanished(member.lastLoginAt, member.loginCount);
  const loginCount = member.loginCount || 0;

  return (
    <Card className="border-border bg-muted/20">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-secondary">
              অ্যাক্টিভিটি ও প্ল্যাটফর্ম ব্যবহার
            </h4>
          </div>

          {/* Current Status Pill */}
          {vanished ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200">
              <AlertTriangle className="h-3 w-3 text-rose-500" />
              <span>ভ্যানিশ / নিষ্ক্রিয়</span>
            </span>
          ) : isOnline ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Wifi className="h-3 w-3 text-emerald-600" />
              <span>বর্তমানে অনলাইন</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-muted text-muted-foreground border border-border">
              <Clock className="h-3 w-3" />
              <span>অফলাইন</span>
            </span>
          )}
        </div>

        {/* Warning Banner for Vanished Members */}
        {vanished && (
          <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">এই মেম্বার নিবন্ধনের পর আর সিস্টেমে প্রবেশ করেননি!</p>
              <p className="text-[11px] text-rose-700/80 dark:text-rose-300/80 mt-0.5">
                অনেক ইউজার না বুঝে মেম্বার হয়ে নিষ্ক্রিয় হয়ে যান। তাকে ফোন করে হেলথ ক্লাব ব্যবহারের নিয়ম জানাতে পারেন:
                <a
                  href={`tel:${member.phone}`}
                  className="font-mono font-bold underline ml-1 inline-flex items-center gap-1"
                >
                  <PhoneCall className="h-3 w-3 inline" /> {member.phone}
                </a>
              </p>
            </div>
          </div>
        )}

        {/* Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {/* Last Online */}
          <div className="p-2.5 rounded-lg bg-background border border-border/60">
            <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
              <Clock className="h-3 w-3" />
              <span>সর্বশেষ অনলাইন:</span>
            </div>
            <p className="text-xs font-bold text-foreground mt-1">
              {formatRelativeActivityBn(member.lastActiveAt)}
            </p>
            {member.lastActiveAt && (
              <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                {formatFullDateTimeBn(member.lastActiveAt)}
              </p>
            )}
          </div>

          {/* Last Login */}
          <div className="p-2.5 rounded-lg bg-background border border-border/60">
            <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
              <LogIn className="h-3 w-3" />
              <span>সর্বশেষ লগইন:</span>
            </div>
            <p className="text-xs font-bold text-foreground mt-1">
              {member.lastLoginAt ? formatRelativeActivityBn(member.lastLoginAt) : "কখনো লগইন করেননি"}
            </p>
            {member.lastLoginAt && (
              <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                {formatFullDateTimeBn(member.lastLoginAt)}
              </p>
            )}
          </div>

          {/* Login Count */}
          <div className="p-2.5 rounded-lg bg-background border border-border/60">
            <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
              <CheckCircle2 className="h-3 w-3" />
              <span>মোট লগইন সংখ্যা:</span>
            </div>
            <p className="text-sm font-bold font-mono text-foreground mt-1">
              {toBanglaNums(loginCount)} বার
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {loginCount > 10 ? "সক্রিয় ব্যবহারকারী" : loginCount > 0 ? "সাধারণ ব্যবহারকারী" : "নিষ্ক্রিয়"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
