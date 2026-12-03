import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const OVULATION_FAQS = [
  {
    qBn: "ওভুলেশন (Ovulation) কী এবং কেন এটি গর্ভধারণের জন্য এত গুরুত্বপূর্ণ?",
    aBn: "ওভুলেশন বা ডিম্বস্ফোটন হলো এমন একটি প্রাকৃতিক শারীরবৃত্তীয় প্রক্রিয়া যখন নারীর ডিম্বাশয় (Ovary) থেকে একটি পরিপক্ব ডিম্বাণু নির্গত হয়ে ফ্যালোপিয়ান টিউবে আসে। ডিম্বাণু নির্গমনের পর এটি মাত্র ১২ থেকে ২৪ ঘণ্টা জীবিত থাকে। এই সময়ের মধ্যে পুরুষের শুক্রাণুর সাথে মিলিত হলেই কেবল গর্ভধারণ সম্ভব হয়।",
    qEn: "What is ovulation and why is it crucial for conception?",
    aEn: "Ovulation is the biological release of a mature egg from the ovary into the fallopian tube. The egg survives for 12 to 24 hours, during which fertilization by viable sperm must occur for conception.",
  },
  {
    qBn: "উর্বর দিন (Fertile Days) বলতে কী বোঝায় এবং এটি কয়দিন স্থায়ী হয়?",
    aBn: "সাধারণত একটি মাসিক চক্রে উর্বর সময়সীমা বা 'Fertile Window' প্রায় ৬ দিন স্থায়ী হয়। পুরুষের শুক্রাণু নারীর জরায়ু ও ফ্যালোপিয়ান টিউবে সর্বোচ্চ ৫ দিন পর্যন্ত সক্রিয় ও জীবিত থাকতে পারে। তাই ডিম্বস্ফোটনের ৫ দিন আগে থেকে ডিম্বস্ফোটনের দিন পর্যন্ত সহবাস করলে গর্ভধারণের সর্বোচ্চ সম্ভাবনা থাকে।",
    qEn: "What are fertile days and how long does the fertile window last?",
    aEn: "The fertile window lasts approximately 6 days per menstrual cycle. Because sperm can survive up to 5 days in the female reproductive tract, intercourse during the 5 days before ovulation and the day of ovulation offers the highest conception odds.",
  },
  {
    qBn: "মাসিক চক্র অনিয়মিত হলে ওভুলেশন কীভাবে নির্ণয় করব?",
    aBn: "যাদের মাসিক অনিয়মিত, তাদের ক্ষেত্রে ওভুলেশনের নির্দিষ্ট দিন ক্যালকুলেটরে কিছুটা পরিবর্তন হতে পারে। এক্ষেত্রে সারভাইকাল মিউকাসের পরিবর্তন পর্যবেক্ষণ (ডিমের সাদা অংশের মতো পিচ্ছিল স্রাব), ফার্মেসি থেকে ওভুলেশন টেস্ট কিট (OPK) ব্যবহার অথবা গাইনোকোলজিস্টের তত্ত্বাবধানে ফলিকুলার স্টাডি আল্ট্রাসাউন্ড করা সবচেয়ে কার্যকর উপায়।",
    qEn: "How to track ovulation with irregular menstrual cycles?",
    aEn: "For irregular cycles, tracking cervical mucus consistency, using over-the-counter ovulation predictor kits (OPKs), or undergoing ultrasound follicular tracking with a gynecologist provides accurate ovulation timing.",
  },
  {
    qBn: "ওভুলেশনের পর কতদিন পর প্রেগন্যান্সি টেস্ট করা উচিত?",
    aBn: "ওভুলেশন ও সফল নিষিক্তকরণের পর ভ্রূণ জরায়ুর দেয়ালে স্থাপিত হতে ৬ থেকে ১০ দিন সময় লাগে। এরপর রক্তে ও প্রস্রাবে প্রেগন্যান্সি হরমোন (hCG) তৈরি হতে থাকে। তাই সবচেয়ে নির্ভুল ফলাফলের জন্য পরবর্তী প্রত্যাশিত পিরিয়ডের তারিখ মিস হওয়ার প্রথম দিন বা তার পরদিন সকালে ইউরিন স্ট্রিপ দিয়ে টেস্ট করা উচিত।",
    qEn: "How soon after ovulation should a pregnancy test be taken?",
    aEn: "For maximum accuracy, take a home urine pregnancy test on the day of the missed period or the day immediately following, when hCG hormone levels reach detectable thresholds.",
  },
  {
    qBn: "ওভুলেশন ক্যালকুলেটর কি জন্মনিয়ন্ত্রণের প্রাকৃতিক পদ্ধতি হিসেবে ব্যবহার করা যায়?",
    aBn: "ক্যালকুলেটরটি মূলত গর্ভধারণের সম্ভাবনা বাড়ানোর জন্য তৈরি। প্রাকৃতিক পরিবার পরিকল্পনা বা 'ক্যালেন্ডার মেথড' হিসেবে ব্যবহারের ক্ষেত্রে অনিয়মিত চক্র বা শারীরিক মানসিক চাপের কারণে ওভুলেশনের দিন পরিবর্তন হতে পারে, যার ফলে অনাকাঙ্ক্ষিত গর্ভধারণের ঝুঁকি থাকে। তাই নির্ভরযোগ্য জন্মনিয়ন্ত্রণের জন্য চিকিৎসকের পরামর্শ নিন।",
    qEn: "Can an ovulation calculator be used as a natural contraception method?",
    aEn: "While it highlights fertile days, the rhythm method has a high failure rate due to cycle irregularities and hormonal fluctuations. Medical consultation for modern family planning methods is advised.",
  },
];

export function generateOvulationJsonLd() {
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
          name: "স্বাস্থ্য ক্যালকুলেটর",
          item: `${SITE_URL}/health-tools`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ওভুলেশন ক্যালকুলেটর ও উর্বর দিন",
          item: `${SITE_URL}/health-tools/ovulation-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব ওভুলেশন ও উর্বর দিন ক্যালকুলেটর",
        url: `${SITE_URL}/health-tools/ovulation-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি ওভুলেশন ও উর্বর দিন ক্যালকুলেটর",
        },
        description:
          "মাসিক চক্রের দৈর্ঘ্য ও শেষ মাসিকের তারিখ দিয়ে ওভুলেশন উইন্ডো, উর্বর দিন (Fertile Days), পরবর্তী সম্ভাব্য মাসিকের তারিখ ও গর্ভধারণের অনুকূল সময় ফ্রিতে হিসাব করুন।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "শেষ মাসিকের প্রথম দিন (LMP) ও সাইকেল দৈর্ঘ্য দিয়ে ডিম্বস্ফোটনের তারিখ নির্ণয়",
          "সর্বোচ্চ উর্বর ৬ দিনের উইন্ডো ও পিক ফার্টিলিটি ডে হাইলাইট",
          "পরবর্তী সম্ভাব্য মাসিকের তারিখ ও প্রেগন্যান্সি টেস্ট করার আদর্শ সময়",
          "কনসিভ হলে সম্ভাব্য প্রসবের তারিখ (EDD) পূর্বাভাস",
          "পরবর্তী ৪টি মাসিক চক্রের ওভুলেশন ক্যালেন্ডার পূর্বাভাস",
        ],
      },
      "Free Ovulation & Fertile Window Calculator",
      "Estimate your peak ovulation day, 6-day fertile window, next expected period date, and early pregnancy test timing from your LMP and cycle length."
    ),
    buildBilingualToolFaqsJsonLd(OVULATION_FAQS),
  ];
}

