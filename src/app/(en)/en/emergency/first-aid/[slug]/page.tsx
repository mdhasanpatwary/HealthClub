import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  ArrowRight,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { FirstAidDoctorReviewerCard } from "@/app/(bn)/emergency/first-aid/components/FirstAidDoctorReviewerCard";
import { ProtocolShareButton } from "@/app/(bn)/emergency/first-aid/[slug]/components/ProtocolShareButton";
import {
  getAllProtocolSlugs,
  getProtocolBySlug,
  getRelatedProtocols,
} from "@/data/firstAidData";
import {
  getEnFirstAidProtocolMetadata,
  generateEnFirstAidProtocolJsonLd,
} from "@/lib/seo/enFirstAidSeo";
import { translateBengaliProfileTextToEn } from "@/lib/seo/bilingualProfileHelper";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

interface EnProtocolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProtocolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EnProtocolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const protocol = getProtocolBySlug(slug);
  if (!protocol) notFound();
  return getEnFirstAidProtocolMetadata(protocol);
}

export default async function EnglishFirstAidProtocolPage({
  params,
}: EnProtocolPageProps) {
  const { slug } = await params;
  const protocol = getProtocolBySlug(slug);
  if (!protocol) notFound();

  const related = getRelatedProtocols(protocol.slug, protocol.category, 3);
  const enFaqs = protocol.faqs.filter((f) => f.qEn && f.aEn);
  const prohibitedEn = protocol.prohibitedActionsEn || protocol.prohibitedActions;
  const redFlagsEn = protocol.redFlagSymptomsEn || protocol.redFlagSymptoms;
  const jsonLd = generateEnFirstAidProtocolJsonLd(protocol);
  const isCritical = protocol.severityLevel === "critical";
  const facilityNameEn =
    translateBengaliProfileTextToEn(protocol.localFacilityGuidance.facilityNameBn) ||
    "250-Bed Feni General Hospital";

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      <JsonLd data={jsonLd} />

      {/* Top Breadcrumb Navigation (matches BN layout) */}
      <div className="border-b border-border/40 bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <nav
            aria-label="Breadcrumb navigation"
            className="flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap"
          >
            <Link prefetch={false} href="/en" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />
            <Link prefetch={false} href="/en/emergency" className="hover:text-foreground transition-colors">
              Emergency
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />
            <Link
              prefetch={false}
              href="/en/emergency/first-aid"
              className="hover:text-foreground transition-colors"
            >
              First Aid
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />
            <span className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">
              {protocol.titleEn}
            </span>
          </nav>
          <InlineLanguageLink
            href={`/emergency/first-aid/${protocol.slug}`}
            targetLocale="bn"
          />
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
        {/* Back Button */}
        <div>
          <Link
            prefetch={false}
            href="/en/emergency/first-aid"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors bg-muted/60 hover:bg-muted px-3 py-1.5 rounded-xl border border-border/60"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to all emergency protocols</span>
          </Link>
        </div>

        {/* 1. Header & Badges */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs uppercase ${
                  isCritical
                    ? "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25"
                    : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25"
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>{protocol.severityLevel} emergency</span>
              </span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {protocol.category}
              </span>
            </div>

            <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded-md bg-muted">
              ID: {protocol.id}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground font-heading leading-tight tracking-tight">
            {protocol.titleEn}
          </h1>
        </header>

        {/* 2. Direct Answer Capsule (BLUF) */}
        <section
          id="en-protocol-bluf"
          aria-label="Immediate Clinical Decision"
          className="rounded-2xl border-l-4 border-l-primary border border-primary/20 bg-primary/5 p-4 sm:p-6 space-y-2.5 shadow-2xs"
        >
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary animate-pulse" />
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
              Immediate Clinical Decision (BLUF Answer)
            </h2>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-foreground font-medium leading-relaxed">
            {protocol.blufAnswerEn}
          </p>
        </section>

        {/* 3. Step-by-Step Immediate Life-Saving Action Protocol */}
        <section id="en-protocol-steps" className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2 font-heading">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <span>Step-by-Step Life-Saving Actions (What To Do)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              Follow these steps in order during the golden hour to stabilize the patient safely.
            </p>
          </div>

          <div className="space-y-3">
            {protocol.immediateActions.map((step) => (
              <div
                key={step.stepNumber}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-card border border-border/70 shadow-2xs hover:border-border transition-colors"
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs ${
                    step.isCritical ? "bg-rose-600" : "bg-emerald-600"
                  }`}
                >
                  {step.stepNumber}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-foreground">
                      {step.titleEn || step.titleBn}
                    </h3>
                    {step.isCritical && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm bg-rose-500/15 text-rose-700 dark:text-rose-400">
                        Critical
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.descriptionEn || step.descriptionBn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Prohibited Actions (What NOT to Do) */}
        <section
          id="protocol-prohibited-actions"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 sm:p-6 space-y-3 shadow-2xs"
        >
          <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs sm:text-sm">
            <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
            <h2 className="font-heading">Strictly Prohibited Actions (Dangerous Myths to Avoid)</h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-foreground">
            {prohibitedEn.map((item, index) => (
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
            <h2 className="font-heading">Danger Red-Flag Symptoms (Rush to ER Immediately)</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            If any of the following symptoms appear, transfer the patient to the emergency room immediately:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-foreground">
            {redFlagsEn.map((rf, index) => (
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
              <span>{facilityNameEn}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Feni Sadar, Bangladesh • Emergency Hotline: {protocol.localFacilityGuidance.hotline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <ProtocolShareButton
              slug={protocol.slug}
              titleBn={protocol.titleEn}
              titleEn={protocol.titleEn}
              blufAnswerBn={protocol.blufAnswerEn || protocol.blufAnswerBn}
              firstRedFlag={redFlagsEn[0]}
            />

            <a
              href={`tel:${protocol.localFacilityGuidance.hotline.replace(/[^0-9+]/g, "") || "999"}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
              aria-label={`Call ${facilityNameEn} hotline`}
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>Emergency Call: {protocol.localFacilityGuidance.hotline}</span>
            </a>
          </div>
        </section>

        {/* 7. Specific Protocol FAQs */}
        {enFaqs.length > 0 && (
          <section id="en-faq-section" className="space-y-4 pt-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Frequently Asked Questions (FAQ)</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-foreground font-heading">
                Clinical Questions &amp; Answers: {protocol.titleEn}
              </h2>
            </div>

            <div className="space-y-2.5">
              {enFaqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-border/70 bg-card p-4 text-xs sm:text-sm transition-colors open:bg-muted/30 shadow-2xs"
                >
                  <summary className="cursor-pointer font-bold text-foreground list-none flex items-center justify-between gap-2">
                    <span>{faq.qEn}</span>
                    <span className="text-muted-foreground group-open:rotate-180 transition-transform text-xs shrink-0">
                      ▼
                    </span>
                  </summary>
                  <div className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2.5 border-t border-border/50">
                    <p>{faq.aEn}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* 8. Medical Reviewer Attribution */}
        <FirstAidDoctorReviewerCard locale="en" />

        {/* 9. Related Protocols Section */}
        {related.length > 0 && (
          <section className="space-y-4 pt-2">
            <h2 className="text-base sm:text-lg font-bold text-foreground font-heading">
              Related Emergency First-Aid Protocols
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/en/emergency/first-aid/${item.slug}`}
                  prefetch={false}
                  className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-4 flex flex-col justify-between gap-3 transition-all shadow-2xs"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.titleEn}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {item.blufAnswerEn}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                    <span>Read Protocol</span>
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
