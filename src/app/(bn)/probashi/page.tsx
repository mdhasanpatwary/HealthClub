import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

import { ProbashiHero } from "./components/ProbashiHero";
import { ProbashiWorkflow } from "./components/ProbashiWorkflow";
import { ProbashiConciergeForm } from "./components/ProbashiConciergeForm";
import { ProbashiBenefits } from "./components/ProbashiBenefits";
import { ProbashiFaqSection, PROBASHI_FAQS } from "./components/ProbashiFaqSection";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG

const titleText = "প্রবাসী হেলথ কেয়ার ডেস্ক | Probashi Health Desk Feni";
const descText =
  "প্রবাসীদের (Probashi Feni) পরিবারের জন্য ফেনীর বিশেষজ্ঞ ডাক্তার সিরিয়াল, পার্টনার হাসপাতালে ১০-৩০% ছাড় ও প্রায়োরিটি সহায়তা (Healthcare Concierge)।";

export const metadata: Metadata = {
  title: titleText,
  description: descText,
  alternates: buildCanonicalAlternates(`${SITE_URL}/probashi`, {
    bnUrl: `${SITE_URL}/probashi`,
    enUrl: `${SITE_URL}/en/probashi`,
  }),
  keywords: [
    "probashi health care feni",
    "probashi feni doctor serial",
    "প্রবাসী ডাক্তার সিরিয়াল ফেনী",
    "প্রবাস থেকে ফেনীতে ডাক্তার সিরিয়াল",
    "প্রবাসী পরিবারের স্বাস্থ্যসেবা ফেনী",
    "প্রবাসী ফেনীবাসী",
    "feni doctor serial from abroad",
    "saudi probashi feni doctor",
    "dubai probashi feni doctor appointment",
    "হেলথ ক্লাব প্রবাসী সেবা",
    "feni hospital discount for probashi family",
  ],
  openGraph: {
    title: titleText,
    description: descText,
    url: `${SITE_URL}/probashi`,
    siteName: "হেলথ ক্লাব ফেনী (Health Club Feni)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: titleText,
    description: descText,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default async function ProbashiPage() {
  const contactSettings = await getCachedContactSettings();
  const hotline = contactSettings?.whatsapp || contactSettings?.hotline || "01886763849";

  const defaultMsg =
    "আসসালামু আলাইকুম। আমি প্রবাস থেকে পরিবারের চিকিৎসার জন্য হেলথ ক্লাবের ডাক্তার সিরিয়াল ও পার্টনার ছাড়ের সেবা নিতে চাচ্ছি।";
  const directWhatsAppUrl = getWhatsAppUniversalUrl(hotline, defaultMsg);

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
          name: "প্রবাসী হেলথ কেয়ার ডেস্ক",
          item: `${SITE_URL}/probashi`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: "প্রবাসী হেলথ কেয়ার ডেস্ক ফেনী | Probashi Health Care Desk Feni",
      alternateName: "Health Club Probashi Healthcare Concierge Desk Feni",
      url: `${SITE_URL}/probashi`,
      description: descText,
      inLanguage: ["bn-BD", "en-BD"],
      reviewedBy: {
        "@type": "Organization",
        name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        alternateName: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PROBASHI_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <JsonLd data={jsonLdData} />

      {/* 1. Hero Section */}
      <ProbashiHero hotline={hotline} />

      {/* 2. 4-Step Process Section */}
      <ProbashiWorkflow />

      {/* 3. Form & Direct WhatsApp Section */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3.5 py-1 rounded-full border border-primary/20 mb-2.5">
              সরাসরি যোগাযোগ
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white">
              রোগীর প্রয়োজনীয় তথ্য দিন
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              ফর্ম পূরণ করতে অসুবিধা হলে সরাসরি হোয়াটসঅ্যাপে আমাদের প্রতিনিধির সাথে চ্যাট করতে পারেন।
            </p>
          </div>

          <ProbashiConciergeForm hotline={hotline} />
        </div>
      </section>

      {/* 4. Core Benefits & Safeguards */}
      <ProbashiBenefits />

      {/* 5. FAQs */}
      <ProbashiFaqSection />

      {/* 6. High-Converting Bottom CTA Banner */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-emerald-600 via-primary to-teal-700 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold border border-white/30 backdrop-blur-xs mb-3 shadow-xs">
            <span>🌍</span>
            <span>প্রবাসীদের প্রথম পছন্দ</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
            প্রবাস থেকে আজই পরিবারের স্বাস্থ্য সেবা নিশ্চিত করুন
          </h2>

          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
            আপনার পিতা-মাতা বা পরিবারের সদস্যদের জন্য এখনই বিনামূল্যে হেলথ ক্লাবের ফ্রি কার্ড সংগ্রহ করুন অথবা সরাসরি হোয়াটসঅ্যাপে সিরিয়াল রিকোয়েস্ট পাঠান।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white text-emerald-900 hover:bg-white/95 px-7 py-6 rounded-2xl shadow-xl font-bold gap-2 text-sm sm:text-base cursor-pointer"
              )}
            >
              <MessageCircle className="h-5 w-5 text-emerald-600 fill-current" />
              <span>হোয়াটসঅ্যাপে মেসেজ দিন</span>
            </a>

            <Link
              href="/register?plan=free&source=probashi_bottom"
              prefetch={false}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-white border-2 border-white/80 font-bold text-sm sm:text-base shadow-2xl hover:shadow-emerald-950/50 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Users className="h-5 w-5 text-emerald-400 shrink-0" />
              <span>পরিবারের জন্য ফ্রি কার্ড নিন (৳০)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
