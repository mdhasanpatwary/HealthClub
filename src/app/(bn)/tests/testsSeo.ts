import { SITE_URL } from "@/lib/siteConfig";
import {
  ALL_DIAGNOSTIC_TESTS,
  DiagnosticTestItem,
} from "@/data/diagnosticTestsCatalog";

/**
 * Builds Schema.org JSON-LD graph for the Diagnostic Tests & Preparation Hub (/tests).
 * Strictly incorporates MedicalWebPage, BreadcrumbList, MedicalTest, DiagnosticLab, FAQPage,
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

  // 2. Concise ItemList of MedicalTests (avoids bloating JSON-LD across all 60+ items)
  const medicalTestList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ফেনীতে প্রচলিত ডায়াগনস্টিক টেস্ট ও পরীক্ষার তালিকা",
    numberOfItems: tests.length,
    itemListElement: tests.slice(0, 15).map((test, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "MedicalTest",
        name: test.nameBn,
        alternateName: test.nameEn,
        url: `${SITE_URL}/tests/${test.slug}`,
      },
    })),
  };

  // 3. Verified Feni Sadar Partner Diagnostic Labs (Schema.org DiagnosticLab)
  const diagnosticLabs = [
    {
      "@context": "https://schema.org",
      "@type": "DiagnosticLab",
      name: "লাইফ কেয়ার ডায়াগনস্টিক সেন্টার (Life Care Diagnostic Center, Feni)",
      alternateName: "Life Care Diagnostic Center",
      url: `${SITE_URL}/partner-hospitals/life-care-diagnostic-center`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "এসএসকে রোড",
        addressLocality: "ফেনী সদর",
        addressRegion: "ফেনী",
        addressCountry: "BD",
      },
      priceRange: "$$",
    },
    {
      "@context": "https://schema.org",
      "@type": "DiagnosticLab",
      name: "প্যাসিফিক হেলথ কেয়ার সেন্টার (Pacific Health Care Centre, Feni)",
      alternateName: "Pacific Health Care Centre",
      url: `${SITE_URL}/partner-hospitals/pacific-health-care-centre`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "গ্র্যান্ড ট্রাঙ্ক রোড",
        addressLocality: "ফেনী সদর",
        addressRegion: "ফেনী",
        addressCountry: "BD",
      },
      priceRange: "$$",
    },
    {
      "@context": "https://schema.org",
      "@type": "DiagnosticLab",
      name: "ফেনী ম্যাক্স ডায়াগনস্টিক সেন্টার (Feni Max Diagnostic Centre, Feni)",
      alternateName: "Feni Max Diagnostic Centre",
      url: `${SITE_URL}/partner-hospitals/feni-max-diagnostic-centre`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "ট্রাঙ্ক রোড",
        addressLocality: "ফেনী সদর",
        addressRegion: "ফেনী",
        addressCountry: "BD",
      },
      priceRange: "$$",
    },
    {
      "@context": "https://schema.org",
      "@type": "DiagnosticLab",
      name: "ইমপেরিয়াল নিউরোকেয়ার ডায়াগনস্টিক (Imperial Neurocare, Feni)",
      alternateName: "Imperial Neurocare",
      url: `${SITE_URL}/partner-hospitals/imperial-neurocare-and-diagnostic-center`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "শহীদ শহীদুল্লা কায়সার সড়ক",
        addressLocality: "ফেনী সদর",
        addressRegion: "ফেনী",
        addressCountry: "BD",
      },
      priceRange: "$$",
    },
  ];

  // 4. Consolidated FAQPage schema with 1:1 on-page alignment
  const hubFaqs = [
    {
      qBn: "সিবিসি রক্তের পরীক্ষায় কি ফাস্টিং (খালি পেট) থাকতে হয়?",
      aBn: "না, কমপ্লিট ব্লাড কাউন্ট (CBC) টেস্টের জন্য খালি পেটে থাকার কোনো বাধ্যবাধকতা নেই। দিনের যেকোনো সময়ে স্বাভাবিক খাবার খেয়ে রক্ত দেওয়া যায়। তবে সাথে যদি ব্লাড সুগার বা লিপিড প্রোফাইল থাকে, তবে ফাস্টিং আবশ্যক।",
    },
    {
      qBn: "এমআরআই পরীক্ষার সময় মেটাল বা ধাতব জিনিস কেন নিষিদ্ধ?",
      aBn: "১.৫ টেসলা এমআরআই মেশিন শক্তিশালী চৌম্বক ক্ষেত্র তৈরি করে। পেসমেকার, কৃত্রিম ধাতব জয়েন্ট, ঘড়ি বা বেল্ট থাকলে তা ম্যাগনেটে আকৃষ্ট হয়ে মারাত্মক দুর্ঘটনার ঝুঁকি তৈরি করে এবং ছবির স্বচ্ছতা নষ্ট করে।",
    },
    {
      qBn: "হেলথ ক্লাব কার্ডে কোন কোন ডায়াগনস্টিক সেন্টারে মেম্বার ছাড় পাওয়া যায়?",
      aBn: "ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টার ও হাসপাতালগুলোতে (যেমন: লাইফ কেয়ার, ইমপেরিয়াল নিউরোকেয়ার, নিরাময় ডায়াগনস্টিক, ফেনী ম্যাক্স ও প্যাসিফিক হেলথ কেয়ার) সকল প্যাথলজি ও রেডিওলজি পরীক্ষায় নিশ্চিত ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    },
    {
      qBn: "ইউরিন কালচার টেস্টের আগে অ্যান্টিবায়োটিক বন্ধ রাখা কেন জরুরি?",
      aBn: "অ্যান্টিবায়োটিক চলমান অবস্থায় প্রস্রাবের নমুনা দিলে ওষুধ ব্যাকটেরিয়া মেরে ফেলে বা বৃদ্ধি স্তব্ধ করে দেয়, ফলে কালচার প্লেটে জীবাণু জন্মায় না এবং রিপোর্ট ভুল নেগেটিভ আসার আশঙ্কা তৈরি হয়।",
    },
    {
      qBn: "EEG টেস্ট করতে কত টাকা লাগে এবং কী কী প্রস্তুতি প্রয়োজন?",
      aBn: "ফেনী সদরে ডিজিটাল ইইজি পরীক্ষার নিয়মিত বাজার খরচ সাধারণত ৳১,৮০০ থেকে ৳২,৮০০ টাকা। হেলথ ক্লাব মেম্বাররা ডিজিটাল কার্ড দেখালে নির্ধারিত ১০-৩০% মেম্বার ছাড় পান। পরীক্ষার আগের রাতে শ্যাম্পু দিয়ে চুল তেলমুক্ত ও পরিষ্কার রাখা আবশ্যক।",
    },
    {
      qBn: "সিরাম ক্রিয়েটিনিন, জিএফআর ও কোলেস্টেরল পরীক্ষা খরচ কত?",
      aBn: "ফেনীতে সিরাম ক্রিয়েটিনিন টেস্ট খরচ ৳৩৫০-৳৫০০, জিএফআর (eGFR) ৳৪০০-৳৬০০ এবং কোলেস্টেরল ও লিপিড প্রোফাইল টেস্টের নিয়মিত খরচ ৳১,০০০-৳১,৫০০ টাকা। হেলথ ক্লাব মেম্বারশিপে প্রতিটিতে নিশ্চিত ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    },
    {
      qBn: "ইকো টেস্ট, হিস্টোপ্যাথলজি ও বিএমডি পরীক্ষা করতে কত খরচ হয়?",
      aBn: "২ডি কালার ডপলার ইকো টেস্টে খরচ হয় ৳১,৮০০-৳২,৮০০, হিস্টোপ্যাথলজি বায়োপসিতে ৳১,৫০০-৳৩,০০০ এবং বিএমডি ডেক্সা স্ক্যানে খরচ হয় ৳২,০০০-৳৩,২০০ টাকা। ফেনী সদরের পার্টনার ল্যাবগুলোতে হেলথ ক্লাব মেম্বাররা ১০-৩০% ছাড় পান।",
    },
    {
      qBn: "ডায়াগনস্টিক টেস্টের আগে কোন কোন পরীক্ষায় ফাস্টিং (খালি পেটে থাকা) বাধ্যতামূলক?",
      aBn: "ফাস্টিং ব্লাড সুগার (FBS), লিপিড প্রোফাইল (১০-১২ ঘণ্টা ফাস্টিং), পেটের আল্ট্রাসনোগ্রাম (৬ ঘণ্টা ফাস্টিং), ভিডিও এন্ডোস্কোপি (৮ ঘণ্টা ফাস্টিং) এবং কন্ট্রাস্ট সিটি স্ক্যানের পূর্বে খালি পেটে থাকা অপরিহার্য। তবে সাধারণ সিবিসি, ইসিজি, থাইরয়েড বা ডেঙ্গু টেস্টের জন্য ফাস্টিং প্রয়োজন হয় না।",
    },
    {
      qBn: "পেটের আল্ট্রাসনোগ্রামের আগে কেন পানি খেয়ে প্রস্রাবের বেগ রাখতে হয়?",
      aBn: "মূত্রথলি তরল প্রস্রাবে পূর্ণ থাকলে তা সোনোগ্রাফিক উইন্ডো হিসেবে কাজ করে, যার ফলে তলপেটের মূত্রথলি, জরায়ু, ওভারি বা প্রোস্টেটের ছবি নিখুঁত ও পরিষ্কার দেখা যায়।",
    },
    {
      qBn: "টেস্টের রিপোর্ট কত দ্রুত সরবরাহ করা হয়?",
      aBn: "রুটিন সিবিসি, ব্লাড সুগার, ক্রিয়েটিনিন ও ইসিজির রিপোর্ট সাধারণত ১ থেকে ৪ ঘণ্টার মধ্যে পাওয়া যায়। তবে কালচার ও বায়োপসি পরীক্ষার জন্য যথাক্রমে ৪৮ ঘণ্টা ও ৫-৭ দিন সময় প্রয়োজন।",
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
    ...testItemFaqs.slice(0, 6).map((f) => ({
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

  // 5. Primary MedicalWebPage schema
  const medicalWebPage = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "ডায়াগনস্টিক টেস্ট ক্যাটালগ ও পরীক্ষার প্রস্তুতি নির্দেশিকা ২০২৬ | হেলথ ক্লাব",
    alternateName: "Diagnostic Tests Catalog, Normal Range & Cost in Feni & Bangladesh (2026)",
    url: pageUrl,
    inLanguage: ["bn-BD", "en-BD"],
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
        "#tests-hub-bluf",
        "#tests-preparation-summary",
        "#tests-faq-section",
      ],
    },
  };

  return [breadcrumbList, medicalWebPage, faqPage, ...diagnosticLabs, medicalTestList];
}
