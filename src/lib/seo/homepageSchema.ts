import { SITE_URL } from "@/lib/siteConfig";

/**
 * Builds structured Schema.org JSON-LD definitions for the Homepage,
 * supporting SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).
 */
export function getHomepageJsonLd() {
  return [
    // 1. ItemList for Quick Services Hub
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "ফেনীর জরুরি স্বাস্থ্য সেবা ও মেডিকেল ডিরেক্টরি",
      alternateName: "Feni Emergency Healthcare Services & Specialist Medical Directory",
      inLanguage: ["bn-BD", "en-BD"],
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "ডাক্তার ও চেম্বার শিডিউল",
          url: `${SITE_URL}/consultants`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "ডেন্টাল ও দাঁতের বিশেষজ্ঞ ডাক্তার",
          url: `${SITE_URL}/consultants/department/dental`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ডায়াগনস্টিক ও ল্যাব টেস্টে ১০-৩০% ছাড়",
          url: `${SITE_URL}/partner-hospitals/category/diagnostic`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "পার্টনার হাসপাতাল তালিকা",
          url: `${SITE_URL}/partner-hospitals/category/hospital`,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "জরুরি রক্তদাতা খুঁজুন",
          url: `${SITE_URL}/emergency/blood-donors`,
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "২৪/৭ জরুরি অ্যাম্বুলেন্স সেবা",
          url: `${SITE_URL}/emergency/ambulances`,
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "হাসপাতাল ও অক্সিজেন সেবা",
          url: `${SITE_URL}/emergency/hotlines`,
        },
      ],
    },

    // 3. Enhanced FAQPage Schema for Answer Engines (AEO)
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: ["bn-BD", "en-BD"],
      mainEntity: [
        {
          "@type": "Question",
          name: "হেলথ ক্লাব ফেনী (Health Club Feni) কী এবং এটি কীভাবে কাজ করে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Health Club Feni (হেলথ ক্লাব) হলো ফেনী জেলার একটি ডিজিটাল স্বাস্থ্যসেবা ও চিকিৎসা ডিসকাউন্ট প্ল্যাটফর্ম (healthclubfeni.com)। এটি কোনো জিম বা ফিটনেস সেন্টার নয়; বরং আমাদের মেম্বার হয়ে আপনি ফেনীর শীর্ষ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে ১০-৩০% বিশেষ ছাড়, বিশেষজ্ঞ ডাক্তার সিরিয়াল, অ্যাম্বুলেন্স এবং জরুরি স্বাস্থ্য সেবা সহজে পেতে পারেন।",
          },
        },
        {
          "@type": "Question",
          name: "What is Health Club Feni?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Health Club Feni (healthclubfeni.com) is a digital healthcare membership platform and medical directory in Feni Sadar, Bangladesh. It provides 10-30% discounts at partner hospitals and diagnostic centers, doctor serial appointments, and 24/7 ambulance contacts. It is strictly a healthcare service and NOT an athletic gym or physical fitness club.",
          },
        },
        {
          "@type": "Question",
          name: "আমি কীভাবে ডিসকাউন্ট বা ছাড় পেতে পারি?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আমাদের অংশীদার স্বাস্থ্যসেবা কেন্দ্রে যাওয়ার পর বিল করার সময় আপনার ডিজিটাল মেম্বারশিপ আইডি কার্ডটি দেখান। হাসপাতাল কর্তৃপক্ষ কার্ডে থাকা কিউআর (QR) কোডটি স্ক্যান করে আপনার মেম্বারশিপের সত্যতা নিশ্চিত করবে এবং তাৎক্ষণিকভাবে আপনার বিলে ডিসকাউন্ট যোগ করে দেবে।",
          },
        },
        {
          "@type": "Question",
          name: "ফেনীতে জরুরি রক্তের প্রয়োজনে কীভাবে রক্তদাতা খুঁজে পাব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাবের জরুরি রক্তদাতা ডিরেক্টরি (/emergency/blood-donors) থেকে রক্তের গ্রুপ (A+, B+, O+, AB+) ও উপজেলা সিলেক্ট করে ফেনীর ভেরিফাইড স্বেচ্ছাসেবী রক্তদাতাদের নম্বর পাওয়া যাবে এবং সরাসরি সম্পূর্ণ বিনামূল্যে কল করা যাবে।",
          },
        },
        {
          "@type": "Question",
          name: "ফেনীতে ২৪/৭ আইসিইউ বা এসি অ্যাম্বুলেন্স কীভাবে পাওয়া যাবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাবের অ্যাম্বুলেন্স ডিরেক্টরি (/emergency/ambulances) থেকে ফেনী, ঢাকা ও চট্টগ্রাম রুটের জন্য ২৪ ঘণ্টা প্রস্তুত আইসিইউ, এসি, নন-এসি এবং ফ্রিজার অ্যাম্বুলেন্সের যাচাইকৃত চালক ও সার্ভিস প্রোভাইডারদের নম্বর পাওয়া যাবে।",
          },
        },
        {
          "@type": "Question",
          name: "ফেনীর বিশেষজ্ঞ ডাক্তারদের চেম্বার শিডিউল ও সিরিয়াল নম্বর কীভাবে পাব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাবের কনসালট্যান্ট ডিরেক্টরি (/consultants)-তে মেডিসিন, হৃদরোগ, গাইনী, শিশু ও সার্জারিসহ সকল বিভাগের বিশেষজ্ঞ চিকিৎসকদের তালিকা, চেম্বার ভিজিটিং সময় এবং সরাসরি সিরিয়াল বুকিং হেল্পলাইন পাওয়া যাবে।",
          },
        },
        {
          "@type": "Question",
          name: "আমি কোথায় আমার মেম্বারশিপ ব্যবহার করতে পারব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আমাদের ওয়েবসাইটে থাকা 'পার্টনার হাসপাতাল' ডিরেক্টরিতে তালিকাভুক্ত সকল হাসপাতাল, ডায়াগনস্টিক সেন্টার এবং ফার্মেসিতে আপনি এই কার্ডটি ব্যবহার করতে পারবেন। পার্টনারদের তালিকা প্রতিনিয়ত বৃদ্ধি পাচ্ছে।",
          },
        },
        {
          "@type": "Question",
          name: "মেম্বারশিপের খরচ ও সুবিধা কী কী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আমাদের ২টি মেম্বারশিপ প্যাকেজ রয়েছে: ১) ফ্রি মেম্বারশিপ: সম্পূর্ণ বিনামূল্যে (৳০), যাতে রয়েছে পার্টনার হাসপাতালে ১০-২৫% নিশ্চিত ডিসকাউন্ট সুবিধা। ২) প্রিমিয়াম মেম্বারশিপ: বাৎসরিক ৫০০ টাকা, যাতে রয়েছে ১৫-৩০% সর্বোচ্চ ডিসকাউন্ট এবং প্রাইওরিটি কাস্টমার সাপোর্ট ও সিরিয়াল সহায়তা।",
          },
        },
        {
          "@type": "Question",
          name: "ফ্রি মেম্বারশিপ কার্ডে কি কোনো রিনিউয়াল ফি বা বাৎসরিক ফি আছে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "না, কখনোই নয়! হেলথ ক্লাবের ফ্রি ডিজিটাল কার্ড আজীবন সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়। এতে কোনো প্রকার গোপন চার্জ, লুকানো ফি বা বাৎসরিক রিনিউয়াল ফি নেই। একবার ফ্রি কার্ড সংগ্রহ করলে আপনি ও আপনার পরিবার আজীবন পার্টনার হাসপাতালে ১০-২৫% ডিসকাউন্ট সুবিধা পাবেন।",
          },
        },
        {
          "@type": "Question",
          name: "প্রিমিয়াম কার্ডের মেয়াদ ১ বছর শেষ হলে কি জোরপূর্বক টাকা কেটে নেওয়া হবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "না, কখনোই নয়! হেলথ ক্লাবে কোনো প্রকার অটো-ডেবিট বা অটো-রিনিউয়াল নেই। ১ বছর পর প্রিমিয়াম রিনিউ করা সম্পূর্ণ আপনার ব্যক্তিগত ইচ্ছা। আপনি রিনিউ না করলেও আপনার কার্ডটি বাতিল হবে না, বরং আজীবন ফ্রি কার্ড হিসেবে সচল থাকবে এবং পার্টনার হাসপাতালে ১০-২৫% ডিসকাউন্ট পেতেই থাকবেন।",
          },
        },
        {
          "@type": "Question",
          name: "ফ্রি ও প্রিমিয়াম মেম্বারশিপের মধ্যে মূল পার্থক্য কী এবং কোনটা নেওয়া ভালো?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ফ্রি মেম্বারশিপ সম্পূর্ণ বিনামূল্যে (৳০) যেখানে আপনি পার্টনার ডায়াগনস্টিক ও হাসপাতালে ১০-২৫% নিশ্চিত ডিসকাউন্ট ও ইনস্ট্যান্ট ডিজিটাল কার্ড পাবেন। আর যারা নিয়মিত টেস্ট করান বা সর্বোচ্চ ১৫-৩০% ছাড় এবং ডাক্তার সিরিয়ালে ফার্স্ট প্রায়োরিটি ও ভিআইপি সাপোর্ট চান, তাদের জন্য প্রিমিয়াম মেম্বারশিপ (বাৎসরিক ৫০০ টাকা) সবচেয়ে সাশ্রয়ী ও উপযুক্ত।",
          },
        },
        {
          "@type": "Question",
          name: "আমি কি ফ্রি মেম্বারশিপ থেকে পরবর্তীতে প্রিমিয়ামে আপগ্রেড করতে পারব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হ্যাঁ! আপনি প্রথমে সম্পূর্ণ ফ্রিতে মেম্বার কার্ড সংগ্রহ করে সুবিধা উপভোগ করতে পারেন এবং পরবর্তীতে যেকোনো সময় আপনার মেম্বার ড্যাশবোর্ড থেকে মাত্র ৫০০ টাকা পরিশোধ করে প্রিমিয়াম মেম্বারশিপে আপগ্রেড করে সর্বোচ্চ ১৫-৩০% ছাড় ও ফার্স্ট প্রায়োরিটি সুবিধা চালু করে নিতে পারবেন।",
          },
        },
        {
          "@type": "Question",
          name: "পার্টনার হাসপাতালগুলো কীভাবে আমার কার্ড ভেরিফাই করবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আপনার ডিজিটাল মেম্বারশিপ কার্ডে একটি অনন্য কিউআর (QR) কোড থাকবে। হাসপাতাল কর্তৃপক্ষ তাদের মোবাইল বা স্ক্যানার দিয়ে এই কিউআর কোডটি স্ক্যান করলে একটি সুরক্ষিত ভেরিফিকেশন পেজ খুলবে, যেখানে আপনার নাম, মেম্বার আইডি এবং মেম্বারশিপ স্ট্যাটাস (Active/Inactive) দেখা যাবে।",
          },
        },
        {
          "@type": "Question",
          name: "আমার কার্ড দিয়ে কি পরিবার বা আত্মীয়দের চিকিৎসার বিল পরিশোধ করে ডিসকাউন্ট পাওয়া যাবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হ্যাঁ! হেলথ ক্লাবের একজন মেম্বার তার ১টি কার্ড ব্যবহার করেই নিজের পুরো পরিবার (বাবা-মা, স্বামী-স্ত্রী, সন্তান) এবং যে কোনো আত্মীয়-স্বজনের চিকিৎসার বিল পরিশোধ করতে পারবেন এবং নির্ধারিত সকল ডিসকাউন্ট সুবিধা উপভোগ করতে পারবেন। আত্মীয়দের জন্য আলাদা কোনো কার্ড বা ফি লাগবে না।",
          },
        },
        {
          "@type": "Question",
          name: "ফেনীতে ডেন্টাল ক্লিনিক বা দাঁতের বিশেষজ্ঞ ডাক্তার কীভাবে খুঁজব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাবের ডেন্টাল ডিরেক্টরি (/consultants/department/dental) থেকে ফেনী সদরের বিএমডিসি নিবন্ধিত ডেন্টাল সার্জন, রুট ক্যানেল ও অর্থোডন্টিক বিশেষজ্ঞ এবং আধুনিক ডেন্টাল ক্লিনিকের চেম্বার শিডিউল ও সিরিয়াল নম্বর পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          name: "ফেনীতে রক্ত পরীক্ষা, আল্ট্রাসনোগ্রাফি বা ডায়াগনস্টিক টেস্টে কীভাবে ছাড় পাওয়া যায়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাবের পার্টনার ডায়াগনস্টিক সেন্টারে (/partner-hospitals/category/diagnostic) রক্ত পরীক্ষা, এক্স-রে, ইউএসজি ও প্যাথলজি টেস্টের বিলিংয়ের সময় ডিজিটাল মেম্বার কার্ড প্রদর্শন করলে তাত্ক্ষণিকভাবে ১০% থেকে ৩০% মেম্বার ছাড় পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          name: "ফেনীর সেরা প্রাইভেট হাসপাতাল তালিকা ও ভর্তি সুবিধা কোথায় পাব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাবের পার্টনার হাসপাতাল ডিরেক্টরি (/partner-hospitals/category/hospital) থেকে ফেনী সদরের অনুমোদিত বেসরকারি হাসপাতালের তালিকা, কেবিন ও আইসিইউ সুবিধা এবং ভর্তি সেবায় ১০-৩০% মেম্বার সাশ্রয়ের বিস্তারিত তথ্য পাওয়া যায়।",
          },
        },
      ],
    },
  ];
}

