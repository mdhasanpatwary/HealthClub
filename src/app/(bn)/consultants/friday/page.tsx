import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Stethoscope, HelpCircle, CalendarCheck } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import DoctorDirectory from "@/components/ui/DoctorDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { getDoctors } from "@/dal/doctorQueries";
import { toDoctorCardItem } from "@/lib/doctorFormat";
import { isDoctorFridaySpecialist } from "@/lib/doctorChamberUtils";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  generateFridayConsultantsJsonLd,
  DEFAULT_FRIDAY_CONSULTANTS_FAQS,
} from "../utils/consultantJsonLd";
import {
  getWhatsAppUniversalUrl,
  generateFridayDoctorConciergeMessage,
} from "@/lib/utils/whatsappHelper";
import { toBanglaNums } from "@/lib/utils";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes, on-demand revalidated on doctor updates)

export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = "ফেনী শুক্রবার ডাক্তার তালিকা ও সময়সূচী ২০২৬ | Friday Specialist Doctor in Feni [সিরিয়াল নম্বর]";
  const pageDesc = "ফেনী শুক্রবার ডাক্তার তালিকা (Friday Doctor in Feni): ঢাকা ও চট্টগ্রামের শীর্ষ ভিজিটিং প্রফেসর এবং বিশেষজ্ঞ চিকিৎসকদের চেম্বার শিডিউল, ভিজিট ফি ও সিরিয়াল নম্বর। টেস্টে পান ১০-৩০% মেম্বার ছাড়।";
  const canonicalUrl = `${SITE_URL}/consultants/friday`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [
      "friday doctor in feni",
      "feni friday doctor list",
      "feni friday specialist doctor",
      "friday doctor feni",
      "ফেনী শুক্রবার ডাক্তার তালিকা",
      "ফেনীতে শুক্রবার কোন কোন ডাক্তার বসেন",
      "শুক্রবার বিশেষজ্ঞ ডাক্তার ফেনী",
      "ঢাকা থেকে শুক্রবার ফেনীতে আসা ডাক্তার",
      "ফেনী ছুটির দিনের ডাক্তার",
      "ফেনী শুক্রবার ডাক্তার সিরিয়াল",
      "feni visiting doctor friday",
      "শুক্রবার চেম্বার শিডিউল ফেনী",
    ],
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl: `${SITE_URL}/en/consultants/friday`,
    }),
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function FridayConsultantsPage() {
  const allDoctors = await getDoctors();

  // Precompute Friday specialist count
  const fridayDoctors = allDoctors.filter(isDoctorFridaySpecialist);
  const fridayCount = fridayDoctors.length;

  const pageUrl = `${SITE_URL}/consultants/friday`;
  const jsonLdData = generateFridayConsultantsJsonLd({
    pageUrl,
    doctors: fridayDoctors.length > 0 ? fridayDoctors : allDoctors,
  });

  return (
    <div className="bg-background min-h-screen py-4 sm:py-12 pb-20 sm:pb-16">
      <JsonLd data={jsonLdData} />
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: "হোম", labelEn: "Home", href: "/" },
            { label: "বিশেষজ্ঞ ডাক্তার", labelEn: "Specialist Doctors", href: "/consultants" },
            { label: "শুক্রবার বিশেষজ্ঞ ডাক্তার", labelEn: "Friday Specialist Doctors" },
          ]}
        />

        {/* Hero Header & BLUF Answer Capsule */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>শুক্রবার স্পেশাল রোস্টার • ফেনী সদর ({toBanglaNums(fridayCount)} জন বিশেষজ্ঞ)</span>
          </div>

          <h1 id="friday-heading" className="font-heading text-xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            ফেনী শুক্রবার ডাক্তার তালিকা ও সময়সূচী{" "}
            <span className="block text-base sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Friday Specialist Doctors in Feni)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            ঢাকা ও চট্টগ্রামের সরকারি মেডিকেল কলেজের শীর্ষ ভিজিটিং প্রফেসর এবং ফেনী সদরের অভিজ্ঞ বিশেষজ্ঞ চিকিৎসকদের শুক্রবারের চেম্বার শিডিউল ও সরাসরি সিরিয়াল নম্বর।
          </p>
        </div>

        {/* BLUF Direct Answer Capsule for AI Engine Extraction (AEO & GEO) */}
        <div
          id="friday-intro-bluf"
          className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-card to-card p-4 sm:p-6 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
            <h2 className="font-heading font-extrabold text-sm sm:text-base text-foreground">
              এক নজরে ফেনী শুক্রবার বিশেষজ্ঞ চেম্বার ও সিরিয়াল নির্দেশিকা
            </h2>
          </div>
          <p className="geo-answer-capsule text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal">
            <strong className="text-foreground font-bold">সরাসরি উত্তর:</strong> ফেনী সদরের প্রধান প্রাইভেট হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলোতে প্রতি শুক্রবার ঢাকা (BSMMU, DMC, NICVD, BIRDEM, NITOR) ও চট্টগ্রাম মেডিকেল কলেজ হাসপাতালের ভিজিটিং প্রফেসর, সহযোগী অধ্যাপক এবং স্থানীয় প্রথিতযশা বিশেষজ্ঞ চিকিৎসকেরা বিশেষ চেম্বার পরিচালনা করেন। ছুটির দিন হওয়ায় দূর-দূরান্তের রোগী ও চাকুরিজীবী পরিবারের ভিড় বেশি থাকে, তাই অগ্রিম সিরিয়াল নিশ্চিত করার পরামর্শ দেওয়া হচ্ছে। এছাড়া ডাক্তারের প্রেসক্রিপশন অনুযায়ী প্রয়োজনীয় ডায়াগনস্টিক টেস্টে হেলথ ক্লাব মেম্বারদের জন্য ফেনী সদরের পার্টনার সেন্টারে রয়েছে <strong className="text-primary font-bold">১০-৩০% মেম্বার ছাড়</strong>।
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={getWhatsAppUniversalUrl("01886763849", generateFridayDoctorConciergeMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>শুক্রবারের সিরিয়ালে হোয়াটসঅ্যাপ সহায়তা</span>
            </a>
            <Link
              href="/consultants"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-muted/70 hover:bg-muted text-foreground font-semibold text-xs sm:text-sm border border-border/70 transition-colors"
            >
              <Stethoscope className="h-3.5 w-3.5 text-primary" />
              <span>সপ্তাহের সকল দিনের ডাক্তার তালিকা</span>
            </Link>
          </div>
        </div>

        {/* Doctor Directory Component Filtered to Friday Specialists */}
        <DoctorDirectory
          doctors={fridayDoctors.map(toDoctorCardItem)}
          initialDay={5}
          isFridayPage={true}
        />

        {/* High-Density Friday Q&A Section for Search Engine Answer Discovery */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 border-b border-border/60 pb-4">
            <HelpCircle className="h-5 w-5 text-primary shrink-0" />
            <div>
              <h2 className="font-heading font-bold text-base sm:text-xl text-foreground">
                ফেনীতে শুক্রবার ডাক্তার চেম্বার সংক্রান্ত সাধারণ জিজ্ঞাসা (FAQ)
              </h2>
              <p className="text-xs text-muted-foreground">
                রোগী ও স্বজনদের প্রায়শই জিজ্ঞাসিত গুরুত্বপূর্ণ প্রশ্ন ও সঠিক উত্তর
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {DEFAULT_FRIDAY_CONSULTANTS_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 space-y-2"
              >
                <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground flex items-start gap-2">
                  <span className="text-primary font-bold text-xs sm:text-sm shrink-0">
                    {toBanglaNums(idx + 1)}.
                  </span>
                  <span>{faq.question}</span>
                </h3>
                <p className="faq-answer text-xs sm:text-sm text-muted-foreground/90 leading-relaxed pl-4 sm:pl-5">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Community Network CTA */}
        <CommunityNetworkCTA />
      </div>
    </div>
  );
}
