import ContactForm from "@/components/landing/ContactForm";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import AdSenseUnit from "@/components/ads/AdSenseUnit";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "যোগাযোগ ও কাস্টমার কেয়ার | Contact Us - Health Club Feni",
  description: "যোগাযোগ করুন (Contact Health Club Feni): হেলথ ক্লাব কাস্টমার কেয়ার হটলাইন, অফিস ঠিকানা, ইমেইল ও সরাসরি হোয়াটসঅ্যাপ সহায়তার মাধ্যম।",
  alternates: buildCanonicalAlternates(`${SITE_URL}/contact`, {
    bnUrl: `${SITE_URL}/contact`,
    enUrl: `${SITE_URL}/en/contact`,
  }),
  openGraph: {
    title: "যোগাযোগ ও কাস্টমার কেয়ার | Contact Us - Health Club Feni",
    description: "যোগাযোগ করুন (Contact Health Club Feni): হেলথ ক্লাব কাস্টমার কেয়ার হটলাইন, অফিস ঠিকানা, ইমেইল ও সরাসরি হোয়াটসঅ্যাপ সহায়তার মাধ্যম।",
    url: `${SITE_URL}/contact`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "যোগাযোগ ও কাস্টমার কেয়ার | Contact Us - Health Club Feni",
    description: "যোগাযোগ করুন (Contact Health Club Feni): হেলথ ক্লাব কাস্টমার কেয়ার হটলাইন, অফিস ঠিকানা, ইমেইল ও সরাসরি হোয়াটসঅ্যাপ সহায়তার মাধ্যম।",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default async function ContactPage() {
  const contactSettings = await getCachedContactSettings();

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
          name: "যোগাযোগ করুন",
          item: `${SITE_URL}/contact`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "হেলথ ক্লাবের সাথে যোগাযোগ",
      url: `${SITE_URL}/contact`,
      description: "Contact channel for Health Club members and partner healthcare facilities.",
    },
  ];

  return (
    <div className="bg-background min-h-screen py-12">
      <JsonLd data={jsonLdData} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-extrabold text-primary tracking-widest uppercase">
            যোগাযোগ করুন
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white">
            আমাদের সাথে যোগাযোগ করুন{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Contact Health Club Feni)
            </span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            মেম্বারশিপ নিয়ে আপনার যেকোনো প্রশ্ন, পার্টনার হতে আবেদন অথবা যেকোনো পরামর্শ জানাতে আমাদের মেসেজ দিন।
          </p>
        </div>

        {/* Contact Form Wrapper */}
        <div className="bg-muted/30 border border-border/80 rounded-3xl p-6 sm:p-8">
          <ContactForm initialSettings={contactSettings} />
        </div>

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Help Center CTA */}
        <div className="max-w-2xl mx-auto text-center space-y-4 pt-6">
          <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
            সাধারণ জিজ্ঞাসাগুলোর উত্তর খুঁজছেন?
          </h3>
          <p className="text-sm text-muted-foreground">
            রেজিস্ট্রেশন, ভেরিফিকেশন এবং ডিসকাউন্ট নিয়ে বিস্তারিত ও সচরাচর জিজ্ঞাসিত প্রশ্নগুলোর দ্রুত উত্তর জানতে FAQ পেজটি দেখতে পারেন।
          </p>
          <div>
            <Link
              prefetch={false}
              href="/#faq"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-primary text-primary hover:bg-primary-light"
              )}
            >
              জিজ্ঞাসা ও উত্তরমালা (FAQ) দেখুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
