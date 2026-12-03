import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import type { Member } from "@/services/db";
import JsonLd from "@/components/seo/JsonLd";
import { getEnHomepageJsonLd } from "@/lib/seo/homepageSchema";
import FAQSection from "@/components/landing/FAQSection";
import { LazyTestimonialsSection } from "@/components/landing/LazyLandingComponents";
import { HomepagePartnerGrid } from "@/components/landing/HomepagePartnerGrid";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingStats } from "@/components/landing/LandingStats";
import { LandingQuickServices } from "@/components/landing/LandingQuickServices";
import { LandingHowItWorks } from "@/components/landing/LandingHowItWorks";
import { LandingBenefits } from "@/components/landing/LandingBenefits";
import { LandingProbashiSpotlight } from "@/components/landing/LandingProbashiSpotlight";
import { LandingPricing } from "@/components/landing/LandingPricing";
import { LandingBlogSection } from "@/components/landing/LandingBlogSection";
import {
  getHomepageStats,
  getHomepagePartners,
  getHomepageBlogPosts,
} from "@/lib/homepageData";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { TOP_EN_BLOG_SLUG_SET } from "@/lib/seo/enBlogHelpers";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR reads/writes)

const EN_HOME_URL = `${SITE_URL}/en`;
const META_TITLE = "Health Club Feni | Doctors, Lab Tests & 10-30% Discounts";
const META_DESC =
  "Digital healthcare membership & clinical directory in Feni Sadar, Bangladesh: BMDC specialist doctors, lab test normal ranges, medicines & 10-30% partner discounts.";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESC,
  alternates: buildCanonicalAlternates(EN_HOME_URL, {
    bnUrl: SITE_URL,
    enUrl: EN_HOME_URL,
  }),
  keywords: [
    "Health Club Feni",
    "best doctors in feni",
    "feni diagnostic center",
    "hospitals in feni",
    "healthcare discounts in feni",
    "diagnostic test price in bangladesh",
    "medical discount membership bangladesh",
    "feni emergency ambulance",
  ],
  openGraph: {
    title: META_TITLE,
    description: META_DESC,
    url: EN_HOME_URL,
    siteName: "Health Club Feni",
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default async function EnglishHomePage() {
  const [stats, homepagePartners, contactSettings, blogPosts] = await Promise.all([
    getHomepageStats(),
    getHomepagePartners(6),
    getCachedContactSettings(),
    getHomepageBlogPosts(6),
  ]);

  const {
    hospitalCount,
    diagnosticCount,
    pharmacyCount,
    doctorCount,
    bloodDonorCount,
    ambulanceCount,
  } = stats;

  const sampleMember: Member = {
    id: "HC-2026-F982A",
    name: "Md. Ashraful Alam",
    phone: "01712345678",
    email: "ashraful@example.com",
    tier: "free",
    status: "active",
    joinedDate: "2026-01-15",
    expiryDate: "2027-01-15",
    totalSaved: 10500,
    address: "Mohipal, Feni",
    qrCodeUrl: "/images/sample-member-qr.webp",
  };

  const enMatchedBlogs = blogPosts.filter((post) =>
    TOP_EN_BLOG_SLUG_SET.has(post.slug.toLowerCase().trim())
  );
  const featuredBlogs = (enMatchedBlogs.length >= 3 ? enMatchedBlogs : blogPosts).slice(0, 3);

  const homepageJsonLd = getEnHomepageJsonLd();

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={homepageJsonLd} />

      {/* 1. HERO SECTION */}
      <LandingHero sampleMember={sampleMember} locale="en" />

      {/* 2. EMERGENCY & HEALTHCARE SERVICES HUB */}
      <LandingQuickServices
        doctorCount={doctorCount}
        bloodDonorCount={bloodDonorCount}
        ambulanceCount={ambulanceCount}
        locale="en"
      />

      {/* 2.5 STATS SECTION */}
      <LandingStats
        hospitalCount={hospitalCount}
        diagnosticCount={diagnosticCount}
        pharmacyCount={pharmacyCount}
        locale="en"
      />

      {/* 3. HOW IT WORKS SECTION */}
      <LandingHowItWorks locale="en" />

      {/* 4. MEMBERSHIP BENEFITS SECTION */}
      <LandingBenefits locale="en" />

      {/* 4.5 PROBASHI HEALTH CONCIERGE SPOTLIGHT */}
      <LandingProbashiSpotlight
        hotline={contactSettings?.whatsapp || contactSettings?.hotline || "01886763849"}
        locale="en"
      />

      {/* 5. PRICING PLANS SECTION */}
      <LandingPricing locale="en" />

      {/* 6. PARTNER DIRECTORY PREVIEW */}
      <section className="content-auto py-10 sm:py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-2 sm:space-y-3 text-center md:text-left">
              <span className="section-label">Partner Healthcare Network</span>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-secondary dark:text-white mt-1">
                Our Partner Hospitals &amp; Diagnostic Centers
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                Unlock exclusive 10-30% member discounts at contracted hospitals and labs in Feni Sadar.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/en/partner-hospitals"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-emerald-600/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 shrink-0 self-center md:self-end"
              )}
            >
              View All Partners &amp; Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HomepagePartnerGrid partners={homepagePartners} locale="en" />
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="content-auto py-10 sm:py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-8">
          <div className="text-center space-y-2 sm:space-y-3 max-w-xl mx-auto">
            <span className="section-label">Member Stories</span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-secondary dark:text-white mt-2">
              Real Healthcare Savings from Our Members
            </h2>
          </div>

          <LazyTestimonialsSection locale="en" />
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="py-10 sm:py-20 bg-gradient-to-r from-primary via-emerald-500 to-primary dark:from-primary-dark dark:via-emerald-600 dark:to-primary-dark relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-6">
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            Become a Health Club Member Today
          </h2>
          <p className="text-sm sm:text-lg text-white/85 max-w-xl mx-auto">
            Join for free and enjoy 10-30% member discounts at contracted hospitals and diagnostic centers in Feni Sadar.
          </p>
          <Link
            prefetch={false}
            href="/register?plan=free"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-white text-primary hover:bg-white/90 px-8 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            )}
          >
            Join for Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 9. HEALTHCARE BLOG & HOSPITAL GUIDES */}
      <LandingBlogSection posts={featuredBlogs} locale="en" />

      {/* 10. FAQ SECTION */}
      <section id="faq" className="content-auto py-10 sm:py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
          <div className="text-center space-y-2 sm:space-y-3 max-w-xl mx-auto">
            <span className="section-label">Questions &amp; Answers</span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-secondary dark:text-white mt-2">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Find answers to common questions about Health Club membership and Feni Sadar partner discounts.
            </p>
          </div>

          <FAQSection locale="en" />
        </div>
      </section>
    </div>
  );
}
