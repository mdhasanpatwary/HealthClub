import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { HealthReportExportButton } from "./components/HealthReportExportButton";
import { HealthToolsNavGrid } from "./components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "./components/HealthToolsTabNav";
import { Calculator, Stethoscope, ArrowRight, FlaskConical } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "ফ্রি স্বাস্থ্য ক্যালকুলেটর | Health Tools & Calculators",
  description: "স্বাস্থ্য ক্যালকুলেটর (Free Health Tools & Calculators): BMI, রক্তচাপ, ক্যালোরি, ডায়াবেটিস ও প্রেগন্যান্সি EDD হিসাবের নির্ভরযোগ্য ডিজিটাল টুলস।",
  alternates: buildCanonicalAlternates(`${SITE_URL}/health-tools`, {
    bnUrl: `${SITE_URL}/health-tools`,
    enUrl: `${SITE_URL}/en/health-tools`,
  }),
  openGraph: {
    title: "ফ্রি স্বাস্থ্য ক্যালকুলেটর | Health Tools & Calculators",
    description: "স্বাস্থ্য ক্যালকুলেটর (Free Health Tools & Calculators): BMI, রক্তচাপ, ক্যালোরি, ডায়াবেটিস ও প্রেগন্যান্সি EDD হিসাবের নির্ভরযোগ্য ডিজিটাল টুলস।",
    url: `${SITE_URL}/health-tools`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "ফ্রি স্বাস্থ্য ক্যালকুলেটর | Health Tools & Calculators",
    description: "স্বাস্থ্য ক্যালকুলেটর (Free Health Tools & Calculators): BMI, রক্তচাপ, ক্যালোরি, ডায়াবেটিস ও প্রেগন্যান্সি EDD হিসাবের নির্ভরযোগ্য ডিজিটাল টুলস।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "BMI calculator bangla",
    "বিএমআই ক্যালকুলেটর",
    "Blood pressure calculator bangla",
    "রক্তচাপ মূল্যায়ন",
    "Diabetes blood sugar calculator",
    "ডায়াবেটিস ও রক্তের শর্করা",
    "Water intake calculator",
    "দৈনিক পানির পরিমাণ",
    "Calorie calculator",
    "Pregnancy due date calculator bangla",
    "গর্ভকালীন প্রসবের তারিখ ইডিডি",
    "Ovulation calculator bangla",
    "ওভুলেশন ক্যালকুলেটর ও উর্বর দিন",
    "Child growth calculator bangla",
    "শিশুর আদর্শ ওজন ক্যালকুলেটর",
    "Blood sugar converter mmoll to mgdl",
    "ব্লাড সুগার কনভার্টার",
    "Body age calculator bangla",
    "বডি বয়স ও লাইফস্টাইল ক্যালকুলেটর",
    "Health Club health tools",
  ],
};

