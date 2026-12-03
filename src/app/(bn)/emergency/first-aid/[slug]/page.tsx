import { notFound } from "next/navigation";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import {
  getProtocolBySlug,
  getAllProtocolSlugs,
  getRelatedProtocols,
} from "@/data/firstAidData";
import { getProtocolMetadata, generateProtocolJsonLd } from "./protocolSeo";
import { ProtocolShareButton } from "./components/ProtocolShareButton";
import { RelatedProtocolsSection } from "./components/RelatedProtocolsSection";
import { FirstAidDoctorReviewerCard } from "../components/FirstAidDoctorReviewerCard";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import {
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Building2,
  PhoneCall,
  HeartPulse,
} from "lucide-react";

// Pure static SSG: all first-aid protocols pre-rendered at build time
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getAllProtocolSlugs();
  return slugs.map((slug) => ({ slug }));
}

interface ProtocolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProtocolPageProps) {
  const { slug } = await params;
  const protocol = getProtocolBySlug(slug);
  if (!protocol) notFound();

  return getProtocolMetadata(protocol);
}

export default async function ProtocolDetailPage({ params }: ProtocolPageProps) {
  const { slug } = await params;
  const protocol = getProtocolBySlug(slug);

  if (!protocol) {
    notFound();
  }

  const jsonLdData = generateProtocolJsonLd(protocol);
  const relatedProtocols = getRelatedProtocols(protocol.slug, protocol.category, 3);
  const isCritical = protocol.severityLevel === "critical";

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      <JsonLd data={jsonLdData} />

      {/* Top Breadcrumb Navigation */}
      <div className="border-b border-border/40 bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <nav
            aria-label="ব্রেডক্রাম্ব নেভিগেশন"
            className="flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap"
          >
            <Link prefetch={false} href="/" className="hover:text-foreground transition-colors">
              হোম
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />
            <Link prefetch={false} href="/emergency" className="hover:text-foreground transition-colors">
              জরুরি সেবা
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />
            <Link
              prefetch={false}
              href="/emergency/first-aid"
              className="hover:text-foreground transition-colors"
            >
              প্রাথমিক চিকিৎসা
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />
            <span className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">
              {protocol.titleBn}
            </span>
          </nav>
          <InlineLanguageLink
            href={`/en/emergency/first-aid/${protocol.slug}`}
            targetLocale="en"
          />
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
        {/* Back Button */}
        <div>
          <Link
            prefetch={false}
            href="/emergency/first-aid"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors bg-muted/60 hover:bg-muted px-3 py-1.5 rounded-xl border border-border/60"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>সকল জরুরি প্রটোকল তালিকায় ফিরে যান</span>
          </Link>
        </div>

        {/* 1. Header & Badges */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${isCritical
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
              আইডি: {protocol.id}
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground font-heading leading-tight tracking-tight">
              {protocol.titleBn}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-medium">
              {protocol.titleEn}
            </p>
          </div>

          {/* Voice & Search Query Callout */}
          <div className="flex items-center gap-2 text-xs font-medium text-primary bg-primary/5 px-3.5 py-2 rounded-xl border border-primary/20">
            <HelpCircle className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span>ভয়েস ও সার্চ কুয়েরি: &ldquo;{protocol.voiceSearchQueryBn}&rdquo;</span>
          </div>
        </header>

        {/* 2. Direct Answer Capsule (BLUF - Bottom Line Up Front for AEO & GEO) */}
        <section
          id="protocol-bluf"
          aria-label="তাৎক্ষণিক সংক্ষিপ্ত সিদ্ধান্ত"
          className="rounded-2xl border-l-4 border-l-primary border border-primary/20 bg-primary/5 p-4 sm:p-6 space-y-2.5 shadow-2xs"
        >
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary animate-pulse" />
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
              তাৎক্ষণিক সংক্ষিপ্ত ক্লিনিক্যাল সিদ্ধান্ত (BLUF Answer)
            </h2>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-foreground font-medium leading-relaxed">
            {protocol.blufAnswerBn}
          </p>
          <div className="pt-1 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">
              Emergency Protocol: <strong className="text-foreground">{protocol.titleEn}</strong>
            </span>
            <InlineLanguageLink
              href={`/en/emergency/first-aid/${protocol.slug}`}
              targetLocale="en"
              label="Read protocol in English"
            />
          </div>
        </section>

        {/* 3. Step-by-Step Immediate Life-Saving Action Protocol */}
        <section id="protocol-immediate-actions" className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2 font-heading">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>ধাপ অনুযায়ী জীবনরক্ষাকারী পদক্ষেপ (Step-by-Step First Aid)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              দুর্ঘটনার প্রথম গোল্ডেন আওয়ারে রোগীর জীবন বাঁচাতে ক্রম অনুযায়ী এই পদক্ষেপগুলো অনুসরণ করুন।
            </p>
          </div>

          <div className="space-y-3">
            {protocol.immediateActions.map((step) => (
              <div
                key={step.stepNumber}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-card border border-border/70 shadow-2xs hover:border-border transition-colors"
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs ${step.isCritical ? "bg-rose-600" : "bg-emerald-600"
                    }`}
                >
                  {step.stepNumber}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-foreground">
                      {step.titleBn}
                    </h3>
                    {step.isCritical && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm bg-rose-500/15 text-rose-700 dark:text-rose-400">
                        জরুরি / Critical
                      </span>
                    )}
                  </div>
                  {step.titleEn && (
                    <div className="text-[11px] font-semibold text-primary/90">
                      {step.titleEn}
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.descriptionBn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Prohibited Actions (What NOT to Do / Forbidden Myths) */}
        <section
          id="protocol-prohibited-actions"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 sm:p-6 space-y-3 shadow-2xs"
        >
          <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs sm:text-sm">
            <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
            <h2 className="font-heading">ভুলেও যা করবেন না (বিপজ্জনক কুসংস্কার ও ভুল ধারণা)</h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-foreground">
            {protocol.prohibitedActions.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="text-rose-600 font-bold shrink-0 mt-0.5">✕</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Red-Flag Emergency Indicators */}
        <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 sm:p-6 space-y-3 shadow-2xs">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 font-bold text-xs sm:text-sm">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <h2 className="font-heading">রেড-ফ্ল্যাগ অ্যালার্মিং লক্ষণ (অবিলম্বে আইসিইউ ও জরুরি হাসপাতালে স্থানান্তর)</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            নিচের যেকোনো একটি লক্ষণ দেখা দিলে কালবিলম্ব না করে রোগীকে সরাসরি হাসপাতালে নিয়ে যেতে হবে:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-foreground">
            {protocol.redFlagSymptoms.map((rf, index) => (
              <li
                key={index}
                className="flex items-start gap-2 p-2.5 rounded-xl bg-background/70 border border-amber-500/20"
              >
                <span className="text-amber-600 font-bold shrink-0 mt-0.5">!</span>
                <span className="leading-snug">{rf}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. Local Feni Sadar Referral & Hotline Call Box */}
        <section className="rounded-2xl border border-border/80 bg-muted/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
              <Building2 className="h-4 w-4 text-primary shrink-0" />
              <span>{protocol.localFacilityGuidance.facilityNameBn}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {protocol.localFacilityGuidance.addressBn} • {protocol.localFacilityGuidance.servicesBn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <ProtocolShareButton
              slug={protocol.slug}
              titleBn={protocol.titleBn}
              titleEn={protocol.titleEn}
              blufAnswerBn={protocol.blufAnswerBn}
              firstRedFlag={protocol.redFlagSymptoms[0]}
            />

            <a
              href={`tel:${protocol.localFacilityGuidance.hotline.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
              aria-label={`${protocol.localFacilityGuidance.facilityNameBn} এর হটলাইনে কল করুন`}
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>জরুরি কল: {protocol.localFacilityGuidance.hotline}</span>
            </a>
          </div>
        </section>

        {/* 7. Specific Protocol FAQs */}
        {protocol.faqs.length > 0 && (
          <section id="protocol-faqs" className="space-y-4 pt-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>সচরাচর জিজ্ঞাসা (FAQ)</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-foreground font-heading">
                {protocol.titleBn} সম্পর্কিত সাধারণ প্রশ্ন ও উত্তর
              </h2>
            </div>

            <div className="space-y-2.5">
              {protocol.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-border/70 bg-card p-4 text-xs sm:text-sm transition-colors open:bg-muted/30 shadow-2xs"
                >
                  <summary className="cursor-pointer font-bold text-foreground list-none flex items-center justify-between gap-2">
                    <span>{faq.qBn}</span>
                    <span className="text-muted-foreground group-open:rotate-180 transition-transform text-xs shrink-0">
                      ▼
                    </span>
                  </summary>
                  <div className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2.5 border-t border-border/50">
                    <p>{faq.aBn}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* 8. Medical Reviewer Attribution (Always Health Club Editorial Team) */}
        <FirstAidDoctorReviewerCard />

        {/* 9. Related Protocols Section */}
        <RelatedProtocolsSection protocols={relatedProtocols} />
      </main>
    </div>
  );
}

