import { Doctor } from "@/services/db";
import { SITE_URL } from "@/lib/siteConfig";
import { DepartmentSeoConfig } from "@/data/doctorSeoData";
import { UpazilaSeoConfig } from "@/data/feniLocations";


export interface ConsultantFaqItem {
  question: string;
  answer: string;
  questionEn?: string;
  answerEn?: string;
}

/**
 * Standard 7 conversational Q&As for the main consultants directory (/consultants)
 */
export const DEFAULT_CONSULTANTS_DIRECTORY_FAQS: ConsultantFaqItem[] = [
  {
    question: "ফেনীতে বিশেষজ্ঞ ডাক্তারের সিরিয়াল বা অ্যাপয়েন্টমেন্ট কীভাবে বুক করবেন?",
    answer: "হেলথ ক্লাব ডিরেক্টরিতে যেকোনো ডাক্তারের প্রোফাইলে 'সিরিয়াল কল করুন' বাটনে চাপ দিন। এতে সরাসরি সংশ্লিষ্ট হাসপাতাল ও চেম্বার কাউন্টারের অফিসিয়াল হটলাইন নাম্বার চলে আসবে। সেখানে কল করে কোনো প্রকার মধ্যস্বত্বভোগী বা বাড়তি ফি ছাড়াই আপনার সিরিয়াল নিশ্চিত করুন।",
  },
  {
    question: "ফেনীতে আজ কোন ডাক্তার চেম্বারে বসবেন তা কীভাবে জানব?",
    answer: "হেলথ ক্লাব ডিরেক্টরির প্রতিটি ডাক্তারের কার্ডে 'আজ চেম্বার খোলা' বা 'আজ চেম্বার বন্ধ' স্ট্যাটাস ব্যাজ এবং রোগী দেখার দিন ও সময় স্পষ্ট উল্লেখ থাকে। এছাড়া আপনার প্রয়োজনীয় বিভাগ (যেমন মেডিসিন, গাইনী, শিশু রোগ) নির্বাচন করে আজকের শিডিউল অনুযায়ী সহজেই ডাক্তার খুঁজে নিতে পারেন।",
  },
  {
    question: "ফেনীর ডাক্তারদের চেম্বার ও সময়সূচী কোথায় পাওয়া যাবে?",
    answer: "আমাদের ডিরেক্টরিতে ফেনীর এস.এস.কে রোড, ট্রাঙ্ক রোড, শহীদ শহীদুল্লা কায়সার সড়ক ও গ্র্যান্ড ট্রাঙ্ক রোডের সকল প্রধান ক্লিনিক ও ডায়াগনস্টিক সেন্টারের চিকিৎসকদের চেম্বার নাম, রুম নম্বর, রোগী দেখার দিন এবং সময়সূচী সম্পূর্ণ হালনাগাদ আকারে পাওয়া যায়।",
  },
  {
    question: "ফেনীর বিশেষজ্ঞ ডাক্তারদের কনসালটেশন ফি সাধারণত কত টাকা?",
    answer: "ফেনী সদর এলাকার অভিজ্ঞ ও বিএমডিসি নিবন্ধিত বিশেষজ্ঞ ডাক্তারদের চেম্বার কনসালটেশন বা ভিজিট ফি সাধারণত ৫০০ টাকা থেকে ১,৫০০ টাকা পর্যন্ত হয়ে থাকে। ফলো-আপ ভিজিটের ক্ষেত্রে (১৪ দিনের মধ্যে) ফি সাধারণত ৩০০ থেকে ৮০০ টাকা।",
  },
  {
    question: "ডাক্তার দেখানোর পর টেস্ট বা পরীক্ষায় হেলথ ক্লাব মেম্বাররা কী সুবিধা পান?",
    answer: "ডাক্তার দেখানোর পর চিকিৎসকের পরামর্শ অনুযায়ী সকল প্রয়োজনীয় ডায়াগনস্টিক পরীক্ষা (যেমন: রক্ত পরীক্ষা, ডিজিটাল এক্স-রে, আল্ট্রাসনোগ্রাম, ইকো, এমআরআই, সিটি স্ক্যান)-এ হেলথ ক্লাব মেম্বাররা পার্টনার হাসপাতাল ও ল্যাবগুলোতে ১০% থেকে ৩০% পর্যন্ত তাৎক্ষণিক ডিসকাউন্ট পান।",
  },
  {
    question: "শুক্রবার বা ছুটির দিনে ফেনীতে কোন কোন বিশেষজ্ঞ ডাক্তার বসেন?",
    answer: "শুক্রবার ফেনী সদরের প্রধান হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলোতে ঢাকা ও চট্টগ্রাম থেকে আগত ভিজিটিং প্রফেসর এবং স্থানীয় শীর্ষ বিশেষজ্ঞ চিকিৎসকরা বিশেষ চেম্বার পরিচালনা করেন। হেলথ ক্লাবের শুক্রবার ফিল্টার ব্যবহার করে এসব চিকিৎসকের তালিকা দেখা যাবে।",
  },
  {
    question: "চেম্বারে যাওয়ার পূর্বে কী প্রস্তুতি নেওয়া প্রয়োজন ও তথ্য কতটা নির্ভরযোগ্য?",
    answer: "আমাদের ডেডিকেটেড হেলথ টিম নিয়মিত হাসপাতাল ও চেম্বারগুলোর সাথে সরাসরি যোগাযোগ রেখে ডাক্তারদের সময়সূচি এবং সিরিয়াল নম্বর যাচাই করে। চেম্বারে যাওয়ার পূর্বে ফোনে সিরিয়াল নিশ্চিত করুন এবং রোগীর পূর্বের প্রেসক্রিপশন ও রিপোর্ট সাথে নিয়ে নির্ধারিত সময়ের ৩০ মিনিট পূর্বে উপস্থিত হোন।",
  },
];

