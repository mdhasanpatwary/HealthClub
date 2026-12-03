import { Check, ShieldCheck } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import {
  LazyTestimonialsSection,
  LazySavingsCalculatorSection,
} from "@/components/landing/LazyLandingComponents";
import { LandingComparison } from "@/components/landing/LandingComparison";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import WhatsAppAssistanceCard from "@/components/common/WhatsAppAssistanceCard";
import {
  getDigitalMerchantReturnPolicy,
  getDigitalShippingDetails,
} from "@/lib/seo/productSchema";
import { MembershipPlanCards } from "@/components/membership/MembershipPlanCards";
import { MembershipRoiBreakdown } from "@/components/membership/MembershipRoiBreakdown";
import { PricingViewTracker } from "@/components/membership/PricingViewTracker";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export async function generateMetadata() {
  const ogTitle = "মেম্বারশিপ প্ল্যান ও কার্ড | Health Club Membership";
  const ogDesc = "মেম্বারশিপ প্ল্যান (Health Club Feni Membership): ফ্রি ও প্রিমিয়াম মেম্বার কার্ডে ফেনীর সেরা হাসপাতাল, ডায়াগনস্টিক ল্যাব ও টেস্টে পান ১০-৩০% মেম্বার ছাড়।";

  return {
    title: ogTitle,
    description: ogDesc,
    alternates: buildCanonicalAlternates(`${SITE_URL}/membership`, {
      bnUrl: `${SITE_URL}/membership`,
      enUrl: `${SITE_URL}/en/membership`,
    }),
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: `${SITE_URL}/membership`,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function MembershipPage() {
  const contact = await getCachedContactSettings();

  const benefitDetails = [
    { title: "হাসপাতাল ডিসকাউন্ট", desc: "যেকোনো অংশীদার হাসপাতালে শুধু ডিজিটাল মেম্বার কার্ড প্রদর্শন করে বিলের উপর ১০-৩০% ডিসকাউন্ট।", gradient: "from-emerald-500 to-green-600" },
    { title: "ডায়াগনস্টিক টেস্ট ছাড়", desc: "রক্ত পরীক্ষা, এক্স-রে সহ সকল প্যাথলজিক্যাল ও ইমেজিং পরীক্ষায় ১০-৩০% ডিসকাউন্ট।", gradient: "from-blue-500 to-cyan-600" },
    { title: "মডেল ফার্মেসি অফার", desc: "নির্ধারিত পার্টনার ফার্মেসিগুলো থেকে প্রয়োজনীয় ঔষধ ক্রয়ের ক্ষেত্রে ৫% থেকে ১০% ডিসকাউন্ট।", gradient: "from-violet-500 to-purple-600" },
    { title: "ফ্রি স্বাস্থ্য ক্যাম্প", desc: "নিয়মিত আয়োজিত ফ্রি ডায়াবেটিস চেকআপ, আই ক্যাম্প এবং রক্তচাপ পরীক্ষা।", gradient: "from-rose-500 to-pink-600" },
    { title: "প্রাইওরিটি স্বাস্থ্য সেবা", desc: "প্রিমিয়াম সদস্যদের জন্য রয়েছে সর্বোচ্চ ১৫-৩০% ছাড় এবং চেম্বার ও সিরিয়ালে অগ্রাধিকার সুবিধা (সীমিত সময়ের আর্লি-বার্ড অফারে বার্ষিক ফি মাত্র ৫০০ টাকা, পরে ৫,০০০ টাকা)।", gradient: "from-amber-500 to-orange-600" }
  ];

  const merchantReturnPolicy = getDigitalMerchantReturnPolicy();
  const digitalShippingDetails = getDigitalShippingDetails();

  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম",
          "item": SITE_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "মেম্বারশিপ",
          "item": `${SITE_URL}/membership`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Health Club Membership Card",
      "description": "Digital health discount membership card offering 10% to 30% discount at partner hospitals, diagnostic centers, and pharmacies.",
      "image": [
        `${SITE_URL}/og-image.png`,
        `${SITE_URL}/og-image.jpg`
      ],
      "url": `${SITE_URL}/membership`,
      "sku": "HC-MEMBERSHIP-CARD",
      "mpn": "HC-MEMBERSHIP-CARD",
      "brand": {
        "@type": "Brand",
        "name": "Health Club"
      },
      // Note: Do not attach static/hardcoded aggregateRating or Review objects on Product schema.
      // Add them dynamically only when verified membership reviews are stored in the database and rendered on page.
      "offers": [
        {
          "@type": "Offer",
          "name": "Free Member Plan",
          "price": "0",
          "priceCurrency": "BDT",
          "availability": "https://schema.org/InStock",
          "itemCondition": "https://schema.org/NewCondition",
          "url": `${SITE_URL}/membership`,
          "validFrom": `${new Date().getFullYear()}-01-01`,
          "priceValidUntil": `${new Date().getFullYear() + 1}-12-31`,
          "hasMerchantReturnPolicy": merchantReturnPolicy,
          "shippingDetails": digitalShippingDetails,
          "seller": {
            "@type": "Organization",
            "name": "Health Club",
            "url": SITE_URL
          }
        },
        {
          "@type": "Offer",
          "name": "Premium Member Annual Plan",
          "price": "500",
          "priceCurrency": "BDT",
          "availability": "https://schema.org/InStock",
          "itemCondition": "https://schema.org/NewCondition",
          "url": `${SITE_URL}/membership`,
          "validFrom": `${new Date().getFullYear()}-01-01`,
          "priceValidUntil": `${new Date().getFullYear() + 1}-12-31`,
          "hasMerchantReturnPolicy": merchantReturnPolicy,
          "shippingDetails": digitalShippingDetails,
          "seller": {
            "@type": "Organization",
            "name": "Health Club",
            "url": SITE_URL
          }
        }
      ]
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLdData} />

      {/* Page Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-light/50 via-emerald-50/20 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background py-8 sm:py-20 border-b border-border/60">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-32 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, #16a34a 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="section-label">প্ল্যান ও বিবরণী</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>ফেনী সদরের ভেরিফাইড পার্টনার নেটওয়ার্ক · ১০-৩০% ছাড়</span>
            </div>
            <InlineLanguageLink href="/en/membership" targetLocale="en" />
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white mt-2">
            সাশ্রয়ী স্বাস্থ্য মেম্বারশিপ প্ল্যান{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Health Club Feni Membership Plans)
            </span>
          </h1>
          <p className="text-xs sm:text-base text-muted-foreground max-w-xl mx-auto">
            আপনার পরিবারের প্রয়োজন ও বাজেট অনুযায়ী মানানসই প্ল্যানটি বেছে নিন।
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-20 space-y-10 sm:space-y-20">
        <PricingViewTracker source="membership_page" />

        {/* High-Converting Membership Plan Cards (Free vs. Premium VIP) */}
        <MembershipPlanCards />

        {/* Concrete ROI & Value Demonstration */}
        <MembershipRoiBreakdown />

        {/* WhatsApp Assisted Onboarding & Helpline Support Banner */}
        <div className="max-w-3xl mx-auto w-full">
          <WhatsAppAssistanceCard
            context="membership"
            variant="banner"
            whatsappNumber={contact.whatsapp}
            hotlineNumber={contact.hotline}
          />
        </div>

      </div>

      {/* Comparison Table */}
      <LandingComparison />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-20 space-y-10 sm:space-y-20">

        {/* Detailed Benefits Grid */}
        <div className="space-y-10">
          <div className="text-center space-y-3">
            <span className="section-label">বিস্তারিত মেম্বারশিপের সুবিধাসমূহ</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white mt-3">
              আমাদের সকল মেম্বারশিপ প্ল্যানেই নিচে উল্লেখ করা মৌলিক স্বাস্থ্য সুবিধা ও ক্যাশলেস ডিসকাউন্ট কভারেজ অন্তর্ভুক্ত থাকে।
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {benefitDetails.map((benefit, index) => (
              <div key={index} className="group flex gap-4 p-6 rounded-2xl border border-border/80 bg-background dark:bg-slate-900 hover:border-primary/20 hover-lift shadow-sm overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/3 group-hover:to-transparent transition-all duration-500 rounded-2xl" />
                <div className={`relative h-10 w-10 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center shrink-0 shadow-md`}>
                  <Check className="h-4.5 w-4.5 text-white" />
                </div>
                <div className="relative">
                  <h4 className="font-heading font-bold text-secondary dark:text-white text-base">
                    {benefit.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Savings Calculator Section */}
        <div className="border-t border-border/60 pt-12 sm:pt-16">
          <LazySavingsCalculatorSection />
        </div>

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Member Reviews & Testimonials Section */}
        <div className="space-y-6 sm:space-y-8 border-t border-border/60 pt-12 sm:pt-16">
          <div className="text-center space-y-2 sm:space-y-3 max-w-xl mx-auto">
            <span className="section-label">সদস্যদের অভিজ্ঞতা ও রিভিউ</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white mt-2">
              আমাদের কার্ড ব্যবহারকারীদের বাস্তব অভিজ্ঞতা
            </h2>
          </div>

          <LazyTestimonialsSection />
        </div>

      </div>
    </div>
  );
}

