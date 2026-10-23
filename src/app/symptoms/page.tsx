import type { Metadata } from "next";
import Link from "next/link";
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
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { getAllSymptomsAction } from "@/app/actions/symptomActions";
import { generateSymptomsHubJsonLd } from "./symptomSeo";
import { SymptomNavigator } from "./components/SymptomNavigator";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার ও ক্লিনিক্যাল রেড-ফ্ল্যাগ গাইড | হেলথ ক্লাব",
  description:
    "বুকে চিনচিন ব্যথা, শ্বাসকষ্ট, পেটের ডানপাশে তীব্র ব্যথা, প্রস্রাবে জ্বালাপোড়া, মাথা ঘোরা বা শিশুর জ্বরে কোন বিশেষজ্ঞ ডাক্তার দেখাবেন, প্রাথমিক করণীয় ও জরুরি রেড-ফ্ল্যাগ সতর্কতা জানুন।",
  alternates: {
    canonical: `${SITE_URL}/symptoms`,
  },
  openGraph: {
    title: "লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার ও ক্লিনিক্যাল রেড-ফ্ল্যাগ গাইড - হেলথ ক্লাব",
    description:
      "শারীরিক উপসর্গ অনুযায়ী কোন বিশেষজ্ঞ ডাক্তার দেখাবেন, জরুরি রেড-ফ্ল্যাগ লক্ষণ ও ডায়াগনস্টিক পরীক্ষার তথ্যনির্ভর গাইড।",
    url: `${SITE_URL}/symptoms`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার ও জরুরি রেড-ফ্ল্যাগ গাইড - হেলথ ক্লাব",
    description:
      "শারীরিক উপসর্গ অনুযায়ী কোন বিশেষজ্ঞ ডাক্তার দেখাবেন, জরুরি রেড-ফ্ল্যাগ লক্ষণ ও ডায়াগনস্টিক পরীক্ষার তথ্যনির্ভর গাইড।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "লক্ষণ দেখে ডাক্তার",
    "সিম্পটম নেভিগেটর",
    "বুকে চিনচিন ব্যথা",
    "শ্বাসকষ্ট ও হাঁপানি",
    "পেটের ডানপাশে ব্যথা অ্যাপেন্ডিসাইটিস",
    "প্রস্রাবে জ্বালাপোড়া ইউটিআই",
    "শিশুর জ্বর ও খিঁচুনি",
    "চুল পড়া ও স্ক্যাল্পে টাক",
    "কোমর ব্যথা সায়াটিকা",
    "গেঁটেবাত ইউরিক এসিড",
    "গ্যাস্ট্রিক বুক জ্বালা",
    "Health Club symptoms directory",
    "ফেনী বিশেষজ্ঞ ডাক্তার",
  ],
};

