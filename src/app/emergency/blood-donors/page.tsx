import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { BloodDonorDirectory } from "../components/BloodDonorDirectory";
import { BloodDonorHowItWorks } from "../components/BloodDonorHowItWorks";
import { EmergencyTabsNav } from "../components/EmergencyTabsNav";
import { FeniBloodBanksSection } from "../components/FeniBloodBanksSection";
import EmergencyFAQ, { FAQItem } from "@/components/emergency/EmergencyFAQ";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { Heart, ShieldCheck, PhoneCall, Droplets, UserCheck, HeartHandshake, PlusCircle } from "lucide-react";
import { getEmergencyDataAction } from "@/app/actions/emergencyAdminActions";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG on base page, on-demand revalidated on emergency updates

export async function generateMetadata() {
  const title = "ফেনী রক্তদাতা ডিরেক্টরি ২০২৬ | Blood Donors in Feni [ভেরিফাইড ডোনার ও ব্লাড ব্যাংক]";
  const description = "ফেনী রক্তদাতা ডিরেক্টরি (Blood Donors in Feni): A+, B+, O+, AB+ সহ সকল গ্রুপের ভেরিফাইড ডোনারদের মোবাইল নম্বর। জরুরি রক্তের জন্য সরাসরি কল ও WhatsApp করুন।";
  const canonicalUrl = `${SITE_URL}/emergency/blood-donors`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    keywords: [
      "blood donors in feni",
      "blood donor in feni",
      "feni blood donors",
      "feni blood donor directory",
      "feni blood bank contact number",
      "feni blood bank",
      "blood donors list in feni",
      "voluntary blood donors in feni",
      "emergency blood donors in feni",
      "o negative blood donor feni",
      "rare blood group feni",
      "ফেনী রক্তদাতা",
      "ফেনী ব্লাড ব্যাংক",
      "ফেনীর রক্তের গ্রুপ ডিরেক্টরি",
      "ফেনী রক্তদান সংগঠন",
      "রেড ক্রিসেন্ট রক্ত কেন্দ্র ফেনী",
      "ও নেগেটিভ রক্ত ফেনী",
      "ব্লাড ডোনার ফেনী",
    ],
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function EmergencyBloodDonorsPage() {
  const [{ bloodDonors }, contactSettings] = await Promise.all([
    getEmergencyDataAction(),
    getCachedContactSettings(),
  ]);

  const approvedDonors = bloodDonors.filter((d) => d.status !== "pending");
  const rawHotline = contactSettings.hotline.replace(/[^0-9]/g, "");
  const formattedTel = `+880${rawHotline.replace(/^(880|88|0)/, "")}`;
  const pageCanonicalUrl = `${SITE_URL}/emergency/blood-donors`;

  const bloodDonorFaqs: FAQItem[] = [
    {
      question: "ফেনীতে জরুরি রক্তের প্রয়োজনে কীভাবে তাৎক্ষণিক রক্তদাতা পাবেন? (How to find blood donors in Feni?)",
      answer: "হেলথ ক্লাবের রক্তদাতা ডিরেক্টরিতে আপনার প্রয়োজনীয় রক্তের গ্রুপ (A+, B+, O+, AB- ইত্যাদি) ও উপজেলা সিলেক্ট করে সরাসরি কল অথবা হোয়াটসঅ্যাপ বাটনে চাপ দিয়ে ডোনারের সাথে যোগাযোগ করুন। এছাড়া রেড ক্রিসেন্ট ব্লাড সেন্টার ফেনীর হটলাইন 01819-887766-এ কল করতে পারেন।",
    },
    {
      question: "ফেনীতে নেগেটিভ রক্তের গ্রুপ (Rh-negative) সহজে কোথায় পাওয়া যায়? (Where to find rare negative blood in Feni?)",
      answer: "নেগেটিভ গ্রুপের রক্ত বিরল হওয়ায় তাৎক্ষণিক রেড ক্রিসেন্ট ব্লাড সেন্টারে (01819-887766) খোঁজ নিন এবং হেলথ ক্লাবের ডিরেক্টরি থেকে O-, A-, B-, AB- ফিল্টার করে ফেনীর ভেরিফাইড নেগেটিভ রক্তদাতাদের সাথে যোগাযোগ করুন। এছাড়া জটিল অপারেশনের পূর্বেই রক্তের ব্যবস্থা রাখা উচিত।",
    },
    {
      question: "একজন সুস্থ ব্যক্তি কত দিন পর পর রক্ত দিতে পারেন? (Blood donation interval)",
      answer: "১৮ থেকে ৬০ বছর বয়সী যেকোনো সুস্থ পুরুষ প্রতি ৩ মাস পর পর এবং নারী প্রতি ৪ মাস পর পর নিরাপদে রক্তদান করতে পারেন। রক্তদানের আগে ওজন ন্যূনতম ৪৫ কেজি এবং রক্তচাপ স্বাভাবিক থাকা আবশ্যক।",
    },
    {
      question: "হেলথ ক্লাবে স্বেচ্ছাসেবী রক্তদাতা হিসেবে নাম নিবন্ধন করতে কি কোনো ফি লাগে?",
      answer: "না, এটি সম্পূর্ণ মানবকল্যাণমূলক স্বেচ্ছাসেবী উদ্যোগ। যেকোনো রক্তদাতা 'রক্তদাতা হতে যুক্ত হোন' বাটনে ক্লিক করে বিনামূল্যে নিজের তথ্য নিবন্ধন করতে পারেন।",
    },
    {
      question: "রক্তদাতার সাথে যোগাযোগের সময় রোগীর স্বজনদের কী কী তথ্য জানানো প্রয়োজন?",
      answer: "রোগীর নাম, রোগ বা অপারেশনের ধরণ, হাসপাতালের নাম ও বেড নম্বর, প্রয়োজনীয় রক্তের গ্রুপের নাম, কয় ব্যাগ রক্ত লাগবে এবং কখন উপস্থিত হতে হবে তা রক্তদাতাকে স্পষ্টভাবে বুঝিয়ে বলুন।",
    },
  ];

  const jsonLdData = [
    // 1. BreadcrumbList Schema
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
          name: "জরুরি স্বাস্থ্য সেবা",
          item: `${SITE_URL}/emergency`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "রক্তদাতা ডিরেক্টরি (Blood Donors in Feni)",
          item: pageCanonicalUrl,
        },
      ],
    },

    // 2. MedicalWebPage Schema
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "CollectionPage"],
      "@id": `${pageCanonicalUrl}#webpage`,
      name: "ফেনী রক্তদাতা ডিরেক্টরি (Blood Donors in Feni)",
      alternateName: "Blood Donors in Feni - Voluntary Emergency Blood Donor Directory",
      url: pageCanonicalUrl,
      description: "ফেনীর সকল উপজেলার রক্তের গ্রুপ অনুযায়ী যাচাইকৃত রক্তদাতাদের সরাসরি মোবাইল ও হোয়াটসঅ্যাপ নম্বর ডিরেক্টরি। Verified voluntary blood donors in Feni for A+, B+, O+, AB+ groups with direct phone and WhatsApp contact.",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      about: {
        "@type": "Service",
        name: "Voluntary Blood Donor Matching Network in Feni",
        serviceType: "Blood Donation Service",
        areaServed: [
          "Feni Sadar",
          "Daganbhuiyan",
          "Chhagalnaiya",
          "Sonagazi",
          "Parshuram",
          "Fulgazi",
        ],
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#donor-summary", "#donor-bluf", "#emergency-faq-heading"],
      },
    },

    // 3. FAQPage Schema for Voice & AEO
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: bloodDonorFaqs.map((faq) => ({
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
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={jsonLdData} />

      {/* Hero Header Section */}
      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-rose-500/5 via-background to-background py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20 shadow-2xs">
            <Heart className="h-3.5 w-3.5 fill-rose-600/30 text-rose-600 animate-pulse" />
            <span>ফেনী স্বেচ্ছাসেবী রক্তদাতা নেটওয়ার্ক • Blood Donors in Feni</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
            ফেনী <span className="text-rose-600 dark:text-rose-500">রক্তদাতা ডিরেক্টরি</span> (Blood Donors in Feni)
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
            মুহূর্তেই রক্তের গ্রুপ অনুযায়ী ফেনীর ৬টি উপজেলার যাচাইকৃত রক্তদাতাদের সাথে সরাসরি ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করুন। Verified voluntary blood donors directory in Feni.
          </p>

          {/* Direct Answer Capsule (BLUF) */}
          <div
            id="donor-bluf"
            className="mx-auto max-w-3xl p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-left space-y-3 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
              <PhoneCall className="h-3.5 w-3.5" />
              <span>জরুরি তথ্য (Quick Answer & BLUF):</span>
            </div>
            <p id="donor-summary" className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
              ফেনীতে জরুরি রক্তের প্রয়োজনে হেলথ ক্লাবের রক্তদাতা ডিরেক্টরিতে রক্তের গ্রুপ (<strong>A+, B+, O+, AB-</strong> ইত্যাদি) ও উপজেলা সিলেক্ট করে সরাসরি ভেরিফাইড ডোনারের মোবাইল ও হোয়াটসঅ্যাপে যোগাযোগ করা যায়। এছাড়া হাসপাতাল রোডে রেড ক্রিসেন্ট ব্লাড সেন্টার ফেনীর হটলাইন <strong>০১৮১৯-৮৮৭৭৬৬</strong> নম্বরে সার্বক্ষণিক যোগাযোগ করা সম্ভব।
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-rose-500/15 pt-2">
              <strong className="text-foreground">Quick English Guide:</strong> Searching for voluntary <strong>blood donors in Feni</strong>? Health Club provides an emergency verified directory connecting patients directly with volunteer donors across Feni Sadar and all 6 upazilas for A+, B+, O+, and AB+ blood groups with 1-click phone and WhatsApp calling. For hospital blood bank reserves in Feni, contact Bangladesh Red Crescent Blood Center Feni at <strong>01819-887766</strong> or 250-Bed Feni Sadar Hospital at <strong>0331-74011</strong>.
            </p>
          </div>

          {/* Feature Badges */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <Droplets className="h-3.5 w-3.5 text-rose-600" />
              ৮টি রক্তের গ্রুপ
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <UserCheck className="h-3.5 w-3.5 text-primary" />
              যাচাইকৃত স্বেচ্ছাসেবী
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <HeartHandshake className="h-3.5 w-3.5 text-amber-600" />
              সম্পূর্ণ বিনামূল্যে সেবা
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              দালালমুক্ত সরাসরি যোগাযোগ
            </span>
          </div>

          {/* Dedicated Blood Donor Registration CTA */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              prefetch={false}
              href="/emergency/blood-donors/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              <span>+ রক্তদাতা হিসেবে যুক্ত হোন</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
        {/* Navigation Tabs */}
        <EmergencyTabsNav activeTab="donors" />

        {/* Blood Donors Directory with Server-Side Pagination */}
        <section aria-labelledby="blood-donors-directory-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/60 pb-3">
            <div>
              <h2 id="blood-donors-directory-heading" className="text-xl sm:text-2xl font-extrabold text-foreground font-heading">
                ফেনী রক্তের গ্রুপভিত্তিক রক্তদাতা তালিকা <span className="text-rose-600 dark:text-rose-500 font-sans text-base sm:text-lg font-bold block sm:inline">(Blood Donors List in Feni)</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                রক্তের ৮টি গ্রুপ ও ফেনীর সকল উপজেলার ভেরিফাইড স্বেচ্ছাসেবী ডোনারদের তালিকা।
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 w-fit">
              স্বেচ্ছাসেবী ও বিনামূল্যে
            </span>
          </div>
          <BloodDonorDirectory
            initialBloodDonors={approvedDonors}
          />
        </section>

        {/* Feni Emergency Blood Banks & Institutional Hotlines */}
        <FeniBloodBanksSection />

        {/* How It Works & Purpose Section */}
        <BloodDonorHowItWorks />

        {/* Specialized Blood Donor FAQ */}
        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={bloodDonorFaqs}
          title="ফেনী রক্তদান ও রক্তদাতা ডিরেক্টরি সম্পর্কিত সাধারণ প্রশ্ন"
          subtitle="রক্তদানের যোগ্যতা, নেগেটিভ রক্তের গ্রুপ সংগ্রহ ও স্বেচ্ছাসেবী নিবন্ধনের নিয়মাবলি।"
          badgeText="রক্তদান জিজ্ঞাসা (FAQ)"
        />

        {/* Community Network CTA */}
        <CommunityNetworkCTA hotline={contactSettings.hotline} />
      </div>
    </div>
  );
}
