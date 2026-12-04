import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Calendar,
  Flame,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import {
  SEASONAL_HEALTH_ALERTS,
  SeasonalHealthAlert,
} from "@/data/seasonalHealthAlerts";

interface SeasonalHealthAlertsSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
  maxItems?: number;
  locale?: "bn" | "en";
}

export function SeasonalHealthAlertsSection({
  title,
  subtitle,
  className = "",
  maxItems = 3,
  locale = "bn",
}: SeasonalHealthAlertsSectionProps) {
  const isEn = locale === "en";
  const resolvedTitle =
    title ?? (isEn ? "Seasonal & Trending Health Alerts" : "মৌসুমি ও ট্রেন্ডিং স্বাস্থ্য সতর্কতা ২০২৬");
  const resolvedSubtitle =
    subtitle ??
    (isEn
      ? "Doctor-verified emergency guidance to protect you and your family during seasonal weather shifts and outbreaks."
      : "আবহাওয়া পরিবর্তন ও মৌসুমি রোগের প্রকোপ থেকে নিজেকে ও পরিবারকে সুরক্ষিত রাখতে চিকিৎসকের জরুরি পরামর্শ।");
  const alerts = SEASONAL_HEALTH_ALERTS.slice(0, maxItems);

  return (
    <section
      aria-labelledby="seasonal-alerts-heading"
      className={`space-y-6 ${className}`}
    >
      {/* Header Capsule */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Flame className="h-3.5 w-3.5 animate-pulse" />
            <span>{isEn ? "Live Trending Health Alerts" : "লাইভ ট্রেন্ডিং স্বাস্থ্য সতর্কতা"}</span>
          </div>
          <h2
            id="seasonal-alerts-heading"
            className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-foreground"
          >
            {resolvedTitle}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            {resolvedSubtitle}
          </p>
        </div>

        <Link
          href={isEn ? "/en/health-tips" : "/health-tips"}
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline shrink-0"
        >
          <span>{isEn ? "All Health Tips" : "সব স্বাস্থ্য টিপস"}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Fast-Loading Mobile Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {alerts.map((alert: SeasonalHealthAlert, idx: number) => {
          const isCritical = alert.severity === "critical";
          const isTrending = alert.severity === "trending";

          const badgeClass = isCritical
            ? "bg-rose-500 text-white"
            : isTrending
            ? "bg-cyan-600 text-white"
            : "bg-blue-600 text-white";

          const borderHover = isCritical
            ? "hover:border-rose-500/50"
            : isTrending
            ? "hover:border-cyan-500/50"
            : "hover:border-blue-500/50";

          return (
            <Card
              key={alert.id}
              className={`flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${borderHover}`}
            >
              {/* 16:9 High-Resolution Hero Image Container (Google Discover Eligible) */}
              <div className="relative aspect-16/9 w-full overflow-hidden bg-muted">
                <Image
                  src={alert.heroImage}
                  alt={alert.heroImageAlt}
                  fill
                  priority={idx < 3}
                  loading="eager"
                  fetchPriority={idx < 3 ? "high" : "auto"}
                  decoding={idx === 0 ? "sync" : "async"}
                  quality={65}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                  <Badge className={`${badgeClass} font-bold shadow-xs text-[11px]`}>
                    {isEn ? alert.badgeEn : alert.badgeBn}
                  </Badge>
                </div>

                {/* Season & Active Month Pill */}
                <div className="absolute bottom-2.5 right-3 z-10 flex items-center gap-1 text-[11px] text-white/90 font-medium bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-xs">
                  <Calendar className="h-3 w-3" />
                  <span>{isEn ? alert.activeMonthsEn : alert.activeMonthsBn}</span>
                </div>
              </div>

              {/* Card Body */}
              <CardContent className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-3">
                  <Link
                    prefetch={false}
                    href={isEn ? `/en${alert.targetUrl}` : alert.targetUrl}
                    className="group"
                  >
                    <h3 className="font-heading font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors leading-snug">
                      {isEn ? alert.titleEn : alert.titleBn}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {isEn ? alert.subtitleEn : alert.subtitleBn}
                  </p>

                  {/* Immediate Action Checklist */}
                  <div className="rounded-2xl bg-muted/40 p-3 space-y-2 border border-border/50">
                    <span className="text-[11px] font-bold text-foreground flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                      {isEn ? "Key Preventive Actions:" : "করণীয় মূল নির্দেশনা:"}
                    </span>
                    <ul className="space-y-1.5 text-xs text-foreground/90">
                      {(isEn ? alert.keyActionsEn : alert.keyActionsBn).slice(0, 2).map((action, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="line-clamp-2 leading-tight">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Danger Signs Box */}
                  <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-3 space-y-1.5">
                    <span className="text-[11px] font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                      {isEn ? "Urgent Danger Signs (Hospital Alert):" : "জরুরি বিপদচিহ্ন (হাসপাতাল অ্যালার্ট):"}
                    </span>
                    <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                      {(isEn ? alert.dangerSignsEn : alert.dangerSignsBn).join(" • ")}
                    </p>
                  </div>
                </div>

                {/* Footer with Member Benefit & Action */}
                <div className="pt-3 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-primary font-semibold">
                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                    <span>{isEn ? "10-30% Member Test Discount" : alert.memberBenefitBn}</span>
                  </div>

                  <Link
                    prefetch={false}
                    href={isEn ? `/en${alert.targetUrl}` : alert.targetUrl}
                    className={buttonVariants({
                      variant: isCritical ? "destructive" : "default",
                      size: "sm",
                      className: "w-full sm:w-auto font-bold text-xs h-9 cursor-pointer",
                    })}
                  >
                    <span>{isEn ? "Read Full Guide" : alert.ctaTextBn}</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
