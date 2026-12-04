"use client";

import Link from "next/link";
import { FirstAidProtocolItem } from "@/data/firstAidData";
import {
  CheckCircle2,
  XCircle,
  PhoneCall,
  ShieldAlert,
  ArrowRight,
  Share2,
  HelpCircle,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { toast } from "sonner";
import { SITE_URL } from "@/lib/siteConfig";
import { translateBengaliProfileTextToEn } from "@/lib/seo/bilingualProfileHelper";

interface FirstAidProtocolCardProps {
  protocol: FirstAidProtocolItem;
  locale?: "bn" | "en";
}

export function FirstAidProtocolCard({ protocol, locale = "bn" }: FirstAidProtocolCardProps) {
  const isEn = locale === "en";
  const isCritical = protocol.severityLevel === "critical";
  const detailHref = isEn
    ? `/en/emergency/first-aid/${protocol.slug}`
    : `/emergency/first-aid/${protocol.slug}`;
  const title = isEn ? protocol.titleEn : protocol.titleBn;
  const bluf = isEn ? protocol.blufAnswerEn || protocol.blufAnswerBn : protocol.blufAnswerBn;
  const step1Title = isEn
    ? protocol.immediateActions[0]?.titleEn || protocol.immediateActions[0]?.titleBn
    : protocol.immediateActions[0]?.titleBn;
  const step1Desc = (
    isEn
      ? protocol.immediateActions[0]?.descriptionEn || protocol.immediateActions[0]?.descriptionBn
      : protocol.immediateActions[0]?.descriptionBn
  )?.slice(0, 95);
  const dont1 = isEn
    ? (protocol.prohibitedActionsEn || protocol.prohibitedActions)[0]
    : protocol.prohibitedActions[0];
  const facilityName = isEn
    ? translateBengaliProfileTextToEn(protocol.localFacilityGuidance.facilityNameBn) ||
      "250-Bed Feni General Hospital"
    : protocol.localFacilityGuidance.facilityNameBn.split(" (")[0];

  const handleShareProtocol = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const protocolUrl = `${SITE_URL}${detailHref}`;
    const shareText = isEn
      ? `Emergency First-Aid Guide: ${protocol.titleEn}\n\n💡 Immediate Action:\n${bluf}\n\nRead full protocol:\n${protocolUrl}`
      : `জরুরি ফার্স্ট এইড গাইড: ${protocol.titleBn} (${protocol.titleEn})\n\n💡 তাৎক্ষণিক করণীয়:\n${protocol.blufAnswerBn}\n\nসম্পূর্ণ নির্দেশিকা দেখুন:\n${protocolUrl}`;

    trackEvent("emergency_share", {
      service_type: "first_aid_protocol",
      target_slug: protocol.slug,
      target_title: protocol.titleEn,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: isEn
            ? `First Aid: ${protocol.titleEn} - Health Club Feni`
            : `জরুরি ফার্স্ট এইড: ${protocol.titleBn} - হেলথ ক্লাব ফেনী`,
          text: shareText,
          url: protocolUrl,
        });
        toast.success(
          isEn
            ? "First-aid protocol shared successfully"
            : "ফার্স্ট এইড প্রটোকল সফলভাবে শেয়ার করা হয়েছে"
        );
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waShareUrl, "_blank", "noopener,noreferrer");
    toast.success(
      isEn ? "Opening WhatsApp to share..." : "হোয়াটসঅ্যাপে শেয়ারের জন্য খোলা হচ্ছে..."
    );
  };

  return (
    <article
      id={protocol.slug}
      className="scroll-mt-24 rounded-3xl border border-border/80 bg-card p-5 sm:p-6 shadow-2xs space-y-5 transition-all hover:border-border hover:shadow-xs"
    >
      {/* 1. Header & Badge Row */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold border shadow-2xs ${
                isCritical
                  ? "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25"
                  : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25"
              }`}
            >
              <ShieldAlert className="h-3 w-3 shrink-0" />
              <span className={isEn ? "uppercase" : ""}>
                {isEn ? `${protocol.severityLevel} emergency` : protocol.badgeBn}
              </span>
            </span>
            <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
              {protocol.category}
            </span>
          </div>

          <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded-md bg-muted">
            {protocol.id}
          </span>
        </div>

        {/* Clickable Title */}
        <div>
          <Link
            href={detailHref}
            prefetch={false}
            className="group inline-flex items-center gap-1.5"
          >
            <h2 className="text-lg sm:text-xl font-extrabold text-foreground group-hover:text-primary transition-colors font-heading leading-snug">
              {title}
            </h2>
            <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </Link>
          {!isEn && (
            <p className="text-xs text-muted-foreground font-medium mt-0.5">
              {protocol.titleEn}
            </p>
          )}
        </div>

        {/* Voice Query Bar */}
        {!isEn && (
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-primary bg-primary/5 px-2.5 py-1 rounded-lg border border-primary/15">
            <HelpCircle className="h-3 w-3 shrink-0" />
            <span className="truncate">ভয়েস কুয়েরি: &ldquo;{protocol.voiceSearchQueryBn}&rdquo;</span>
          </div>
        )}
      </header>

      {/* 2. Direct Answer Capsule (BLUF) */}
      <div className="rounded-xl border-l-4 border-l-primary border border-primary/20 bg-primary/5 p-3.5 space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-primary block">
          {isEn ? "Quick Summary (BLUF):" : "তাৎক্ষণিক সারসংক্ষেপ (BLUF):"}
        </span>
        <p className="text-xs text-foreground font-medium leading-relaxed">
          {bluf}
        </p>
      </div>

      {/* 3. Quick Snapshot: Key Steps & Warning */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* Do */}
        <div className="p-3 rounded-xl bg-muted/40 border border-border/60 space-y-1.5">
          <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>{isEn ? "Immediate Action (Step 1)" : "জরুরি করণীয় (প্রথম ধাপ)"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] leading-relaxed">
            {isEn ? "1." : "১."} {step1Title}: {step1Desc}...
          </p>
        </div>

        {/* Don't (Warning) */}
        <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/25 space-y-1.5">
          <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-bold text-xs">
            <XCircle className="h-3.5 w-3.5 text-rose-600 shrink-0" />
            <span>{isEn ? "What NOT to Do" : "ভুলেও যা করবেন না"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] leading-relaxed">
            ✕ {dont1}
          </p>
        </div>
      </div>

      {/* 4. Action CTA Buttons & Quick Referral Hotline */}
      <footer className="pt-2 border-t border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground">{facilityName}</span>
          <span className="mx-1.5">•</span>
          <span>{protocol.localFacilityGuidance.hotline}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShareProtocol}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground text-xs font-bold transition-all shadow-2xs active:scale-95 cursor-pointer"
            title={isEn ? "Share" : "শেয়ার করুন"}
          >
            <Share2 className="h-3.5 w-3.5 text-primary" />
            <span className="hidden sm:inline">{isEn ? "Share" : "শেয়ার"}</span>
          </button>

          <a
            href={`tel:${protocol.localFacilityGuidance.hotline.replace(/[^0-9]/g, "")}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/10 text-rose-700 hover:bg-rose-600/20 text-xs font-bold transition-all"
            aria-label={isEn ? `Call ${facilityName} hotline` : `${protocol.localFacilityGuidance.facilityNameBn} হটলাইনে কল করুন`}
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>{isEn ? "Emergency Call" : "জরুরি কল"}</span>
          </a>

          <Link
            href={detailHref}
            prefetch={false}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition-all shadow-xs active:scale-95"
          >
            <span>{isEn ? "Read Full Protocol" : "সম্পূর্ণ প্রটোকল পড়ুন"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
