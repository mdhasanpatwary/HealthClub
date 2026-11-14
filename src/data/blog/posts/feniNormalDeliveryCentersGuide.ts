import { BlogPost, MaternityCarePackageItem } from "@/types/blog";
import {
  FENI_NORMAL_DELIVERY_HOSPITALS,
  FENI_NORMAL_DELIVERY_COMPARISON_TABLE,
} from "./feniNormalDeliveryCenters";

const MATERNITY_PACKAGES: MaternityCarePackageItem[] = [
  {
    packageNameBn: "স্বাভাবিক প্রসব (সরকারি সদর হাসপাতাল ও মাতৃমঙ্গল)",
    packageNameEn: "Normal Vaginal Delivery (Public Sector)",
    categoryBn: "সরকারি স্বাস্থ্যসেবা",
    regularPriceRangeBn: "সম্পূর্ণ বিনামূল্যে (১০ টাকা টিকিট)",
    stayOrDurationBn: "২৪-৩৬ ঘণ্টা ভর্তি",
  },
  {
    packageNameBn: "রেড ক্রিসেন্ট মাতৃসদন স্বাভাবিক প্রসব প্যাকেজ",
    packageNameEn: "Red Crescent Maternity Normal Delivery",
    categoryBn: "আধা-সরকারি সেবামূলক",
    regularPriceRangeBn: "৳৪,০০০ - ৳৭,০০০",
    stayOrDurationBn: "২৪-৪৮ ঘণ্টা ভর্তি",
  },
  {
    packageNameBn: "প্রাইভেট হাসপাতাল সাধারণ ওয়ার্ড স্বাভাবিক প্রসব",
    packageNameEn: "Private Hospital Normal Delivery (General Ward)",
    categoryBn: "বেসরকারি মেটারনিটি",
    regularPriceRangeBn: "৳৬,০০০ - ৳১০,০০০",
    stayOrDurationBn: "২৪-৩৬ ঘণ্টা ভর্তি",
  },
  {
    packageNameBn: "ব্যথাহীন স্বাভাবিক প্রসব প্যাকেজ (এপিডুরাল এনালজেসিয়া)",
    packageNameEn: "Painless Normal Delivery Package (with Epidural)",
    categoryBn: "আধুনিক বিশেষায়িত প্রসব",
    regularPriceRangeBn: "৳১২,০০০ - ৳১৮,০০০",
    stayOrDurationBn: "২৪-৪৮ ঘণ্টা ভর্তি",
  },
  {
    packageNameBn: "জরুরি সিজারিয়ান সেকশন ওটি ব্যাকআপ (প্রয়োজনে)",
    packageNameEn: "Emergency Cesarean Section Backup Package",
    categoryBn: "প্রসূতি সার্জারি",
    regularPriceRangeBn: "৳১৮,০০০ - ৳২৮,০০০",
    stayOrDurationBn: "৩-৪ দিন ভর্তি",
  },
  {
    packageNameBn: "নবজাতক নিবিড় পর্যবেক্ষণ (ইনকিউবেটর / NICU প্রতিদিন)",
    packageNameEn: "Neonatal Incubator / NICU Monitoring (Daily)",
    categoryBn: "নবজাতক কেয়ার",
    regularPriceRangeBn: "৳৩,০০০ - ৳৬,০০০",
    stayOrDurationBn: "দৈনিক চার্জ",
  },
];

