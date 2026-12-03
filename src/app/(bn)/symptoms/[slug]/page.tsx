import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Stethoscope,
  ShieldAlert,
  PhoneCall,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Calendar,
  Building2,
  FileText,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ChevronDown,
  Activity,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { SITE_URL, formatBdPhoneE164, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import {
  getAllSymptomsAction,
  getSymptomBySlugAction,
} from "@/app/actions/symptomActions";
import { generateSingleSymptomJsonLd } from "../symptomSeo";
import { SymptomCompactCard } from "../components/SymptomCompactCard";
import { fitMetaDescription, fitMetaTitle } from "@/lib/seo/serpSnippetsHelper";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)
export const dynamicParams = false; // Unknown slugs get instant 404; saves ISR writes

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const symptoms = await getAllSymptomsAction();
  return symptoms.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const symptom = await getSymptomBySlugAction(slug);

  if (!symptom) {
    return {
      title: "উপসর্গ পাওয়া যায়নি | হেলথ ক্লাব",
    };
  }

  const cleanPop = symptom.popularQueryBn.replace(/\s*\([^)]*\)/g, "").trim();
  const candidates = [
    `${cleanPop} কোন ডাক্তার দেখাবেন | হেলথ ক্লাব`,
    `${cleanPop} কোন ডাক্তার দেখাবেন`,
    `${cleanPop} - কোন ডাক্তার দেখাবেন?`,
  ];
  const title = candidates.find((c) => c.length <= 60) || fitMetaTitle(`${cleanPop} কোন ডাক্তার দেখাবেন`, 60);

  const rawDesc = `${cleanPop} (${symptom.titleEn}): Causes, red flags & ${symptom.specialtyNameEn} specialist in Feni. টেস্টে ১০-৩০% ছাড়। হটলাইন: ০১৮৮৬৭৬৩৮৪৯।`;
  const description = fitMetaDescription(rawDesc, 140, 155);
  const canonicalUrl = `${SITE_URL}/symptoms/${symptom.slug}`;

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl: `${SITE_URL}/en/symptoms/${symptom.slug}`,
    }),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "article",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      symptom.popularQueryBn,
      symptom.titleBn,
      symptom.titleEn,
      `${symptom.titleEn} causes`,
      `${symptom.titleEn} which doctor to consult`,
      `${symptom.specialtyNameEn} in feni`,
      ...symptom.queryAliases,
      symptom.specialtyNameBn,
      `${symptom.popularQueryBn} কোন ডাক্তার দেখাবেন`,
      "ফেনী বিশেষজ্ঞ ডাক্তার চেম্বার",
      "Health Club symptom guide",
    ],
  };
}