/**
 * Returns 5–8 high-density conversational FAQs tailored to a specific medical department
 */
export function getHighDensityDepartmentFaqs(
  deptSeo: DepartmentSeoConfig
): ConsultantFaqItem[] {
  const existing: ConsultantFaqItem[] = (deptSeo.faqs || []).map((f) => ({
    question: f.qEn ? `${f.qBn} (${f.qEn})` : f.qBn,
    answer: f.aBn,
    questionEn: f.qEn,
    answerEn: f.aEn,
  }));

  const existingQs = new Set(existing.map((f) => f.question.toLowerCase()));
  const deptName = deptSeo.nameBn;
  const deptNameEn = deptSeo.nameEn;

  const supplemental: ConsultantFaqItem[] = [
    {
      question: `ফেনীতে ${deptName} বিশেষজ্ঞ ডাক্তারের সিরিয়াল কীভাবে পাওয়া যায়? (${deptNameEn} Doctor Serial in Feni)`,
      answer: `হেলথ ক্লাবের ${deptName} ডিরেক্টরিতে তালিকাভুক্ত চিকিৎসকের প্রোফাইলে গিয়ে সরাসরি চেম্বারের অফিসিয়াল সিরিয়াল নাম্বারে কল করুন। কোনো প্রকার মধ্যস্বত্বভোগী বা বাড়তি ফি ছাড়াই বিনামূল্যে সিরিয়াল বুক করা যায়। Call official chamber hotlines for ${deptNameEn} doctors in Feni directly.`,
      questionEn: `How to get ${deptNameEn} doctor serial in Feni?`,
      answerEn: `View verified ${deptNameEn} specialists in Feni on Health Club and call the chamber serial hotline directly.`,
    },
    {
      question: `ফেনীতে ${deptName} বিশেষজ্ঞ চিকিৎসকের ভিজিট বা কনসালটেশন ফি কত? (${deptNameEn} Doctor Consultation Fee in Feni)`,
      answer: `ফেনী সদরে ${deptName} বিশেষজ্ঞ চিকিৎসকদের চেম্বার ফি সাধারণত ৫০০ টাকা থেকে ১,৫০০ টাকার মধ্যে থাকে। বিএমডিসি নিবন্ধিত বিশেষজ্ঞ ও অধ্যাপকদের ভিজিট ফি চেম্বারের নিয়ম অনুযায়ী নির্ধারিত হয়। The typical consultation fee ranges between ৳500 and ৳1,500.`,
      questionEn: `What is the consultation fee for ${deptNameEn} doctors in Feni?`,
      answerEn: `The consultation fee for experienced BMDC-registered ${deptNameEn} doctors in Feni typically ranges from ৳500 to ৳1,500.`,
    },
    {
      question: `${deptName} চিকিৎসকের পরামর্শে প্যাথলজি ও ডায়াগনস্টিক টেস্টে কি ছাড় পাওয়া যায়? (Diagnostic Test Discount for ${deptNameEn})`,
      answer: `হ্যাঁ, বিশেষজ্ঞ ডাক্তারের প্রেসক্রিপশন অনুযায়ী ফেনী সদরের পার্টনার ডায়াগনস্টিক সেন্টার ও প্যাথলজি ল্যাবগুলোতে হেলথ ক্লাব মেম্বাররা ১০% থেকে ৩০% পর্যন্ত তাৎক্ষণিক ছাড় সুবিধা পেয়ে থাকেন। Health Club members receive 10-30% discount on prescribed tests at partner facilities.`,
      questionEn: `Are diagnostic test discounts available for ${deptNameEn} patients in Feni?`,
      answerEn: `Yes, Health Club members enjoy 10% to 30% discount on all diagnostic investigations prescribed by ${deptNameEn} specialists at contracted partner centers in Feni Sadar.`,
    },
    {
      question: `কখন একজন রোগীর দ্রুত ${deptName} বিশেষজ্ঞ চিকিৎসকের পরামর্শ নেওয়া উচিত?`,
      answer: `লক্ষণগুলো তীব্র আকার ধারণ করলে বা ঘরোয়া চিকিৎসায় না কমলে বিলম্ব না করে বিশেষজ্ঞ চিকিৎসকের শরণাপন্ন হওয়া জরুরি। দীর্ঘমেয়াদী জটিলতা এড়াতে সঠিক সময়ে রোগ নির্ণয় ও চিকিৎসা গ্রহণ করুন।`,
    },
    {
      question: `ফেনীর কোন কোন এলাকায় ${deptName} বিশেষজ্ঞ চিকিৎসকদের নিয়মিত চেম্বার রয়েছে?`,
      answer: `ফেনী শহরের এসএসকে রোড, ট্রাঙ্ক রোড, শহীদ শহীদুল্লা কায়সার সড়ক এবং হাসপাতাল রোডের প্রধান প্রাইভেট হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলোতে নিয়মিত চেম্বার অনুষ্ঠিত হয়।`,
    },
    {
      question: `চেম্বারে যাওয়ার সময় রোগীর কী কী কাগজপত্র বা মেডিকেল রিপোর্ট সাথে নেওয়া প্রয়োজন?`,
      answer: `রোগীর পূর্ববর্তী সকল প্রেসক্রিপশন, প্যাথলজি রিপোর্ট, এক্স-রে, সিটি স্ক্যান বা আল্ট্রাসাউন্ড ফিল্ম এবং নিয়মিত সেবন করা ওষুধের তালিকা সাথে রাখা আবশ্যক।`,
    },
  ];

  const result = [...existing];
  for (const item of supplemental) {
    if (result.length >= 7) break;
    if (!existingQs.has(item.question.toLowerCase())) {
      result.push(item);
      existingQs.add(item.question.toLowerCase());
    }
  }

  return result.slice(0, 8);
}

