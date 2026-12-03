import JsonLd from "@/components/seo/JsonLd";
import { EmergencyTabsNav } from "../components/EmergencyTabsNav";
import { EmergencyHotlineQuickBar } from "./components/EmergencyHotlineQuickBar";
import { FirstAidActionTable } from "./components/FirstAidActionTable";
import { FirstAidNavigator } from "./components/FirstAidNavigator";
import { FirstAidDoctorReviewerCard } from "./components/FirstAidDoctorReviewerCard";
import { FirstAidHowItWorks } from "../components/FirstAidHowItWorks";
import EmergencyFAQ, { FAQItem } from "@/components/emergency/EmergencyFAQ";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { FIRST_AID_PROTOCOLS } from "@/data/firstAidData";
import { getFirstAidMetadata, generateFirstAidHubJsonLd } from "./firstAidSeo";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { HeartPulse, ShieldAlert, Sparkles, Stethoscope, PhoneCall } from "lucide-react";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (revalidated on-demand)

export async function generateMetadata() {
  return getFirstAidMetadata();
}

export default async function EmergencyFirstAidPage() {
  const contactSettings = await getCachedContactSettings();
  const jsonLdData = generateFirstAidHubJsonLd(FIRST_AID_PROTOCOLS);

  const hubFaqItems: FAQItem[] = [
    {
      question: "সাপে কাটলে দড়ি দিয়ে শক্ত করে বাঁধা নিষেধ কেন?",
      answer:
        "দড়ি দিয়ে শক্ত করে বাঁধলে রক্ত চলাচল পুরোপুরি বন্ধ হয়ে অঙ্গের মাংসপেশি ও স্নায়ু দ্রুত পচে (Gangrene) যায় এবং পা বা হাত কেটে ফেলার ঝুঁকি তৈরি হয়। বরং আক্রান্ত অঙ্গ কাঠের তক্তা দিয়ে স্প্লিন্ট করে স্থির রেখে অবিলম্বে ফেনী সদর হাসপাতালে অ্যান্টিভেনম নিতে হবে।",
    },
    {
      question: "আগুনে পুড়লে তাৎক্ষণিক বরফ বা টুথপেস্ট লাগানো যাবে কি?",
      answer:
        "না, বরফ দিলে রক্তনালী সংকুচিত হয়ে গভীর টিস্যু জমে মরে যায় (Frostbite necrosis)। আর টুথপেস্টে থাকা রাসায়নিক পোড়া চামড়াকে আরও পুড়িয়ে দেয় এবং মারাত্মক ব্যাকটেরিয়াল ইনফেকশন সৃষ্টি করে। শুধু স্বাভাবিক তাপমাত্রার পানি একটানা ১৫-২০ মিনিট ঢালতে হবে।",
    },
    {
      question: "পানিতে ডোবা রোগীকে উদ্ধারের পর পেটে চাপ দিয়ে পানি বের করা কি সঠিক?",
      answer:
        "সম্পূর্ণ ভুল ও প্রাণঘাতী। পেটে চাপ দিলে পাকস্থলীর খাবার ও পানি উগরে শ্বাসনালীতে ঢুকে পড়ে এবং দম আটকে মৃত্যু ঘটে। শ্বাস না থাকলে সময় নষ্ট না করে সরাসরি ৩০ বার বুক চাপ ও ২ বার কৃত্রিম শ্বাস (CPR) শুরু করতে হবে।",
    },
    {
      question: "কীটনাশক বা হারপিক খেলে কি বমি করানো উচিত?",
      answer:
        "কোনো অবস্থাতেই জোর করে বমি করাবেন না। বমির সময় ক্ষতিকর রাসায়নিক ও অ্যাসিড দ্বিতীয়বার খাদ্যনালী ও মুখ পুড়িয়ে ফুটো করে দেয়। বিষের বোতল সাথে নিয়ে সরাসরি ফেনী সদর হাসপাতালের জরুরি বিভাগে যেতে হবে।",
    },
    {
      question: "বিড়াল বা কুকুরের সামান্য আঁচড়েও কি র‍্যাবিস (জলাতঙ্ক) হতে পারে?",
      answer:
        "হ্যাঁ, প্রাণী জিহ্বা দিয়ে নখ চাটার কারণে নখে লালার মাধ্যমে জলাতঙ্কের ভাইরাস থাকে। তাই সামান্য আঁচড় বা কামড়েও কাপড় কাঁচা সাবান দিয়ে ১৫-২০ মিনিট ক্ষত ধুয়ে সরকারি হাসপাতালে গিয়ে ০, ৩, ৭ ও ২৮তম দিনে অ্যান্টি-র‍্যাবিস ভ্যাকসিন সম্পন্ন করতে হবে।",
    },
    {
      question: "ফেনী সদর হাসপাতালে কি ২৪ ঘণ্টা অ্যান্টিভেনম ও জলাতঙ্ক ভ্যাকসিন পাওয়া যায়?",
      answer:
        "হ্যাঁ, ফেনী ২৫০ শয্যা জেনারেল হাসপাতালের জরুরি বিভাগে বিনামূল্যে সরকারি পলিভ্যালেন্ট সাপের অ্যান্টিভেনম এবং জলাতঙ্ক টিকাদান কর্নারে অ্যান্টি-র‍্যাবিস ভ্যাকসিন (ARV) সার্বক্ষণিক প্রদান করা হয় (হটলাইন: 0331-74011)।",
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
            <HeartPulse className="h-3.5 w-3.5 animate-pulse text-rose-600" />
            <span>জরুরি লাইফ-সেফটি ও ক্লিনিক্যাল ট্রমা প্রটোকল</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
            জরুরি প্রাথমিক চিকিৎসা ও ট্রমা প্রটোকল{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-rose-600 dark:text-rose-500 font-bold mt-1">
              (Emergency First Aid & Trauma Protocols in Feni)
            </span>
          </h1>

          {/* Subtitle */}
          <p
            id="first-aid-hub-bluf"
            className="mx-auto max-w-3xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed"
          >
            সাপে কাটা, আগুনে পোড়া, পানিতে ডোবা ও সিপিআর, হারপিক/কীটনাশক বিষক্রিয়া, কুকুর-বিড়ালের কামড় ও ইলেকট্রিক শকে প্রথম ৩ মিনিটে জীবনরক্ষাকারী সঠিক ক্লিনিক্যাল করণীয় এবং ক্ষতিকর ভুল ধারণা সম্পর্কে জানুন।
          </p>

          {/* Trust Metrics / Direct Feature Badges */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <Stethoscope className="h-3.5 w-3.5 text-primary" />
              BMDC চিকিৎসক প্যানেল অনুমোদিত
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-600" />
              বিশ্ব স্বাস্থ্য সংস্থা (WHO) গাইডলাইন
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <PhoneCall className="h-3.5 w-3.5 text-amber-600" />
              ফেনী সদর হাসপাতাল সরাসরি হটলাইন
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              ভয়েস ও জিরো-ক্লিক সামারি
            </span>
          </div>
          <div className="pt-1 flex justify-center">
            <InlineLanguageLink href="/en/emergency/first-aid" targetLocale="en" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-12">
        {/* Navigation Tabs Bar */}
        <EmergencyTabsNav activeTab="first-aid" />

        {/* 1. Direct Emergency 1-Tap Hotline Strip */}
        <EmergencyHotlineQuickBar />

        {/* 2. High-Density Structured Quick Action Table (AEO / GEO Matrix) */}
        <FirstAidActionTable protocols={FIRST_AID_PROTOCOLS} />

        {/* 3. Interactive Protocol Navigator & Comprehensive Guides */}
        <FirstAidNavigator initialProtocols={FIRST_AID_PROTOCOLS} />

        {/* 4. Doctor Reviewer E-E-A-T Attribution Card */}
        <FirstAidDoctorReviewerCard />

        {/* 5. How It Works & Purpose Section */}
        <FirstAidHowItWorks />

        {/* 6. Answer Engine Optimization (AEO) FAQ Section */}
        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={hubFaqItems}
          title="জরুরি প্রাথমিক চিকিৎসা ও বিষক্রিয়া প্রটোকল সম্পর্কিত সচরাচর জিজ্ঞাসা"
          subtitle="সাপে কাটা, আগুনে পোড়া, পানিতে ডোবা, বিষক্রিয়া ও সিপিআর বিষয়ক গুরুত্বপূর্ণ প্রশ্নের উত্তর।"
          badgeText="ফার্স্ট এইড জিজ্ঞাসা (FAQ)"
        />

        {/* 6. Community Network CTA */}
        <CommunityNetworkCTA hotline={contactSettings.hotline} />
      </div>
    </div>
  );
}
