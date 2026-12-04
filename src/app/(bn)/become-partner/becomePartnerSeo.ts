import { SITE_URL } from "@/lib/siteConfig";

export interface BecomePartnerFaqItem {
  question: string;
  answer: string;
}

export const BECOME_PARTNER_FAQS: BecomePartnerFaqItem[] = [
  {
    question: "চুক্তি স্বাক্ষর ও অনবোর্ডিং প্রক্রিয়া সম্পন্ন হতে কত সময় লাগে?",
    answer: "অনলাইনে আবেদন ফর্ম জমা দেওয়ার পর হেলথ ক্লাবের পার্টনারশিপ রিলেশন টিম ২৪ থেকে ৪৮ ঘণ্টার মধ্যে প্রতিষ্ঠানে সরাসরি পরিদর্শন বা ফোনে যোগাযোগ করে। লাইসেন্স যাচাই ও ডিসকাউন্ট হার চূড়ান্ত হওয়ার পর দ্বিপাক্ষিক সমঝোতা স্মারক (MoU) স্বাক্ষরের মাধ্যমে অনবোর্ডিং সম্পন্ন হয় এবং তাৎক্ষণিকভাবে ডিরেক্টরিতে লাইভ করা হয়।",
  },
  {
    question: "পার্টনারদের জন্য কি আলাদা ডিজিটাল ড্যাশবোর্ড ও কিউআর স্ক্যানার সুবিধা রয়েছে?",
    answer: "হ্যাঁ, হেলথ ক্লাবের প্রতিটি পার্টনার প্রতিষ্ঠানকে একটি ডেডিকেটেড ডিজিটাল পার্টনার পোর্টাল (/partner/dashboard) এক্সেস দেওয়া হয়। এই পোর্টালে মোবাইল বা ক্যামেরার মাধ্যমে রোগীর হেলথ ক্লাব ডিজিটাল মেম্বার কার্ডের কিউআর কোড স্ক্যান করে তাত্ক্ষণিক ভ্যালিডিটি যাচাই করা যায় এবং সকল ট্রানজ্যাকশন হিস্ট্রি ও ডিসকাউন্ট রেকর্ড সংরক্ষিত থাকে।",
  },
  {
    question: "ফেনী সদর ছাড়া অন্যান্য উপজেলার (যেমন দাগনভূঞা, ছাগলনাইয়া) প্রতিষ্ঠান কি পার্টনার হতে পারবে?",
    answer: "হেলথ ক্লাবের বর্তমান প্রাতিষ্ঠানিক নীতি অনুসারে অফিশিয়াল পার্টনারশিপ ও চুক্তিপত্র কঠোরভাবে ফেনী সদর (Feni Sadar) ভৌগোলিক সীমানার হাসপাতাল, ডায়াগনস্টিক ল্যাব ও মডেল ফার্মেসির জন্য প্রযোজ্য। তবে দাগনভূঞা, ছাগলনাইয়া, সোনাগাজী, পরশুরাম ও ফুলগাজী উপজেলার রোগীরা ফেনী সদরের যেকোনো পার্টনার প্রতিষ্ঠানে আসলে কার্ড প্রদর্শনে ১০-৩০% মেম্বার ছাড়ের সুবিধা গ্রহণ করতে পারবেন।",
  },
  {
    question: "হেলথ ক্লাব মেম্বারদের জন্য প্রস্তাবিত ডিসকাউন্ট পলিসি কী?",
    answer: "হেলথ ক্লাবের নিয়ম অনুযায়ী মেম্বারদের জন্য ১০% থেকে ৩০% নিশ্চিত ডিসকাউন্ট কাঠামো নির্ধারিত থাকে (যেমন: প্যাথলজিক্যাল রক্ত পরীক্ষায় ২০-২৫%, রেডিওলজি ও সিটি স্ক্যান/এমআরআই-তে ১৫-২০%, বেড ও কেবিনে ১০-১৫% এবং প্রেসক্রিপশন মেডিসিনে বিশেষ ছাড়)। চুক্তিপত্রে এই হার সুনির্দিষ্টভাবে উল্লেখ থাকে এবং কোনো প্রত্যক্ষ টাকার অঙ্ক প্রদর্শন করা হয় না।",
  },
  {
    question: "পার্টনার নেটওয়ার্কে যুক্ত হতে কী কী নথিপত্র প্রয়োজন?",
    answer: "পার্টনারশিপের জন্য প্রতিষ্ঠানের হালনাগাদ ট্রেড লাইসেন্স, স্বাস্থ্য অধিদপ্তর (DGHS) নিবন্ধন অথবা ড্রাগ লাইসেন্স (ফার্মেসির ক্ষেত্রে), এবং দায়িত্বপ্রাপ্ত পরিচালক বা প্রশাসনিক কর্মকর্তার জাতীয় পরিচয়পত্র ও সিল-স্বাক্ষর প্রয়োজন হয়। অনুমোদনহীন কোনো ভূয়া বা অপেশাদার প্রতিষ্ঠানকে নেটওয়ার্কে অন্তর্ভুক্ত করা হয় না।",
  },
  {
    question: "পার্টনারশিপের জন্য কি কোনো রেজিস্ট্রেশন ফি বা মাসিক কমিশন দিতে হয়?",
    answer: "না, হেলথ ক্লাবের হাসপাতাল ও ডায়াগনস্টিক পার্টনারশিপ সম্পূর্ণ ফ্রি। এর জন্য কোনো রেজিস্ট্রেশন ফি, মাসিক সাবস্ক্রিপশন বা প্ল্যাটফর্ম কমিশন নেওয়া হয় না। এটি একটি সহযোগিতামূলক নেটওয়ার্ক যেখানে স্বাস্থ্যসেবা প্রতিষ্ঠান হেলথ ক্লাবের মেম্বারদের নির্ধারিত ১০-৩০% ছাড় প্রদান করে এবং বিনিময়ে নিয়মিত নতুন রোগী ও পরিবারগুলোর আস্থা লাভ করে।",
  },
];

