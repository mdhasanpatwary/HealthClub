import type { Metadata } from "next";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { fitEnTitle, fitEnDescription } from "@/lib/seo/enTestReportSeo";
import { FIRST_AID_PROTOCOLS, FirstAidProtocolItem } from "@/data/firstAidData";

export const EN_FIRST_AID_HUB_FAQS = [
  {
    qEn: "Which hospital in Feni handles 24/7 life-threatening emergencies like snakebite, severe burns, or poisoning?",
    aEn: "The 250-Bed Feni General (Sadar) Hospital Emergency Department provides 24/7 government emergency resuscitation, polyvalent snakebite antivenom, rabies post-exposure vaccination, and trauma stabilization. Dial 999 or the official Feni Sadar Hospital casualty desk immediately for critical emergencies.",
  },
  {
    qEn: "Can these emergency first-aid guides replace hospital emergency care?",
    aEn: "No. Evidence-based first aid stabilizes the patient and prevents harmful folk remedies during the critical minutes before ambulance arrival or emergency hospital admission. Always call 999 or transport severe cases straight to a 24/7 emergency room.",
  },
  {
    qEn: "Where can I find an ICU or AC ambulance in Feni at night?",
    aEn: "Health Club's verified 24/7 Ambulance Directory lists ICU, AC, non-AC, and freezer ambulance driver contacts serving Feni Sadar, upazilas, Dhaka, and Chattogram highways.",
  },
] as const;

export function getEnFirstAidHubMetadata(): Metadata {
  const enUrl = `${SITE_URL}/en/emergency/first-aid`;
  const bnUrl = `${SITE_URL}/emergency/first-aid`;
  const title = "Emergency First Aid Protocols Bangladesh | Health Club Feni";
  const description = fitEnDescription(
    "Verified step-by-step emergency first-aid protocols in Bangladesh & Feni: snakebite, burns, CPR, choking, poisoning, drowning & red flag hospital guidance."
  );

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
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

export function generateEnFirstAidHubJsonLd(
  protocols: FirstAidProtocolItem[] = FIRST_AID_PROTOCOLS
) {
  const pageUrl = `${SITE_URL}/en/emergency/first-aid`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency First Aid (EN)", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: "Emergency First Aid & Life-Saving Protocols Guide in Feni, Bangladesh",
      description:
        "Clinical first-aid guides covering snakebite antivenom protocol, burns, heart attack CPR, choking, household poisoning, electrical shock, and Feni emergency rooms.",
      url: pageUrl,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#en-first-aid-summary", "#en-first-aid-faq"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Life-Saving First Aid Protocols",
      numberOfItems: protocols.length,
      itemListElement: protocols.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.titleEn,
        url: `${pageUrl}/${p.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_FIRST_AID_HUB_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.qEn,
        acceptedAnswer: { "@type": "Answer", text: faq.aEn },
      })),
    },
  ];
}

export function getEnFirstAidProtocolMetadata(protocol: FirstAidProtocolItem): Metadata {
  const enUrl = `${SITE_URL}/en/emergency/first-aid/${protocol.slug}`;
  const bnUrl = `${SITE_URL}/emergency/first-aid/${protocol.slug}`;
  const cleanTitle = protocol.titleEn.split("(")[0].trim();
  const title = fitEnTitle(`${cleanTitle} | First Aid Guide`);
  const description = fitEnDescription(protocol.blufAnswerEn);

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title: `${cleanTitle} — Emergency First Aid Protocol`,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "article",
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

export function generateEnFirstAidProtocolJsonLd(protocol: FirstAidProtocolItem) {
  const pageUrl = `${SITE_URL}/en/emergency/first-aid/${protocol.slug}`;
  const enFaqs = protocol.faqs.filter((f) => f.qEn && f.aEn);

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Emergency First Aid (EN)",
          item: `${SITE_URL}/en/emergency/first-aid`,
        },
        { "@type": "ListItem", position: 3, name: protocol.titleEn, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: protocol.titleEn,
      description: protocol.blufAnswerEn,
      url: pageUrl,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#en-protocol-bluf", "#en-protocol-steps"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `First Aid Steps: ${protocol.titleEn}`,
      description: protocol.blufAnswerEn,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      step: protocol.immediateActions.map((s) => ({
        "@type": "HowToStep",
        position: s.stepNumber,
        name: s.titleEn || s.titleBn,
        text: s.descriptionEn || s.descriptionBn,
      })),
    },
    ...(enFaqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
            mainEntity: enFaqs.map((f) => ({
              "@type": "Question",
              name: f.qEn,
              acceptedAnswer: { "@type": "Answer", text: f.aEn },
            })),
          },
        ]
      : []),
  ];
}