export interface EnHomepageFaqItem {
  question: string;
  answer: string;
}

export const EN_HOMEPAGE_FAQS: readonly EnHomepageFaqItem[] = [
  {
    question: "What is Health Club Feni and is it a healthcare service?",
    answer:
      "Health Club Feni (healthclubfeni.com) is a digital healthcare membership platform and medical directory in Feni Sadar, Bangladesh. It connects families with BMDC-registered specialist doctors, partner diagnostic centers, and partner hospitals in Feni Sadar for 10-30% verified member discounts, plus 24/7 emergency ambulance and blood donor contacts. It is strictly a healthcare service and not a fitness gym.",
  },
  {
    question: "How do Health Club members receive the 10-30% medical discount?",
    answer:
      "Show your active Health Club digital membership card (or QR verification ID) at the billing counter of any contracted partner hospital, clinic, or diagnostic center located in Feni Sadar. Billing staff scan the QR code to verify membership and apply the 10-30% discount directly.",
  },
  {
    question: "Are Health Club partner discounts valid across all upazilas or only in Feni Sadar?",
    answer:
      "Contracted partner hospital and diagnostic center discounts (10-30%) apply strictly at verified partner facilities located inside Feni Sadar. Patients traveling from Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, or Fulgazi can use their membership card when referred to contracted facilities in Feni Sadar.",
  },
  {
    question: "What is the difference between Free Membership and Premium Membership?",
    answer:
      "Free Membership (BDT 0 lifetime with no renewal fees) includes an instant digital family card and 10-25% discounts at partner facilities in Feni Sadar. Premium Priority Membership (BDT 500/year with no auto-debit) increases savings up to 15-30% and adds priority specialist chamber serial support and dedicated WhatsApp concierge help.",
  },
  {
    question: "Can one Health Club card cover parents and family members?",
    answer:
      "Yes. One Health Club membership card covers the member, parents, spouse, children, and relatives when paying diagnostic or partner hospital bills in Feni Sadar—no separate fee is required per family member.",
  },
];