/**
 * Returns 5–7 high-density conversational FAQs tailored to an upazila directory
 */
export function getHighDensityLocationFaqs(
  upzSeo: UpazilaSeoConfig,
  options?: { isReferralFallback?: boolean }
): ConsultantFaqItem[] {
  const upzName = upzSeo.nameBn;
  const isSubDistrict = upzSeo.id !== "feni-sadar";
  const isReferralFallback = options?.isReferralFallback ?? isSubDistrict;
  const { localHealthProfile } = upzSeo;

  return [
    {
      question: `${upzName} এলাকার সরকারি হাসপাতালে আউটডোর ও জরুরি সেবা কখন পাওয়া যায়?`,
      answer: `${localHealthProfile.govtFacilityNameBn}-এ ${localHealthProfile.opdHoursBn}। স্থানীয়ভাবে ${localHealthProfile.emergencyPriorityBn} ${localHealthProfile.referralTriggerBn}`,
    },
    {
      question: `${upzName} এলাকায় কি Health Club-এর পার্টনার হাসপাতাল বা মেম্বার ছাড় আছে?`,
      answer: isSubDistrict
        ? `না, ${upzName} উপজেলার কোনো প্রাইভেট ক্লিনিক বা ডায়াগনস্টিক সেন্টারে Health Club-এর সরাসরি চুক্তি বা ডিসকাউন্ট নেই। Health Club-এর ১০-৩০% মেম্বার ছাড় কেবল ফেনী সদরের ভেরিফায়েড পার্টনার হাসপাতালে প্রযোজ্য। ${upzName}-এর রোগীরা রেফারেল নিয়ে ফেনী সদরের পার্টনার সেন্টারে এলে এই ছাড় উপভোগ করতে পারবেন।`
        : `হ্যাঁ, হেলথ ক্লাবের সকল চুক্তিবদ্ধ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টার ফেনী সদরে অবস্থিত। ফেনী সদরের ভেরিফায়েড পার্টনার সেন্টারে ডিজিটাল মেম্বার কার্ড দেখালে টেস্ট ও সেবায় ১০% থেকে ৩০% মেম্বার ছাড় পাওয়া যায়।`,
    },
    {
      question: `${upzName}-এ সরাসরি প্রাইভেট বিশেষজ্ঞ চেম্বার না থাকলে কোন ডাক্তার দেখাবেন?`,
      answer: isReferralFallback
        ? `হেলথ ক্লাব ডিরেক্টরিতে বর্তমানে ${upzName} উপজেলায় সরাসরি তালিকাভুক্ত প্রাইভেট চেম্বার নেই। তাই উপজেলার সরাসরি চেম্বারের পরিবর্তে এই পেজে নিকটস্থ ফেনী সদরের (${localHealthProfile.travelTimeBn}) বিএমডিসি-নিবন্ধিত রেফারেল বিশেষজ্ঞ ডাক্তারদের তালিকা ও সিরিয়াল নম্বর দেওয়া হয়েছে।`
        : `${upzName} এলাকায় চেম্বারকৃত বিশেষজ্ঞ ডাক্তারদের তালিকা ও সরাসরি সিরিয়াল নম্বর এই পেজে রয়েছে। জটিল চিকিৎসার প্রয়োজনে নিকটস্থ ফেনী সদর হাসপাতালেও রেফারেল সুবিধা নেওয়া যায়।`,
    },
    {
      question: `${upzName} থেকে ফেনী সদরে ডাক্তার দেখাতে যাতায়াত রুট ও সময় কেমন?`,
      answer: `${localHealthProfile.distanceRouteBn}। যাতায়াতে আনুমানিক সময় লাগে: ${localHealthProfile.travelTimeBn}। ফোনে অগ্রিম সিরিয়াল কনফার্ম করে বের হলে দীর্ঘ অপেক্ষা এড়ানো যায়।`,
    },
    {
      question: `${upzName} থেকে জরুরি অ্যাম্বুলেন্স ও সরকারি স্বাস্থ্য সহায়তা কীভাবে পাবেন?`,
      answer: `${localHealthProfile.ambulanceGuideBn} এছাড়া সরকারি স্বাস্থ্য পরামর্শের জন্য ১৬২৬৩ এবং জাতীয় জরুরি সেবার জন্য ৯৯৯-এ কল করতে পারেন।`,
    },
    {
      question: `ফেনী সদরে রেফারেল বিশেষজ্ঞ দেখাতে আসার আগে কী প্রস্তুতি প্রয়োজন?`,
      answer: `${localHealthProfile.govtFacilityNameBn} বা পূর্বের চিকিৎসকের সব প্রেসক্রিপশন, পরীক্ষার রিপোর্ট এবং নিয়মিত ওষুধের তালিকা সাথে রাখুন। সিরিয়াল সময়ের অন্তত ৩০ মিনিট আগে চেম্বারে উপস্থিত থাকা উত্তম।`,
    },
  ];
}