export default function HealthToolsPage() {
  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "হেলথ ক্যালকুলেটরস",
          item: `${SITE_URL}/health-tools`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "হেলথ ক্লাব ইন্টারেক্টিভ স্বাস্থ্য ক্যালকুলেটর",
      alternateName: "Health Club Free Interactive Medical & Health Calculators (BMI, BP, EDD, Calorie)",
      inLanguage: ["bn-BD", "en-BD"],
      url: `${SITE_URL}/health-tools`,
      applicationCategory: "HealthApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BDT",
        availability: "https://schema.org/InStock",
        name: "ফ্রি স্বাস্থ্য মূল্যায়ন ক্যালকুলেটর",
      },
      description: "বিএমআই (BMI), রক্তচাপ ও ডায়াবেটিস মূল্যায়ন, দৈনিক পানির চাহিদা, ক্যালোরি পরিমাপ ও গর্ভকালীন প্রসবের সম্ভাব্য তারিখ হিসাবের ফ্রি ডিজিটাল স্বাস্থ্য টুলস।",
      provider: {
        "@type": "Organization",
        name: "Health Club",
        url: SITE_URL,
      },
      featureList: [
        "বডি ম্যাস ইনডেক্স (BMI) ও আদর্শ ওজন নির্ণয়",
        "রক্তচাপ ও রক্তের শর্করা / ডায়াবেটিস রেঞ্জ মূল্যায়ন",
        "দৈনিক পানির প্রয়োজনীয় পরিমাণ নির্ণয়",
        "ক্যালোরি চাহিদা, ওজন হ্রাস ও বৃদ্ধির পরিমাপক",
        "গর্ভকালীন প্রসবের সম্ভাব্য তারিখ (EDD) ও শিশুর বর্তমান অবস্থা",
        "ওভুলেশন ক্যালকুলেটর ও সর্বোচ্চ উর্বর দিনের উইন্ডো নির্ধারণ",
        "বিশ্ব স্বাস্থ্য সংস্থা (WHO) শিশুর আদর্শ ওজন ও উচ্চতা বৃদ্ধি পরিমাপ",
        "রক্তের শর্করা ও গ্লুকোজ কনভার্টার (mmol/L ⇄ mg/dL ও HbA1c to eAG)",
        "লাইফস্টাইল বডি বয়স ও অভ্যাস অনুযায়ী বায়োলজিক্যাল ফিটনেস মিটার",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "কিভাবে আপনার বিএমআই (BMI) বা বডি ম্যাস ইনডেক্স হিসাব করবেন",
      description: "হেলথ ক্লাবের বিএমআই ক্যালকুলেটর ব্যবহার করে আপনার বডি ম্যাস ইনডেক্স নির্ণয় এবং ওজন সঠিক রেঞ্জে আছে কিনা তা জানার সহজ ধাপ।",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "উচ্চতার একক নির্বাচন ও মান দিন",
          text: "ফিট/ইঞ্চি বা সেন্টিমিটার একক বেছে নিন এবং আপনার উচ্চতা লিখুন।",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "শরীরের ওজন লিখুন",
          text: "কিলোগ্রাম (কেজি) এককে আপনার বর্তমান ওজন লিখুন।",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "হিসাব করুন ও ফলাফল দেখুন",
          text: "'হিসাব করুন' বাটনে চাপ দিয়ে আপনার বিএমআই স্কোর, স্বাস্থ্যগত অবস্থা এবং আপনার জন্য আদর্শ স্বাস্থ্যকর ওজন জেনে নিন।",
        },
      ],
      tool: [
        {
          "@type": "HowToTool",
          name: "হেলথ ক্লাব বিএমআই ক্যালকুলেটর",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "কিভাবে দৈনিক পানির প্রয়োজনীয় চাহিদা হিসাব করবেন",
      description: "শরীরের ওজন, শারীরিক পরিশ্রমের মাত্রা এবং আবহাওয়ার ওপর ভিত্তি করে দৈনিক কত লিটার পানি পান করা উচিত তা জানার নিয়ম।",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "শরীরের ওজন দিন",
          text: "আপনার বর্তমান ওজন কেজি (kg) এককে লিখুন।",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "পরিশ্রমের মাত্রা ও আবহাওয়া নির্বাচন",
          text: "আপনার দৈনিক শারীরিক পরিশ্রমের মাত্রা (হালকা, মাঝারি, ভারী) এবং বর্তমান আবহাওয়া (স্বাভাবিক বা গরম/আর্দ্র) নির্বাচন করুন।",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "দৈনিক পানির লক্ষ্যমাত্রা দেখুন",
          text: "'পানির পরিমাণ দেখুন' বাটনে ক্লিক করে দৈনিক কত লিটার ও কত গ্লাস পানি পান করা প্রয়োজন তা জেনে নিন।",
        },
      ],
      tool: [
        {
          "@type": "HowToTool",
          name: "হেলথ ক্লাব ওয়াটার ইনটেক ক্যালকুলেটর",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "কিভাবে দৈনিক ক্যালোরি চাহিদা হিসাব করবেন",
      description: "মিফলিন-সেন্ট জিওর ফর্মুলায় আপনার বিএমআর (BMR) এবং ওজন বজায় রাখা, কমানো বা বাড়ানোর জন্য প্রয়োজনীয় দৈনিক ক্যালোরি নির্ণয়ের নিয়ম।",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "ব্যক্তিগত তথ্য প্রদান",
          text: "লিঙ্গ নির্বাচন করুন এবং আপনার বয়স (বছর), উচ্চতা (সেমি) ও ওজন (কেজি) লিখুন।",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "দৈনিক শারীরিক সক্রিয়তার মাত্রা নির্বাচন",
          text: "আপনার জীবনযাপনের সক্রিয়তার ধরন (ব্যায়ামহীন, হালকা ব্যায়াম, মাঝারি বা বেশি সক্রিয়) নির্বাচন করুন।",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "ক্যালোরি লক্ষ্যমাত্রা নির্ণয়",
          text: "'ক্যালোরি হিসাব করুন' বাটনে ক্লিক করে বিএমআর, দৈনিক মেইনটেন্যান্স ক্যালোরি, ওজন কমানোর নিরাপদ ক্যালোরি এবং ওজন বাড়ানোর ক্যালোরি হিসাব দেখে নিন।",
        },
      ],
      tool: [
        {
          "@type": "HowToTool",
          name: "হেলথ ক্লাব ক্যালোরি ক্যালকুলেটর",
        },
      ],
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLdData} />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-cyan-500/5 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background py-6 sm:py-14 border-b border-border/60">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] sm:text-xs font-bold">
            <Calculator className="h-3.5 w-3.5" />
            <span>স্মার্ট স্বাস্থ্য মূল্যায়ন টুলস</span>
          </div>

          <h1 className="font-heading text-xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            ইন্টারেক্টিভ হেলথ ক্যালকুলেটরস{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Interactive Health Tools & Calculators)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার শরীরের বিএমআই, রক্তচাপ ও ডায়াবেটিস রেঞ্জ, দৈনিক পানির প্রয়োজনীয়তা, ক্যালোরি চাহিদা ও গর্ভকালীন অগ্রগতি সহজে জেনে নিন।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:pt-2">
            <HealthReportExportButton />
            <InlineLanguageLink href="/en/health-tools" targetLocale="en" />
          </div>
        </div>
      </div>

      {/* Main Tools Container */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-8 sm:space-y-12 pb-28 sm:pb-16">
        {/* Sticky Link-Based Tab Navigator */}
        <HealthToolsTabNav activeTool="all" />

        {/* Dedicated Health Tools Directory */}
        <HealthToolsNavGrid
          title="সকল ফ্রি ডিজিটাল স্বাস্থ্য ক্যালকুলেটর"
          description="আপনার শারীরিক স্বাস্থ্য, পুষ্টি ও বিভিন্ন প্যারামিটার সহজে পরিমাপ করতে নিচের যেকোনো একটি টুল নির্বাচন করুন।"
        />

        {/* Diagnostic Test Cost & Savings Calculator Promo Banner */}
        <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary/15 via-emerald-500/10 to-card border border-primary/25 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <FlaskConical className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <span className="inline-block px-2 py-0.5 rounded-md bg-primary/20 text-primary text-[10px] sm:text-xs font-bold uppercase">
                নতুন ইন্টারেক্টিভ ফিচার
              </span>
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                ডায়াগনস্টিক টেস্ট খরচ ও মেম্বার সাশ্রয় ক্যালকুলেটর
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                আপনার প্রেসক্রিপশনের টেস্টগুলো সিলেক্ট করে ফেনী সদরের নির্ভরযোগ্য ল্যাব বাজারদর ও হেলথ ক্লাব কার্ডের ১০-৩০% মেম্বার সাশ্রয় এবং বার্ষিক পারিবারিক লাভ হিসাব করুন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/tools/test-calculator"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-primary text-white hover:bg-primary/90 shadow-md",
            })}
          >
            <span>টেস্ট খরচ হিসাব করুন</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Doctor Consultation Banner */}
        <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br sm:bg-gradient-to-r from-primary/10 via-emerald-500/5 to-transparent border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                বিশেষজ্ঞ ডাক্তারের পরামর্শ প্রয়োজন?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                মেডিসিন, ডায়াবেটিস ও পুষ্টি বিশেষজ্ঞ ডাক্তারদের চেম্বার শিডিউল দেখুন ও মেম্বার ডিসকাউন্টে সেবা নিন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm shadow-sm",
            })}
          >
            <span>ডাক্তারদের তালিকা দেখুন</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
