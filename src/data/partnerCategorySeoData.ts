export interface PartnerCategorySeoConfig {
  slug: "hospital" | "diagnostic" | "pharmacy";
  nameBn: string;
  nameEn: string;
  h1TitleBn: string;
  metaTitleBn: string;
  metaDescriptionBn: string;
  keywords: string[];
  badgeTextBn: string;
  highlights: Array<{
    title: string;
    description: string;
  }>;
  faqItems: Array<{
    question: string;
    answer: string;
  }>;
}

export const PARTNER_CATEGORIES_SEO: Record<string, PartnerCategorySeoConfig> = {
  hospital: {
    slug: "hospital",
    nameBn: "হাসপাতাল",
    nameEn: "Hospitals",
    h1TitleBn: "পার্টনার হাসপাতাল তালিকা (Private Hospitals in Feni Sadar)",
    metaTitleBn: "ফেনী সদর পার্টনার হাসপাতাল তালিকা ২০২৬ | Private Hospitals in Feni [১০-৩০% মেম্বার ছাড়]",
    metaDescriptionBn: "ফেনী সদর পার্টনার হাসপাতাল (Private Hospitals in Feni): অনুমোদিত বেসরকারি হাসপাতালের তালিকা। কেবিন ভাড়া ও অপারেশনে পান ১০-৩০% মেম্বার ছাড়।",
    badgeTextBn: "ফেনী সদর হাসপাতাল নেটওয়ার্ক ও মেম্বার ছাড়",
    keywords: [
      "feni hospital list",
      "feni private hospital",
      "feni sadar hospital list",
      "hospitals in feni",
      "ফেনী হাসপাতাল তালিকা",
      "ফেনী সদর হাসপাতাল",
      "ফেনী প্রাইভেট হাসপাতাল",
      "ফেনী হাসপাতাল ডিসকাউন্ট",
      "Health Club partner hospitals",
      "ফেনী ক্লিনিক তালিকা",
    ],
    highlights: [
      {
        title: "১০-৩০% মেম্বার ছাড়",
        description: "কেবিন ভাড়া, বেড চার্জ ও ভর্তি সেবায় বিশেষ সাশ্রয়",
      },
      {
        title: "ভেরিফাইড প্রাইভেট হাসপাতাল",
        description: "আধুনিক অপারেশন থিয়েটার ও নিবিড় পর্যবেক্ষণ সুবিধা",
      },
      {
        title: "সরাসরি হটলাইন ও সিরিয়াল",
        description: "জরুরি ভর্তি ও অ্যাম্বুলেন্স যোগাযোগ",
      },
    ],
    faqItems: [
      {
        question: "ফেনী সদরের পার্টনার হাসপাতালে ভর্তির ক্ষেত্রে মেম্বাররা কী ছাড় পান?",
        answer: "হেলথ ক্লাব মেম্বারশিপ কার্ড দেখালে ফেনী সদরের চুক্তিবদ্ধ পার্টনার বেসরকারি হাসপাতালে কেবিন ভাড়া, বেড চার্জ এবং নির্দিষ্ট সার্জিক্যাল সেবায় ১০% থেকে ৩০% পর্যন্ত বিশেষ ছাড় উপভোগ করা যায়।",
      },
      {
        question: "হাসপাতালে ভর্তির সময় ডিসকাউন্ট কীভাবে কার্যকর করবেন?",
        answer: "হাসপাতালের ভর্তি বা ক্যাশ কাউন্টারে বিলিংয়ের পূর্বে আপনার হেলথ ক্লাব ডিজিটাল মেম্বার কার্ড বা আইডি প্রদর্শন করুন। কাউন্টার প্রতিনিধি তাৎক্ষণিকভাবে সিস্টেমে ১০-৩০% ছাড় সমন্বয় করে নেবেন।",
      },
      {
        question: "উপজেলা থেকে ফেনী সদর হাসপাতালে রেফার্ড হলে কি এই ছাড় প্রযোজ্য?",
        answer: "হ্যাঁ, দাগনভূঞা, ছাগলনাইয়া, সোনাগাজী, পরশুরাম বা ফুলগাজী উপজেলা থেকে রোগীরা ফেনী সদরের চুক্তিবদ্ধ পার্টনার হাসপাতালে চিকিৎসা নিতে এলে একই নিয়মে ১০-৩০% মেম্বার ছাড় পাবেন।",
      },
      {
        question: "জরুরি ভর্তির ক্ষেত্রে হেলথ ক্লাবের কোনো সহায়তা আছে কি?",
        answer: "হেলথ ক্লাবের ডিরেক্টরিতে প্রতিটি পার্টনার হাসপাতালের সরাসরি হটলাইন নম্বর ও ঠিকানা যুক্ত আছে। জরুরি পরিস্থিতিতে ২৪/৭ হটলাইনে কল করে সরাসরি যোগাযোগ করা যায়।",
      },
    ],
  },
  diagnostic: {
    slug: "diagnostic",
    nameBn: "ডায়াগনস্টিক ও প্যাথলজি ল্যাব",
    nameEn: "Diagnostic & Pathology Labs",
    h1TitleBn: "পার্টনার ডায়াগনস্টিক ও ল্যাব তালিকা (Diagnostic Centers in Feni Sadar)",
    metaTitleBn: "ফেনী ডায়াগনস্টিক সেন্টার ও ল্যাব ২০২৬ | Diagnostic Centers in Feni [১০-৩০% মেম্বার ছাড়]",
    metaDescriptionBn: "ফেনী ডায়াগনস্টিক সেন্টার ও ল্যাব (Diagnostic Centers in Feni): রক্ত পরীক্ষা, এক্স-রে, ইউএসজি ও সিটি স্ক্যানে পান ১০-৩০% বিশেষ মেম্বার ডিসকাউন্ট।",
    badgeTextBn: "ফেনী সদর ডায়াগনস্টিক ও ল্যাব নেটওয়ার্ক",
    keywords: [
      "feni diagnostic center list",
      "feni pathology lab",
      "feni blood test discount",
      "feni diagnostic center",
      "diagnostic center in feni",
      "ফেনী ডায়াগনস্টিক সেন্টার তালিকা",
      "ফেনী প্যাথলজি ল্যাব ছাড়",
      "ফেনী মেডিকেল টেস্ট খরচ",
      "ফেনী রক্ত পরীক্ষা ছাড়",
      "ফেনী সিটি স্ক্যান ও এমআরআই",
    ],
    highlights: [
      {
        title: "১০-৩০% নিশ্চিত টেস্ট ছাড়",
        description: "রক্ত পরীক্ষা, হরমোন প্রোফাইল ও বায়োকেমিস্ট্রি",
      },
      {
        title: "ডিজিটাল ইমেজিং সেন্টার",
        description: "ডিজিটাল এক্স-রে, ৪ডি ইউএসজি, সিটি স্ক্যান ও এমআরআই",
      },
      {
        title: "নির্ভুল ও দ্রুত রিপোর্ট",
        description: "আধুনিক অটো-অ্যানালাইজার ও দক্ষ টেকনোলজিস্ট",
      },
    ],
    faqItems: [
      {
        question: "ডায়াগনস্টিক সেন্টারে কোন কোন টেস্টে হেলথ ক্লাব মেম্বাররা ছাড় পাবেন?",
        answer: "রুটিন রক্ত পরীক্ষা (CBC, RBS, Lipid Profile, LFT, KFT), হরমোন টেস্ট (Thyroid, HbA1c), ডিজিটাল এক্স-রে, আল্ট্রাসনোগ্রাম (USG), ইসিজি, ইকোকার্ডিওগ্রাফি, এন্ডোস্কোপি, সিটি স্ক্যান এবং এমআরআই টেস্টে ১০-৩০% পর্যন্ত ছাড় পাওয়া যায়।",
      },
      {
        question: "ল্যাব টেস্টের ডিসকাউন্ট পেতে কী করতে হবে?",
        answer: "ডায়াগনস্টিক সেন্টারের বিলিং কাউন্টারে ডাক্তারের প্রেসক্রিপশন জমা দেওয়ার সাথে সাথে আপনার হেলথ ক্লাব মেম্বার কার্ড প্রদর্শন করুন। বিলের মোট অঙ্কে সাথে সাথে ১০-৩০% ছাড় অন্তর্ভুক্ত হয়ে যাবে।",
      },
      {
        question: "ফেনী সদরের বাইরে কি হেলথ ক্লাবের কোনো পার্টনার ডায়াগনস্টিক সেন্টার আছে?",
        answer: "বর্তমানে হেলথ ক্লাবের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক ও প্যাথলজি ল্যাবগুলো ফেনী সদরে অবস্থিত। আশেপাশের সকল উপজেলার রোগীরা ফেনী সদরের এসব ভেরিফাইড সেন্টারে এসে এই সুবিধা গ্রহণ করতে পারেন।",
      },
      {
        question: "রিপোর্ট ডেলিভারির সময় কি কোনো ঝামেলা হয়?",
        answer: "না, প্রতিটি পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব মেম্বারদের জন্য স্বচ্ছ বিলিং রসিদ প্রদান করা হয় এবং নির্ধারিত সময়ে রিপোর্ট ডেলিভারি নিশ্চিত করা হয়।",
      },
    ],
  },
  pharmacy: {
    slug: "pharmacy",
    nameBn: "মডেল ফার্মেসি",
    nameEn: "Model Pharmacies",
    h1TitleBn: "পার্টনার মডেল ফার্মেসি তালিকা (Model Pharmacies in Feni Sadar)",
    metaTitleBn: "ফেনী মডেল ফার্মেসি তালিকা ২০২৬ | Model Pharmacies in Feni [জেনুইন ঔষধে ছাড়]",
    metaDescriptionBn: "ফেনী মডেল ফার্মেসি (Model Pharmacies in Feni): অনুমোদিত পার্টনার ফার্মেসির তালিকা। হেলথ ক্লাব মেম্বার কার্ডে জেনুইন প্রেসক্রিপশন ঔষধে পান বিশেষ ডিসকাউন্ট।",
    badgeTextBn: "ফেনী সদর মডেল ফার্মেসি নেটওয়ার্ক",
    keywords: [
      "feni model pharmacy",
      "feni medicine discount",
      "pharmacy in feni",
      "feni pharmacy list",
      "ফেনী মডেল ফার্মেসি",
      "ফেনী ঔষধ ডিসকাউন্ট",
      "ফেনী ফার্মেসি তালিকা",
      "ফেনী প্রেসক্রিপশন ওষুধ ছাড়",
    ],
    highlights: [
      {
        title: "বিশেষ মেম্বার ডিসকাউন্ট",
        description: "প্রেসক্রিপশন ঔষধে নিশ্চিত সাশ্রয় ও সঠিক মূল্য",
      },
      {
        title: "১০০% জেনুইন মেডিসিন",
        description: "তাপমাত্রা নিয়ন্ত্রিত ও ড্রাগ অ্যাডমিনিস্ট্রেশন অনুমোদিত",
      },
      {
        title: "গ্র্যাজুয়েট ফার্মাসিস্ট",
        description: "ওষুধ সেবনের নিয়ম ও সঠিক ডোজ নির্দেশনা",
      },
    ],
    faqItems: [
      {
        question: "মডেল ফার্মেসিতে কীভাবে ওষুধের ওপর ছাড় পাওয়া যায়?",
        answer: "চুক্তিবদ্ধ পার্টনার মডেল ফার্মেসিতে প্রেসক্রিপশন জমা দেওয়ার সময় আপনার হেলথ ক্লাব মেম্বারশিপ কার্ড দেখালে সাথে সাথে নির্ধারিত বিশেষ ছাড় পাওয়া যায়।",
      },
      {
        question: "পার্টনার ফার্মেসিতে কি সকল প্রকার ওষুধ পাওয়া যায়?",
        answer: "হ্যাঁ, আমাদের পার্টনার মডেল ফার্মেসিগুলোতে ডায়াবেটিস, উচ্চ রক্তচাপ, হৃদরোগ, অ্যান্টিবায়োটিক সহ সকল এসেনশিয়াল ও স্পেশালাইজড রেজিস্টার্ড কোম্পানির ওষুধ তাপমাত্রা নিয়ন্ত্রিত পরিবেশে সংরক্ষিত থাকে।",
      },
      {
        question: "প্রেসক্রিপশন ছাড়া কি অ্যান্টিবায়োটিক বা ঘুমের ওষুধ কেনা যাবে?",
        answer: "না, সরকারি ও ড্রাগ অ্যাডমিনিস্ট্রেশনের নির্দেশনা অনুযায়ী রেজিস্টার্ড চিকিৎসকের প্রেসক্রিপশন ব্যতীত অ্যান্টিবায়োটিক বা সিডেটিভ জাতীয় ওষুধ বিক্রি করা হয় না।",
      },
    ],
  },
};

export const VALID_PARTNER_CATEGORY_SLUGS = ["hospital", "diagnostic", "pharmacy"] as const;
export type PartnerCategorySlug = (typeof VALID_PARTNER_CATEGORY_SLUGS)[number];

export function getPartnerCategorySeoConfig(category?: string | null): PartnerCategorySeoConfig | null {
  if (!category) return null;
  const normalized = category.trim().toLowerCase();
  return PARTNER_CATEGORIES_SEO[normalized] || null;
}

export function getAllPartnerCategorySlugs(): PartnerCategorySlug[] {
  return [...VALID_PARTNER_CATEGORY_SLUGS];
}
