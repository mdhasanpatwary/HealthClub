import { notFound } from "next/navigation";
import {
  Sparkles,
  ShieldCheck,
  Tag,
  MapPin,
  Building2,
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import PartnerDirectory from "@/components/ui/PartnerDirectory";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { getPartnersAction } from "@/app/actions/partnerActions";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  getAllPartnerCategorySlugs,
  getPartnerCategorySeoConfig,
} from "@/data/partnerCategorySeoData";
import { generatePartnerCategoryJsonLd } from "@/app/(bn)/partner-hospitals/utils/hospitalJsonLd";

export const revalidate = false;
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ type: string }>;
}

const CATEGORY_COPY_EN: Record<
  "hospital" | "diagnostic" | "pharmacy",
  {
    title: string;
    desc: string;
    badge: string;
    h1: string;
    highlights: Array<{ title: string; desc: string }>;
    faqs: Array<{ q: string; a: string }>;
  }
> = {
  hospital: {
    title: "Partner Private Hospitals in Feni Sadar | 10-30% Discount",
    desc: "Verified private partner hospitals in Feni Sadar offering 10-30% Health Club member discounts on cabin rent, bed charges, and surgical care.",
    badge: "Feni Sadar Partner Hospital Network",
    h1: "Partner Private Hospitals in Feni Sadar",
    highlights: [
      { title: "10-30% Member Discount", desc: "Verified savings on cabins, beds & eligible services" },
      { title: "Verified Private Hospitals", desc: "Modern operation theaters & inpatient monitoring" },
      { title: "Direct Hotline & Serials", desc: "Fast emergency admission & chamber coordination" },
    ],
    faqs: [
      {
        q: "What discounts do members receive at Feni Sadar partner hospitals?",
        a: "Presenting your Health Club digital QR card unlocks 10-30% member discounts on cabin rent, diagnostic panels, and eligible inpatient billing at contracted Feni Sadar hospitals.",
      },
      {
        q: "Are partner hospital discounts available outside Feni Sadar?",
        a: "Contracted partner hospitals are strictly located in Feni Sadar. Patients from Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, and Fulgazi receive full 10-30% discounts when visiting Feni Sadar partners.",
      },
    ],
  },
  diagnostic: {
    title: "Partner Diagnostic Centers in Feni Sadar | 10-30% Lab Discount",
    desc: "Contracted diagnostic centers and pathology labs in Feni Sadar offering 10-30% Health Club member discounts on blood tests, X-ray, USG, CT, and MRI.",
    badge: "Feni Sadar Diagnostic & Lab Network",
    h1: "Partner Diagnostic Centers in Feni Sadar",
    highlights: [
      { title: "10-30% Lab Test Discount", desc: "Save on CBC, HbA1c, Lipid, X-ray, USG & MRI" },
      { title: "Automated Lab Equipment", desc: "Accurate digital pathology & radiology reports" },
      { title: "Instant QR Verification", desc: "Zero paperwork at billing counters" },
    ],
    faqs: [
      {
        q: "Which diagnostic tests are covered under the 10-30% discount?",
        a: "Most routine blood tests, hormone panels, X-ray, ultrasound, ECG, CT scan, and MRI services at contracted Feni Sadar diagnostic centers qualify for 10-30% member discounts.",
      },
      {
        q: "How do I claim the diagnostic discount?",
        a: "Show your active Health Club digital membership card at the reception counter before billing.",
      },
    ],
  },
  pharmacy: {
    title: "Partner Model Pharmacies in Feni Sadar | Member Savings",
    desc: "Verified model pharmacies in Feni Sadar offering 5-10% Health Club member discounts on genuine prescription medicines.",
    badge: "Feni Sadar Model Pharmacy Network",
    h1: "Partner Model Pharmacies in Feni Sadar",
    highlights: [
      { title: "5-10% Medicine Savings", desc: "Instant member discount on essential prescriptions" },
      { title: "Authentic Pharmaceuticals", desc: "Temperature-controlled genuine medicine stock" },
      { title: "10-30% on Lab Tests", desc: "Combine with diagnostic partner discounts in Feni Sadar" },
    ],
    faqs: [
      {
        q: "How much discount is available at partner pharmacies?",
        a: "Health Club members receive 5-10% discounts on eligible medicines at contracted model pharmacies in Feni Sadar.",
      },
      {
        q: "Do I need a prescription for Rx medicines?",
        a: "Yes, a valid doctor's prescription is required for prescription-only medications.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return getAllPartnerCategorySlugs().map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps) {
  const { type } = await params;
  const seo = getPartnerCategorySeoConfig(type);
  if (!seo) notFound();

  const copy = CATEGORY_COPY_EN[seo.slug];
  const bnUrl = `${SITE_URL}/partner-hospitals/category/${seo.slug}`;
  const enUrl = `${SITE_URL}/en/partner-hospitals/category/${seo.slug}`;

  return {
    title: copy.title,
    description: copy.desc,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title: copy.title,
      description: copy.desc,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.desc,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function EnglishPartnerCategoryPage({ params }: PageProps) {
  const { type } = await params;
  const seo = getPartnerCategorySeoConfig(type);
  if (!seo) notFound();

  const copy = CATEGORY_COPY_EN[seo.slug];
  const allPartners = await getPartnersAction();
  const categoryPartners = allPartners.filter((p) => p.category === seo.slug);
  const pageUrl = `${SITE_URL}/en/partner-hospitals/category/${seo.slug}`;

  const jsonLdData = generatePartnerCategoryJsonLd({
    pageUrl,
    seo,
    categoryPartners,
  });

  return (
    <div className="bg-background min-h-screen py-4 sm:py-10">
      <JsonLd data={jsonLdData} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Partner Facilities", href: "/en/partner-hospitals" },
              { label: seo.nameEn },
            ]}
          />
          <InlineLanguageLink href={`/partner-hospitals/category/${seo.slug}`} targetLocale="bn" />
        </div>

        <header className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            {copy.h1}
          </h1>
          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {copy.desc}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {copy.highlights.map((highlight, idx) => (
            <div
              key={highlight.title}
              className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-card border border-border/80 shadow-xs"
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                {idx === 0 && <Tag className="h-5 w-5" />}
                {idx === 1 && <ShieldCheck className="h-5 w-5" />}
                {idx === 2 && <Building2 className="h-5 w-5" />}
              </div>
              <div>
                <h2 className="text-xs sm:text-sm font-bold text-foreground">{highlight.title}</h2>
                <p className="text-[11px] sm:text-xs text-muted-foreground">{highlight.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground">
          <div className="flex items-center gap-2 font-bold text-primary">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>Feni Sadar Contracted Network</span>
          </div>
          <p className="mt-1.5 text-muted-foreground leading-relaxed">
            All contracted Health Club partner facilities are located in Feni Sadar (Trunk Road, SSK Road, Hospital Road). Patients from Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, and Fulgazi can visit any Feni Sadar partner below to enjoy 10-30% member discounts.
          </p>
        </div>

        <section className="bg-muted/30 border border-border/80 rounded-3xl p-3.5 sm:p-8 space-y-4">
          <PartnerDirectory
            partners={categoryPartners}
            initialCategory={seo.slug}
            isCategoryPage={true}
            locale="en"
          />
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Frequently Asked Questions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {copy.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-4 space-y-1.5">
                <h3 className="font-bold text-sm text-foreground">{faq.q}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
