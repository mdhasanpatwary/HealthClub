"use client";

import React from "react";
import Link from "next/link";
import { Building2, ChevronRight, Star } from "lucide-react";
import { SpriteIcon } from "@/components/ui/IconSprite";
import { Doctor } from "@/services/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DoctorAvatar } from "./DoctorAvatar";
import { DoctorAvailabilityBadge, DoctorNoticeBanner } from "./DoctorAvailabilityBadge";
import { getUpazilaLabel } from "@/data/feniLocations";
import { getDoctorClinicalScope } from "@/data/doctorSeoData";
import { getDoctorBmdcRegistrationNumber } from "@/lib/seo/doctorSchemaHelpers";
import { BmdcVerificationBadge } from "@/components/consultants/BmdcVerificationBadge";
import type { DoctorRatingStats } from "@/lib/seo/doctorRatingUtils";
import { toBanglaNums } from "@/lib/utils";

interface DoctorCardProps {
  doctor: Doctor & { resolvedUpazila?: string; ratingStats?: DoctorRatingStats | null };
  variant?: "directory" | "partner-roster";
  onDetailsClick?: (doc: Doctor) => void;
  onSerialClick: (doc: Doctor) => void;
}

export function DoctorCard({
  doctor: doc,
  onSerialClick,
}: DoctorCardProps) {
  const clinicalScopeTags = getDoctorClinicalScope(doc);
  const profileUrl = `/consultants/${encodeURIComponent(doc.slug || doc.id)}`;
  const bmdcNumber = getDoctorBmdcRegistrationNumber(doc);

  return (
    <Card className="h-full flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card hover:border-primary/50 hover:shadow-md transition-all duration-200 group">
      <div className="p-4 sm:p-4.5 pb-2.5 space-y-3 flex-1 flex flex-col justify-between">
        {/* Doctor Header (Image + Identity) */}
        <div className="flex items-start gap-3 sm:gap-3.5">
          <Link
            href={profileUrl}
            prefetch={false}
            tabIndex={-1}
            aria-hidden="true"
            className="shrink-0 hover:opacity-90 transition-opacity"
          >
            <DoctorAvatar
              src={doc.imageUrl}
              alt={`${doc.name} (${doc.nameEn || "Doctor in Feni"}) - ${doc.specialty} ফেনী`}
              className="h-16 w-16 sm:h-18 sm:w-18 rounded-2xl shadow-2xs"
            />
          </Link>
          <div className="space-y-0.5 min-w-0 flex-1">
            <Link
              href={profileUrl}
              prefetch={false}
              className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white leading-snug line-clamp-1 hover:text-primary transition-colors block"
              title={doc.name}
            >
              {doc.name}
            </Link>
            <p className="text-xs font-bold text-primary leading-tight line-clamp-1" title={doc.specialty}>
              {doc.specialty}
            </p>
            {doc.degrees && (
              <p className="text-[11px] text-muted-foreground leading-tight line-clamp-1" title={doc.degrees}>
                {doc.degrees}
              </p>
            )}
            {doc.designation && (
              <p className="text-xs text-foreground/80 font-medium leading-tight line-clamp-1 pt-0.5" title={doc.designation}>
                {doc.designation}
              </p>
            )}
          </div>
        </div>

        {/* Status, Rating, Room & Partner Badges */}
        <div className="flex items-center justify-between gap-1.5 flex-wrap pt-0.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <DoctorAvailabilityBadge doctor={doc} size="sm" />
            <BmdcVerificationBadge
              bmdcNumber={bmdcNumber}
              doctorName={doc.name}
              variant="compact"
            />
            {doc.ratingStats && doc.ratingStats.reviewCount > 0 && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25 shrink-0"
                title={`রোগী সন্তুষ্টি রেটিং: ${doc.ratingStats.ratingFormattedBn}/৫ (${doc.ratingStats.reviewCountFormattedBn}টি ভেরিফাইড রিভিউ)`}
              >
                <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500" />
                <span>{doc.ratingStats.ratingFormattedBn}</span>
                <span className="text-[9px] text-muted-foreground/80 font-normal">({doc.ratingStats.reviewCountFormattedBn})</span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {doc.roomNo && (
              <span className="inline-flex items-center text-[10px] font-semibold text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded-md border border-border/60">
                {`রুম #${doc.roomNo}`}
              </span>
            )}
            {doc.partnerId && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <SpriteIcon name="shield-check" className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                <span>পার্টনার চেম্বার</span>
              </span>
            )}
          </div>
        </div>

        {/* Notice Banner if present */}
        {doc.notice && (
          <DoctorNoticeBanner notice={doc.notice} compact />
        )}

        {/* Clinical Scope Chips (Top 2-3 tags) */}
        {clinicalScopeTags.length > 0 && (
          <div className="flex flex-wrap gap-1 items-center" role="list">
            {clinicalScopeTags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                role="listitem"
                className="inline-flex items-center text-[10px] sm:text-[11px] font-medium text-muted-foreground bg-muted/60 dark:bg-muted/40 px-2 py-0.5 rounded-md border border-border/50 truncate max-w-full"
                title={tag}
              >
                <span className="w-1 h-1 rounded-full bg-primary/70 mr-1.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tag}</span>
              </span>
            ))}
          </div>
        )}

        {/* Chamber Schedule Card */}
        <div className="rounded-xl border border-border/60 bg-muted/30 dark:bg-muted/15 p-2.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0 flex-1 text-foreground font-semibold">
              <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate" title={doc.chamberName}>
                {doc.chamberName}
              </span>
              {doc.chambers && doc.chambers.length > 1 && (
                <span
                  title={`${doc.name}-এর মোট ${doc.chambers.length}টি চেম্বার রয়েছে`}
                  className="inline-flex items-center text-[10px] font-bold text-primary bg-primary/10 border border-primary/25 px-1.5 py-0.2 rounded shrink-0"
                >
                  +{toBanglaNums(doc.chambers.length - 1)} চেম্বার
                </span>
              )}
            </div>
            {doc.resolvedUpazila && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 shrink-0">
                <SpriteIcon name="map-pin" className="h-2.5 w-2.5" />
                {getUpazilaLabel(doc.resolvedUpazila)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40 text-[11px]">
            <div className="flex items-center gap-1.5 text-foreground/85 min-w-0 flex-1 truncate">
              <SpriteIcon name="calendar" className="h-3 w-3 text-primary shrink-0" />
              <span className="truncate" title={doc.visitingDays}>
                {doc.visitingDays}
              </span>
            </div>
            {doc.consultationFee && (
              <span className="shrink-0 font-bold text-primary font-mono text-[10px] bg-primary/10 px-1.5 py-0.5 rounded">
                {doc.consultationFee}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground truncate">
            <SpriteIcon name="clock" className="h-3 w-3 text-muted-foreground/70 shrink-0" />
            <span className="truncate" title={doc.visitingHours}>
              {doc.visitingHours}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons: Direct Profile Link + Serial Hotline */}
      <div className="border-t border-border/60 bg-muted/15 p-2.5 sm:p-3 grid grid-cols-2 gap-2 mt-auto">
        <Link
          href={profileUrl}
          prefetch={false}
          aria-label={`প্রোফাইল দেখুন - ${doc.name}`}
          className="inline-flex items-center justify-center gap-1 h-9 text-xs font-bold rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground transition-colors cursor-pointer"
        >
          <span>প্রোফাইল দেখুন</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
        <Button
          size="sm"
          onClick={() => onSerialClick(doc)}
          aria-label={`সিরিয়াল কল - ${doc.name}`}
          className="h-9 text-xs font-bold rounded-xl bg-primary hover:bg-primary-dark text-white shadow-xs cursor-pointer"
        >
          <SpriteIcon name="phone" className="h-3.5 w-3.5 mr-1" />
          সিরিয়াল কল
        </Button>
      </div>
    </Card>
  );
}
