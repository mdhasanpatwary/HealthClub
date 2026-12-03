import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Building2,
  Stethoscope,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getAppointmentDoctors } from "@/dal/doctorQueries";
import { DEPARTMENT_OPTIONS } from "@/data/departments";
import { DoctorAppointmentWizard } from "./components/DoctorAppointmentWizard";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR reads/writes churn)

const PAGE_TITLE = "ফেনীতে ডাক্তার সিরিয়াল ও বুকিং সহায়তা | Health Club Appointment Desk";
const PAGE_DESC =
  "ফেনী সদরের সকল অভিজ্ঞ বিশেষজ্ঞ ডাক্তারদের চেম্বার শিডিউল, ভিজিট ফি ও সিরিয়াল তথ্য। ৩টি সহজ ধাপে হেলথ ক্লাবের অফিসিয়াল হোয়াটসঅ্যাপে ফ্রি সিরিয়াল বুকিং এবং ১০-৩০% মেম্বার ছাড়।";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: buildCanonicalAlternates(`${SITE_URL}/appointment`, {
    bnUrl: `${SITE_URL}/appointment`,
    enUrl: `${SITE_URL}/en/appointment`,
  }),
  keywords: [
    "feni doctor appointment",
    "ফেনীতে ডাক্তার সিরিয়াল",
    "ফেনী ডাক্তার বুকিং",
    "doctor serial booking feni",
    "feni specialist doctor chamber",
    "ফেনী সদর ডাক্তার সিরিয়াল হটলাইন",
    "ডাক্তার অ্যাপয়েন্টমেন্ট ফেনী",
    "doctor appointment feni bangladesh",
    "শুক্রবার বিশেষজ্ঞ ডাক্তার ফেনী সিরিয়াল",
    "health club feni doctor serial",
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${SITE_URL}/appointment`,
    siteName: "হেলথ ক্লাব ফেনী (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const APPOINTMENT_FAQS = [
  {
    question: "ফেনীতে বিশেষজ্ঞ ডাক্তারের সিরিয়াল কীভাবে নিব?",
    answer:
      "হেলথ ক্লাবের ৩-ধাপের স্মার্ট বুকিং উইজার্ডের মাধ্যমে প্রথমে আপনার স্বাস্থ্য সমস্যা বা বিশেষজ্ঞ বিভাগ নির্বাচন করুন, এরপর কাঙ্ক্ষিত ডাক্তার ও চেম্বার শিডিউল পছন্দ করে সরাসরি হেলথ ক্লাবের অফিসিয়াল হোয়াটসঅ্যাপে ১ ক্লিকে সিরিয়াল রিকোয়েস্ট পাঠাতে পারেন।",
  },
  {
    question: "সিরিয়াল সহায়তার জন্য কি রোগীকে কোনো ফি দিতে হয়?",
    answer:
      "না। হেলথ ক্লাব রোগীকেন্দ্রিক একটি অলাভজনক ও সামাজিক স্বাস্থ্য উদ্যোগ। ডাক্তার সিরিয়াল তথ্য ও কনসিয়ার্জ সহায়তা সাধারণ রোগী এবং হেলথ ক্লাব মেম্বার—সবার জন্যই সম্পূর্ণ ফ্রি। শুধুমাত্র চেম্বারে ডাক্তারের নির্ধারিত অফিসিয়াল ভিজিট ফি প্রযোজ্য।",
  },
  {
    question: "হেলথ ক্লাব মেম্বাররা ডাক্তার সিরিয়ালে কী কী অতিরিক্ত সুবিধা পান?",
    answer:
      "হেলথ ক্লাব মেম্বাররা ডাক্তারের প্রেসক্রিপশন অনুযায়ী সকল প্রয়োজনীয় প্যাথলজি, এক্স-রে, আল্ট্রাসনোগ্রাম ও সিটি স্ক্যানসহ সকল ডায়াগনস্টিক টেস্টে ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালগুলোতে ১০-৩০% বিশেষ ছাড় পান। এছাড়া প্রায়োরিটি কনসিয়ার্জ সহায়তা প্রদান করা হয়।",
  },
  {
    question: "শুক্রবারে কি ফেনীতে ঢাকা ও চট্টগ্রামের ভিজিটিং বিশেষজ্ঞ ডাক্তার বসেন?",
    answer:
      "হ্যাঁ। প্রতি শুক্রবারে ফেনী সদরের বিভিন্ন পার্টনার হাসপাতাল ও ক্লিনিকে ঢাকা মেডিকেল, পিজি হাসপাতাল (BSMMU), চট্টগ্রাম মেডিকেল ও জাতীয় হৃদরোগ ইনস্টিটিউটের প্রখ্যাত প্রফেসর ও কনসালটেন্টগণ রোগী দেখেন। আমাদের উইজার্ডে 'শুক্রবার বিশেষজ্ঞ' ফিল্টারে ক্লিক করে তাদের তালিকা ও সিরিয়াল পাওয়া যায়।",
  },
  {
    question: "চেম্বারের সময়সূচী বা সিরিয়াল ফোনে কি কোনো পরিবর্তন হতে পারে?",
    answer:
      "বিশেষজ্ঞ ডাক্তারদের জরুরি অপারেশন, সরকারি ডিউটি বা ব্যক্তিগত ছুটির কারণে সাময়িক সময়সূচী পরিবর্তন হতে পারে। আমরা প্রতিনিয়ত ডাক্তারদের সহকারীদের সাথে সমন্বয় করে রিয়েল-টাইম তথ্য আপডেট করি এবং ১-ক্লিক হোয়াটসঅ্যাপে মেসেজ পাঠিয়ে আপনি সরাসরি কনফার্মেশন পেতে পারেন।",
  },
];

export default async function DoctorAppointmentPage() {
  const doctors = await getAppointmentDoctors();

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
          name: "ডাক্তার সিরিয়াল ও বুকিং",
          item: `${SITE_URL}/appointment`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: PAGE_TITLE,
      url: `${SITE_URL}/appointment`,
      description: PAGE_DESC,
      inLanguage: "bn-BD",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#appointment-quick-summary", "#faq-section"],
      },
      reviewedBy: {
        "@type": "Organization",
        name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        alternateName: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "ফেনী ডাক্তার সিরিয়াল ও বুকিং সহায়তা কনসিয়ার্জ",
      serviceType: "Doctor Appointment and Chamber Serial Concierge",
      provider: {
        "@type": "Organization",
        name: "হেলথ ক্লাব (Health Club)",
        url: SITE_URL,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Feni, Bangladesh",
      },
      description: PAGE_DESC,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: APPOINTMENT_FAQS.map((faq) => ({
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

      {/* Hero Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-8 sm:pt-12 pb-6 sm:pb-8 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
          {/* Breadcrumb Navigation */}
          <nav aria-label="ব্রেডক্রাম্ব" className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Link href="/" prefetch={false} className="hover:text-foreground transition-colors">
              হোম
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/consultants" prefetch={false} className="hover:text-foreground transition-colors">
              ডাক্তার ডিরেক্টরি
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold">সিরিয়াল ও বুকিং</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>ফেনী জেলা বিশেষজ্ঞ ডাক্তার সিরিয়াল কনসিয়ার্জ</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight max-w-4xl mx-auto">
            ফেনীতে বিশেষজ্ঞ ডাক্তার সিরিয়াল ও বুকিং সহায়তা
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ফেনী সদরের অভিজ্ঞ বিশেষজ্ঞ ডাক্তারদের নির্ভুল চেম্বার শিডিউল, ভিজিট ফি ও সিরিয়াল তথ্য। কোনো ঝামেলা ছাড়াই ৩টি সহজ ধাপে হেলথ ক্লাবের অফিসিয়াল হোয়াটসঅ্যাপে ফ্রি সিরিয়াল বুকিং সম্পন্ন করুন।
          </p>

          {/* Quick Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border shadow-2xs font-semibold text-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              <span>১০০% ফ্রি সিরিয়াল সাপোর্ট</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border shadow-2xs font-semibold text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>বিএমডিসি ভেরিফাইড কনসালটেন্ট</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border shadow-2xs font-semibold text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>পার্টনার টেস্টে ১০-৩০% মেম্বার ছাড়</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        
        {/* GEO / AEO Direct Answer Capsule (BLUF - Bottom Line Up Front) */}
        <section
          id="appointment-quick-summary"
          aria-labelledby="quick-summary-title"
          className="rounded-3xl border-2 border-primary/20 bg-primary/5 p-5 sm:p-6 shadow-xs relative overflow-hidden space-y-2.5 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
            <Stethoscope className="h-4 w-4" />
            <h2 id="quick-summary-title" className="text-xs font-bold text-primary">
              এক নজরে সিরিয়াল বুকিং ও হেলথ ক্লাব সহায়তা (Quick Summary)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            ফেনীতে বিশেষজ্ঞ ডাক্তার দেখানোর সিরিয়াল নেওয়ার সবচেয়ে দ্রুত ও সহজ উপায় হলো হেলথ ক্লাব অ্যাপয়েন্টমেন্ট ডেস্ক। এখানে ফেনী সদরের সকল অভিজ্ঞ বিএমডিসি নিবন্ধিত বিশেষজ্ঞ ডাক্তারদের চেম্বার শিডিউল, ভিজিট ফি ও সিরিয়াল তথ্য যাচাই করে ১ ক্লিকে সরাসরি হেলথ ক্লাবের অফিসিয়াল হোয়াটসঅ্যাপ কনসিয়ার্জে ফ্রি সিরিয়াল নেওয়া যায়। হেলথ ক্লাব মেম্বাররা ফেনী সদরের পার্টনার হাসপাতাল ও ডায়াগনস্টিকে টেস্ট ও সেবায় ১০-৩০% বিশেষ ছাড় সুবিধা পান।
          </p>
        </section>

        {/* Interactive 3-Step Booking Wizard */}
        <section aria-label="৩-ধাপের সিরিয়াল বুকিং উইজার্ড">
          <DoctorAppointmentWizard
            doctors={doctors}
            departments={DEPARTMENT_OPTIONS}
          />
        </section>

        {/* 3 Steps Guide Overview Banner */}
        <section
          aria-labelledby="how-it-works-heading"
          className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <h2 id="how-it-works-heading" className="font-heading text-lg sm:text-2xl font-bold text-foreground">
              কীভাবে সিরিয়াল বুকিং সম্পন্ন হয়?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              কোনো সাইন-আপ বা জটিলতা ছাড়াই ৩টি সহজ ধাপে সিরিয়াল নিশ্চিত করুন
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm">
                ১
              </div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                বিভাগ বা লক্ষণ নির্বাচন
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                আপনার শারীরিক অসুস্থতার সাথে মিল রেখে উপযুক্ত বিশেষজ্ঞ বিভাগ বা শর্টকাট লক্ষণ বেছে নিন।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm">
                ২
              </div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                ডাক্তার ও চেম্বার পছন্দ
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                ডাক্তারের ভিজিট ফি, ডিগ্রি, বসার দিন ও চেম্বারের সময়সূচী দেখে কাঙ্ক্ষিত ডাক্তার নির্বাচন করুন।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm">
                ৩
              </div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                ১ ক্লিকে সিরিয়াল নিশ্চিত
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                আপনার কাঙ্ক্ষিত তারিখ ও বিবরণসহ হেলথ ক্লাবের অফিসিয়াল হোয়াটসঅ্যাপে মেসেজ পাঠিয়ে দ্রুততম সময়ে সিরিয়াল কনফার্ম করুন।
              </p>
            </div>
          </div>
        </section>

        {/* Related Directory Cross-Links */}
        <section aria-labelledby="related-services-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="related-services-heading" className="font-heading text-base sm:text-xl font-bold text-foreground">
              প্রয়োজনীয় অন্যান্য স্বাস্থ্যসেবা ও ডিরেক্টরি
            </h2>
            <Link
              href="/consultants"
              prefetch={false}
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>সকল ডাক্তার</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link
              href="/consultants/friday"
              prefetch={false}
              className="p-3.5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:bg-muted/40 transition-all shadow-2xs group"
            >
              <Sparkles className="h-5 w-5 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors">
                শুক্রবার বিশেষজ্ঞ
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                ছুটির দিনের কনসালটেন্ট
              </p>
            </Link>

            <Link
              href="/partner-hospitals"
              prefetch={false}
              className="p-3.5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:bg-muted/40 transition-all shadow-2xs group"
            >
              <Building2 className="h-5 w-5 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors">
                পার্টনার হাসপাতাল
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                ফেনী সদরের চেম্বার ও ক্লিনিক
              </p>
            </Link>

            <Link
              href="/emergency"
              prefetch={false}
              className="p-3.5 rounded-2xl bg-card border border-border hover:border-rose-400 hover:bg-rose-500/5 transition-all shadow-2xs group"
            >
              <PhoneCall className="h-5 w-5 text-rose-500 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-rose-600 transition-colors">
                জরুরি হটলাইন ২৪/৭
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                অ্যাম্বুলেন্স ও ব্লাড ব্যাংক
              </p>
            </Link>

            <Link
              href="/membership"
              prefetch={false}
              className="p-3.5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:bg-muted/40 transition-all shadow-2xs group"
            >
              <ShieldCheck className="h-5 w-5 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors">
                ১০-৩০% মেম্বার ছাড়
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                মেম্বারশিপ সুবিধা দেখুন
              </p>
            </Link>
          </div>
        </section>

        {/* Structured FAQ Section (AEO / Voice Search) */}
        <section
          id="faq-section"
          aria-labelledby="faq-heading"
          className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-border/60">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 id="faq-heading" className="font-heading text-lg sm:text-xl font-bold text-foreground">
              সাধারণ জিজ্ঞাসা ও উত্তর (FAQ)
            </h2>
          </div>

          <div className="space-y-4">
            {APPOINTMENT_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-muted/30 border border-border/60 space-y-2"
              >
                <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