/**
 * Builds Schema.org JSON-LD for the Main Consultants Directory (/consultants)
 */
export function generateConsultantsDirectoryJsonLd(options: {
  pageUrl: string;
  doctors: Doctor[];
  faqItems?: ConsultantFaqItem[];
}): Record<string, unknown>[] {
  const { pageUrl, doctors, faqItems = DEFAULT_CONSULTANTS_DIRECTORY_FAQS } = options;

  return [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "CollectionPage"],
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "ফেনী ডাক্তার তালিকা ও সিরিয়াল বুকিং ডিরেক্টরি",
      description: "ফেনীর সকল হাসপাতালের বিশেষজ্ঞ ডাক্তারদের তালিকা, চেম্বার শিডিউল, রোগী দেখার সময়সূচী এবং সরাসরি সিরিয়াল নাম্বার ও অ্যাপয়েন্টমেন্ট তথ্য।",
      inLanguage: ["bn-BD", "en-BD"],
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".geo-answer-capsule",
          ".faq-answer",
          "#overview",
          "#doctor-directory-heading",
          "#consultants-faq-heading",
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম (Home)", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "ডাক্তার ও কনসালট্যান্টস (Specialist Doctors Feni)", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Specialist Doctors in Feni",
      itemListElement: doctors.slice(0, 20).map((doc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: doc.nameEn ? `${doc.name} (${doc.nameEn})` : doc.name,
        url: `${SITE_URL}/consultants/${encodeURIComponent(doc.slug || doc.id)}`,
      })),
    },
  ];
}