export const FENI_NORMAL_DELIVERY_CENTERS_GUIDE: BlogPost = {
  slug: "where-to-do-normal-delivery-in-feni-hospitals-guide",
  titleBn:
    "ফেনীতে কোথায় কোথায় নরমাল ডেলিভারি হয় ২০২৬ | Normal Delivery in Feni [হাসপাতাল তালিকা ও খরচ]",
  titleEn:
    "Where to Do Normal Delivery in Feni (2026) - Top Maternity Hospitals, Delivery Centers & Cost Guide",
  excerptBn:
    "ফেনীতে কোথায় কোথায় স্বাভাবিক প্রসব বা নরমাল ডেলিভারি হয় (Normal Delivery in Feni), সেরা হাসপাতাল তালিকা, ওটি ব্যাকআপ, খরচ ও মেম্বার হলে ১০-৩০% ছাড়।",
  excerptEn:
    "Comprehensive guide on where to do normal vaginal delivery in Feni: Sadar Hospital, Matrimongol, Red Crescent, top private maternity clinics, and 10-30% discounts.",
  category: "hospital-guide",
  categoryNameBn: "প্রসূতি সেবা ও হাসপাতাল গাইড",
  categoryNameEn: "Maternity Care & Hospital Guides",
  publishedDate: "2026-03-28",
  modifiedDate: "2026-11-01",
  readTimeBn: "১৪ মিনিট পাঠ",
  readTimeEn: "14 min read",
  author: {
    nameBn: "মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Medical Editorial Team",
    roleBn: "হেলথ ক্লাব মেটারনাল ও হসপিটাল রিসার্চ",
    roleEn: "Health Club Maternal & Hospital Research",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, মেটারনাল প্রটোকল ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "১ নভেম্বর, ২০২৬",
  },
  coverImage: "/images/blog/feni-normal-delivery-and-cesarean-cost-guide.webp",
  coverImageAlt:
    "Where to Do Normal Delivery in Feni Hospitals and Maternity Centers 2026 - Health Club",
  tags: [
    "ফেনীতে কোথায় নরমাল ডেলিভারি হয়",
    "ফেনী নরমাল ডেলিভারি হাসপাতাল",
    "স্বাভাবিক প্রসব কেন্দ্র ফেনী",
    "ফেনী মা ও শিশু কল্যাণ কেন্দ্র",
    "ফেনী সদর হাসপাতাল নরমাল ডেলিভারি",
    "রেড ক্রিসেন্ট মাতৃসদন ফেনী",
    "Normal delivery in Feni",
    "Where normal delivery in Feni",
    "Maternity hospital Feni",
    "Health Club Feni Maternity",
  ],
  metaKeywords: [
    "ফেনীতে কোথায় নরমাল ডেলিভারি হয়",
    "ফেনী নরমাল ডেলিভারি হাসপাতাল",
    "স্বাভাবিক প্রসব কেন্দ্র ফেনী",
    "ফেনী মা ও শিশু কল্যাণ কেন্দ্র",
    "ফেনী সদর হাসপাতাল নরমাল ডেলিভারি",
    "রেড ক্রিসেন্ট মাতৃসদন ফেনী",
    "ফেনী নরমাল ডেলিভারি খরচ",
    "normal delivery in feni",
    "where normal delivery in feni",
    "best maternity clinic feni",
    "feni matrimongol delivery",
    "painless delivery in feni",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "ফেনীতে সরকারি পর্যায়ে ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল, মা ও শিশু কল্যাণ কেন্দ্র (মাতৃমঙ্গল) এবং রেড ক্রিসেন্ট মাতৃসদনে সার্বক্ষণিক বিনামূল্যে বা নামমাত্র খরচে অভিজ্ঞ মিডওয়াইফ দ্বারা স্বাভাবিক প্রসব (নরমাল ডেলিভারি) করানো হয়। এছাড়া বেসরকারি পর্যায়ে আল-আকসা হাসপাতাল, ফেনী কেয়ার হাসপাতাল ও ডায়াবেটিক হাসপাতালে অভিজ্ঞ গাইনি বিশেষজ্ঞ ও এনআইসিইউ ব্যাকআপসহ নরমাল ডেলিভারি প্যাকেজ চালু রয়েছে। ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাবে টেস্ট ও কেবিনে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    directAnswerEn:
      "Safe normal vaginal delivery in Feni is available 24/7 at public facilities including Feni 250-Bed General Hospital, Maternal & Child Welfare Centre (Matrimongol), and Red Crescent Maternity at free or nominal fees with certified midwives. For private care, Al-Aqsa Hospital, Feni Care, and Feni Diabetic Hospital provide obstetricians, painless delivery, and NICU backup. Health Club members receive 10-30% discounts at Feni Sadar partner hospitals.",
    quickTakeawaysBn: [
      "ফেনী সদর হাসপাতাল ও মা ও শিশু কল্যাণ কেন্দ্রে (মাতৃমঙ্গল) দক্ষ মিডওয়াইফদের মাধ্যমে সম্পূর্ণ সরকারি ব্যবস্থাপনায় নামমাত্র ফিতে স্বাভাবিক প্রসব করানো হয়।",
      "বেসরকারি হাসপাতালে স্বাভাবিক প্রসবের প্যাকেজ সাধারণত ৬,০০০ থেকে ১০,০০০ টাকার মধ্যে হয়ে থাকে।",
      "আল-আকসা হাসপাতালে অ্যানেসথেটিস্টের তত্ত্বাবধানে ব্যথাহীন স্বাভাবিক প্রসব (Epidural Analgesia) ও নিজস্ব এনআইসিইউ সুবিধা রয়েছে।",
      "স্বাভাবিক প্রসবের জন্য যেকোনো হাসপাতালে যাওয়ার পূর্বে রক্তের গ্রুপ নিশ্চিত করে অন্তত ১-২ জন রক্তদাতা প্রস্তুত রাখা আবশ্যক।",
      "হেলথ ক্লাব কার্ডে ফেনী সদরের পার্টনার হাসপাতালে মেটারনাল টেস্ট, ওটি ও কেবিনে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    ],
    referenceFees: [
      {
        serviceNameBn: "সরকারি সদর হাসপাতাল ও মাতৃমঙ্গল স্বাভাবিক প্রসব",
        regularPriceRangeBn: "বিনামূল্যে (১০ টাকা টিকিট)",
        discountBadgeBn: "সরকারি বিনামূল্যে সেবা",
      },
      {
        serviceNameBn: "রেড ক্রিসেন্ট মাতৃসদন স্বাভাবিক প্রসব প্যাকেজ",
        regularPriceRangeBn: "৳৪,০০০ - ৳৭,০০০",
        discountBadgeBn: "সাশ্রয়ী সমাজকল্যাণ প্যাকেজ",
      },
      {
        serviceNameBn: "প্রাইভেট হাসপাতাল সাধারণ ওয়ার্ড স্বাভাবিক প্রসব",
        regularPriceRangeBn: "৳৬,০০০ - ৳১০,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ব্যথাহীন স্বাভাবিক প্রসব (এপিডুরাল এনালজেসিয়া সহ)",
        regularPriceRangeBn: "৳১২,০০০ - ৳১৮,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "জরুরি সিজারিয়ান ব্যাকআপ প্যাকেজ (প্রয়োজনে)",
        regularPriceRangeBn: "৳১৮,০০০ - ৳২৮,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "নবজাতক নিবিড় পর্যবেক্ষণ (ইনকিউবেটর/NICU প্রতিদিন)",
        regularPriceRangeBn: "৳৩,০০০ - ৳৬,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
  },
  keyHighlightsBn: [
    "ফেনী শহরে স্বাভাবিক প্রসবের সরকারি ও বেসরকারি সেরা ৭টি ডেলিভারি সেন্টারের সুনির্দিষ্ট রিভিউ ও সুবিধা।",
    "সরকারি হাসপাতালে বিনামূল্যে দক্ষ মিডওয়াইফ প্রসূতি সেবা এবং জরুরি স্ক্যানু (SCANU) ব্যাকআপ।",
    "বেসরকারি ক্লিনিকে এপিডুরাল ব্যথাহীন স্বাভাবিক প্রসব (Painless Delivery) ও এনআইসিইউ ব্যাকআপের তুলনামূলক চিত্র।",
    "প্রসবের স্থান নির্বাচনের সময় ওটি প্রস্তুতি, ইনকিউবেটর ও রক্তের প্রাপ্যতা যাচাইয়ের নির্দেশিকা।"
  ],
  introParagraphsBn: [
    "সন্তান জন্মের ক্ষেত্রে প্রাকৃতিকভাবে সুস্থ ও নিরাপদ উপায় হলো স্বাভাবিক প্রসব (নরমাল ডেলিভারি)। বিশ্ব স্বাস্থ্য সংস্থা (WHO) অনুযায়ী শতকরা ৮৫ ভাগ নারীর ক্ষেত্রে কোনো জটিল অস্ত্রোপচার ছাড়াই স্বাভাবিক উপায়ে সুস্থ সন্তান প্রসব সম্ভব। তবে সফল স্বাভাবিক প্রসবের জন্য সবচেয়ে জরুরি হলো এমন একটি হাসপাতাল বা মেটারনিটি কেন্দ্র নির্বাচন করা, যেখানে দক্ষ মিডওয়াইফ রয়েছেন এবং প্রসবকালীন হঠাৎ জটিলতা হলে তাৎক্ষণিক সিজার করার ওটি ব্যবস্থা প্রস্তুত থাকে।",
    "ফেনী জেলায় মা ও পরিবারের অন্যতম বড় জিজ্ঞাসা—'ফেনীতে কোথায় কোথায় ভালো নরমাল ডেলিভারি করানো হয়?' ফেনী সদর উপজেলায় বর্তমানে সরকারি, আধা-সরকারি এবং আধুনিক বেসরকারি পর্যায়ে একাধিক নির্ভরযোগ্য প্রতিষ্ঠান রয়েছে। সরকারি পর্যায়ে [ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল](/blog/feni-sadar-hospital-guide) এবং এসএসকে রোড সংলগ্ন 'মা ও শিশু কল্যাণ কেন্দ্র (মাতৃমঙ্গল)' দীর্ঘকাল ধরে স্বাভাবিক প্রসবে ফেনীর প্রধান আস্থা। এছাড়া ঐতিহ্যবাহী রেড ক্রিসেন্ট মাতৃসদনে অত্যন্ত সাশ্রয়ী খরচে স্বাভাবিক প্রসবের দীর্ঘ সুনাম রয়েছে।",
    "অন্যদিকে শহরের বেসরকারি পর্যায়ে শহীদ শহীদুল্লাহ কায়সার (এসএসকে) রোড এলাকায় অফিসিয়াল পার্টনার আল-আকসা হাসপাতাল ও ফেনী কেয়ার হাসপাতালের মতো আধুনিক ওটি ও এনআইসিইউ সমন্বিত প্রতিষ্ঠানে সার্বক্ষণিক গাইনি বিশেষজ্ঞের তত্ত্বাবধানে নরমাল ডেলিভারি করানো হয়। আধুনিক চিকিৎসাবিজ্ঞানের সহায়তায় এখন প্রসববেদনা নিয়ন্ত্রণ করে 'ব্যথাহীন স্বাভাবিক প্রসব' (Painless Delivery with Epidural) সেবাও ফেনীতে জনপ্রিয় হয়ে উঠছে।",
    "গর্ভকালীন চেকআপ, আল্ট্রাসনোগ্রাম এবং সন্তান প্রসবের খরচ কমাতে হেলথ ক্লাবের ডিজিটাল মেম্বারশিপ অত্যন্ত সহায়ক। ফেনী সদরের নিবন্ধিত পার্টনার হাসপাতাল ও ডায়াগনস্টিক ল্যাবগুলোতে হেলথ ক্লাব মেম্বাররা মেটারনাল টেস্ট, ওটি ও কেবিন ভাড়ায় ১০-৩০% নির্ধারিত ছাড় পেয়ে থাকেন।",
  ],
  hospitals: FENI_NORMAL_DELIVERY_HOSPITALS,
  comparisonTable: FENI_NORMAL_DELIVERY_COMPARISON_TABLE,
  maternityCarePricingBn: {
    titleBn: "ফেনীর বিভিন্ন হাসপাতালে স্বাভাবিক প্রসব (নরমাল ডেলিভারি) খরচ প্যাকেজ ২০২৬",
    subtitleBn: "সাধারণ বাজার ফি এবং ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাবের মেম্বার সুবিধার স্বচ্ছ বিবরণ",
    packages: MATERNITY_PACKAGES,
  },
  selectionGuideBn: {
    titleBn: "স্বাভাবিক প্রসবের জন্য হাসপাতাল নির্বাচনের ৪টি গুরুত্বপূর্ণ শর্ত",
    subtitleBn: "হাসপাতালে যাওয়ার আগে এই বিষয়গুলো অবশ্যই যাচাই করে নিন",
    pointsBn: [
      {
        title: "জরুরি সিজারিয়ান ওটি প্রস্তুতি",
        desc: "স্বাভাবিক প্রসবের চেষ্টা চলাকালীন যদি শিশুর হৃদস্পন্দন কমে যায় (Fetal Distress) বা মায়ের কোনো মারাত্মক জটিলতা দেখা দেয়, তবে ১৫-২০ মিনিটের মধ্যে যেন তাৎক্ষণিক সিজারিয়ান অপারেশন করা যায় এমন পূর্ণাঙ্গ ওটি সুবিধা থাকা আবশ্যক।",
      },
      {
        title: "নবজাতকের নিবিড় পরিচর্যা (NICU / SCANU / ইনকিউবেটর)",
        desc: "জন্মের পর কোনো কোনো নবজাতকের শ্বাসকষ্ট বা প্রাথমিক অক্সিজেনের ঘাটতি দেখা দিতে পারে। তাই হাসপাতালে ইনকিউবেটর বা স্ক্যানু সুবিধা থাকা মা ও শিশুর জীবনের জন্য সর্বোচ্চ সুরক্ষা দেয়।",
      },
      {
        title: "প্রশিক্ষিত মিডওয়াইফ ও সার্বক্ষণিক ডিউটি ডাক্তার",
        desc: "প্রসববেদনার পুরো সময় রোগীকে সহানুভূতিশীল মানসিক সাহস দেওয়া, প্রসবের গতিবিধি পর্যবেক্ষণ (Partograph) এবং সঠিক নির্দেশনার জন্য সার্বক্ষণিক দক্ষ মিডওয়াইফের উপস্থিতি প্রয়োজন।",
      },
      {
        title: "ব্লাড ব্যাংক যোগাযোগ ও রক্তের জোগান",
        desc: "প্রসব-পরবর্তী অতিরিক্ত রক্তক্ষরণ (PPH) একটি অনাকাঙ্ক্ষিত জরুরি পরিস্থিতি। তাই রক্তের প্রাপ্যতা নিশ্চিত থাকা বা নিকটস্থ ব্লাড ব্যাংকের সাথে দ্রুত যোগাযোগের ব্যবস্থা থাকা জরুরি।",
      },
    ],
  },
  bookingGuideBn: {
    titleBn: "প্রসবের জন্য হাসপাতালে যাওয়ার পূর্বপ্রস্তুতি ও ভর্তি চেকলিস্ট",
    stepsBn: [
      {
        step: "১",
        title: "প্রসবকালীন মেডিকেল ফাইল তৈরি",
        desc: "গর্ভাবস্থার প্রথম থেকে শেষ পর্যন্ত করা সকল আল্ট্রাসনোগ্রাম রিপোর্ট, রক্তের গ্রুপ, প্রেসক্রিপশন ও চেকআপের কাগজপত্র একটি ফাইলে হাতের কাছে গুছিয়ে রাখুন।",
      },
      {
        step: "২",
        title: "রক্তদাতা নিশ্চিত করে রাখা",
        desc: "স্বাভাবিক প্রসব হলেও যেকোনো জরুরি প্রয়োজনে রক্ত সঞ্চালন লাগতে পারে। তাই পরিবারের পরিচিত অন্তত ১-২ জন সমগোত্রীয় রক্তদাতার ফোন নম্বর প্রস্তুত রাখুন।",
      },
      {
        step: "৩",
        title: "মা ও নবজাতকের ব্যাগ গোছানো",
        desc: "নবজাতকের নরম সুতি কাপড়, ডায়াপার, তোয়ালে এবং মায়ের জন্য আরামদায়ক পোশাক, প্রসূতি প্যাড ও প্রসাধন সামগ্রী ৩৬তম সপ্তাহের মধ্যেই ব্যাগে গুছিয়ে রাখুন।",
      },
      {
        step: "৪",
        title: "জরুরি যাতায়াত ও অ্যাম্বুলেন্স পরিকল্পনা",
        desc: "প্রসববেদনা বা পানি ভাঙা শুরু হলে কোন বাহন বা অ্যাম্বুলেন্সে হাসপাতালে পৌঁছাবেন এবং কোন রুটে জ্যাম কম থাকবে তা আগে থেকেই পরিবারে আলোচনা করে রাখুন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "ফেনীতে সম্পূর্ণ বিনামূল্যে স্বাভাবিক প্রসব (নরমাল ডেলিভারি) কোথায় করানো যায়?",
      questionEn: "Where in Feni is normal delivery available completely free of charge?",
      answerBn:
        "ফেনী ২৫০ শয্যা জেনারেল জেলা সদর হাসপাতালে সম্পূর্ণ বিনামূল্যে (শুধুমাত্র সরকারি ১০ টাকার ওপিডি টিকিট) সার্বক্ষণিক দক্ষ মিডওয়াইফ ও ডাক্তারের মাধ্যমে স্বাভাবিক প্রসব করানো হয়। এছাড়া প্রয়োজনীয় অধিকাংশ জরুরি ওষুধ ও নবজাতকের স্ক্যানু (SCANU) লাইফ সাপোর্ট সরকারিভাবে বিনামূল্যে পাওয়া যায়।",
      answerEn:
        "Normal vaginal delivery is provided completely free (with a nominal 10 Taka OPD ticket) at Feni 250-Bed General District Sadar Hospital, managed 24/7 by certified midwives with free emergency SCANU support.",
    },
    {
      questionBn: "ফেনী মা ও শিশু কল্যাণ কেন্দ্র (মাতৃমঙ্গল) এবং রেড ক্রিসেন্ট মাতৃসদনের সুবিধা কেমন?",
      questionEn: "How are the facilities at Feni MCWC (Matrimongol) and Red Crescent Maternity?",
      answerBn:
        "ফেনী মা ও শিশু কল্যাণ কেন্দ্র (মাতৃমঙ্গল) স্বাভাবিক প্রসবের জন্য বিশেষায়িত একটি সরকারি কেন্দ্র, যেখানে সিজারিয়ান এড়িয়ে প্রাকৃতিক প্রসবকে সর্বোচ্চ অগ্রাধিকার দেওয়া হয়। অন্যদিকে এসএসকে রোডের রেড ক্রিসেন্ট মাতৃসদনে স্বল্পমূল্যের সেবামূলক প্যাকেজে (৳৪,০০০-৳৭,০০০) অভিজ্ঞ নার্সদের তত্ত্বাবধানে আন্তরিক পরিবেশে প্রসব করানো হয়।",
      answerEn:
        "Feni MCWC (Matrimongol) is a dedicated public maternal centre with a very high success rate in normal deliveries. Red Crescent Maternity on SSK Road offers clean, highly affordable community delivery packages (৳4,000-৳7,000).",
    },
    {
      questionBn: "বেসরকারি হাসপাতালে নরমাল ডেলিভারি করাতে কত টাকা খরচ হয় এবং হেলথ ক্লাব সুবিধা কী?",
      questionEn: "What is the cost of normal delivery in private hospitals in Feni and Health Club discounts?",
      answerBn:
        "ফেনীর বেসরকারি হাসপাতালগুলোতে (যেমন আল-আকসা হাসপাতাল, ফেনী কেয়ার ইত্যাদি) স্বাভাবিক প্রসবের সাধারণ প্যাকেজ ৬,০০০ থেকে ১০,০০০ টাকার মধ্যে হয়ে থাকে। হেলথ ক্লাবের ডিজিটাল মেম্বারশিপ থাকলে ফেনী সদরের পার্টনার হাসপাতালে প্রসবপূর্ব টেস্ট ও কেবিনে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
      answerEn:
        "Normal delivery packages in private hospitals in Feni typically range from ৳6,000 to ৳10,000. Health Club members receive 10-30% direct discounts on maternal laboratory tests and cabin charges at partner facilities in Feni Sadar.",
    },
    {
      questionBn: "ব্যথাহীন স্বাভাবিক প্রসব (Painless Delivery) কি ফেনীতে সম্ভব এবং এটি কীভাবে কাজ করে?",
      questionEn: "Is painless normal delivery available in Feni and how does Epidural work?",
      answerBn:
        "হ্যাঁ, ফেনীর আল-আকসা হাসপাতালের মতো উন্নত বেসরকারি প্রতিষ্ঠানে অ্যানেসথেসিওলজিস্টের সহায়তায় এপিডুরাল অ্যানালজেসিয়া (Epidural Analgesia) প্রয়োগের মাধ্যমে ব্যথাহীন স্বাভাবিক প্রসব করানো হয়। এতে প্রসূতি পূর্ণ সচেতন থাকেন কিন্তু প্রসববেদনার তীব্র কষ্ট অনুভব করেন না।",
      answerEn:
        "Yes, painless normal delivery using epidural analgesia is performed at advanced private hospitals like Al-Aqsa Hospital in Feni. Anesthesiologists administer an epidural block so the mother stays awake without experiencing severe labor agony.",
    },
    {
      questionBn: "নরমাল ডেলিভারির চেষ্টা করার সময় হঠাৎ জটিলতা হলে কোন কোন হাসপাতালে জরুরি ওটি রয়েছে?",
      questionEn: "Which hospitals in Feni have emergency OTs if complications arise during normal delivery?",
      answerBn:
        "স্বাভাবিক প্রসবের সময় জটিলতা দেখা দিলে দ্রুত সিজারে রূপান্তরের জন্য ফেনী ২৫০ শয্যা সদর হাসপাতাল, আল-আকসা হাসপাতাল লিমিটেড এবং ফেনী কেয়ার হাসপাতালে সার্বক্ষণিক রেডি ওটি ও এনেস্থেটিস্ট ব্যাকআপ বিদ্যমান রয়েছে।",
      answerEn:
        "For immediate emergency C-section conversion during obstructed labor, Feni 250-Bed Sadar Hospital, Al-Aqsa Hospital Ltd, and Feni Care Hospital maintain 24/7 modular OTs, anesthetists, and blood transfusion setups.",
    },
    {
      questionBn: "ডায়াবেটিস বা উচ্চ রক্তচাপ থাকলে ফেনীতে নরমাল ডেলিভারি কোথায় করানো নিরাপদ?",
      questionEn: "Where is it safe to deliver normally in Feni if the mother has diabetes or hypertension?",
      answerBn:
        "গর্ভকালীন ডায়াবেটিস (GDM) বা প্রি-এক্লাম্পসিয়া থাকলে ফেনী ডায়াবেটিক হাসপাতালের মেটারনিটি ইউনিট অথবা ফেনী সদর হাসপাতালের গাইনি কনসালট্যান্টদের নিবিড় পর্যবেক্ষণে স্বাভাবিক প্রসবের সিদ্ধান্ত নেওয়া সবচেয়ে নিরাপদ।",
      answerEn:
        "Pregnant mothers with gestational diabetes or hypertension should deliver under specialist supervision at Feni Diabetic Hospital or Feni 250-Bed Sadar Hospital to ensure strict metabolic and blood pressure control.",
    },
  ],
  clinicalSources: [
    {
      titleBn: "বিশ্ব স্বাস্থ্য সংস্থা: নিরাপদ ও স্বাভাবিক প্রসব ক্লিনিক্যাল নির্দেশিকা",
      titleEn: "WHO Recommendations: Intrapartum Care for a Positive Childbirth Experience",
      organization: "World Health Organization (WHO)",
      url: "https://www.who.int/publications/i/item/9789241550215",
      type: "guideline",
    },
    {
      titleBn: "স্বাস্থ্য অধিদপ্তর: জাতীয় মাতৃস্বাস্থ্য ও নিরাপদ প্রসব প্রোটোকল",
      titleEn: "DGHS National Guidelines for Maternal Health and Normal Delivery Services",
      organization: "Directorate General of Health Services (DGHS)",
      url: "https://dghs.gov.bd",
      type: "regulatory",
    },
    {
      titleBn: "ইউনিসেফ বাংলাদেশ: প্রাতিষ্ঠানিক প্রসব ও নবজাতক সুরক্ষা",
      titleEn: "UNICEF Bangladesh: Safe Motherhood and Facility-Based Delivery Guidelines",
      organization: "UNICEF",
      url: "https://www.unicef.org/bangladesh",
      type: "protocol",
    },
  ],
  relatedSlugs: [
    "feni-normal-delivery-and-cesarean-cost-guide",
    "pregnancy-trimester-care-guide",
    "pregnancy-week-by-week-development-guide",
    "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
    "best-gynecologists-in-feni",
    "feni-sadar-hospital-guide",
  ],
};

