import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  Sparkles,
  ShieldCheck,
  Building2,
  HelpCircle,
  ArrowRight,
  CreditCard,
  FileText,
  BadgePercent,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import DiagnosticCostCalculator from "@/components/tools/DiagnosticCostCalculator";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import {
  generateTestCalculatorJsonLd,
  TEST_CALCULATOR_FAQS,
} from "./testCalculatorSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "টেস্ট খরচ ক্যালকুলেটর | Diagnostic Test Calculator Feni",
  description:
    "ডায়াগনস্টিক টেস্ট ক্যালকুলেটর (Diagnostic Test Cost Calculator): রক্ত পরীক্ষা, আল্ট্রাসাউন্ড ও এমআরআই টেস্টের সম্ভাব্য খরচ ও ১০-৩০% মেম্বার সাশ্রয় হিসাব করুন।",
  alternates: buildCanonicalAlternates(`${SITE_URL}/tools/test-calculator`, {
    bnUrl: `${SITE_URL}/tools/test-calculator`,
    enUrl: `${SITE_URL}/en/tools/test-calculator`,
  }),
  openGraph: {
    title: "টেস্ট খরচ ক্যালকুলেটর | Diagnostic Test Calculator Feni",
    description:
      "ডায়াগনস্টিক টেস্ট ক্যালকুলেটর (Diagnostic Test Cost Calculator): রক্ত পরীক্ষা, আল্ট্রাসাউন্ড ও এমআরআই টেস্টের সম্ভাব্য খরচ ও ১০-৩০% মেম্বার সাশ্রয় হিসাব করুন।",
    url: `${SITE_URL}/tools/test-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "টেস্ট খরচ ক্যালকুলেটর | Diagnostic Test Calculator Feni",
    description:
      "ডায়াগনস্টিক টেস্ট ক্যালকুলেটর (Diagnostic Test Cost Calculator): রক্ত পরীক্ষা, আল্ট্রাসাউন্ড ও এমআরআই টেস্টের সম্ভাব্য খরচ ও ১০-৩০% মেম্বার সাশ্রয় হিসাব করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "diagnostic test cost calculator",
    "ডায়াগনস্টিক টেস্ট ক্যালকুলেটর",
    "রক্ত পরীক্ষার খরচ",
    "সিবিসি টেস্ট খরচ",
    "মেম্বার সেভিংস ক্যালকুলেটর",
    "Health Club test savings calculator",
    "Feni lab test discount calculator",
    "ল্যাব টেস্ট খরচ ফেনী",
    "আল্ট্রাসনোগ্রাম খরচ ক্যালকুলেটর",
    "এমআরআই টেস্ট খরচ",
    "ফুল বডি চেকআপ খরচ",
  ],
};

export default function TestCalculatorPage() {
  const jsonLdData = generateTestCalculatorJsonLd();

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-background py-8 sm:py-12 w-full max-w-full overflow-x-clip">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12 w-full min-w-0 max-w-full">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "হোম", href: "/" },
                { label: "হেলথ টুলস", href: "/health-tools" },
                { label: "ডায়াগনস্টিক টেস্ট খরচ ও সাশ্রয় ক্যালকুলেটর" },
              ]}
            />
            <InlineLanguageLink href="/en/tools/test-calculator" targetLocale="en" />
          </div>

          {/* Hero Section */}
          <section className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                <Calculator className="h-3.5 w-3.5" />
                <span>ইন্টারেক্টিভ ডায়াগনস্টিক ক্যালকুলেটর</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground font-heading break-words">
                ডায়াগনস্টিক টেস্ট খরচ ও সেভিংস ক্যালকুলেটর{" "}
                <span className="block text-xl sm:text-2xl lg:text-3xl text-primary font-bold mt-1">
                  (Diagnostic Test Cost Calculator in Feni)
                </span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                আপনার প্রেসক্রিপশনের টেস্টগুলো নির্বাচন করে ফেনী সদরের নির্ভরযোগ্য প্যাথলজি ও রেডিওলজি ল্যাবসমূহের নিয়মিত বাজারদর এবং হেলথ ক্লাব মেম্বার কার্ডের ১০% থেকে ৩০% নিশ্চিত সাশ্রয় এক ক্লিকে হিসাব করুন।
              </p>
            </div>

            {/* Direct Answer Capsule (BLUF - Bottom Line Up Front for AI / GEO) */}
            <div
              id="test-calculator-bluf"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>সরাসরি উত্তর (BLUF — Bottom Line Up Front):</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-foreground/90 leading-relaxed">
                হেলথ ক্লাব ডায়াগনস্টিক টেস্ট ও মেম্বার সেভিংস ক্যালকুলেটর ব্যবহার করে রোগীরা ফেনী সদরের নির্ভরযোগ্য ডায়াগনস্টিক সেন্টারগুলোর নিয়মিত বাজারদরের বিপরীতে হেলথ ক্লাব ডিজিটাল মেম্বার কার্ডের ১০% থেকে ৩০% নিশ্চিত ছাড় ও সম্ভাব্য বার্ষিক পারিবারিক সাশ্রয় হিসাব করতে পারেন। রক্ত পরীক্ষা, কিডনি ও লিভার প্যানেল, ইউএসজি বা এমআরআই-এর মতো সাধারণ চেকআপে প্রতি পরিবার বছরে ২,৫০০ থেকে ৮,০০০+ টাকা পর্যন্ত সাশ্রয় করতে পারে।
              </p>
            </div>
          </section>

          {/* Calculator Interactive Client Component */}
          <section id="interactive-calculator" aria-label="ডায়াগনস্টিক ক্যালকুলেটর">
            <DiagnosticCostCalculator />
          </section>

          {/* How to Claim Discount Steps */}
          <section className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="space-y-1 text-center sm:text-left">
              <h2 className="font-heading font-bold text-lg sm:text-2xl text-foreground">
                কীভাবে পার্টনার ল্যাবে মেম্বার ছাড় পাবেন?
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                কোনো জটিলতা ছাড়াই মাত্র ৪টি সহজ ধাপে নিশ্চিত ছাড় উপভোগ করুন
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-muted/50 border border-border/60 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary font-mono font-bold flex items-center justify-center text-sm">
                  ১
                </div>
                <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-primary" />
                  <span>প্রেসক্রিপশন নিন</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ডাক্তারের পরামর্শ অনুযায়ী টেস্টের তালিকা নিশ্চিত করুন এবং ক্যালকুলেটরে সিলেক্ট করুন।
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/50 border border-border/60 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary font-mono font-bold flex items-center justify-center text-sm">
                  ২
                </div>
                <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-primary" />
                  <span>মেম্বার কার্ড সক্রিয় করুন</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  মাত্র ৫০০ টাকায় এক বছরের ফ্যামিলি মেম্বারশিপ গ্রহণ করে ডিজিটাল হেলথ কার্ড পান।
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/50 border border-border/60 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary font-mono font-bold flex items-center justify-center text-sm">
                  ৩
                </div>
                <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span>পার্টনার ল্যাবে কার্ড দেখান</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ফেনী সদরের অনুমোদিত পার্টনার ল্যাবের বিলিং কাউন্টারে মেম্বার কার্ড প্রদর্শন করুন।
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/50 border border-border/60 space-y-2">
                <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary font-mono font-bold flex items-center justify-center text-sm">
                  ৪
                </div>
                <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                  <BadgePercent className="h-4 w-4 text-primary" />
                  <span>১০-৩০% ছাড় পান</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ইনভয়েসে সরাসরি ১০% থেকে ৩০% নগদ মেম্বার ছাড় সমন্বয়ে বিল পরিশোধ করুন।
                </p>
              </div>
            </div>
          </section>

          {/* Verified Partner Facilities & Geographic Scope Notice */}
          <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/5 via-emerald-500/5 to-transparent border border-primary/20 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <h2 className="font-heading font-bold text-base sm:text-lg text-foreground">
                    ফেনী সদর পার্টনার ডায়াগনস্টিক ল্যাবসমূহ
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  হেলথ ক্লাব বর্তমানে কঠোরভাবে <strong className="text-foreground">ফেনী সদরের</strong> প্রতিষ্ঠিত ডায়াগনস্টিক সেন্টারগুলোর (লাইফ কেয়ার, ইম্পেরিয়াল নিউরোকেয়ার, নিরাময়, ফেনী ম্যাক্স, প্যাসিফিক হেলথ কেয়ার) সাথে চুক্তিবদ্ধ।
                </p>
              </div>
              <Link
                prefetch={false}
                href="/partner-hospitals"
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full sm:w-auto shrink-0 font-bold text-xs h-10 border-primary/30 text-primary hover:bg-primary/10 justify-center",
                })}
              >
                <span>পার্টনার ল্যাব তালিকা দেখুন</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </Link>
            </div>
          </section>

          {/* High-Viewability Sponsored Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          {/* Conversational FAQs */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h2 className="font-heading font-bold text-lg sm:text-2xl text-foreground">
                সাধারণ জিজ্ঞাসা (FAQs)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TEST_CALCULATOR_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-border/70 bg-card space-y-2 shadow-2xs"
                >
                  <h3 className="font-bold text-sm sm:text-base text-foreground">
                    {faq.qBn}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.aBn}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Membership CTA Banner */}
          <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-secondary via-slate-900 to-secondary text-white relative overflow-hidden shadow-lg">
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center sm:text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-accent font-bold text-xs">
                  সীমিত সময়ের বিশেষ সুযোগ
                </span>
                <h2 className="font-heading font-extrabold text-xl sm:text-3xl">
                  আজই হেলথ ক্লাব মেম্বারশিপ নিশ্চিত করুন
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                  মাত্র ৫০০ টাকায় ১ বছরের জন্য পরিবারের সকল সদস্যের ডাক্তার কনসাল্টেশন ও ডায়াগনস্টিক টেস্টে সর্বোচ্চ ৩০% পর্যন্ত নিশ্চিত সাশ্রয় নিন।
                </p>
              </div>

              <Link
                prefetch={false}
                href="/membership"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "w-full sm:w-auto shrink-0 font-extrabold h-12 px-6 text-sm bg-primary text-white hover:bg-primary/90 shadow-lg justify-center",
                })}
              >
                <span>মেম্বারশিপ নিন</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