export default async function SingleSymptomPage({ params }: PageProps) {
  const { slug } = await params;
  const symptom = await getSymptomBySlugAction(slug);

  if (!symptom) {
    notFound();
  }

  const [allSymptoms, contactSettings] = await Promise.all([
    getAllSymptomsAction(),
    getCachedContactSettings(),
  ]);
  const hotlineE164 = formatBdPhoneE164(contactSettings.hotline);
  const relatedSymptoms = allSymptoms
    .filter((s) => s.slug !== symptom.slug && s.bodyPartCategory === symptom.bodyPartCategory)
    .slice(0, 3);

  const jsonLdData = generateSingleSymptomJsonLd(symptom);

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ContentEngagementTracker
        contentType="symptom"
        slug={symptom.slug}
        title={symptom.titleBn}
        category={symptom.bodyPartBn}
      />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "হোম", labelEn: "Home", href: "/" },
                { label: "লক্ষণ নির্দেশিকা", labelEn: "Symptom Checker", href: "/symptoms" },
                { label: symptom.popularQueryBn, labelEn: symptom.titleEn },
              ]}
            />
            <InlineLanguageLink
              href={`/en/symptoms/${symptom.slug}`}
              targetLocale="en"
            />
          </div>

          {/* Article Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold px-2.5 py-0.5"
              >
                {symptom.bodyPartBn}
              </Badge>
              <Badge
                variant="outline"
                className="bg-muted/80 text-foreground border-border/80 text-xs font-medium px-2.5 py-0.5"
              >
                প্রচলিত জিজ্ঞাসা: {symptom.popularQueryBn}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {symptom.titleEn}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground font-heading">
              {symptom.titleBn}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
              {symptom.titleEn} — Causes, Red Flags &amp; {symptom.specialtyNameEn} Specialist
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              কোন বিশেষজ্ঞ ডাক্তার দেখাবেন, প্রাথমিক কী পদক্ষেপ নেবেন, কোন পরীক্ষাগুলো প্রয়োজন এবং কখন জরুরি হাসপাতালে যেতে হবে — জেনে নিন চিকিৎসাবিজ্ঞানের আলোকে।
            </p>
          </header>

          {/* BLUF Direct Answer Capsule (GEO Bottom Line Up Front) */}
          <section
            id="symptom-bluf-answer"
            aria-label="সরাসরি বিশেষজ্ঞ উত্তর"
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 p-5 sm:p-6 space-y-2 shadow-2xs"
          >
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
              <Sparkles className="h-4 w-4 shrink-0" />
              <h2 className="text-sm font-bold m-0 p-0">সরাসরি চিকিৎসকের সারসংক্ষেপ (Direct BLUF Answer):</h2>
            </div>
            <p className="text-sm sm:text-base font-medium text-foreground/90 leading-relaxed">
              {symptom.blufAnswerBn}
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-500/20">
              <span className="text-xs text-muted-foreground">
                Clinical Condition: <strong className="text-foreground">{symptom.titleEn}</strong> ({symptom.specialtyNameEn})
              </span>
              <InlineLanguageLink
                href={`/en/symptoms/${symptom.slug}`}
                targetLocale="en"
                label="Read English summary"
              />
            </div>
          </section>

          {/* Specialist Doctor Routing & Booking CTA Card */}
          <section
            aria-label="সুপারিশকৃত বিশেষজ্ঞ বিভাগ"
            className="rounded-2xl border border-primary/30 bg-primary/5 dark:bg-primary/10 p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
              <Stethoscope className="h-5 w-5 shrink-0" />
              <span>এই উপসর্গে কোন বিশেষজ্ঞ ডাক্তারের কাছে যাবেন?</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-background rounded-xl p-4 border border-border/70">
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground font-semibold">প্রধান পরামর্শকৃত বিশেষজ্ঞ:</div>
                <div className="text-base sm:text-lg font-bold text-foreground">
                  {symptom.specialtyNameBn}
                </div>
                <div className="text-xs text-muted-foreground">
                  Specialty: {symptom.specialtyNameEn}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  prefetch={false}
                  href={`/consultants/department/${symptom.specialtySlug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary/90 transition-all shadow-xs"
                >
                  <span>ডাক্তারদের চেম্বার ও সিরিয়াল</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${hotlineE164}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-muted/60 text-foreground font-bold text-xs sm:text-sm hover:bg-muted transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-primary" />
                  <span>হটলাইন</span>
                </a>
              </div>
            </div>

            {symptom.alternativeSpecialtySlug && symptom.alternativeSpecialtyNameBn && (
              <div className="text-xs text-muted-foreground flex items-center gap-1.5 pt-1">
                <span>বিকল্প বা সহযোগী বিশেষজ্ঞ:</span>
                <Link
                  prefetch={false}
                  href={`/consultants/department/${symptom.alternativeSpecialtySlug}`}
                  className="font-bold text-primary hover:underline"
                >
                  {symptom.alternativeSpecialtyNameBn} →
                </Link>
              </div>
            )}
          </section>

          {/* Causes & Immediate Actions Grid */}
          <section id="symptom-causes-actions" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Potential Causes */}
            <div className="rounded-2xl border border-border/70 bg-card p-5 space-y-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary shrink-0" />
                <span>সম্ভাব্য প্রাথমিক কারণসমূহ</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                {symptom.possibleCausesBn.map((cause, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="leading-relaxed">{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* First-Aid / Initial Actions */}
            <div className="rounded-2xl border border-border/70 bg-card p-5 space-y-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>প্রাথমিক করণীয় ও সতর্কতা</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                {symptom.initialActionsBn.map((action, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span className="leading-relaxed">{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Dedicated Pillar Blog Guide Banner if Available */}
          {symptom.guideSlug && (
            <section className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 via-background to-emerald-500/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>পূর্ণাঙ্গ ক্লিনিক্যাল সমাধান গাইড প্রস্তুত আছে</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  এই উপসর্গের বিস্তারিত কারণ, ঘরোয়া প্রতিকার ও বিশেষজ্ঞ চিকিৎসা নির্দেশিকা পড়ুন
                </h3>
              </div>
              <Link
                prefetch={false}
                href={`/blog/${symptom.guideSlug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs sm:text-sm hover:bg-emerald-700 transition-colors shrink-0 shadow-xs"
              >
                <span>উপসর্গ সমাধান গাইড পড়ুন</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
          )}

          {/* Emergency Red-Flags Warning Banner */}
          <section
            id="symptom-red-flags"
            aria-label="জরুরি রেড-ফ্ল্যাগ সংকেত"
            className="rounded-2xl border border-rose-500/30 bg-rose-500/10 dark:bg-rose-950/30 p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-sm sm:text-base">
              <ShieldAlert className="h-5 w-5 shrink-0 animate-pulse" />
              <span>জরুরি সতর্কতা (Red-Flag Symptoms — অবিলম্বে হাসপাতালে যান)</span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-foreground/90 font-medium">
              {symptom.redFlagsBn.map((flag, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{flag}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-rose-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="font-semibold text-rose-800 dark:text-rose-300">
                {symptom.emergencyActionTextBn}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="tel:999"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 transition-colors"
                >
                  <PhoneCall className="h-3 w-3" />
                  <span>জরুরি ৯৯৯</span>
                </a>
                <Link
                  prefetch={false}
                  href="/emergency/ambulances"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-background text-rose-700 dark:text-rose-300 font-bold text-xs hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                >
                  <span>অ্যাম্বুলেন্স সার্ভিস</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Diagnostic Tests Table (Strictly 10-30% Percentage Discount Text) */}
          {symptom.relatedTests && symptom.relatedTests.length > 0 && (
            <section aria-label="প্রয়োজনীয় ডায়াগনস্টিক টেস্ট ও মেম্বার সুবিধা" className="space-y-3">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary shrink-0" />
                  <span>এই উপসর্গে ডাক্তাররা সাধারণত যেসকল টেস্ট দেন</span>
                </h3>
                <p className="text-xs text-muted-foreground">
                  ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব মেম্বারদের জন্য নির্ধারিত সাশ্রয়ী সুবিধা:
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-border/80 shadow-2xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-muted text-muted-foreground font-semibold border-b border-border/70">
                    <tr>
                      <th scope="col" className="p-3 sm:p-4">পরীক্ষার নাম (Test Name)</th>
                      <th scope="col" className="p-3 sm:p-4">পরীক্ষার উদ্দেশ্য</th>
                      <th scope="col" className="p-3 sm:p-4 whitespace-nowrap">সাধারণ বাজার মূল্য</th>
                      <th scope="col" className="p-3 sm:p-4 whitespace-nowrap">হেলথ ক্লাব সুবিধা</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {symptom.relatedTests.map((test, idx) => (
                      <tr key={idx} className="hover:bg-muted/30 transition-colors">
                        <td className="p-3 sm:p-4 font-bold text-foreground">
                          <div>{test.testNameBn}</div>
                          <div className="text-[11px] text-muted-foreground font-normal">
                            {test.testNameEn}
                          </div>
                        </td>
                        <td className="p-3 sm:p-4 text-xs text-muted-foreground">
                          {test.purposeBn}
                        </td>
                        <td className="p-3 sm:p-4 whitespace-nowrap font-medium text-foreground/80">
                          {test.regularPriceRangeBn}
                        </td>
                        <td className="p-3 sm:p-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                            {test.memberDiscountBn || "১০-৩০% মেম্বার ছাড়"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Conversational FAQs Accordion */}
          {symptom.faqs && symptom.faqs.length > 0 && (
            <section aria-label="উপসর্গ সম্পর্কিত সাধারণ প্রশ্নোত্তর" className="space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-primary shrink-0" />
                <span>প্রায়শই জিজ্ঞাসিত প্রশ্ন ও উত্তর (FAQs)</span>
              </h3>

              <div className="space-y-3">
                {symptom.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-2xl border border-border/70 bg-card p-4 transition-all open:border-primary/40 open:shadow-2xs"
                  >
                    <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-xs sm:text-sm text-foreground hover:text-primary transition-colors">
                      <span>{faq.qBn}</span>
                      <ChevronDown className="h-4 w-4 text-muted-foreground group-open:rotate-180 transition-transform shrink-0 ml-2" />
                    </summary>
                    <div className="pt-3 mt-2 border-t border-border/50 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      <p>{faq.aBn}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Partner Facility & Geographic Scope Notice (Feni Sadar Only) */}
          <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
              <Building2 className="h-4 w-4" />
              <span>চুক্তিভুক্ত পার্টনার ডায়াগনস্টিক সুবিধা ও ভৌগোলিক পরিধি (ফেনী সদর)</span>
            </div>
            <p className="text-xs text-foreground/80 leading-relaxed font-medium">
              হেলথ ক্লাব বর্তমানে শুধুমাত্র <strong>ফেনী সদর</strong> এলাকায় অনুমোদিত বেসরকারি হাসপাতাল ও ডায়াগনস্টিক সেন্টারের সাথে সরাসরি চুক্তি পরিচালনা করছে। দাগনভূঞা, ছাগলনাইয়া বা অন্যান্য উপজেলায় চুক্তিভুক্ত পার্টনার নেই; তবে ফেনী সদরের পার্টনার সেন্টারে আসলে সকল সদস্য নিশ্চিত <strong>১০-৩০% ছাড়</strong> সুবিধা পাবেন।
            </p>
            <Link
              prefetch={false}
              href="/partner-hospitals"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <span>ফেনী সদরের পার্টনার প্রতিষ্ঠানের তালিকা দেখুন</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </section>

          {/* Related Symptoms in Category */}
          {relatedSymptoms.length > 0 && (
            <section aria-label="সম্পর্কিত অন্যান্য শারীরিক উপসর্গ" className="space-y-4 pt-4 border-t border-border/60">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  সম্পর্কিত অন্যান্য শারীরিক লক্ষণ
                </h3>
                <Link
                  prefetch={false}
                  href="/symptoms"
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                  <span>সব লক্ষণ দেখুন</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedSymptoms.map((rel) => (
                  <SymptomCompactCard key={rel.id} symptom={rel} />
                ))}
              </div>
            </section>
          )}

          {/* High-Viewability Sponsored Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          {/* Medical Review Attribution (Strictly Health Club Editorial Team) */}
          <section className="rounded-2xl border border-border/70 bg-muted/30 p-5 space-y-2.5 text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2.5 font-bold text-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>মেডিকেল তথ্য পর্যালোচনা করেছেন: হেলথ ক্লাব এডিটোরিয়াল টিম</span>
              </div>
              <div className="text-[11px] font-normal flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>অক্টোবর ২০২৬</span>
              </div>
            </div>
            <p className="leading-relaxed">
              এই ক্লিনিক্যাল নির্দেশিকাটি বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (BMDC) এবং বিশ্ব স্বাস্থ্য সংস্থা (WHO)-এর প্রমাণভিত্তিক প্রোটোকলের আলোকে প্রস্তুত করা হয়েছে। এটি সরাসরি চিকিৎসা বা জরুরি সেবার বিকল্প নয়; গুরুতর উপসর্গ দেখা দিলে নিকটস্থ হাসপাতালে যান।
            </p>
            <div className="pt-1">
              <Link prefetch={false} href="/editorial-policy" className="font-bold text-primary hover:underline">
                আমাদের সম্পাদকীয় ও তথ্য যাচাই নীতি জানুন →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