export const EN_BECOME_PARTNER_FAQS: BecomePartnerFaqItem[] = [
  {
    question: "How long does the agreement and onboarding process take?",
    answer:
      "After you submit the online application, Health Club's partnership relations team contacts you within 24 to 48 hours for a brief verification. Once your license and 10-30% member discount terms are finalized, we sign a bilateral MoU and activate your listing immediately.",
  },
  {
    question: "Do partners receive a dedicated digital dashboard and QR scanner?",
    answer:
      "Yes. Every contracted partner facility receives access to the Partner Portal (/partner/dashboard), where staff can scan a patient's Health Club Digital Member Card QR code using any smartphone or webcam to verify validity in 1 second.",
  },
  {
    question: "Can facilities outside Feni Sadar (e.g., Daganbhuiyan, Chhagalnaiya) become partners?",
    answer:
      "Under Health Club's current policy, official partner contracts apply strictly to licensed hospitals, diagnostic labs, and model pharmacies located within Feni Sadar. Patients from all 6 upazilas of Feni district visit our Feni Sadar partner centers to enjoy 10-30% member discounts.",
  },
  {
    question: "What is the standard member discount policy?",
    answer:
      "Partners commit to a 10% to 30% member discount structure (e.g., 20-25% on pathology blood tests, 15-20% on radiology/CT/MRI, 10-15% on indoor beds/cabins, and special discounts on prescription medicines). Discounts are always communicated as percentages rather than fixed Taka amounts.",
  },
  {
    question: "What documents are required to join the partner network?",
    answer:
      "Facilities need an up-to-date Trade License, DGHS registration (or Drug License for pharmacies), and the authorized director's NID and official seal/signature.",
  },
  {
    question: "Is there any registration fee or monthly commission?",
    answer:
      "No. Partnering with Health Club is 100% free — there is zero registration fee, zero monthly subscription, and zero platform commission.",
  },
];

