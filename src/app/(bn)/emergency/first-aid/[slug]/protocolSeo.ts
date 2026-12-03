import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { fitMetaDescription, fitMetaTitle } from "@/lib/seo/serpSnippetsHelper";
import { FirstAidProtocolItem } from "@/data/firstAidData";
import { Metadata } from "next";

function formatProtocolMetaTitle(titleBn: string, titleEn: string): string {
  void titleEn; // English title is served on `/en/emergency/first-aid/[slug]`
  const cleanBn = titleBn
    .replace(/\s*\([^)]*\)/g, "")
    .split(/(?:\s+[–—-]\s+|[:|])/)[0]
    .trim();
  const candidates = [
    `${cleanBn} - প্রাথমিক চিকিৎসা | হেলথ ক্লাব`,
    `${cleanBn} - জরুরি চিকিৎসা`,
    `${cleanBn} | হেলথ ক্লাব`,
    cleanBn,
  ];
  return candidates.find((c) => c.length <= 60) || fitMetaTitle(cleanBn, 60);
}

export function getProtocolMetadata(protocol: FirstAidProtocolItem): Metadata {
  const pageUrl = `${SITE_URL}/emergency/first-aid/${protocol.slug}`;
  const title = formatProtocolMetaTitle(protocol.titleBn, protocol.titleEn);
  const shortEn = protocol.titleEn.split(/[:|(–-]/)[0].trim();
  const baseBluf = protocol.blufAnswerBn.slice(0, 105).replace(/\s+\S*$/, "").trim();
  const rawDesc = `${shortEn} First Aid: ${baseBluf}। ফেনী জরুরি চিকিৎসা প্রটোকল ও হটলাইন।`;
  const description = fitMetaDescription(rawDesc, 140, 155);

  const keywords = [
    protocol.titleBn,
    protocol.titleEn,
    protocol.voiceSearchQueryBn,
    ...protocol.searchAliases,
    "ফেনী জরুরি প্রাথমিক চিকিৎসা",
    "feni emergency first aid",
    "ফেনী সদর হাসপাতাল জরুরি বিভাগ",
  ];

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(pageUrl, {
      bnUrl: pageUrl,
      enUrl: `${SITE_URL}/en/emergency/first-aid/${protocol.slug}`,
    }),
    keywords,
    openGraph: {
      title: `${protocol.titleBn} - তাৎক্ষণিক জীবনরক্ষাকারী ফার্স্ট এইড প্রটোকল`,
      description,
      url: pageUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "article",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: `${protocol.titleBn} - জরুরি প্রাথমিক চিকিৎসা নির্দেশিকা`,
      description: protocol.blufAnswerBn.slice(0, 160),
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

export function generateProtocolJsonLd(protocol: FirstAidProtocolItem) {
  const pageUrl = `${SITE_URL}/emergency/first-aid/${protocol.slug}`;

  // 1. Breadcrumbs
  const breadcrumbList = {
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
        name: "জরুরি সেবা",
        item: `${SITE_URL}/emergency`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "জরুরি প্রাথমিক চিকিৎসা",
        item: `${SITE_URL}/emergency/first-aid`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: protocol.titleBn,
        item: pageUrl,
      },
    ],
  };

  // 2. HowTo Schema for Step-by-Step Life-saving actions
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${protocol.titleBn} - জরুরি প্রাথমিক চিকিৎসা পদ্ধতি`,
    alternateName: `${protocol.titleEn} — Step-by-Step Emergency First Aid Protocol`,
    inLanguage: ["bn-BD", "en-BD"],
    description: `${protocol.blufAnswerBn} ${protocol.blufAnswerEn}`,
    step: protocol.immediateActions.map((step) => ({
      "@type": "HowToStep",
      position: step.stepNumber,
      name: step.titleEn
        ? `${step.stepNumber}. ${step.titleBn} (${step.titleEn})`
        : `${step.stepNumber}. ${step.titleBn}`,
      text: step.descriptionEn
        ? `${step.descriptionBn} ${step.descriptionEn}`
        : step.descriptionBn,
    })),
  };

  // 3. FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: ["bn-BD", "en-BD"],
    mainEntity: protocol.faqs.flatMap((faq) => {
      const items = [
        {
          "@type": "Question",
          name: faq.qBn,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.aBn,
          },
        },
      ];
      if (faq.qEn && faq.aEn) {
        items.push({
          "@type": "Question",
          name: faq.qEn,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.aEn,
          },
        });
      }
      return items;
    }),
  };

  // 4. MedicalWebPage Schema
  const medicalWebPage = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: `${protocol.titleBn} (${protocol.titleEn}) - জরুরি প্রাথমিক চিকিৎসা ও প্রটোকল`,
    alternateName: protocol.titleEn,
    url: pageUrl,
    inLanguage: ["bn-BD", "en-BD"],
    description: `${protocol.blufAnswerBn} ${protocol.blufAnswerEn}`,
    isPartOf: {
      "@type": "WebSite",
      name: "হেলথ ক্লাব (Health Club)",
      url: SITE_URL,
    },
    about: {
      "@type": "MedicalCondition",
      name: `${protocol.titleBn} (${protocol.titleEn})`,
      description: protocol.blufAnswerBn,
    },
    reviewedBy: {
      "@type": "Organization",
      name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
      alternateName: "Health Club Editorial Team",
      url: `${SITE_URL}/editorial-policy`,
    },
    publisher: {
      "@type": "Organization",
      name: "Health Club",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/member-card-logo.webp`,
      },
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [
        "#protocol-bluf",
        "#protocol-immediate-actions",
        "#protocol-prohibited-actions",
      ],
    },
  };

  return [breadcrumbList, howToSchema, faqSchema, medicalWebPage];
}

