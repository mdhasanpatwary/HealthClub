"use client";

import { FirstAidProtocolItem } from "@/data/firstAidData";
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  PhoneCall,
  ShieldAlert,
  Building2,
  HelpCircle,
  HelpCircle as QuestionIcon,
  Share2,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { toast } from "sonner";
import { SITE_URL } from "@/lib/siteConfig";

interface FirstAidProtocolCardProps {
  protocol: FirstAidProtocolItem;
}

export function FirstAidProtocolCard({ protocol }: FirstAidProtocolCardProps) {
  const isCritical = protocol.severityLevel === "critical";

  const handleShareProtocol = async () => {
    const protocolUrl = `${SITE_URL}/emergency/first-aid#${protocol.slug}`;
    const shareText = `জরুরি ফার্স্ট এইড গাইড: ${protocol.titleBn} (${protocol.titleEn})\n\n💡 তাৎক্ষণিক করণীয়:\n${protocol.blufAnswerBn}\n\n🚨 রেড-ফ্ল্যাগ অ্যালার্মিং লক্ষণ:\n${protocol.redFlagSymptoms.slice(0, 2).map((s) => `• ${s}`).join("\n")}\n\nফেনী জরুরি ফার্স্ট এইড নির্দেশিকা দেখুন:\n${protocolUrl}`;

    trackEvent("emergency_share", {
      service_type: "first_aid_protocol",
      target_slug: protocol.slug,
      target_title: protocol.titleEn,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `জরুরি ফার্স্ট এইড: ${protocol.titleBn} - হেলথ ক্লাব ফেনী`,
          text: shareText,
          url: protocolUrl,
        });
        toast.success("ফার্স্ট এইড প্রটোকল সফলভাবে শেয়ার করা হয়েছে");
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waShareUrl, "_blank", "noopener,noreferrer");
    toast.success("হোয়াটসঅ্যাপে শেয়ারের জন্য খোলা হচ্ছে...");
  };

  return (
    <article
      id={protocol.slug}
      className="scroll-mt-24 rounded-3xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-6 transition-all hover:border-border"
    >
      {/* 1. Header & Badge Row */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${
                isCritical
                  ? "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25"
                  : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>{protocol.badgeBn}</span>
            </span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {protocol.category}
            </span>
          </div>

          <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded-md bg-muted">
            {protocol.id}
          </span>
        </div>

        {/* H2 Title */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground font-heading leading-tight">
            {protocol.titleBn}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-0.5">
            {protocol.titleEn}
          </p>
        </div>

        {/* Voice Query Bar */}
        <div className="flex items-center gap-2 text-xs font-medium text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/15">
          <QuestionIcon className="h-3.5 w-3.5 shrink-0" />
          <span>ভয়েস ও সার্চ কুয়েরি: &ldquo;{protocol.voiceSearchQueryBn}&rdquo;</span>
        </div>
      </header>

      {/* 2. Direct Answer Capsule (BLUF - Bottom Line Up Front for AEO & GEO) */}
      <section
        aria-label="সরাসরি দ্রুত উত্তর"
        className="rounded-2xl border-l-4 border-l-primary border border-primary/20 bg-primary/5 p-4 sm:p-5 space-y-2"
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            তাৎক্ষণিক সংক্ষিপ্ত সিদ্ধান্ত (BLUF)
          </span>
        </div>
        <p className="text-xs sm:text-sm text-foreground font-medium leading-relaxed">
          {protocol.blufAnswerBn}
        </p>
      </section>

      {/* 3. Step-by-Step Immediate Life-Saving Action Protocol */}
      <section className="space-y-3">
        <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2 font-heading">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>ধাপ অনুযায়ী জীবনরক্ষাকারী পদক্ষেপ (Step-by-Step First Aid)</span>
        </h3>

        <div className="space-y-2.5">
          {protocol.immediateActions.map((step) => (
            <div
              key={step.stepNumber}
              className="flex items-start gap-3 p-3 sm:p-3.5 rounded-xl bg-muted/40 border border-border/60 hover:bg-muted/70 transition-colors"
            >
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  step.isCritical ? "bg-rose-600" : "bg-emerald-600"
                }`}
              >
                {step.stepNumber}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-foreground">
                    {step.titleBn}
                  </h4>
                  {step.isCritical && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm bg-rose-500/15 text-rose-700 dark:text-rose-400">
                      জরুরি
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.descriptionBn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Prohibited Actions (What NOT to Do / Forbidden Myths) */}
      <section className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs sm:text-sm">
          <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
          <span>ভুলেও যা করবেন না (বিপজ্জনক কুসংস্কার ও ভুল ধারণা)</span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-foreground">
          {protocol.prohibitedActions.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-rose-600 font-bold shrink-0 mt-0.5">✕</span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Red-Flag Emergency Indicators */}
      <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 font-bold text-xs sm:text-sm">
          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>রেড-ফ্ল্যাগ অ্যালার্মিং লক্ষণ (অবিলম্বে আইসিইউ ও জরুরি হাসপাতালে স্থানান্তর)</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-foreground">
          {protocol.redFlagSymptoms.map((rf, index) => (
            <li key={index} className="flex items-start gap-2 p-2 rounded-lg bg-background/60 border border-amber-500/20">
              <span className="text-amber-600 font-bold shrink-0 mt-0.5">!</span>
              <span className="leading-snug">{rf}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Local Feni Sadar Facility & 1-Tap Hotline */}
      <footer className="rounded-2xl border border-border/80 bg-muted/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground">
            <Building2 className="h-4 w-4 text-primary shrink-0" />
            <span>{protocol.localFacilityGuidance.facilityNameBn}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {protocol.localFacilityGuidance.addressBn} • {protocol.localFacilityGuidance.servicesBn}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShareProtocol}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground text-xs font-bold transition-all shadow-2xs active:scale-95 cursor-pointer"
            title="ফার্স্ট এইড প্রটোকল হোয়াটসঅ্যাপ বা সোশ্যাল মিডিয়ায় শেয়ার করুন"
          >
            <Share2 className="h-3.5 w-3.5 text-primary" />
            <span>শেয়ার</span>
          </button>

          <a
            href={`tel:${protocol.localFacilityGuidance.hotline.replace(/[^0-9]/g, "")}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
            aria-label={`${protocol.localFacilityGuidance.facilityNameBn} এর হটলাইনে কল করুন`}
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>জরুরি কল: {protocol.localFacilityGuidance.hotline}</span>
          </a>
        </div>
      </footer>

      {/* 7. FAQs for this protocol */}
      {protocol.faqs.length > 0 && (
        <section className="pt-2 border-t border-border/60 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
            <HelpCircle className="h-3.5 w-3.5 text-primary" />
            <span>সচরাচর জিজ্ঞাসা (FAQs)</span>
          </div>
          <div className="space-y-2">
            {protocol.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-border/60 bg-muted/30 p-3 sm:p-3.5 text-xs transition-colors open:bg-muted/60"
              >
                <summary className="cursor-pointer font-bold text-foreground list-none flex items-center justify-between">
                  <span>{faq.qBn}</span>
                  <span className="text-muted-foreground group-open:rotate-180 transition-transform text-sm">
                    ▼
                  </span>
                </summary>
                <p className="mt-2 text-muted-foreground leading-relaxed pt-2 border-t border-border/40">
                  {faq.aBn}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
