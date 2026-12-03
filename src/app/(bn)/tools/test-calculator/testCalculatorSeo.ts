import { SITE_URL } from "@/lib/siteConfig";

export const TEST_CALCULATOR_FAQS = [
  {
    qBn: "হেলথ ক্লাব মেম্বারশিপে ডায়াগনস্টিক টেস্টে কত শতাংশ ছাড় পাওয়া যায়?",
    aBn: "হেলথ ক্লাব নিবন্ধিত সদস্যরা ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারগুলোতে নিয়মিত প্যাথলজি ও রেডিওলজি পরীক্ষায় নিশ্চিত ১০% থেকে ৩০% পর্যন্ত বিশেষ ছাড় উপভোগ করেন।",
    qEn: "What discount percentage do Health Club members get on diagnostic tests?",
    aEn: "Health Club registered members receive guaranteed 10% to 30% special discounts on pathology and radiology tests at verified Feni Sadar partner diagnostic centers.",
  },
  {
    qBn: "ডায়াগনস্টিক টেস্টে ছাড় সুবিধা পাওয়ার নিয়ম কী?",
    aBn: "ডাক্তারের প্রেসক্রিপশন নিয়ে ফেনী সদরের যেকোনো পার্টনার হাসপাতালে গিয়ে বিলিং কাউন্টারে আপনার হেলথ ক্লাব ডিজিটাল মেম্বার কার্ড বা নিবন্ধিত ফোন নম্বর প্রদর্শন করলেই তাৎক্ষণিকভাবে মেম্বার ছাড়ের সমন্বয়ে বিল প্রস্তুত করা হয়।",
    qEn: "How do patients claim the diagnostic discount?",
    aEn: "Present your Health Club digital membership card or registered phone number at the billing counter of any partner facility in Feni Sadar alongside your doctor prescription to receive instant discount adjustments.",
  },
  {
    qBn: "ফেনীর কোন কোন হাসপাতালে এই ছাড় পাওয়া যায়?",
    aBn: "হেলথ ক্লাবের ডায়াগনস্টিক ছাড় সুবিধা কঠোরভাবে ফেনী সদর এলাকার অনুমোদিত পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে (যেমনঃ লাইফ কেয়ার, ইম্পেরিয়াল নিউরোকেয়ার, নিরাময়, ফেনী ম্যাক্স, প্যাসিফিক হেলথ কেয়ার) প্রযোজ্য।",
    qEn: "Which diagnostic facilities in Feni offer this discount?",
    aEn: "Health Club diagnostic discounts apply strictly at verified partner hospitals and laboratories within Feni Sadar, including Life Care, Imperial Neurocare, Niramoy, Feni Max, and Pacific Health Care.",
  },
  {
    qBn: "বার্ষিক ৫০০ টাকার মেম্বারশিপে একটি পরিবারের কত টাকা সাশ্রয় হতে পারে?",
    aBn: "একটি সাধারণ পরিবারে বছরে ২ থেকে ৩ বার রুটিন স্বাস্থ্য পরীক্ষা, সুগার-কিডনি টেস্ট বা ইমেজিং করাতে বছরে আনুমানিক ২,৫০০ থেকে ৮,০০০+ টাকা পর্যন্ত সাশ্রয় হয়। ফলে প্রথম টেস্টেই পুরো বছরের মেম্বারশিপ ফি উসুল হয়ে যায়।",
    qEn: "How much can a family save annually with the 500 BDT membership?",
    aEn: "An average family undergoing routine screening, diabetes/kidney panels, or imaging 2-3 times per year can save approximately 2,500 to 8,000+ BDT annually, easily recovering the 500 BDT yearly fee on their very first checkup.",
  },
];

export function generateTestCalculatorJsonLd() {
  return [
    {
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
          name: "হেলথ টুলস",
          item: `${SITE_URL}/health-tools`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ডায়াগনস্টিক টেস্ট খরচ ও সাশ্রয় ক্যালকুলেটর",
          item: `${SITE_URL}/tools/test-calculator`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "হেলথ ক্লাব ডায়াগনস্টিক টেস্ট খরচ ও মেম্বার সেভিংস ক্যালকুলেটর",
      url: `${SITE_URL}/tools/test-calculator`,
      applicationCategory: "HealthApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BDT",
        availability: "https://schema.org/InStock",
        name: "ফ্রি ডায়াগনস্টিক টেস্ট খরচ ও মেম্বার সেভিংস ক্যালকুলেটর",
      },
      description:
        "ফেনী সদরে সিবিসি, ব্লাড সুগার, ক্রিয়েটিনিন, লিপিড প্রোফাইল, আল্ট্রাসাউন্ড ও এমআরআই টেস্টের নিয়মিত বাজারদর ও হেলথ ক্লাব মেম্বারদের ১০-৩০% সাশ্রয় হিসাব করার ফ্রি ইন্টারেক্টিভ টুল।",
      provider: {
        "@type": "Organization",
        name: "Health Club",
        url: SITE_URL,
      },
      featureList: [
        "৬০+ ডায়াগনস্টিক টেস্টের রিয়েল-টাইম খরচ হিসাব",
        "জনপ্রিয় স্বাস্থ্য প্যাকেজ এক ক্লিকে নির্বাচন",
        "ফেনী সদর পার্টনার ল্যাবে ১০-৩০% মেম্বার ডিসকাউন্ট সামারি",
        "পারিবারিক বার্ষিক সাশ্রয় প্রজেকশন",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "কিভাবে ডায়াগনস্টিক টেস্ট খরচ ও মেম্বার সেভিংস হিসাব করবেন",
      description: "হেলথ ক্লাবের টেস্ট ক্যালকুলেটর ব্যবহার করে পরীক্ষার আনুমানিক বাজারদর এবং মেম্বার ছাড় হিসাব করার নিয়ম।",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "টেস্ট বা প্যাকেজ নির্বাচন করুন",
          text: "প্রস্তাবিত প্যাকেজ থেকে এক ক্লিকে বেছে নিন অথবা সার্চ করে আপনার প্রেসক্রিপশনের টেস্টগুলো সিলেক্ট করুন।",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "বাজারদর ও ছাড় পর্যালোচনা করুন",
          text: "নির্বাচিত টেস্টের তালিকায় ফেনী সদরের নিয়মিত বাজারদর ও ১০-৩০% মেম্বার সুবিধা দেখে নিন।",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "সাশ্রয় ও মেম্বারশিপ নিশ্চিত করুন",
          text: "সারাংশ কার্ডে মোট সাশ্রয় ও পারিবারিক বার্ষিক লাভ দেখুন এবং 'মেম্বারশিপ নিন' বাটনে ক্লিক করে কার্ড সংগ্রহ করুন।",
        },
      ],
      tool: [
        {
          "@type": "HowToTool",
          name: "হেলথ ক্লাব ডায়াগনস্টিক ক্যালকুলেটর",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: TEST_CALCULATOR_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.qBn,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.aBn,
        },
      })),
    },
  ];
}
