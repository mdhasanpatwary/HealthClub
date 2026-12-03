import type { Metadata } from "next";
import { PhoneForwarded, PhoneCall, ShieldAlert, HelpCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { getEmergencyDataAction } from "@/app/actions/emergencyAdminActions";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
  formatBdPhoneE164,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/emergency/hotlines`;
const BN_URL = `${SITE_URL}/emergency/hotlines`;
const PAGE_TITLE = "Emergency Hotlines in Feni | Hospital, Oxygen & 999";
const PAGE_DESC =
  "Verified 24/7 emergency phone numbers in Feni: 250-Bed Feni Sadar Hospital emergency, medical oxygen cylinder delivery, Red Crescent, Fire Service & 999.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, {
    bnUrl: BN_URL,
    enUrl: PAGE_URL,
  }),
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Health Club Feni",
    type: "website",
    locale: SITE_LOCALE_CONFIG.en.ogLocale,
    alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const EN_HOTLINE_FAQS = [
  {
    q: "What is Feni 250-Bed General Hospital's 24/7 emergency number?",
    a: "Call 0331-74011 directly for the 24/7 emergency department at Feni 250-Bed General Hospital.",
  },
  {
    q: "How can I get emergency medical oxygen cylinders in Feni?",
    a: "Call the Feni Oxygen Cylinder helpline (01815-998877) for fast refilling, flow-meter setup, and home delivery.",
  },
  {
    q: "What are the national toll-free emergency & health numbers?",
    a: "Dial 999 for national police, ambulance, and fire emergencies, and 16263 for Bangladesh Government Shastho Batayon 24/7 telemedicine.",
  },
];

export default async function EnglishEmergencyHotlinesPage() {
  const { hotlines } = await getEmergencyDataAction();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency", item: `${SITE_URL}/en/emergency` },
        { "@type": "ListItem", position: 3, name: "Hotlines", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_HOTLINE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Emergency", href: "/en/emergency" },
              { label: "Emergency Hotlines" },
            ]}
          />
          <InlineLanguageLink href="/emergency/hotlines" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 text-xs font-bold uppercase tracking-wider">
            <PhoneForwarded className="h-3.5 w-3.5" />
            <span>Verified Emergency Hotlines • Feni</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Emergency Hotlines, Hospitals &amp; Oxygen Support in Feni
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Direct 24/7 contact numbers for Feni Sadar Hospital, medical oxygen cylinder supply, Red Crescent blood center, fire service, and national helplines.
          </p>
        </header>

        <EmergencyTabsNav activeTab="hotlines" locale="en" />

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotlines.map((item) => {
            const titleEn = item.titleEn || item.titleBn;
            const catEn = item.category.replace("_", " ").toUpperCase();
            const descEn = item.descriptionEn || item.descriptionBn || "24/7 Emergency Support";
            const phoneDisplay = toAsciiDigits(item.phone);
            const telHref =
              item.phone.replace(/[^0-9]/g, "").length <= 5
                ? `tel:${toAsciiDigits(item.phone).replace(/[^0-9]/g, "")}`
                : `tel:${formatBdPhoneE164(item.phone)}`;

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-border/80 bg-card p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2">
                  <Badge variant="outline" className="text-xs font-semibold">
                    <ShieldAlert className="h-3 w-3 mr-1 text-amber-600" />
                    {catEn}
                  </Badge>
                  <h2 className="font-heading text-base font-bold text-foreground">{titleEn}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">{descEn}</p>
                </div>

                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>Call: {phoneDisplay}</span>
                </a>
              </article>
            );
          })}
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-amber-600" />
            <h2 className="text-xl font-bold text-foreground">Hotline FAQs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EN_HOTLINE_FAQS.map((faq) => (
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
