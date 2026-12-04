import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Stethoscope,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  ArrowRight,
  PhoneCall,
  Building2,
  CheckCircle,
  Calendar,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getAllSymptomsAction } from "@/app/actions/symptomActions";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  SYMPTOM_BODY_PART_LABELS_EN,
  EN_SYMPTOMS_HUB_FAQS,
  buildEnSymptomsHubJsonLd,
  toEnSymptomCardItem,
} from "@/lib/seo/enSymptomSeo";
import type { SymptomItem } from "@/data/symptoms/types";
import { EnSymptomsDirectory } from "./components/EnSymptomsDirectory";

export const dynamic = "force-static";
export const revalidate = false;

const enHubUrl = `${SITE_URL}/en/symptoms`;
const bnHubUrl = `${SITE_URL}/symptoms`;

export const metadata: Metadata = {
  title: "Symptom Checker & Specialist Doctor Guide | Health Club",
  description:
    "Explore 100 clinical symptoms in Bangladesh & Feni: possible causes, emergency red flags, diagnostic tests & which specialist doctor to consult.",
  alternates: buildCanonicalAlternates(enHubUrl, { bnUrl: bnHubUrl, enUrl: enHubUrl }),
  openGraph: {
    title: "Clinical Symptom Checker & Specialist Triage | Health Club Feni",
    description:
      "Check 100 common symptoms with causes, red-flag emergency warning signs, recommended specialists in Feni, and 10-30% diagnostic discounts.",
    url: enHubUrl,
    siteName: "Health Club Feni",
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Symptom Checker & Specialist Triage Guide | Health Club",
    description:
      "100 symptoms mapped to specialist doctors, red-flag alerts, and diagnostic lab tests in Feni, Bangladesh.",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "symptom checker bangladesh",
    "which doctor to consult for chest pain feni",
    "symptom to specialist guide feni",
    "medical emergency red flags bangladesh",
    "Health Club symptom guide",
  ],
};

export default async function EnglishSymptomsHubPage() {
  const symptoms = await getAllSymptomsAction();
  const jsonLd = buildEnSymptomsHubJsonLd(symptoms);
  const enSymptomCards = symptoms.map(toEnSymptomCardItem);
  const lastUpdatedEn = new Date().toISOString().slice(0, 10);

  const countByCat = new Map<SymptomItem["bodyPartCategory"], number>();
  for (const s of symptoms) {
    countByCat.set(s.bodyPartCategory, (countByCat.get(s.bodyPartCategory) || 0) + 1);
  }

  const categories = (
    Object.keys(SYMPTOM_BODY_PART_LABELS_EN) as SymptomItem["bodyPartCategory"][]
  )
    .filter((cat) => (countByCat.get(cat) ?? 0) > 0)
    .map((cat) => ({
      id: cat,
      labelEn: SYMPTOM_BODY_PART_LABELS_EN[cat],
    }));

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Symptom Checker & Specialist Triage" },
              ]}
            />
            <InlineLanguageLink href="/symptoms" targetLocale="bn" />
          </div>

          {/* Hero Section with BLUF Answer Capsule (matches BN layout) */}
          <section className="space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                <Stethoscope className="h-3.5 w-3.5" />
                <span>Clinical Symptom-to-Specialist Navigator</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground font-heading">
                Clinical Symptom Checker &amp; Specialist Doctor Guide
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                Find out which specialist doctor to consult for any symptom, when home care is safe, and when to rush to an emergency hospital without delay—covering {symptoms.length} clinical symptoms.
              </p>
            </div>

            {/* Direct Answer Capsule (BLUF) */}
            <div
              id="overview"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Direct Answer (BLUF — Bottom Line Up Front):</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-foreground/90 leading-relaxed">
                Consulting the right medical specialist saves critical time and unnecessary tests: see a Cardiologist for chest pressure, a General Surgeon for severe right lower abdominal pain, an Orthopedic Spine Specialist for radiating back pain, and a Nephrologist for painful urination or kidney flank pain. For sudden breathlessness, stroke signs, or seizures, seek emergency hospital care immediately (999 or Feni General Hospital ER: 0331-74011).
              </p>
            </div>

            {/* Emergency Red-Flag Banner */}
            <div
              id="emergency-red-flags-summary"
              className="rounded-2xl border border-rose-500/30 bg-rose-500/10 dark:bg-rose-950/40 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldAlert className="h-5 w-5 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold text-rose-700 dark:text-rose-300">
                    Immediate Emergency Warning
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                    Do not wait at home for crushing chest pain, severe breathing difficulty, persistent vomiting of blood, childhood febrile seizures, or sudden facial drooping.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
                <a
                  href="tel:999"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs sm:text-sm hover:bg-rose-700 transition-colors shadow-xs"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>National 999</span>
                </a>
                <Link
                  prefetch={false}
                  href="/en/emergency/ambulances"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-background text-rose-700 dark:text-rose-300 font-bold text-xs sm:text-sm hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                >
                  <span>Emergency Ambulance</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Interactive Search & Categorized Symptom Cards */}
          <section aria-label="Search symptoms and directory">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
                  Loading clinical symptoms directory...
                </div>
              }
            >
              <EnSymptomsDirectory
                symptoms={enSymptomCards}
                categories={categories}
                categoryLabels={SYMPTOM_BODY_PART_LABELS_EN}
              />
            </Suspense>
          </section>

          {/* Partner Facility & Geographic Scope Notice (matches BN layout) */}
          <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
              <Building2 className="h-5 w-5" />
              <span>Contracted Partner Diagnostic Benefits &amp; Geographic Scope (Feni Sadar)</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
              Health Club currently maintains contracted partner hospitals, clinics, and diagnostic centers strictly within <strong>Feni Sadar</strong>. There are no contracted partner facilities in Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, or Fulgazi; however, all members visiting contracted Feni Sadar partner centers receive a verified <strong>10-30% member discount</strong>.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                prefetch={false}
                href="/en/partner-hospitals"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
              >
                <span>View Partner Hospitals &amp; Diagnostic Centers in Feni Sadar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* High-Viewability Sponsored Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          {/* FAQs */}
          <section id="faq-section" className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EN_SYMPTOMS_HUB_FAQS.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-border/70 bg-card p-5 space-y-2">
                  <h3 className="font-heading text-sm font-bold text-foreground">
                    {faq.qEn}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {faq.aEn}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Medical E-E-A-T Reviewer Badge & Editorial Policy (matches BN layout) */}
          <section className="rounded-2xl border border-border/80 bg-muted/30 p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>Medical Review &amp; Clinical Reliability (Medical E-E-A-T Attribution)</span>
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                <span>Last Updated: {lastUpdatedEn}</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              All clinical triage information in this directory is prepared in accordance with Bangladesh Medical &amp; Dental Council (BMDC) guidelines and World Health Organization (WHO) clinical protocols, reviewed by the{" "}
              <strong className="text-foreground">Health Club Editorial Team</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
              <Link
                prefetch={false}
                href="/en/editorial-policy"
                className="font-bold text-primary hover:underline flex items-center gap-1"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Read our Editorial &amp; Fact-Checking Policy</span>
              </Link>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">
                Not a substitute for emergency medical care; visit a hospital immediately for severe symptoms.
              </span>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