/**
 * Builds Schema.org JSON-LD for a Department Category Directory (/consultants/department/[slug])
 */
export function generateConsultantDepartmentJsonLd(options: {
  pageUrl: string;
  deptSeo: DepartmentSeoConfig;
  deptDoctors: Doctor[];
}): Record<string, unknown>[] {
  const { pageUrl, deptSeo, deptDoctors } = options;
  const highDensityFaqs = getHighDensityDepartmentFaqs(deptSeo);

  return [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "CollectionPage"],
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: deptSeo.metaTitleBn,
      description: deptSeo.metaDescriptionBn,
      inLanguage: ["bn-BD", "en-BD"],
      about: {
        "@type": "MedicalSpecialty",
        name: deptSeo.nameEn,
        alternateName: deptSeo.nameBn,
        relevantSpecialty: deptSeo.medicalSpecialtySchema,
      },
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".geo-answer-capsule",
          ".faq-answer",
          "#overview",
          "#dept-booking-guide",
          "#dept-heading",
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম (Home)", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "বিশেষজ্ঞ ডাক্তার (Specialist Doctors)", item: `${SITE_URL}/consultants` },
        { "@type": "ListItem", position: 3, name: `${deptSeo.nameBn} (${deptSeo.nameEn})`, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: highDensityFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Specialist Doctors in ${deptSeo.nameEn} (Feni)`,
      itemListElement: deptDoctors.slice(0, 15).map((doc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: doc.nameEn ? `${doc.name} (${doc.nameEn})` : doc.name,
        url: `${SITE_URL}/consultants/${encodeURIComponent(doc.slug || doc.id)}`,
      })),
    },
  ];
}

/**
 * Builds Schema.org JSON-LD for an Upazila Location Directory (/consultants/location/[upazila])
 */
export function generateConsultantLocationJsonLd(options: {
  pageUrl: string;
  upzSeo: UpazilaSeoConfig;
  doctors: Doctor[];
  isReferralFallback?: boolean;
}): Record<string, unknown>[] {
  const { pageUrl, upzSeo, doctors, isReferralFallback = false } = options;
  const highDensityFaqs = getHighDensityLocationFaqs(upzSeo, { isReferralFallback });

  const itemListNameBn = isReferralFallback
    ? `${upzSeo.nameBn} রোগীদের জন্য নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা`
    : `${upzSeo.nameBn} বিশেষজ্ঞ ডাক্তার তালিকা`;
  const itemListNameEn = isReferralFallback
    ? `Nearby Feni Sadar Referral Specialists for ${upzSeo.nameEn} Patients`
    : `${upzSeo.nameEn} Specialist Doctors Directory`;

  return [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "CollectionPage"],
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: upzSeo.metaTitleBn,
      alternateName: `${upzSeo.nameEn} Specialist Doctor List & Chambers`,
      description: upzSeo.metaDescriptionBn,
      inLanguage: ["bn-BD", "en-BD"],
      spatialCoverage: {
        "@type": "Place",
        name: `${upzSeo.nameEn}, Feni, Bangladesh`,
      },
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".geo-answer-capsule",
          ".faq-answer",
          "#overview",
          "#location-heading",
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম (Home)", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "বিশেষজ্ঞ ডাক্তার (Specialist Doctors)", item: `${SITE_URL}/consultants` },
        { "@type": "ListItem", position: 3, name: `${upzSeo.nameBn} (${upzSeo.nameEn})`, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: ["bn-BD", "en-BD"],
      mainEntity: highDensityFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: itemListNameBn,
      alternateName: itemListNameEn,
      description: isReferralFallback
        ? `${upzSeo.nameBn} উপজেলায় সরাসরি তালিকাভুক্ত চেম্বার না থাকায় নিকটস্থ ফেনী সদরের বিএমডিসি-নিবন্ধিত রেফারেল বিশেষজ্ঞ ডাক্তার তালিকা।`
        : undefined,
      inLanguage: ["bn-BD", "en-BD"],
      itemListElement: doctors.slice(0, 15).map((doc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: doc.nameEn ? `${doc.name} (${doc.nameEn})` : doc.name,
        url: `${SITE_URL}/consultants/${encodeURIComponent(doc.slug || doc.id)}`,
      })),
    },
  ];
}

/**
 * Standard conversational Q&As for the Friday Specialist Directory (/consultants/friday)
 */
export const DEFAULT_FRIDAY_CONSULTANTS_FAQS: ConsultantFaqItem[] = [
  {
    question: "ফেনীতে শুক্রবার কোন কোন বিশেষজ্ঞ ডাক্তার বসেন এবং ঢাকা-চট্টগ্রাম থেকে কারা আসেন?",
    answer: "ফেনী সদরের প্রধান হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলোতে প্রতি শুক্রবার ঢাকা (BSMMU, DMC, NICVD, BIRDEM, NITOR) ও চট্টগ্রামের শীর্ষ সরকারি হাসপাতালের সহযোগী অধ্যাপক, সহকারী অধ্যাপক এবং অভিজ্ঞ কনসালট্যান্টরা চেম্বার পরিচালনা করেন। বিশেষ করে মেডিসিন, হৃদরোগ (কার্ডিওলজি), গ্যাস্ট্রোএন্টারোলজি, বাত-ব্যথা, নিউরোলজি ও শিশু বিশেষজ্ঞরা শুক্রবারেই নিয়মিত ভিজিট করেন।",
  },
  {
    question: "শুক্রবার ডাক্তার চেম্বারে সিরিয়াল কীভাবে নিতে হয়?",
    answer: "শুক্রবার ভিজিটিং চিকিৎসকদের চেম্বারে প্রচুর ভিড় থাকে, তাই বৃহস্পতিবার বা শুক্রবার সকালের মধ্যে হেলথ ক্লাবের সিরিয়াল হটলাইনে সরাসরি কল দিয়ে অগ্রিম বুকিং নিশ্চিত করার পরামর্শ দেওয়া হচ্ছে। সরাসরি চেম্বার কাউন্টারে যোগাযোগ করে কোনো দালাল ছাড়াই সিরিয়াল নেওয়া যায়।",
  },
  {
    question: "শুক্রবার ডাক্তার দেখানোর পর ডায়াগনস্টিক টেস্টে হেলথ ক্লাব মেম্বাররা কী সুবিধা পান?",
    answer: "শুক্রবার ডাক্তারের প্রেসক্রিপশন অনুযায়ী প্রয়োজনীয় রক্ত পরীক্ষা, ডিজিটাল এক্স-রে, আল্ট্রাসনোগ্রাম বা ইসিজি টেস্টে ফেনী সদরের পার্টনার ডায়াগনস্টিক সেন্টারগুলোতে হেলথ ক্লাব মেম্বাররা ১০% থেকে ৩০% পর্যন্ত তাৎক্ষণিক ছাড় সুবিধা পান।",
  },
  {
    question: "শুক্রবার ডাক্তার দেখাতে আসার সময় রোগীর কী কী প্রস্তুতি থাকা দরকার?",
    answer: "রোগীর পূর্বের প্রেসক্রিপশন, নিয়মিত সেবন করা ওষুধের তালিকা এবং পূর্ববর্তী সকল মেডিকেল রিপোর্ট সাথে নিয়ে আসতে হবে। চেম্বার শুরু হওয়ার অন্তত ২০-৩০ মিনিট পূর্বে উপস্থিত হয়ে টোকেন সংগ্রহ করার পরামর্শ দেওয়া হচ্ছে।",
  },
  {
    question: "ছুটির দিনে জরুরি পরিস্থিতিতে কি শুক্রবারের আউটডোর চেম্বারের অপেক্ষা করা যাবে?",
    answer: "না, তীব্র শ্বাসকষ্ট, হঠাৎ বুক ব্যথা, স্ট্রোক বা আশঙ্কাজনক অবস্থায় আউটডোর চেম্বারের অপেক্ষা না করে রোগীকে তাৎক্ষণিকভাবে ২৫০ শয্যা বিশিষ্ট জেনারেল হাসপাতাল, ফেনী (সদর হাসপাতাল)-এর জরুরি বিভাগ অথবা নিকটস্থ হাসপাতালের জরুরি ইউনিটে নিয়ে যেতে হবে।",
  },
];

/**
 * Builds Schema.org JSON-LD for the Friday Specialist Consultants Directory (/consultants/friday)
 */
export function generateFridayConsultantsJsonLd(options: {
  pageUrl: string;
  doctors: Doctor[];
  faqItems?: ConsultantFaqItem[];
}): Record<string, unknown>[] {
  const { pageUrl, doctors, faqItems = DEFAULT_FRIDAY_CONSULTANTS_FAQS } = options;

  return [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "CollectionPage"],
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "ফেনী শুক্রবার বিশেষজ্ঞ ডাক্তার তালিকা ও চেম্বার শিডিউল ২০২৬",
      description: "ফেনী সদর ও ঢাকা-চট্টগ্রামের শীর্ষ ভিজিটিং প্রফেসর এবং বিশেষজ্ঞ চিকিৎসকদের শুক্রবারের চেম্বার শিডিউল, ভিজিট ফি ও সরাসরি সিরিয়াল হটলাইন।",
      inLanguage: ["bn-BD", "en-BD"],
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          "#friday-intro-bluf",
          ".geo-answer-capsule",
          ".faq-answer",
          "#friday-heading",
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম (Home)", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "বিশেষজ্ঞ ডাক্তার (Specialist Doctors)", item: `${SITE_URL}/consultants` },
        { "@type": "ListItem", position: 3, name: "শুক্রবার বিশেষজ্ঞ ডাক্তার (Friday Specialists)", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Friday Specialist Doctors in Feni",
      itemListElement: doctors.slice(0, 25).map((doc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: doc.nameEn ? `${doc.name} (${doc.nameEn})` : doc.name,
        url: `${SITE_URL}/consultants/${encodeURIComponent(doc.slug || doc.id)}`,
      })),
    },
  ];
}
