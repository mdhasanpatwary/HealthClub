import { SITE_URL } from "@/lib/siteConfig";
import { SYMPTOMS_DATA, SymptomItem } from "@/data/symptomsData";

/**
 * Builds comprehensive Schema.org JSON-LD graph for the Symptoms Hub (/symptoms).
 * Strictly incorporates MedicalWebPage, BreadcrumbList, MedicalCondition, FAQPage,
 * and SpeakableSpecification for AI/GEO and Voice/AEO citation.
 */
export function generateSymptomsHubJsonLd(symptoms: SymptomItem[] = SYMPTOMS_DATA) {
  const pageUrl = `${SITE_URL}/symptoms`;

  // 1. Breadcrumbs
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "হোম (Home)",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "লক্ষণ নির্দেশিকা ও বিশেষজ্ঞ ডাক্তার (Symptom Checker & Specialist Triage)",
        item: pageUrl,
      },
    ],
  };

  // 2. Compact MedicalConditions ItemList (keeps JSON-LD concise for Edge/ISR limits)
  const topSymptoms = symptoms.slice(0, 15);
  const symptomDirectoryList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "লক্ষণ অনুযায়ী বিশেষজ্ঞ ডাক্তার তালিকা",
    numberOfItems: symptoms.length,
    itemListElement: topSymptoms.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.titleBn,
      url: `${SITE_URL}/symptoms/${item.slug}`,
    })),
  };

  // 3. Consolidated FAQPage schema
  const allFaqs = symptoms.flatMap((item) => item.faqs);
  const generalHubFaqs = [
    {
      qBn: "লক্ষণ অনুযায়ী সঠিক বিশেষজ্ঞ ডাক্তার কীভাবে নির্বাচন করবেন?",
      aBn: "হেলথ ক্লাবের লক্ষণ নির্দেশিকায় আপনার শারীরিক সমস্যার মূল উপসর্গ লিখে অনুসন্ধান করুন। প্রতিটি লক্ষণের পাশে উপযুক্ত স্পেশালিস্ট (যেমন: কার্ডিওলজিস্ট, অর্থোপেডিক সার্জন, গাইনী, নেফ্রোলজিস্ট) এবং ফেনী সদরে চেম্বার ও সিরিয়ালের সরাসরি লিঙ্ক পাবেন।",
      qEn: "How to choose the right specialist based on symptoms?",
      aEn: "Search your primary symptoms on the Health Club Symptom Navigator to find matched BMDC-registered specialties with direct links to local consultant directories in Feni.",
    },
    {
      qBn: "লক্ষণ দেখা দিলে কখন তাৎক্ষণিক জরুরি হাসপাতালে যাওয়া প্রয়োজন?",
      aBn: "বুকে পাথরের মতো চাপ বা তীব্র শ্বাসকষ্ট, শরীরের একপাশ অবশ হওয়া, অনবরত রক্তক্ষরণ, শিশুর উচ্চ জ্বরের খিঁচুনি বা পেটে তীব্র অসহ্য যন্ত্রণার মতো রেড-ফ্ল্যাগ লক্ষণ দেখা দিলে দেরি না করে তাৎক্ষণিক জাতীয় জরুরি নম্বর ৯৯৯ বা নিকটস্থ জরুরি হাসপাতালে যাওয়া আবশ্যক।",
      qEn: "When should you go to the emergency hospital immediately for symptoms?",
      aEn: "Red-flag indicators such as severe crushing chest pain, sudden numbness, uncontrolled bleeding, pediatric febrile convulsions, or board-like abdominal pain mandate immediate emergency hospital visits.",
    },
    {
      qBn: "লক্ষণ অনুযায়ী ডায়াগনস্টিক টেস্টে হেলথ ক্লাব মেম্বাররা কী সুবিধা পান?",
      aBn: "হেলথ ক্লাব কার্ডধারী সদস্যরা ফেনী সদরের অনুমোদিত পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে ইসিজি, রক্ত পরীক্ষা, আল্ট্রাসনোগ্রাম, এক্স-রে ও এমআরআই টেস্টে ১০-৩০% মেম্বার ছাড় সুবিধা পান।",
      qEn: "What diagnostic discount benefits do Health Club members receive?",
      aEn: "Health Club cardholders enjoy 10-30% member discounts on lab and imaging investigations across verified contracted partner diagnostic facilities in Feni Sadar.",
    },
  ];

  const combinedFaqList = [
    ...generalHubFaqs.map((f) => ({
      "@type": "Question",
      name: f.qBn,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.aBn,
      },
    })),
    ...allFaqs.slice(0, 5).map((f) => ({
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
    mainEntity: combinedFaqList,
  };

  // 4. Primary MedicalWebPage schema
  const medicalWebPage = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার ও জরুরি রেড-ফ্ল্যাগ গাইড | হেলথ ক্লাব",
    alternateName: "Symptom Checker, Causes & Specialist Doctor Guide | Health Club",
    url: pageUrl,
    inLanguage: ["bn-BD", "en-BD"],
    description:
      "বুকে ব্যথা, শ্বাসকষ্ট, পেটে তীব্র ব্যথা, প্রস্রাবে জ্বালাপোড়া, মাথা ঘোরা বা শিশুর জ্বরের মতো শারীরিক লক্ষণে কোন বিশেষজ্ঞ ডাক্তার দেখাবেন, প্রাথমিক করণীয় ও জরুরি রেড-ফ্ল্যাগ সতর্কতা জানুন।",
    isPartOf: {
      "@type": "WebSite",
      name: "হেলথ ক্লাব (Health Club)",
      url: SITE_URL,
    },
    about: topSymptoms.map((item) => ({
      "@type": "MedicalCondition",
      name: item.titleBn,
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
        "#symptoms-hub-bluf",
        "#emergency-red-flags-summary",
        "#symptom-quick-answers",
      ],
    },
  };

  return [breadcrumbList, medicalWebPage, faqPage, symptomDirectoryList];
}

/**
 * Builds Schema.org JSON-LD graph for a single symptom detail page (/symptoms/[slug]).
 */
export function generateSingleSymptomJsonLd(symptom: SymptomItem) {
  const pageUrl = `${SITE_URL}/symptoms/${symptom.slug}`;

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
        name: "লক্ষণ নির্দেশিকা",
        item: `${SITE_URL}/symptoms`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: symptom.popularQueryBn,
        item: pageUrl,
      },
    ],
  };

  // 2. MedicalCondition
  const englishDescription =
    symptom.blufAnswerEn ||
    `${symptom.titleEn}: Consult a ${symptom.specialtyNameEn} specialist in Feni for evidence-based evaluation and diagnostic testing.`;

  const medicalCondition = {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name: symptom.titleBn,
    alternateName: symptom.titleEn,
    description: `${symptom.blufAnswerBn} ${englishDescription}`,
    signOrSymptom: [
      {
        "@type": "MedicalSymptom",
        name: symptom.popularQueryBn,
      },
      ...symptom.queryAliases.map((alias) => ({
        "@type": "MedicalSymptom",
        name: alias,
      })),
    ],
    possibleTreatment: [
      {
        "@type": "MedicalTherapy",
        name: `${symptom.specialtyNameBn} কনসালটেশন`,
        alternateName: `${symptom.specialtyNameEn} Specialist Consultation`,
      },
    ],
    riskFactor: [
      ...symptom.redFlagsBn.map((rf) => ({
        "@type": "MedicalRiskFactor",
        name: rf,
      })),
      ...(symptom.redFlagsEn || []).map((rfEn) => ({
        "@type": "MedicalRiskFactor",
        name: rfEn,
      })),
    ],
  };

  // 3. FAQPage
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: ["bn-BD", "en-BD"],
    mainEntity: symptom.faqs.flatMap((f) => {
      const items = [
        {
          "@type": "Question",
          name: f.qBn,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.aBn,
          },
        },
      ];
      if (f.qEn && f.aEn) {
        items.push({
          "@type": "Question",
          name: f.qEn,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.aEn,
          },
        });
      }
      return items;
    }),
  };

  // 4. MedicalWebPage
  const medicalWebPage = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: `${symptom.popularQueryBn} হলে কোন ডাক্তার দেখাবেন ও করণীয় | হেলথ ক্লাব`,
    alternateName: `${symptom.titleEn} — Causes, Red Flags & Specialist Doctor Guide`,
    url: pageUrl,
    inLanguage: ["bn-BD", "en-BD"],
    description: symptom.blufAnswerBn,
    isPartOf: {
      "@type": "WebSite",
      name: "হেলথ ক্লাব (Health Club)",
      url: SITE_URL,
    },
    about: {
      "@type": "MedicalCondition",
      name: symptom.titleBn,
    },
    reviewedBy: {
      "@type": "Organization",
      name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
      alternateName: "Health Club Editorial Team",
      url: `${SITE_URL}/about-us`,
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
        "#symptom-bluf-answer",
        "#symptom-causes-actions",
        "#symptom-red-flags",
      ],
    },
  };

  return [breadcrumbList, medicalWebPage, medicalCondition, faqPage];
}
