import { SITE_URL } from "@/lib/siteConfig";
import {
  ALL_DIAGNOSTIC_TESTS,
  DiagnosticTestItem,
} from "@/data/diagnosticTestsCatalog";

/**
 * Builds Schema.org JSON-LD graph for the Diagnostic Tests & Preparation Hub (/tests).
 * Strictly incorporates MedicalWebPage, BreadcrumbList, MedicalTest, FAQPage,
 * and SpeakableSpecification for AI/GEO and Voice/AEO citation.
 */
export function generateTestsHubJsonLd(tests: DiagnosticTestItem[] = ALL_DIAGNOSTIC_TESTS) {
  const pageUrl = `${SITE_URL}/tests`;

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
        name: "ডায়াগনস্টিক টেস্ট ও প্রস্তুতি নির্দেশিকা",
        item: pageUrl,
      },
    ],
  };

  // 2. MedicalTest schemas for investigations
  const medicalTests = tests.slice(0, 30).map((test) => ({
    "@context": "https://schema.org",
    "@type": "MedicalTest",
    name: test.nameBn,
    alternateName: test.nameEn,
    description: test.indicationBn,
    preparation: test.preparationBn,
    usedToDiagnose: {
      "@type": "MedicalCondition",
      name: test.indicationBn,
    },
    sampleType: test.specimenTypeBn,
  }));

  // 3. Consolidated FAQPage schema
  const hubFaqs = [
    {
      qBn: "ডায়াগনস্টিক টেস্টের আগে কোন কোন পরীক্ষায় ফাস্টিং (খালি পেটে থাকা) বাধ্যতামূলক?",
      aBn: "ফাস্টিং ব্লাড সুগার (FBS), লিপিড প্রোফাইল (১০-১২ ঘণ্টা ফাস্টিং), পেটের আল্ট্রাসনোগ্রাম (৬ ঘণ্টা ফাস্টিং), ভিডিও এন্ডোস্কোপি (৮ ঘণ্টা ফাস্টিং) এবং কন্ট্রাস্ট সিটি স্ক্যানের পূর্বে খালি পেটে থাকা অপরিহার্য। তবে সাধারণ সিবিসি, ইসিজি, থাইরয়েড বা ডেঙ্গু টেস্টের জন্য ফাস্টিং প্রয়োজন হয় না।",
      qEn: "Which diagnostic tests strictly require fasting beforehand?",
      aEn: "Fasting Blood Sugar, Lipid Profile (10-12 hours), Abdominal Ultrasound (6 hours), Upper GI Endoscopy (8 hours), and Contrast CT strictly require fasting. Routine CBC, ECG, Thyroid, or Dengue tests do not require fasting.",
    },
    {
      qBn: "ফেনী সদরে হেলথ ক্লাব মেম্বাররা ডায়াগনস্টিক পরীক্ষায় কী সুবিধা পান?",
      aBn: "হেলথ ক্লাব কার্ডধারী সদস্যরা ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টার ও হাসপাতালগুলোতে (যেমন: লাইফ কেয়ার, ইমপেরিয়াল নিউরোকেয়ার, নিরাময়, ফেনী ম্যাক্স ও প্যাসিফিক হেলথ কেয়ার) সকল প্যাথলজি ও রেডিওলজি পরীক্ষায় নিশ্চিত ১০-৩০% মেম্বার ছাড় সুবিধা পান।",
      qEn: "What benefits do Health Club members get on diagnostic tests in Feni Sadar?",
      aEn: "Registered Health Club members enjoy guaranteed 10-30% member discounts across all pathology and radiology tests at verified partner diagnostic facilities in Feni Sadar.",
    },
    {
      qBn: "পেটের আল্ট্রাসনোগ্রামের আগে কেন পানি খেয়ে প্রস্রাবের বেগ রাখতে হয়?",
      aBn: "মূত্রথলি তরল প্রস্রাবে পূর্ণ থাকলে তা সোনোগ্রাফিক উইন্ডো হিসেবে কাজ করে, যার ফলে তলপেটের মূত্রথলি, জরায়ু, ওভারি বা প্রোস্টেটের ছবি নিখুঁত ও পরিষ্কার দেখা যায়।",
      qEn: "Why is drinking water for a full bladder needed before pelvic ultrasound?",
      aEn: "A full urinary bladder provides an acoustic acoustic window allowing high-resolution imaging of deep pelvic structures, uterus, ovaries, and prostate.",
    },
    {
      qBn: "টেস্টের রিপোর্ট কত দ্রুত সরবরাহ করা হয়?",
      aBn: "রুটিন সিবিসি, ব্লাড সুগার, ক্রিয়েটিনিন ও ইসিজির রিপোর্ট সাধারণত ১ থেকে ৪ ঘণ্টার মধ্যে পাওয়া যায়। তবে কালচার ও বায়োপসি পরীক্ষার জন্য যথাক্রমে ৪৮ ঘণ্টা ও ৫-৭ দিন সময় প্রয়োজন।",
      qEn: "How quickly are diagnostic test reports delivered?",
      aEn: "Routine hematology, glucose, creatinine, and ECG reports are delivered within 1-4 hours, while cultures take 48-72 hours and histopathology biopsies take 5-7 days.",
    },
  ];

  const testItemFaqs = tests.flatMap((t) => t.faqs);

  const combinedFaqList = [
    ...hubFaqs.map((f) => ({
      "@type": "Question",
      name: f.qBn,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.aBn,
      },
    })),
    ...testItemFaqs.slice(0, 15).map((f) => ({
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
    name: "ডায়াগনস্টিক টেস্ট ক্যাটালগ ও পরীক্ষার প্রস্তুতি নির্দেশিকা | হেলথ ক্লাব",
    url: pageUrl,
    inLanguage: "bn-BD",
    description:
      "সিবিসি, রক্তের সুগার, লিপিড প্রোফাইল, লিভার টেস্ট, আল্ট্রাসনোগ্রাম, ১.৫ টেসলা এমআরআই, সিটি স্ক্যান ও হরমোন টেস্টের ক্লিনিক্যাল উদ্দেশ্য, সঠিক প্রস্তুতি নির্দেশিকা ও ফেনী সদরের ডায়াগনস্টিক খরচ গাইড।",
    isPartOf: {
      "@type": "WebSite",
      name: "হেলথ ক্লাব (Health Club)",
      url: SITE_URL,
    },
    about: tests.slice(0, 20).map((t) => ({
      "@type": "MedicalTest",
      name: t.nameBn,
      alternateName: t.nameEn,
    })),
    reviewedBy: {
      "@type": "Organization",
      name: "হেলথ ক্লাব মেডিকেল রিভিউ বোর্ড (BMDC নিবন্ধিত চিকিৎসক প্যানেল)",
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
        "#tests-hub-bluf",
        "#tests-preparation-summary",
        "#tests-faq-section",
      ],
    },
  };

  return [breadcrumbList, medicalWebPage, faqPage, ...medicalTests];
}
