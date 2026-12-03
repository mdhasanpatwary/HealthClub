import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { FIRST_AID_PROTOCOLS, FirstAidProtocolItem } from "@/data/firstAidData";
import { Metadata } from "next";

export function getFirstAidMetadata(): Metadata {
  const pageUrl = `${SITE_URL}/emergency/first-aid`;

  return {
    title: "জরুরি প্রাথমিক চিকিৎসা প্রটোকল | Emergency First Aid Feni",
    description:
      "জরুরি প্রাথমিক চিকিৎসা (Emergency First Aid Guide in Feni): সাপে কাটা, আগুনে পোড়া, পানিতে ডোবা ও বিষক্রিয়ায় জীবনরক্ষাকারী জরুরি পদক্ষেপ ও হটলাইন।",
    alternates: buildCanonicalAlternates(pageUrl, {
      bnUrl: pageUrl,
      enUrl: `${SITE_URL}/en/emergency/first-aid`,
    }),
    keywords: [
      "first aid in feni",
      "feni first aid",
      "ফেনী প্রাথমিক চিকিৎসা",
      "জরুরি প্রাথমিক চিকিৎসা নির্দেশিকা",
      "emergency first aid protocols bangladesh",
      "feni emergency first aid",
      "snake bite first aid bangladesh",
      "সাপে কাটা প্রাথমিক চিকিৎসা ফেনী",
      "পোড়া ক্ষতের প্রাথমিক চিকিৎসা",
      "সিপিআর দেওয়ার সঠিক নিয়ম",
      "হারপিক বিষক্রিয়া চিকিৎসা",
      "কুকুরে কামড়ালে জলাতঙ্ক টিকা ফেনী",
      "ইলেকট্রিক শক প্রাথমিক চিকিৎসা",
      "হেইমলিচ ম্যানুভার গাইড",
      "ফেনী সদর হাসপাতাল জরুরি বিভাগ ফোন নম্বর",
      "রক্তক্ষরণ বন্ধের প্রাথমিক চিকিৎসা",
    ],
    openGraph: {
      title: "জরুরি প্রাথমিক চিকিৎসা, বিষক্রিয়া ও ট্রমা প্রটোকল - হেলথ ক্লাব ফেনী",
      description:
        "জরুরি মুহূর্তে কী করবেন এবং ভুলেও কী করবেন না: সাপে কাটা, আগুনে পোড়া, পানিতে ডোবা ও বিষক্রিয়ার ভেরিফাইড ক্লিনিক্যাল প্রটোকল ও ফেনী সদর হাসপাতালের জরুরি হটলাইন।",
      url: pageUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "article",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: "জরুরি প্রাথমিক চিকিৎসা ও জীবনরক্ষাকারী প্রটোকল গাইড",
      description:
        "সাপে কাটা, পোড়া ক্ষত, বিষক্রিয়া ও সিপিআর-এর সঠিক ক্লিনিক্যাল পদক্ষেপ ও সরকারি হটলাইন。",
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

/**
 * Builds comprehensive Schema.org JSON-LD graph for First-Aid Protocols Hub.
 * Incorporates BreadcrumbList, MedicalWebPage, HowTo schemas, and FAQPage.
 */
export function generateFirstAidHubJsonLd(protocols: FirstAidProtocolItem[] = FIRST_AID_PROTOCOLS) {
  const pageUrl = `${SITE_URL}/emergency/first-aid`;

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
        name: "জরুরি স্বাস্থ্য সেবা",
        item: `${SITE_URL}/emergency`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "জরুরি প্রাথমিক চিকিৎসা ও ট্রমা প্রটোকল",
        item: pageUrl,
      },
    ],
  };

  // 2. HowTo Schemas for acute emergencies
  const howToSchemas = protocols.map((item) => ({
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: item.titleBn,
    description: item.blufAnswerBn,
    step: item.immediateActions.map((step) => ({
      "@type": "HowToStep",
      position: step.stepNumber,
      name: `${step.stepNumber}. ${step.titleBn}`,
      text: step.descriptionBn,
    })),
  }));

  // 3. Consolidated FAQPage schema
  const allFaqs = protocols.flatMap((item) => item.faqs);
  const generalHubFaqs = [
    {
      qBn: "মেডিকেল ইমার্জেন্সিতে জাতীয় জরুরি হটলাইন নম্বরগুলো কী কী?",
      aBn: "জাতীয় জরুরি সেবা ৯৯৯ (অ্যাম্বুলেন্স ও পুলিশ), স্বাস্থ্য বাতায়ন ১৬২৬৩ (টেলিমেডিসিন ডাক্তার), এবং ফেনী ২৫০ শয্যা জেনারেল হাসপাতালের জরুরি বিভাগের সরাসরি ফোন নম্বর 0331-74011।",
      qEn: "What are the national emergency hotline numbers in Bangladesh?",
      aEn: "National Emergency Service 999, Health Line 16263, and Feni 250-bed Sadar Hospital Emergency Room direct hotline 0331-74011.",
    },
    {
      qBn: "সাপে কাটা রোগীর জন্য ফেনী সদর হাসপাতালে কি অ্যান্টিভেনম পাওয়া যায়?",
      aBn: "হ্যাঁ, ফেনী ২৫০ শয্যা জেনারেল হাসপাতালের জরুরি বিভাগে বিনামূল্যে সরকারি পলিভ্যালেন্ট অ্যান্টিভেনম সার্বক্ষণিক মজুত থাকে।",
      qEn: "Is snakebite antivenom available at Feni Sadar Hospital?",
      aEn: "Yes, free polyvalent snake antivenom is available 24/7 at the emergency department of Feni 250-bed General Hospital.",
    },
    {
      qBn: "কুকুর বা বিড়ালের কামড়ের জলাতঙ্ক ভ্যাকসিন (Rabies Vaccine) কোথায় পাওয়া যায়?",
      aBn: "ফেনী সদর হাসপাতালের জলাতঙ্ক টিকাদান কর্নারে সরকারি অ্যান্টি-র‍্যাবিস ভ্যাকসিন (ARV) পাওয়া যায়। কামড়ের দিনই (Day 0) প্রথম ডোজ গ্রহণ করা আবশ্যক।",
      qEn: "Where is the rabies vaccine available after animal bites in Feni?",
      aEn: "Anti-rabies vaccines are administered at the Rabies Vaccination Corner of Feni 250-bed General Hospital. The first dose (Day 0) must be administered immediately.",
    },
  ];

  const combinedFaqList = [
    ...generalHubFaqs.flatMap((f) => [
      {
        "@type": "Question",
        name: f.qBn,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.aBn,
        },
      },
      {
        "@type": "Question",
        name: f.qEn,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.aEn,
        },
      },
    ]),
    ...allFaqs.map((f) => ({
      "@type": "Question",
      name: f.qBn,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.aBn,
      },
    })),
  ];

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: ["bn-BD", "en-BD"],
    mainEntity: combinedFaqList,
  };

  // 4. MedicalWebPage Schema
  const medicalWebPage = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "জরুরি প্রাথমিক চিকিৎসা, বিষক্রিয়া ও ট্রমা প্রটোকল গাইড (ফেনী)",
    alternateName: "Emergency First Aid, Poisoning & Trauma Clinical Protocols (Feni, Bangladesh)",
    url: pageUrl,
    inLanguage: ["bn-BD", "en-BD"],
    description:
      "সাপে কাটা, আগুনে পোড়া, পানিতে ডোবা, হারপিক/কীটনাশক বিষক্রিয়া, কুকুর-বিড়ালের কামড় ও বিদ্যুৎস্পৃষ্টতায় তাৎক্ষণিক জীবনরক্ষাকারী করণীয় ও নিষিদ্ধ ভুল ধারণার ক্লিনিক্যাল প্রটোকল।",
    isPartOf: {
      "@type": "WebSite",
      name: "হেলথ ক্লাব (Health Club)",
      url: SITE_URL,
    },
    about: protocols.map((item) => ({
      "@type": "MedicalCondition",
      name: item.titleBn,
      description: item.blufAnswerBn,
    })),
    reviewedBy: {
      "@type": "Organization",
      name: "হেলথ ক্লাব এডিটোরিয়াল টিম (Health Club Editorial Team)",
      url: SITE_URL,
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
        "#first-aid-hub-bluf",
        "#emergency-hotlines-quick-strip",
        "#protocol-quick-answers",
      ],
    },
  };

  return [breadcrumbList, medicalWebPage, faqPage, ...howToSchemas];
}
