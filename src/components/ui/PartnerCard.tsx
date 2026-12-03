import React, { memo } from "react";
import Link from "next/link";
import { MapPin, Clock, Hospital, ShieldAlert, Pill, HeartHandshake, ChevronRight } from "lucide-react";
import { Partner } from "@/services/db";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { formatDiscount, cn } from "@/lib/utils";
import { FENI_UPAZILAS, getUpazilaLabel } from "@/data/feniLocations";
import PartnerCardBanner from "@/components/ui/PartnerCardBanner";
import { PartnerCallButton } from "@/components/ui/PartnerCallButton";
import {
  resolvePartnerEnglishName,
  translateBengaliProfileTextToEn,
} from "@/lib/seo/bilingualProfileHelper";

interface PartnerCardProps {
  partner: Partner & { resolvedUpazila?: string };
  locale?: "bn" | "en";
  t?: (key: string) => string;
  className?: string;
}

function PartnerCardComponent({ partner, locale = "bn", className }: PartnerCardProps) {
  const isEn = locale === "en";
  const displayName = isEn ? resolvePartnerEnglishName(partner) : partner.name;
  const displayAddress = isEn
    ? translateBengaliProfileTextToEn(partner.address) || "Feni Sadar, Bangladesh"
    : partner.address;
  const displayHours = isEn
    ? translateBengaliProfileTextToEn(partner.workingHours) || partner.workingHours
    : partner.workingHours;
  const displayUpazila = isEn
    ? FENI_UPAZILAS.find((u) => u.id === partner.resolvedUpazila)?.nameEn || "Feni Sadar"
    : getUpazilaLabel(partner.resolvedUpazila);

  const getCategoryFallbackImage = (category: string) => {
    switch (category) {
      case "hospital":
        return "/images/placeholders/hospital.webp";
      case "diagnostic":
        return "/images/placeholders/diagnostic.webp";
      case "pharmacy":
        return "/images/placeholders/pharmacy.webp";
      default:
        return "/images/placeholders/default.webp";
    }
  };

  const getCategoryIconSmall = (category: string) => {
    switch (category) {
      case "hospital":
        return <Hospital className="h-3.5 w-3.5 text-emerald-400" />;
      case "diagnostic":
        return <ShieldAlert className="h-3.5 w-3.5 text-indigo-400" />;
      case "pharmacy":
        return <Pill className="h-3.5 w-3.5 text-amber-400" />;
      default:
        return <HeartHandshake className="h-3.5 w-3.5 text-emerald-400" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    if (isEn) {
      switch (category) {
        case "hospital":
          return "Hospital";
        case "diagnostic":
          return "Diagnostic";
        case "pharmacy":
          return "Pharmacy";
        default:
          return "Healthcare";
      }
    }
    switch (category) {
      case "hospital":
        return "হাসপাতাল";
      case "diagnostic":
        return "ডায়াগনস্টিক সেন্টার";
      case "pharmacy":
        return "ফার্মেসি";
      default:
        return "স্বাস্থ্যসেবা";
    }
  };

  const detailHref = isEn
    ? `/en/partner-hospitals/${encodeURIComponent(partner.slug || partner.id)}`
    : `/partner-hospitals/${encodeURIComponent(partner.slug || partner.id)}`;

  const mapUrl =
    partner.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${displayName}, ${displayAddress}`
    )}`;

  return (
    <Card className={cn("group relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between p-0 py-0 gap-0", className)}>
      {/* 1. Header Banner Image Container */}
      <div className="relative h-44 sm:h-48 w-full bg-slate-900 overflow-hidden">
        <PartnerCardBanner
          partner={partner}
          fallbackImage={getCategoryFallbackImage(partner.category)}
        />

        {/* Ambient Dark Gradient on Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Floating Upazila Badge Top-Left */}
        <div className="absolute top-3 left-3 z-10">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white border border-white/20 shadow-xs flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-emerald-400" />
            {displayUpazila}
          </span>
        </div>

        {/* Floating Category Badge Top-Right */}
        <div className="absolute top-3 right-3 z-10">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 shadow-xs flex items-center gap-1.5">
            {getCategoryIconSmall(partner.category)}
            {getCategoryLabel(partner.category)}
          </span>
        </div>
      </div>

      {/* 2. Card Content Body (Clear Contrast, Standalone from Image) */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
        <div className="space-y-1.5">
          <Link href={detailHref} prefetch={false} className="block group-hover:text-primary transition-colors">
            <h3 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug line-clamp-2">
              {displayName}
            </h3>
          </Link>

          <div className="space-y-1 text-xs">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${displayAddress} - ${displayName}`}
              className="flex items-start gap-1.5 text-muted-foreground hover:text-primary transition-colors w-fit leading-relaxed"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
              <span className="line-clamp-2">{displayAddress}</span>
            </a>

            {displayHours && (
              <div className="flex items-center gap-1.5 text-muted-foreground/90 font-medium">
                <Clock className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{displayHours}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Card Footer: Discount Rate & Action Buttons */}
      <div className="p-3.5 sm:p-4 bg-muted/25 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-2 border-t border-border/60">
        <div className="shrink-0">
          <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider">
            {isEn ? "Member Discount" : "মেম্বার ছাড়"}
          </p>
          <p className="text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-400 font-heading">
            {isEn ? "10-30% Off" : formatDiscount(partner.discount)}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={detailHref}
            prefetch={false}
            aria-label={`${isEn ? "Details" : "বিস্তারিত"} - ${displayName}`}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className:
                "min-h-[44px] px-3 text-xs font-semibold rounded-xl border-border/80 hover:bg-muted text-foreground gap-1.5",
            })}
          >
            <span>{isEn ? "Details" : "বিস্তারিত"}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
              className:
                "min-h-[44px] min-w-[44px] text-muted-foreground hover:text-emerald-500 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/30",
            })}
            title={`${displayName} - Google Map`}
            aria-label={`${displayName} - Google Map Location`}
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </a>

          <PartnerCallButton
            partnerId={partner.id}
            partnerName={displayName}
            partnerSlug={partner.slug}
            partnerCategory={partner.category}
            phone={partner.phone}
            locale={locale}
            className="min-h-[44px] px-3.5 text-xs bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl gap-1.5 shadow-2xs cursor-pointer"
          />
        </div>
      </div>
    </Card>
  );
}

const PartnerCard = memo(PartnerCardComponent);
export default PartnerCard;