export function buildEnBecomePartnerJsonLd(canonicalUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Become a Healthcare Partner in Feni Sadar | Health Club",
        description:
          "Official Health Club onboarding portal for licensed private hospitals, diagnostic centers, pathology labs, and model pharmacies in Feni Sadar.",
        inLanguage: "en-BD",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: "Health Club",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Partner Hospitals",
            item: `${SITE_URL}/en/partner-hospitals`,
          },
          { "@type": "ListItem", position: 3, name: "Become a Partner", item: canonicalUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: EN_BECOME_PARTNER_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildBecomePartnerJsonLd(canonicalUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "পার্টনার হোন - হাসপাতাল ও ডায়াগনস্টিক নেটওয়ার্ক অনবোর্ডিং | হেলথ ক্লাব ফেনী",
        description: "ফেনী সদরের অনুমোদিত বেসরকারি হাসপাতাল, ডায়াগনস্টিক সেন্টার, প্যাথলজি ল্যাব ও মডেল ফার্মেসির জন্য হেলথ ক্লাব পার্টনারশিপ অনবোর্ডিং পোর্টাল।",
        inLanguage: "bn-BD",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: "হেলথ ক্লাব (Health Club)",
        },
      },
      {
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
            name: "পার্টনার হাসপাতাল",
            item: `${SITE_URL}/partner-hospitals`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "পার্টনার হোন",
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "হেলথ ক্লাব (Health Club) ফেনী হেলথকেয়ার নেটওয়ার্ক",
        url: SITE_URL,
        logo: `${SITE_URL}/images/member-card-logo.webp`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+8801886763849",
          contactType: "partnership relations",
          areaServed: "BD",
          availableLanguage: ["Bengali", "English"],
        },
        description: "ফেনী জেলার শীর্ষস্থানীয় স্বাস্থ্যসেবা প্ল্যাটফর্ম যা রোগী, চিকিৎসক এবং ফেনী সদরের শীর্ষ হাসপাতাল ও ডায়াগনস্টিক পার্টনারদের সমন্বিত করে।",
      },
      {
        "@type": "HowTo",
        name: "কীভাবে হেলথ ক্লাব অফিসিয়াল পার্টনার নেটওয়ার্কে যুক্ত হবেন?",
        description: "সহজ ৩টি ধাপে ফেনী সদরের হাসপাতাল, ডায়াগনস্টিক সেন্টার ও ফার্মেসি হেলথ ক্লাবের অফিশিয়াল পার্টনার হিসেবে তালিকাভুক্ত হওয়ার নিয়ম।",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "অনলাইন পার্টনারশিপ ফর্ম পূরণ",
            text: "প্রতিষ্ঠানের নাম, ধরণ, ফেনী সদরের ঠিকানা, মেম্বারদের জন্য প্রস্তাবিত ১০-৩০% ডিসকাউন্ট হার এবং দায়িত্বপ্রাপ্ত কর্মকর্তার নম্বর দিয়ে আবেদন জমা দিন।",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "নথিপত্র যাচাই ও সমঝোতা চুক্তি (MoU)",
            text: "আমাদের প্রতিনিধি প্রতিষ্ঠান পরিদর্শন করে ট্রেড লাইসেন্স ও DGHS অনুমোদন যাচাই করবেন এবং দ্বিপাক্ষিক সমঝোতা স্মারক স্বাক্ষর করবেন।",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "পার্টনার ড্যাশবোর্ড ও কিউআর সুবিধা অ্যাক্টিভেশন",
            text: "ডিজিটাল পার্টনার পোর্টালের লগইন বুঝে নিয়ে ওয়েবসাইট ও অ্যাপের অফিসিয়াল ডিরেক্টরিতে পার্টনার ব্যাজসহ লাইভ হয়ে যান।",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: BECOME_PARTNER_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