export default async function SymptomsHubPage() {
  const symptoms = await getAllSymptomsAction();
  const jsonLdData = generateSymptomsHubJsonLd(symptoms);

  return (
    <>
      <JsonLd data={jsonLdData} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: "হোম", labelEn: "Home", href: "/" },
              { label: "লক্ষণ নির্দেশিকা ও বিশেষজ্ঞ ডাক্তার", labelEn: "Symptom Checker & Specialist Triage" },
            ]}
          />

          {/* Hero Section with BLUF Answer Capsule */}
          <section className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                <Stethoscope className="h-3.5 w-3.5" />
                <span>ক্লিনিক্যাল সিম্পটম-টু-স্পেশালিস্ট নেভিগেটর</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground font-heading">
                লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার ও{" "}
                <span className="gradient-text">জরুরি রেড-ফ্ল্যাগ গাইড</span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                কোন শারীরিক উপসর্গে কোন বিশেষজ্ঞ ডাক্তারের কাছে যাবেন, কখন ঘরোয়া সতর্কতা কার্যকর এবং কখন ১ মিনিটও দেরি না করে জরুরি হাসপাতালে যেতে হবে — জেনে নিন চিকিৎসাবিজ্ঞানের আলোকে।
              </p>
            </div>

            {/* Direct Answer Capsule (BLUF) */}
            <div
              id="symptoms-hub-bluf"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>সরাসরি উত্তর (BLUF — Bottom Line Up Front):</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-foreground/90 leading-relaxed">
                যেকোনো শারীরিক উপসর্গ প্রকাশের পর ভুল বিভাগে চিকিৎসা নিলে রোগ নির্ণয়ে সময়ক্ষেপণ ঘটে। বুকে চাপ ও বাম হাতে ব্যথা ছড়ালে কার্ডিওলজিস্ট, তলপেটের ডানপাশে তীব্র ব্যথায় জেনারেল সার্জন, কোমর থেকে পায়ে কারেন্টের মতো ব্যথায় অর্থোপেডিক স্পাইন সার্জন এবং প্রস্রাবে জ্বালাপোড়ায় নেফ্রোলজিস্টের পরামর্শ প্রয়োজন। তবে তীব্র শ্বাসকষ্ট, শরীরের একপাশ অবশ বা খিঁচুনি হলে প্রাথমিক চেম্বারের অপেক্ষায় না থেকে নিকটস্থ জরুরি হাসপাতালে যাওয়া জীবনরক্ষাকারী।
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
                    জরুরি সতর্কতা (Immediate Emergency Warning)
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                    তীব্র পাথরের মতো বুক ব্যথা, শ্বাস নিতে না পারা, অনবরত রক্তবমি, শিশুর জ্বরের খিঁচুনি বা হঠাৎ মুখ বেঁকে গেলে ঘরে বসে থাকবেন না।
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
                <a
                  href="tel:999"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs sm:text-sm hover:bg-rose-700 transition-colors shadow-xs"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>জাতীয় ৯৯৯</span>
                </a>
                <Link
                  href="/emergency/ambulances"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-background text-rose-700 dark:text-rose-300 font-bold text-xs sm:text-sm hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                >
                  <span>জরুরি অ্যাম্বুলেন্স</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Interactive Search & Symptom Cards Navigator */}
          <section aria-label="শারীরিক লক্ষণ অনুসন্ধান ও ডিরেক্টরি">
            <SymptomNavigator symptoms={symptoms} />
          </section>

          {/* High Information Density Structured Comparison Table for AI Search Engines */}
          <section aria-label="লক্ষণ বনাম বিশেষজ্ঞ ডাক্তার ও পরীক্ষা সারসংক্ষেপ" className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <span>লক্ষণ বনাম বিশেষজ্ঞ বিভাগ ও প্রাথমিক ডায়াগনস্টিক তালিকা</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                কৃত্রিম বুদ্ধিমত্তা ও রোগী নির্দেশিকার জন্য প্রস্তুতকৃত দ্রুত ক্লিনিক্যাল ম্যাপিং চার্ট:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-border/80 shadow-2xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-muted text-muted-foreground font-semibold border-b border-border/70">
                  <tr>
                    <th scope="col" className="p-3 sm:p-4">প্রধান লক্ষণ (Symptom)</th>
                    <th scope="col" className="p-3 sm:p-4">কোন বিশেষজ্ঞ দেখাবেন</th>
                    <th scope="col" className="p-3 sm:p-4">সম্ভাব্য প্রাথমিক কারণ</th>
                    <th scope="col" className="p-3 sm:p-4 whitespace-nowrap">মেম্বার সুবিধা (১০-৩০% ছাড়)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {symptoms.map((item) => (
                    <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-3 sm:p-4 font-bold text-foreground">
                        <Link href={`#${item.slug}`} className="hover:text-primary transition-colors">
                          {item.popularQueryBn}
                        </Link>
                        <div className="text-[11px] text-muted-foreground font-normal">
                          {item.bodyPartBn}
                        </div>
                      </td>
                      <td className="p-3 sm:p-4">
                        <Link
                          href={`/consultants/department/${item.specialtySlug}`}
                          className="font-bold text-primary hover:underline"
                        >
                          {item.specialtyNameBn}
                        </Link>
                      </td>
                      <td className="p-3 sm:p-4 text-xs text-muted-foreground max-w-xs leading-normal">
                        {item.possibleCausesBn.slice(0, 2).join(", ")}
                      </td>
                      <td className="p-3 sm:p-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                          ১০-৩০% মেম্বার ছাড়
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Partner Facility & Geographic Scope Notice */}
          <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
              <Building2 className="h-5 w-5" />
              <span>চুক্তিভুক্ত পার্টনার ডায়াগনস্টিক সুবিধা ও ভৌগোলিক পরিধি (ফেনী সদর)</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
              হেলথ ক্লাব বর্তমানে শুধুমাত্র <strong>ফেনী সদর</strong> অঞ্চলে অনুমোদিত ও চুক্তিভুক্ত বেসরকারি হাসপাতাল, ক্লিনিক এবং ডায়াগনস্টিক সেন্টারের সাথে সরাসরি পার্টনারশিপ পরিচালনা করছে। দাগনভূঞা, ছাগলনাইয়া, সোনাগাজী, পরশুরাম বা ফুলগাজী উপজেলায় হেলথ ক্লাবের কোনো চুক্তিভুক্ত প্রতিষ্ঠান নেই; তবে ফেনী সদরের পার্টনার সেন্টারে সেবা গ্রহণকারী সকল মেম্বার নিশ্চিত <strong>১০-৩০% ছাড়</strong> সুবিধা উপভোগ করতে পারবেন।
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/partner-hospitals"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
              >
                <span>ফেনী সদরের পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারের তালিকা দেখুন</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* Medical E-E-A-T Reviewer Badge & Editorial Policy */}
          <section className="rounded-2xl border border-border/80 bg-muted/30 p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>মেডিকেল রিভিউ ও তথ্যের নির্ভরযোগ্যতা (Medical E-E-A-T Attribution)</span>
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                <span>সর্বশেষ হালনাগাদ: অক্টোবর ২০২৬</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              এই নির্দেশিকায় পরিবেশিত সকল ক্লিনিক্যাল তথ্য বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (BMDC) প্রণীত গাইডলাইন এবং বিশ্ব স্বাস্থ্য সংস্থা (WHO)-এর আন্তর্জাতিক ক্লিনিক্যাল প্রোটোকল পর্যালোচনার মাধ্যমে প্রস্তুত করা হয়েছে। হেলথ ক্লাব নিবন্ধিত চিকিৎসক প্যানেল দ্বারা বিষয়বস্তুর নিয়মিত তথ্য যাচাই ও সত্যতা নিশ্চিত করা হয়।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
              <Link
                href="/editorial-policy"
                className="font-bold text-primary hover:underline flex items-center gap-1"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>আমাদের এডিটোরিয়াল ও ফ্যাক্ট-চেকিং নীতিমালা পড়ুন</span>
              </Link>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">
                জরুরি স্বাস্থ্য পরামর্শের বিকল্প নয়; যেকোনো গুরুতর লক্ষণে সরাসরি হাসপাতালে যান।
              </span>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
