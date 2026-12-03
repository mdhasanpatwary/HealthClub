import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  PhoneCall,
  HelpCircle,
  MessageCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { MembershipPlanCards } from "@/components/membership/MembershipPlanCards";
import { PricingViewTracker } from "@/components/membership/PricingViewTracker";
import { LazyTestimonialsSection } from "@/components/landing/LazyLandingComponents";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
import {
  getDigitalMerchantReturnPolicy,
  getDigitalShippingDetails,
} from "@/lib/seo/productSchema";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
  formatBdPhoneE164,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/membership`;
const BN_URL = `${SITE_URL}/membership`;

const EN_MEMBERSHIP_FAQS = [
  {
    q: "How much does a Health Club membership card cost in Feni?",
    a: "Health Club offers two tiers: a Free Basic Digital Card (BDT 0 forever) giving 10-25% member discounts, and a Premium Annual Membership (BDT 500/year) unlocking 15-30% partner discounts, up to 6 family member add-ons, and dedicated Probashi parent coordination.",
  },
  {
    q: "Where can I use the Health Club digital discount card?",
    a: "Your digital QR membership card is accepted strictly at Health Club contracted partner hospitals, clinics, and diagnostic centers inside Feni Sadar. Present your digital ID at the billing desk before payment.",
  },
  {
    q: "Can expatriates (NRBs) activate membership for parents living in Feni?",
    a: "Yes. Probashi (NRB) family members working abroad can register their parents in Feni online or via WhatsApp concierge, covering parents for doctor serials and 10-30% diagnostic discounts at verified Feni Sadar partner labs.",
  },
  {
    q: "How quickly is my digital Health Club card activated?",
    a: "Free digital cards activate instantaneously upon registration at healthclubfeni.com/register. You receive a live Digital QR Card on your mobile dashboard with zero paper wait times.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const title = "Health Club Membership Feni — Digital Medical Discount Card (BDT 0 & 500/Yr)";
  const description =
    "Join Health Club Feni for a free digital health card (BDT 0) or Premium Annual Card (BDT 500/yr) to get 10-30% member discounts at Feni Sadar partner hospitals & labs.";

  return {
    title,
    description,
    keywords: [
      "health club membership feni",
      "medical discount card bangladesh",
      "feni health card registration",
      "10-30% diagnostic discount feni",
      "family healthcare membership feni",
      "free digital health card bd",
    ],
    alternates: buildCanonicalAlternates(PAGE_URL, {
      bnUrl: BN_URL,
      enUrl: PAGE_URL,
    }),
    openGraph: {
      title,
      description,
      url: PAGE_URL,
      siteName: SITE_NAP.nameEn,
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function EnglishMembershipPage() {
  const contact = await getCachedContactSettings();
  const hotlineE164 = formatBdPhoneE164(contact.hotline || SITE_NAP.hotlineE164);
  const waUrl = getWhatsAppUniversalUrl(
    contact.whatsapp || contact.hotline || SITE_NAP.hotlineLocal,
    "Hello Health Club, I would like to activate a Health Club Membership Card for Feni."
  );

  const merchantReturnPolicy = getDigitalMerchantReturnPolicy();
  const shippingDetails = getDigitalShippingDetails();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Health Club Feni Digital Health Membership Plans",
        description:
          "Compare Free (BDT 0) and Premium (BDT 500/year) digital health membership cards for 10-30% member discounts at Feni Sadar partner hospitals and diagnostic centers.",
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        mainEntity: {
          "@type": "Product",
          name: "Health Club Digital Health Membership Card",
          description:
            "Digital QR health membership card providing 10-30% member discounts on diagnostic tests and hospital services at contracted partner facilities in Feni Sadar, Bangladesh.",
          brand: {
            "@type": "Organization",
            name: "Health Club",
          },
          offers: [
            {
              "@type": "Offer",
              name: "Free Basic Digital Membership",
              price: "0",
              priceCurrency: "BDT",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/register`,
              hasMerchantReturnPolicy: merchantReturnPolicy,
              shippingDetails,
            },
            {
              "@type": "Offer",
              name: "Premium Annual Family Membership",
              price: "500",
              priceCurrency: "BDT",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/en/membership`,
              hasMerchantReturnPolicy: merchantReturnPolicy,
              shippingDetails,
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Membership Plans", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        mainEntity: EN_MEMBERSHIP_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLd} />

      {/* Page Hero (1:1 parity with /membership) */}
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
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Membership Plans" },
              ]}
            />
            <InlineLanguageLink href="/membership" targetLocale="bn" />
          </div>

          <div className="text-center space-y-3 sm:space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="section-label">Plans &amp; Details</span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold shadow-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Verified Feni Sadar Partner Network · 10-30% Off</span>
              </div>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white mt-2">
              Affordable Healthcare Membership Plans{" "}
              <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
                (Health Club Feni Membership Plans)
              </span>
            </h1>
            <p className="text-xs sm:text-base text-muted-foreground max-w-xl mx-auto">
              Choose the plan that fits your family&apos;s healthcare needs and budget. Activate a Free Digital QR Card (BDT 0) or upgrade to Premium (BDT 500/year).
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-20 space-y-10 sm:space-y-16">
        <PricingViewTracker source="en_membership_page" />

        {/* Shared Membership Plan Cards (1:1 parity with /membership) */}
        <MembershipPlanCards locale="en" />

        {/* How It Works & Verification */}
        <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-foreground">
            3 Steps to Use Your Health Club Card in Feni Sadar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-border/70 p-5 space-y-2">
              <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">Step 1</p>
              <h3 className="font-bold text-base">Register Online in 1 Minute</h3>
              <p className="text-sm text-muted-foreground">
                Sign up using your Bangladeshi phone number or Google account to receive a live digital QR card.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 p-5 space-y-2">
              <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">Step 2</p>
              <h3 className="font-bold text-base">Visit a Feni Sadar Partner</h3>
              <p className="text-sm text-muted-foreground">
                Choose any contracted hospital or lab listed on our{" "}
                <Link href="/en/partner-hospitals" prefetch={false} className="text-emerald-700 dark:text-emerald-400 underline">
                  Partner Directory
                </Link>
                .
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 p-5 space-y-2">
              <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">Step 3</p>
              <h3 className="font-bold text-base">Verify &amp; Save 10-30%</h3>
              <p className="text-sm text-muted-foreground">
                Show your digital Member ID at the reception counter before billing to apply 10-30% discounts.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-emerald-900 dark:text-emerald-200">
              <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>Need activation help for senior citizens or families?</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Help
              </a>
              <a
                href={`tel:${hotlineE164}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <PhoneCall className="h-4 w-4" />
                Call Support: {toAsciiSafePhone(contact.hotline || SITE_NAP.hotlineLocal)}
              </a>
            </div>
          </div>
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Member Reviews & Testimonials Section */}
        <div className="space-y-6 sm:space-y-8 border-t border-border/60 pt-10 sm:pt-12">
          <div className="text-center space-y-2 sm:space-y-3 max-w-xl mx-auto">
            <span className="section-label">Member Reviews</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white mt-2">
              Real Experiences from Health Club Members
            </h2>
          </div>
          <LazyTestimonialsSection locale="en" />
        </div>

        {/* FAQs */}
        <section id="faq-section" className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <h2 className="text-2xl font-bold text-foreground">
              Frequently Asked Questions (Membership)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EN_MEMBERSHIP_FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <h3 className="font-bold text-base text-foreground">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function toAsciiSafePhone(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
}
