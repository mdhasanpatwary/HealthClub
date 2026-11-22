"use client";

import React, { useState } from "react";
import { Star, ShieldCheck, ThumbsUp, MessageSquare, PenLine } from "lucide-react";
import { Doctor } from "@/services/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DoctorReviewModal } from "./DoctorReviewModal";
import type { DoctorRatingStats } from "@/lib/seo/doctorRatingUtils";
import { toBanglaNums } from "@/lib/utils";

interface DoctorPatientReviewsCardProps {
  doctor: Doctor;
  reviewStats?: DoctorRatingStats | null;
}

export function DoctorPatientReviewsCard({
  doctor,
  reviewStats,
}: DoctorPatientReviewsCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasReviews = Boolean(reviewStats && reviewStats.reviewCount > 0);

  return (
    <>
      <Card className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-base sm:text-lg text-foreground">
                রোগী সন্তুষ্টি ও রিভিউ (Patient Reviews)
              </h2>
              <p className="text-xs text-muted-foreground">
                {hasReviews
                  ? "যাচাইকৃত রোগী ও হেলথ ক্লাব সেবাগ্রহীতাদের প্রত্যক্ষ মতামত"
                  : "স্বাস্থ্যসেবা গ্রহণকারী মেম্বারদের স্বচ্ছ প্রতিক্রিয়া ও মতামত"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            {hasReviews && reviewStats ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{reviewStats.satisfactionRateBn} সন্তোষজনক চিকিৎসা</span>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/60">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>১০০% যাচাইকৃত ফিডব্যাক</span>
              </span>
            )}

            <Button
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="h-8 text-xs font-bold rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 gap-1 shadow-2xs cursor-pointer"
            >
              <PenLine className="h-3.5 w-3.5" />
              <span>রিভিউ দিন</span>
            </Button>
          </div>
        </div>

        {hasReviews && reviewStats ? (
          <>
            {/* Aggregate Rating Score Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-muted/30 dark:bg-muted/15 p-4 sm:p-5 rounded-2xl border border-border/60">
              {/* Left: Score */}
              <div className="text-center md:text-left space-y-1">
                <div className="flex items-baseline justify-center md:justify-start gap-1">
                  <span className="font-heading font-extrabold text-3xl sm:text-4xl text-amber-600 dark:text-amber-400">
                    {reviewStats.ratingFormattedBn}
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">/ ৫.০</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1 py-0.5">
                  {[1, 2, 3, 4, 5].map((starIndex) => (
                    <Star
                      key={starIndex}
                      className={`h-4 w-4 ${
                        starIndex <= Math.floor(reviewStats.rating)
                          ? "fill-amber-400 text-amber-500"
                          : "fill-amber-400/40 text-amber-400/60"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  মোট {reviewStats.reviewCountFormattedBn} জন যাচাইকৃত রোগীর ফিডব্যাক
                </p>
              </div>

              {/* Center: Star Rating Bars */}
              <div className="space-y-1.5 md:col-span-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground text-right font-medium">৫ স্টার</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{
                        width: `${Math.round((reviewStats.distribution[5] / Math.max(1, reviewStats.reviewCount)) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono font-medium text-muted-foreground">
                    {toBanglaNums(reviewStats.distribution[5])}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground text-right font-medium">৪ স্টার</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-amber-400/80 rounded-full"
                      style={{
                        width: `${Math.round((reviewStats.distribution[4] / Math.max(1, reviewStats.reviewCount)) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono font-medium text-muted-foreground">
                    {toBanglaNums(reviewStats.distribution[4])}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground text-right font-medium">৩ স্টার</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-amber-400/50 rounded-full"
                      style={{
                        width: `${Math.round((reviewStats.distribution[3] / Math.max(1, reviewStats.reviewCount)) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono font-medium text-muted-foreground">
                    {toBanglaNums(reviewStats.distribution[3])}
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Patient Reviews List */}
            {reviewStats.reviews.length > 0 && (
              <div className="space-y-3.5">
                <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-primary shrink-0" />
                  <span>সাম্প্রতিক সেবাগ্রহীতাদের মন্তব্য</span>
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {reviewStats.reviews.map((rev, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 rounded-2xl border border-border/60 bg-muted/20 dark:bg-muted/10 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">
                            {rev.authorName.charAt(0)}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-foreground block leading-tight">
                              {rev.authorName}
                            </span>
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium inline-flex items-center gap-0.5">
                              <ShieldCheck className="h-2.5 w-2.5" />
                              যাচাইকৃত সেবাগ্রহীতা
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                          <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                            {toBanglaNums(rev.rating)}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-foreground/90 leading-relaxed pl-0.5">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          /* High-Trust Direct Review Invitation State */
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 dark:bg-muted/10 p-5 sm:p-6 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <PenLine className="h-6 w-6" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                {doctor.name}-এর চেম্বার অভিজ্ঞতা শেয়ার করুন
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                আপনি কি এই বিশেষজ্ঞ ডাক্তারের পরামর্শ বা চিকিৎসা সেবা নিয়েছেন? আপনার মূল্যবান সেবা অভিজ্ঞতা জানিয়ে ফেনীর অন্যান্য রোগীদের সঠিক সিদ্ধান্তে সহায়তা করুন।
              </p>
            </div>
            <div className="pt-1">
              <Button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
              >
                <PenLine className="h-3.5 w-3.5" />
                <span>মতামত ও রিভিউ লিখুন</span>
              </Button>
            </div>
          </div>
        )}

        {/* Trust & Transparency Note */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/40 border border-border/50 text-xs text-muted-foreground">
          <ThumbsUp className="h-4 w-4 text-primary shrink-0" />
          <p className="leading-relaxed text-[11px] sm:text-xs">
            হেলথ ক্লাব কোনো মনগড়া বা কৃত্রিম রিভিউ প্রদর্শন করে না। শুধুমাত্র নিবন্ধিত সদস্য ও রোগীদের সত্যনিষ্ঠ অভিজ্ঞতার ভিত্তিতে রিভিউ সংরক্ষিত হয়।
          </p>
        </div>
      </Card>

      {/* Doctor-Specific Review Modal */}
      <DoctorReviewModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        doctorId={doctor.id}
        doctorName={doctor.name}
        specialty={doctor.specialty}
      />
    </>
  );
}
