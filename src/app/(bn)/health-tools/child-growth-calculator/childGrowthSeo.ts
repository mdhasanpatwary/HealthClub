import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const CHILD_GROWTH_FAQS = [
  {
    qBn: "শিশুর বয়স অনুযায়ী আদর্শ ওজন কীভাবে হিসাব করা হয়?",
    aBn: "বিশ্ব স্বাস্থ্য সংস্থার (WHO Child Growth Standards) চার্ট অনুসারে শিশুর লিঙ্গ (ছেলে বা মেয়ে) এবং বয়স (মাসে) অনুযায়ী স্ট্যান্ডার্ড ডেভিয়েশন (-2SD থেকে +2SD) ও মিডিয়ান মান বিশ্লেষণ করে আদর্শ ওজন নির্ণয় করা হয়। জন্ম থেকে ৫ বছর বয়স পর্যন্ত এই আন্তর্জাতিক মানদণ্ড বিশ্বজুড়ে শিশু বিশেষজ্ঞদের দ্বারা স্বীকৃত।",
    qEn: "How is ideal child weight calculated based on age?",
    aEn: "Ideal child weight is determined using WHO Child Growth Standards, mapping age in months and gender against median and standard deviation percentiles (-2SD to +2SD) for children aged 0 to 5 years.",
  },
  {
    qBn: "জন্মের পর প্রথম বছরে শিশুর ওজন কতটা বাড়া স্বাভাবিক?",
    aBn: "সাধারণত একটি সুস্থ নবজাতকের ওজন জন্মের ৫ মাসে দ্বিগুণ এবং ১ বছর বয়সে তিনগুণ হওয়া স্বাভাবিক। উদাহরণস্বরূপ, জন্মের ওজন ৩ কেজি হলে ৫ মাসে প্রায় ৬ কেজি এবং ১২ মাসে প্রায় ৯ কেজি হওয়া আদর্শ বৃদ্ধির লক্ষণ।",
    qEn: "How much weight should a baby gain in the first year?",
    aEn: "A healthy infant typically doubles their birth weight by 5 months and triples it by 1 year. For example, a 3 kg baby should weigh around 6 kg at 5 months and 9 kg at 12 months.",
  },
  {
    qBn: "শিশুর ওজন কম হলে (Underweight) মা-বাবার করণীয় কী?",
    aBn: "শিশু ৬ মাসের কম হলে ঘন ঘন বুকের দুধ পান করানো এবং মায়ের পুষ্টিকর খাদ্য গ্রহণ নিশ্চিত করতে হবে। ৬ মাসের বেশি হলে বুকের দুধের সাথে ঘরে তৈরি চাল, ডাল, তেল ও ডিমের কুসুমযুক্ত ঘন পুষ্টিকর খিচুড়ি ও মৌসুমী ফল খাওয়াতে হবে। ওজন ক্রমাগত কমলে শিশু বিশেষজ্ঞের পরামর্শে কৃমিনাশক ও পুষ্টি পরীক্ষা জরুরি।",
    qEn: "What should parents do if a child is underweight?",
    aEn: "For infants under 6 months, ensure frequent exclusive breastfeeding. For children over 6 months, introduce calorie-dense home-cooked meals like fortified khichuri, eggs, and healthy fats alongside medical evaluation if growth falters.",
  },
  {
    qBn: "কখন শিশুকে শিশু বিশেষজ্ঞ (Pediatrician) ডাক্তারের কাছে নেওয়া উচিত?",
    aBn: "যদি শিশু পরপর ২-৩ মাস ওজন বৃদ্ধি না পায় বা ওজন হ্রাস পায়, শিশু নিস্তেজ থাকে, খাবার খেতে একেবারেই অনীহা দেখায় বা বারবার ডায়রিয়া-নিউমোনিয়ায় আক্রান্ত হয়, তবে অবিলম্বে বিশেষজ্ঞ শিশু ডাক্তারের শরণাপন্ন হওয়া উচিত।",
    qEn: "When should a parent consult a pediatrician regarding child growth?",
    aEn: "Consult a pediatrician if the child experiences growth faltering for 2-3 consecutive months, exhibits lethargy, refuses feeding, or suffers recurrent diarrheal or respiratory infections.",
  },
  {
    qBn: "শিশুর উচ্চতা ও বৃদ্ধির জন্য কোন কোন খাবার বেশি উপকারী?",
    aBn: "শিশুর হাড় ও পেশি গঠনের জন্য ক্যালসিয়াম, প্রোটিন, জিঙ্ক ও ভিটামিন-ডি অত্যন্ত গুরুত্বপূর্ণ। প্রতিদিনের খাদ্যতালিকায় দুধ, ডিম, মাছ, ডাল, বাদাম, সবুজ শাকসবজি এবং রঙিন ফলমূল রাখা প্রয়োজন। পাশাপাশি পর্যাপ্ত ঘুম ও প্রতিদিনের শারীরিক খেলাধুলা বৃদ্ধিকে ত্বরান্বিত করে।",
    qEn: "Which foods promote healthy child height and physical growth?",
    aEn: "Protein, calcium, zinc, and vitamin D-rich foods such as milk, eggs, fish, lentils, nuts, green leafy vegetables, and fruits are essential for optimal skeletal and muscular development.",
  },
];

export function generateChildGrowthJsonLd() {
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
          name: "শিশুর আদর্শ ওজন ও উচ্চতা ক্যালকুলেটর",
          item: `${SITE_URL}/health-tools/child-growth-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব শিশুর আদর্শ ওজন ও উচ্চতা ক্যালকুলেটর (WHO)",
        url: `${SITE_URL}/health-tools/child-growth-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি শিশু স্বাস্থ্য ও বৃদ্ধি মূল্যায়ন টুল",
        },
        description:
          "বিশ্ব স্বাস্থ্য সংস্থার (WHO) স্ট্যান্ডার্ড অনুযায়ী ০-৫ বছর বয়সী শিশুর বয়স ও ওজন যাচাই করে স্বাভাবিক বৃদ্ধি, আন্ডারওয়েট বা অপুষ্টি ঝুঁকি মূল্যায়নের ফ্রি টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "০ থেকে ৫ বছর (৬০ মাস) বয়সী ছেলে ও মেয়ে শিশুর বৃদ্ধি মূল্যায়ন",
          "বিশ্ব স্বাস্থ্য সংস্থা (WHO) অনুমোদিত আদর্শ ওজন ও স্বাভাবিক রেঞ্জ চার্ট",
          "আন্ডারওয়েট, স্বাভাবিক নাকি ওভারওয়েট স্ট্যাটাস এবং ওজনের পার্থক্য",
          "উচ্চতা ও খর্বকায় অবস্থা (Stunting) পরিমাপ",
          "বয়স উপযোগী সুষম খাদ্যতালিকা ও পুষ্টি পরামর্শ",
        ],
      },
      "WHO Child Growth, Weight & Height Calculator (0–5 Years)",
      "Assess infant and child weight-for-age and height-for-age growth percentiles from birth to 5 years (0–60 months) against WHO Child Growth Standards."
    ),
    buildBilingualToolFaqsJsonLd(CHILD_GROWTH_FAQS),
  ];
}

