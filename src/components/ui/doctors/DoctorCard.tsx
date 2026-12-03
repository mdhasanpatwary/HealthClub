"use client";

import React, { memo } from "react";
import Link from "next/link";
import { Building2, ChevronRight, Star } from "lucide-react";
import { SpriteIcon } from "@/components/ui/IconSprite";
import { Doctor } from "@/services/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DoctorAvatar } from "./DoctorAvatar";
import { DoctorAvailabilityBadge, DoctorNoticeBanner } from "./DoctorAvailabilityBadge";
import { getUpazilaLabel } from "@/data/feniLocations";
import type { DoctorRatingStats } from "@/lib/seo/doctorRatingUtils";
import { toBanglaNums } from "@/lib/utils";
import { resolveDoctorEnglishName } from "@/lib/seo/doctorTransliteration";
import { resolveDepartmentEnglishLabel } from "@/data/departments";
import { translateBengaliProfileTextToEn, toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";

interface DoctorCardProps {
  doctor: Doctor & { resolvedUpazila?: string; ratingStats?: DoctorRatingStats | null };
  variant?: "directory" | "partner-roster";
  onDetailsClick?: (doc: Doctor) => void;
  onSerialClick: (doc: Doctor) => void;
  locale?: "bn" | "en";
}

function DoctorCardComponent({
  doctor: doc,
  onSerialClick,
  locale = "bn",
}: DoctorCardProps) {
  const isEn = locale === "en";
  const profileUrl = isEn
    ? `/en/consultants/${encodeURIComponent(doc.slug || doc.id)}`
    : `/consultants/${encodeURIComponent(doc.slug || doc.id)}`;
  const docName = isEn ? resolveDoctorEnglishName(doc.name, doc.nameEn) || doc.name : doc.name;
  const docSpecialty = isEn
    ? resolveDepartmentEnglishLabel(doc.department) || doc.specialty
    : doc.specialty;
  const docDegrees = isEn
    ? translateBengaliProfileTextToEn(doc.degrees) || doc.degrees
    : doc.degrees;
  const docDesignation = isEn
    ? translateBengaliProfileTextToEn(doc.designation) || doc.designation
    : doc.designation;
  const docChamber = isEn
    ? translateBengaliProfileTextToEn(doc.chamberName) || doc.chamberName
    : doc.chamberName;
  const docDays = isEn
    ? translateBengaliProfileTextToEn(doc.visitingDays) || doc.visitingDays
    : doc.visitingDays;
  const docHours = isEn
    ? translateBengaliProfileTextToEn(doc.visitingHours) || doc.visitingHours
    : doc.visitingHours;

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
              alt={`${docName} (${doc.nameEn || "Doctor in Feni"}) - ${docSpecialty} Feni`}
              className="h-16 w-16 sm:h-18 sm:w-18 rounded-2xl shadow-2xs"
            />
          </Link>
          <div className="space-y-0.5 min-w-0 flex-1">
            <Link
              href={profileUrl}
              prefetch={false}
              className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white leading-snug line-clamp-1 hover:text-primary transition-colors block"
              title={docName}
            >
              {docName}
            </Link>
            <p className="text-xs font-bold text-primary leading-tight line-clamp-1" title={docSpecialty}>
              {docSpecialty}
            </p>
            {docDegrees && (
              <p className="text-xs text-muted-foreground leading-tight line-clamp-1" title={docDegrees}>
                {docDegrees}
              </p>
            )}
            {docDesignation && (
              <p className="text-xs text-foreground/80 font-medium leading-tight line-clamp-1 pt-0.5" title={docDesignation}>
                {docDesignation}
              </p>
            )}
          </div>
        </div>

        {/* Status, Rating & Room */}
        <div className="flex items-center justify-between gap-1.5 flex-wrap pt-0.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <DoctorAvailabilityBadge doctor={doc} size="sm" />
            {doc.ratingStats && doc.ratingStats.reviewCount > 0 && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25 shrink-0"
                title={
                  isEn
                    ? `Patient rating: ${toAsciiDigits(doc.ratingStats.ratingFormattedBn)}/5 (${doc.ratingStats.reviewCount} verified reviews)`
                    : `রোগী সন্তুষ্টি রেটিং: ${doc.ratingStats.ratingFormattedBn}/৫ (${doc.ratingStats.reviewCountFormattedBn}টি ভেরিফাইড রিভিউ)`
                }
              >
                <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                <span>
                  {isEn ? toAsciiDigits(doc.ratingStats.ratingFormattedBn) : doc.ratingStats.ratingFormattedBn}
                </span>
                <span className="text-[10px] text-muted-foreground/80 font-normal">
                  ({isEn ? doc.ratingStats.reviewCount : doc.ratingStats.reviewCountFormattedBn})
                </span>
              </span>
            )}
            {doc.partnerId && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <SpriteIcon name="shield-check" className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{isEn ? "Partner Chamber" : "পার্টনার চেম্বার"}</span>
              </span>
            )}
          </div>
          {doc.roomNo && (
            <span className="inline-flex items-center text-xs font-semibold text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded-md border border-border/60 shrink-0">
              {isEn ? `Room #${toAsciiDigits(doc.roomNo)}` : `রুম #${doc.roomNo}`}
            </span>
          )}
        </div>

        {/* Notice Banner if present */}
        {doc.notice && (
          <DoctorNoticeBanner notice={doc.notice} compact />
        )}

        {/* Chamber Schedule Card */}
        <div className="rounded-xl border border-border/60 bg-muted/30 dark:bg-muted/15 p-2.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0 flex-1 text-foreground font-semibold">
              <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate" title={docChamber}>
                {docChamber}
              </span>
              {doc.chambers && doc.chambers.length > 1 && (
                <span
                  title={
                    isEn
                      ? `${docName} has ${doc.chambers.length} chambers`
                      : `${doc.name}-এর মোট ${doc.chambers.length}টি চেম্বার রয়েছে`
                  }
                  className="inline-flex items-center text-xs font-bold text-primary bg-primary/10 border border-primary/25 px-1.5 py-0.2 rounded shrink-0"
                >
                  {isEn
                    ? `+${doc.chambers.length - 1} Chambers`
                    : `+${toBanglaNums(doc.chambers.length - 1)} চেম্বার`}
                </span>
              )}
            </div>
            {doc.resolvedUpazila && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-primary/10 text-primary border border-primary/20 shrink-0">
                <SpriteIcon name="map-pin" className="h-3 w-3" />
                {getUpazilaLabel(doc.resolvedUpazila)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40 text-xs">
            <div className="flex items-center gap-1.5 text-foreground/85 min-w-0 flex-1 truncate">
              <SpriteIcon name="calendar" className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate" title={docDays}>
                {docDays}
              </span>
            </div>
            {doc.consultationFee && (
              <span className="shrink-0 font-bold text-primary font-mono text-xs bg-primary/10 px-2 py-0.5 rounded">
                {isEn ? `৳${toAsciiDigits(String(doc.consultationFee))}` : doc.consultationFee}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground truncate">
            <SpriteIcon name="clock" className="h-3.5 w-3.5 text-muted-foreground/70 shrink-0" />
            <span className="truncate" title={docHours}>
              {docHours}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons: Direct Profile Link + Serial Hotline */}
      <div className="border-t border-border/60 bg-muted/15 p-2.5 sm:p-3 grid grid-cols-2 gap-2 mt-auto">
        <Link
          href={profileUrl}
          prefetch={false}
          aria-label={isEn ? `View profile - ${docName}` : `প্রোফাইল দেখুন - ${doc.name}`}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] text-xs font-bold rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground transition-colors cursor-pointer"
        >
          <span>{isEn ? "View Profile" : "প্রোফাইল দেখুন"}</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </Link>
        <Button
          size="sm"
          onClick={() => onSerialClick(doc)}
          aria-label={isEn ? `Call for serial - ${docName}` : `সিরিয়াল কল - ${doc.name}`}
          className="min-h-[44px] text-xs font-bold rounded-xl bg-primary hover:bg-primary-dark text-white shadow-xs cursor-pointer"
        >
          <SpriteIcon name="phone" className="h-4 w-4 mr-1.5" />
          {isEn ? "Book Serial" : "সিরিয়াল কল"}
        </Button>
      </div>
    </Card>
  );
}

export const DoctorCard = memo(DoctorCardComponent);
