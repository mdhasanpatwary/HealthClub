"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ShieldCheck, ShieldAlert, ArrowLeft } from "lucide-react";
import { getPublicMemberVerificationAction } from "@/app/actions/memberActions";
import { PublicMemberVerification } from "@/services/db";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export default function VerificationClient() {
  const params = useParams();
  const memberId = params?.memberId as string;
  const [member, setMember] = useState<PublicMemberVerification | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (memberId) {
      const decodedId = decodeURIComponent(memberId);
      getPublicMemberVerificationAction(decodedId)
        .then((found) => {
          if (found) {
            setMember(found);
          }
          setLoading(false);
        })
        .catch(() => {
          toast.error("সদস্য তথ্য লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
          setLoading(false);
        });
    }
  }, [memberId]);

  return (
    <div className="bg-muted/30 min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {loading ? (
        <Card className="w-full max-w-md border border-border shadow-2xl bg-background/90 backdrop-blur text-center overflow-hidden animate-pulse">
          <div className="bg-muted/30 py-6 border-b border-border/80 space-y-3">
            <Skeleton className="h-16 w-16 rounded-full mx-auto" />
            <Skeleton className="h-6 w-48 mx-auto" />
            <Skeleton className="h-3.5 w-32 mx-auto" />
          </div>
          <CardContent className="p-6 md:p-8 space-y-6">
            <div className="space-y-4 text-left bg-muted/40 p-4 rounded-2xl border border-border">
              <div className="space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-5 w-40" />
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-border/80 pt-3">
                <div className="space-y-2">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-4 w-28" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-border/80 pt-3">
                <div className="space-y-2">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-4 w-20" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-24 rounded-full" />
                </div>
              </div>
            </div>
            <div className="pt-2">
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          </CardContent>
        </Card>
      ) : member ? (
        (() => {
          const isFreeTier = member.tier?.toLowerCase() !== "premium";
          const expiryDate = new Date(member.expiryDate);
          expiryDate.setHours(23, 59, 59, 999);
          const isExpired = !isFreeTier && expiryDate < new Date();
          const isActive = member.status === "active" && !isExpired;

          return isActive ? (
            /* 1. VERIFIED SUCCESS SCREEN */
            <Card className="w-full max-w-md border-2 border-primary shadow-2xl bg-background/90 backdrop-blur text-center overflow-hidden">
              {/* Header decorative badge */}
              <div className="bg-primary/10 py-6 border-b border-primary/20">
                <ShieldCheck className="h-16 w-16 text-primary mx-auto animate-pulse" />
                <h1 className="font-heading text-2xl font-bold text-primary mt-2">
                  ভেরিফাইড মেম্বার (VERIFIED)
                </h1>
                <p className="text-xs text-muted-foreground mt-1">
                  হেলথ ক্লাব মেম্বারশিপ ডাটাবেজ ভেরিফাইড
                </p>
              </div>

              <CardContent className="p-6 md:p-8 space-y-6">
                {/* Member Details */}
                <div className="space-y-4 text-left bg-muted/40 p-4 rounded-2xl border border-border">
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                      সদস্যের নাম
                    </span>
                    <p className="text-base font-bold text-secondary dark:text-white">
                      {member.name}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-border/80 pt-3">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেম্বার আইডি
                      </span>
                      <p className="text-sm font-semibold text-primary font-mono">{member.id}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেম্বারশিপ টাইপ
                      </span>
                      <p className="text-sm font-semibold text-secondary dark:text-white capitalize">
                        {member.tier}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-border/80 pt-3">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেয়াদ উত্তীর্ণের তারিখ
                      </span>
                      <p className="text-sm font-semibold text-secondary dark:text-white font-mono">
                        {member.expiryDate}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেম্বারশিপ অবস্থা
                      </span>
                      <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 inline-flex items-center gap-1 mt-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        সচল (ACTIVE)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Guideline note for Hospital desk */}
                <div className="text-xs text-muted-foreground border-t border-border pt-4 text-center">
                  <p className="font-semibold text-secondary dark:text-white mb-1">
                    হাসপাতাল কাউন্টারে করণীয়:
                  </p>
                  <p>১. মেম্বারশিপ আইডি টি আপনার বিলিং সিস্টেমে এন্ট্রি করুন।</p>
                  <p className="mt-0.5">২. চুক্তি অনুযায়ী বিলে নির্ধারিত ডিসকাউন্ট রেট যোগ করুন।</p>
                </div>

                <div className="pt-2">
                  <Link
                    prefetch={false}
                    href="/"
                    className={buttonVariants({
                      variant: "outline",
                      className: "w-full gap-2",
                    })}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    হোম পেজে ফিরে যান
                  </Link>
                </div>
              </CardContent>
            </Card>
          ) : (
            /* PENDING / INACTIVE / EXPIRED SCREEN */
            <Card className="w-full max-w-md border-2 border-amber-500 shadow-2xl bg-background/90 backdrop-blur text-center overflow-hidden">
              <div className="bg-amber-500/10 py-6 border-b border-amber-500/20">
                <ShieldAlert className="h-16 w-16 text-amber-500 mx-auto animate-bounce" />
                <h1 className="font-heading text-2xl font-bold text-amber-600 mt-2">
                  {isExpired ? "মেম্বারশিপের মেয়াদ উত্তীর্ণ" : "মেম্বারশিপ সচল নয়"}
                </h1>
                <p className="text-xs text-muted-foreground mt-1">
                  {isExpired
                    ? "এই মেম্বারশিপ কার্ডটির মেয়াদ শেষ হয়ে গেছে। রিনিউ করুন।"
                    : "মেম্বারশিপ অ্যাকাউন্টটি বর্তমানে পেন্ডিং বা অনুমোদনের অপেক্ষায় রয়েছে"}
                </p>
              </div>
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="space-y-4 text-left bg-muted/40 p-4 rounded-2xl border border-border">
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                      সদস্যের নাম
                    </span>
                    <p className="text-base font-bold text-secondary dark:text-white">
                      {member.name}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-border/80 pt-3">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেম্বার আইডি
                      </span>
                      <p className="text-sm font-semibold text-secondary dark:text-white font-mono">
                        {member.id}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেম্বারশিপ টাইপ
                      </span>
                      <p className="text-sm font-semibold text-secondary dark:text-white capitalize">
                        {member.tier}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-border/80 pt-3">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেম্বারশিপ অবস্থা
                      </span>
                      <p className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 inline-flex items-center gap-1 mt-0.5 uppercase">
                        {isExpired ? "EXPIRED" : "PENDING APPROVAL"}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider">
                        মেয়াদ উত্তীর্ণের তারিখ
                      </span>
                      <p className="text-xs font-bold font-mono text-secondary dark:text-white mt-0.5">
                        {member.expiryDate}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground border-t border-border pt-4 text-center">
                  {isExpired
                    ? "মেম্বারশিপ রিনিউ করার পর পার্টনার চিকিৎসাকেন্দ্রে ডিসকাউন্ট পাবেন।"
                    : "মেম্বারশিপটি সচল হওয়ার পর হাসপাতাল বা অংশীদার চিকিৎসাকেন্দ্রে ডিসকাউন্ট পাওয়া যাবে।"}
                </div>
                <div className="pt-2">
                  <Link
                    prefetch={false}
                    href="/"
                    className={buttonVariants({
                      variant: "outline",
                      className: "w-full gap-2",
                    })}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    হোম পেজে ফিরে যান
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })()
      ) : (
        /* 2. INVALID CARD SCREEN */
        <Card className="w-full max-w-md border-2 border-destructive shadow-2xl bg-background/90 backdrop-blur text-center overflow-hidden">
          <div className="bg-destructive/10 py-6 border-b border-destructive/20">
            <ShieldAlert className="h-16 w-16 text-destructive mx-auto animate-bounce" />
            <h1 className="font-heading text-2xl font-bold text-destructive mt-2">
              অবৈধ মেম্বার আইডি (INVALID)
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              মেম্বার আইডিটি ডাটাবেজে পাওয়া যায়নি
            </p>
          </div>

          <CardContent className="p-6 md:p-8 space-y-6">
            <div className="p-4 bg-muted/40 rounded-2xl border border-border text-sm text-muted-foreground">
              <p className="font-semibold text-secondary dark:text-white">দুঃখিত!</p>
              <p className="mt-1">
                প্রদত্ত মেম্বার আইডি সচল মেম্বার তালিকায় খুঁজে পাওয়া যায়নি। (
                <span className="font-mono font-bold text-destructive">
                  {decodeURIComponent(memberId || "")}
                </span>
                )
              </p>
              <p className="mt-2 text-xs">
                কার্ডের মেয়াদ উত্তীর্ণ হয়ে থাকতে পারে অথবা কিউআর কোডটি জাল হতে পারে।
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                prefetch={false}
                href="/"
                className={buttonVariants({
                  className: "w-full bg-primary hover:bg-primary-dark text-white font-semibold",
                })}
              >
                <span>হোম পেজে যান</span>
              </Link>
              <Link
                prefetch={false}
                href="/contact"
                className={buttonVariants({
                  variant: "ghost",
                  className: "w-full text-primary hover:bg-primary-light",
                })}
              >
                <span>কাস্টমার সাপোর্টে কথা বলুন</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