/**
 * Structured Schema.org JSON-LD graph for the English Homepage (`/en`).
 * Global `Organization`, `LocalBusiness`, `MedicalBusiness`, and `WebSite` entities
 * are automatically emitted by `AppRootShell` via `buildGlobalJsonLd("en", ...)`.
 */
export function getEnHomepageJsonLd() {
  const enUrl = `${SITE_URL}/en`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "@id": `${enUrl}#webpage`,
      url: enUrl,
      name: "Health Club Feni (English Edition) — Specialist Doctors, Diagnostics & 10-30% Member Discounts",
      description:
        "Digital healthcare membership & clinical directory in Feni Sadar, Bangladesh offering 10-30% member discounts at partner labs and hospitals, test normal ranges, medicine dosage guides, and emergency care.",
      inLanguage: "en-BD",
      isPartOf: { "@id": `${SITE_URL}/en#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#en-home-quick-summary", "#en-faq-section"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Health Club Feni English Medical Directories & Services",
      inLanguage: "en-BD",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Diagnostic Lab Tests & Normal Ranges (EN)",
          url: `${SITE_URL}/en/tests`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Medicine Uses, Dosage & Side Effects (EN)",
          url: `${SITE_URL}/en/medicines`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Clinical Symptom Checker & Red Flags (EN)",
          url: `${SITE_URL}/en/symptoms`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Medical Calculators & Health Tools (EN)",
          url: `${SITE_URL}/en/health-tools`,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Feni Specialist Doctors & Hospitals Guides (EN)",
          url: `${SITE_URL}/en/blog`,
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Specialist Doctor Chambers in Feni",
          url: `${SITE_URL}/consultants`,
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "Contracted Partner Hospitals & Diagnostic Centers in Feni Sadar",
          url: `${SITE_URL}/partner-hospitals`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en-BD",
      mainEntity: EN_HOMEPAGE_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
}
