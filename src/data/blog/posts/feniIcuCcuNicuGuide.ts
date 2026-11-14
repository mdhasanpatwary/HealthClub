import { BlogPost } from "@/types/blog";
import { FENI_ICU_CCU_NICU_PRICING } from "./feniIcuCcuNicuPricing";
import {
  FENI_ICU_CCU_NICU_COMPARISON_TABLE,
  FENI_ICU_CCU_NICU_HOSPITALS,
} from "./feniIcuCcuNicuHospitals";

export const FENI_ICU_CCU_NICU_GUIDE: BlogPost = {
  slug: "feni-icu-ccu-nicu-bed-charges-and-facilities-guide",
  titleBn:
    "ফেনীতে আইসিইউ, সিসিইউ ও এনআইসিইউ বেড চার্জ ও লাইফ সাপোর্ট গাইড ২০২৬: হাসপাতাল তালিকা, ভেন্টিলেটর খরচ ও জরুরি সেবা",
  titleEn:
    "Feni ICU, CCU & NICU Bed Charges and Facilities Guide (2026) - Hospital Directory, Ventilator Costs & Critical Care",
  excerptBn:
    "ফেনীতে সরকারি ও বেসরকারি হাসপাতালের আইসিইউ, সিসিইউ ও এনআইসিইউ ইনকিউবেটর বেড ভাড়া, মেকানিক্যাল ভেন্টিলেটর খরচ, সেন্ট্রাল অক্সিজেন ব্যাকআপ, ক্রিটিক্যাল কেয়ার ডাক্তার ও হেলথ ক্লাব মেম্বার ছাড়ের পূর্ণাঙ্গ গাইড।",
  excerptEn:
    "Comprehensive guide to adult ICU, cardiac CCU, and neonatal NICU bed charges in Feni: mechanical ventilator fees, central oxygen supply, incubator phototherapy, verified hospital directory, and 10-30% Health Club member discounts.",
  category: "hospital-guide",
  categoryNameBn: "আইসিইউ, সিসিইউ ও লাইফ সাপোর্ট",
  categoryNameEn: "ICU, CCU & Life Support",
  publishedDate: "2026-03-24",
  modifiedDate: "2026-09-23",
  readTimeBn: "১৫ মিনিট পাঠ",
  readTimeEn: "15 min read",
  author: {
    nameBn: "মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Medical Editorial Team",
    roleBn: "হেলথ ক্লাব ক্রিটিক্যাল কেয়ার ও ক্লিনিক্যাল রিসার্চ",
    roleEn: "Health Club Critical Care & Clinical Research",
    avatarUrl: "/images/member-card-logo.webp",
  },
  coverImage: "/images/blog/feni-icu-ccu-nicu-bed-charges-and-facilities-guide.webp",
  coverImageAlt:
    "Feni ICU, CCU and NICU Bed Charges and Facilities Guide 2026 - Health Club",
  tags: [
    "আইসিইউ বেড ভাড়া ফেনী",
    "নবজাতক এনআইসিইউ হাসপাতাল ফেনী",
    "ভেন্টিলেটর বেড ফেনী",
    "সিসিইউ কার্ডিয়াক কেয়ার",
    "ICU Bed Rent in Feni",
    "NICU Neonatal Hospital Feni",
    "CCU Cardiac Care Feni",
  ],
  metaKeywords: [
    "icu bed rent in feni",
    "nicu neonatal hospital feni",
    "ccu cardiac care feni",
    "ফেনীতে আইসিইউ বেড ভাড়া কত",
    "নবজাতক এনআইসিইউ হাসপাতাল ফেনী",
    "ভেন্টিলেটর বেড ফেনী",
    "সিসিইউ কার্ডিয়াক কেয়ার",
    "feni icu hospital list",
    "ventilator bed cost feni",
    "incubator baby care feni",
    "sadar hospital icu feni",
    "critical care hospital feni",
  
    "icu bed charges in feni",
    "nicu incubator cost in feni",
    "ccu bed rent in feni",
    "ventilator hospital in feni",
    "critical care life support feni",
    "icu hospital list feni",
  ],
  keyHighlightsBn: [
    "ফেনীর বেসরকারি হাসপাতালে জেনারেল আইসিইউ বেড ভাড়া প্রতিদিন গড়ে ৳৪,০০০ - ৳৭,৫০০ এবং ইনভেসিভ মেকানিক্যাল ভেন্টিলেটর চার্জ ৳৩,০০০ - ৳৬,০০০।",
    "নবজাতক নিবিড় পরিচর্যা (NICU): প্রিম্যাচিউর ও কম ওজনের নবজাতকের ইনকিউবেটর বেড প্রতিদিন ৳৩,০০০ - ৳৫,৫০০ এবং তীব্র জন্ডিসের ডাবল-সারফেস ফটোথেরাপি ৳১,৫০০ - ৳২,৫০০।",
    "করোনারি কেয়ার ইউনিট (CCU): তীব্র হার্ট অ্যাটাক ও অ্যারিদমিয়া রোগীদের জন্য ডেডিকেটেড কার্ডিয়াক মনিটরিং বেড ৳৪,০০০ - ৳৭,০০০ এবং জরুরি থ্রম্বোলাইসিস প্রোটোকল।",
    "সরকারি স্বাস্থ্যসেবা: ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে ১০ শয্যার আধুনিক সরকারি আইসিইউ/সিসিইউ ও স্ক্যানু (SCANU) ইউনিটে নামমাত্র সরকারি ফি-তে সেবা।",
    "সেন্ট্রাল অক্সিজেন ও গ্যাস নিরাপত্তা: হাসপাতালে সিলিন্ডারের ওপর নির্ভর না করে লিকুইড মেডিকেল অক্সিজেন ট্যাংক ও পাইপলাইন সেন্ট্রাল গ্যাস সাপোর্টের অপরিহার্যতা।",
    "জরুরি রোগী স্থানান্তর: ফেনী থেকে চট্টগ্রাম বা ঢাকায় স্থানান্তরের পূর্বে ভেন্টিলেটরযুক্ত আইসিইউ অ্যাম্বুলেন্স ও বেডসাইড পেশেন্ট স্ট্যাবিলাইজেশন প্রোটোকল।",
    "হেলথ ক্লাব অফিসিয়াল পার্টনার হাসপাতাল 'আল-আকসা হাসপাতাল লিঃ ফেনী'-তে মেম্বারদের জন্য ইনডোর বেড ও ল্যাব টেস্টে নিশ্চিত ১০-৩০% মেম্বার ছাড়।",
  ],
  introParagraphsBn: [
    "চিকিৎসাবিজ্ঞানে নিবিড় পরিচর্যাকেন্দ্র বা আইসিইউ (Intensive Care Unit) হলো জীবন ও মৃত্যুর সন্ধিক্ষণে দাঁড়িয়ে থাকা একজন রোগীর শেষ আশ্রয়স্থল। হঠাৎ সড়ক দুর্ঘটনা বা পলিট্রমা, তীব্র শ্বাসকষ্ট, সেপটিক শক, স্ট্রোক, পোস্ট-অপারেটিভ কার্ডিও-রেসপিরেটরি ফেইলিউর কিংবা বিষক্রিয়ার মতো সংকটজনক পরিস্থিতিতে রোগীর প্রতিটি সেকেন্ড অমূল্য হয়ে ওঠে। এই সময় রোগীকে শুধু একটি সাধারণ বেডে রাখলেই চলে না; প্রয়োজন হয় ক্রমাগত রক্তচাপ, হার্টরেট ও অক্সিজেন স্যাচুরেশন পর্যবেক্ষণকারী মাল্টিপ্যারা মনিটর, কৃত্রিম শ্বাস-প্রশ্বাসের জন্য আধুনিক মেকানিক্যাল ভেন্টিলেটর, সার্বক্ষণিক সেন্ট্রাল অক্সিজেন এবং অভিজ্ঞ অ্যানেস্থেটিস্ট ও ক্রিটিক্যাল কেয়ার চিকিৎসকদের সার্বক্ষণিক নজরদারি।",
    "একইভাবে হৃদরোগের তীব্র সংকটে প্রয়োজন হয় বিশেষায়িত করোনারি কেয়ার ইউনিট (CCU), যেখানে হার্ট অ্যাটাকের গোল্ডেন আওয়ারে তাৎক্ষণিক থ্রম্বোলাইটিক থেরাপি ও কার্ডিয়াক ডিফিব্রিলেশন প্রদান করা হয়। অন্যদিকে গর্ভাবস্থার জটিলতায় প্রি-টার্ম ডেলিভারি, নবজাতকের তীব্র শ্বাসকষ্ট (RDS) কিংবা জন্মের পর তীব্র জন্ডিস দেখা দিলে নবজাতককে বাঁচাতে প্রয়োজন হয় নবজাতক নিবিড় পরিচর্যাকেন্দ্র বা এনআইসিইউ (Neonatal ICU)। এনআইসিইউতে মাইক্রোপ্রসেসর নিয়ন্ত্রিত ইনকিউবেটর ও বেবি ওয়ার্মার মায়ের গর্ভের মতো কৃত্রিম তাপমাত্রা ও জীবাণুমুক্ত পরিবেশ বজায় রেখে অপরিণত শিশুর জীবন রক্ষা করে।",
    "ফেনী জেলায় পূর্বে আইসিইউ চিকিৎসার তীব্র সংকট থাকলেও বর্তমানে সরকারি ও বেসরকারি উদ্যোগে উল্লেখযোগ্য উন্নয়ন সাধিত হয়েছে। সরকারি পর্যায়ে [ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে](/blog/feni-sadar-hospital-guide) ১০ শয্যার আধুনিক আইসিইউ, সিসিইউ এবং নবজাতকদের জন্য বিশেষায়িত স্ক্যানু (SCANU) ইউনিট চালু রয়েছে, যা দরিদ্র ও সাধারণ রোগীদের নামমাত্র খরচে জীবন বাঁচাচ্ছে। পাশাপাশি শহরের কেন্দ্রীয় স্বাস্থ্য করিডোর শহীদ শহিদুল্লাহ কায়সার (এসএসকে) রোড, ট্রাংক রোড ও মিজান রোডে বেসরকারি পর্যায়ে আধুনিক আইসিইউ, সিসিইউ ও এনআইসিইউ সুবিধাসম্পন্ন বেশ কয়েকটি স্বনামধন্য হাসপাতাল গড়ে উঠেছে। এছাড়া জরুরি হার্টের চিকিৎসায় [ফেনী হার্ট ফাউন্ডেশন](/blog/best-cardiologists-in-feni), ডায়াবেটিক কোমার চিকিৎসায় [ফেনী ডায়াবেটিক হাসপাতাল](/blog/feni-diabetic-hospital-guide), নিরাপদ সন্তান প্রসব ও মেটারনিটিতে [নরমাল ডেলিভারি ও সিজারিয়ান গাইড](/blog/feni-normal-delivery-and-cesarean-cost-guide) এবং রোগীর স্থানান্তরে [২৪/৭ অ্যাম্বুলেন্স সেবা](/blog/feni-ambulance-and-oxygen-service-guide) প্রস্তুত রয়েছে।",
    "জরুরি পরিস্থিতিতে অনেক পরিবার সঠিক তথ্যের অভাবে দোটানায় পড়েন—ফেনীর কোন হাসপাতালে আইসিইউ ভেন্টিলেটর চালু রয়েছে, প্রতিদিনের বেড ও ভেন্টিলেটর চার্জ কত, আর রোগী স্থানান্তরের ঝুঁকি কতটা। এই সংকট দূর করতে হেলথ ক্লাবের ক্লিনিক্যাল রিসার্চ টিম ফেনীর শীর্ষ হাসপাতালগুলোর ক্রিটিক্যাল কেয়ার পরিকাঠামো সরেজমিনে যাচাই করে এই তথ্যবহুল গাইড তৈরি করেছে। ফেনীর অফিসিয়াল পার্টনার হাসপাতাল 'আল-আকসা হাসপাতাল লিঃ'-এ হেলথ ক্লাবের নিবন্ধিত মেম্বাররা মেম্বারশিপ কার্ড প্রদর্শন করে ইনডোর শয্যা ও চিকিৎসাসেবায় নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারেন।",
  ],
  comparisonTable: FENI_ICU_CCU_NICU_COMPARISON_TABLE,
  hospitals: FENI_ICU_CCU_NICU_HOSPITALS,
  criticalCarePricingBn: FENI_ICU_CCU_NICU_PRICING,
  bookingGuideBn: {
    titleBn: "৪টি ধাপে জরুরি ক্রিটিক্যাল কেয়ার ও আইসিইউ রোগী ভর্তির নিয়ম",
    stepsBn: [
      {
        step: "১ম ধাপ: হাসপাতালে আইসিইউ/ভেন্টিলেটর শয্যা খালি থাকার তথ্য নিশ্চিত করুন",
        title: "রোগী রওনা হওয়ার পূর্বেই জরুরি হটলাইনে ফোন দিয়ে বেড বুকিং দিন",
        desc: "সংকটজনক রোগীকে নিয়ে সরাসরি বের না হয়ে হাসপাতালের জরুরি হেল্পলাইনে কল করে আইসিইউ বা ভেন্টিলেটর বেড প্রস্তুত আছে কিনা নিশ্চিত হোন।",
      },
      {
        step: "২য় ধাপ: জরুরি ট্রাইয়েজ ও রোগীর ভাইটাল সাইন তাৎক্ষণিক স্ট্যাবিলাইজেশন",
        title: "হাসপাতালে পৌঁছে জরুরি বিভাগের চিকিৎসকের মাধ্যমে প্রাথমিক শ্বাস ও রক্তচাপ নিয়ন্ত্রণ",
        desc: "জরুরি বিভাগে পৌঁছামাত্র চিকিৎসক দলের উপস্থিতিতে পালস, রক্তচাপ ও অক্সিজেন স্যাচুরেশন পরীক্ষা করে দ্রুত সেন্ট্রাল অক্সিজেন ও ক্যানুলা চালু করুন।",
      },
      {
        step: "৩য় ধাপ: রোগীর সমস্ত পূর্ববর্তী প্রেসক্রিপশন ও রিপোর্ট হস্তান্তর",
        title: "ডায়াবেটিস, উচ্চ রক্তচাপ বা কিডনি রোগের ফাইল ডিউটি ডাক্তারকে প্রদান",
        desc: "রোগীর অতীত ইতিহাস, ডায়াবেটিসের ইনসুলিন রুটিন, কোনো ওষুধের অ্যালার্জি বা বর্তমান ওষুধের তালিকা আইসিইউ ইন-চার্জ চিকিৎসককে বুঝিয়ে দিন।",
      },
      {
        step: "৪র্থ ধাপ: আইসিইউ রোগীর দৈনিক আপডেট গ্রহণ ও কাউন্সেলিং প্রোটোকল",
        title: "প্রতিদিন নির্ধারিত কনসালট্যান্ট রাউন্ডের সময় চিকিৎসকের সাথে সরাসরি পরামর্শ",
        desc: "আইসিইউ ইনফেকশন প্রতিরোধে অপ্রয়োজনীয় ভিড় এড়িয়ে পরিবারের একজন দায়িত্বশীল সদস্য হিসেবে কনসালট্যান্টের সাথে রোগীর সার্বিক উন্নতি আলোচনা করুন।",
      },
    ],
  },
  selectionGuideBn: {
    titleBn: "জরুরি অবস্থায় আইসিইউ ও লাইফ সাপোর্ট হাসপাতাল নির্বাচনের ৪টি আবশ্যিক মানদণ্ড",
    pointsBn: [
      {
        title: "১. সার্বক্ষণিক ফাংশনাল মেকানিক্যাল ভেন্টিলেটর ও ব্যাকআপ বিদ্যুৎ",
        desc: "হাসপাতালে আধুনিক মাইক্রোপ্রসেসর ভেন্টিলেটর এবং লোডশেডিংয়ের সময় নির্বিঘ্ন সেবা নিশ্চিত করতে স্বয়ংক্রিয় জেনারেটর ও ইউপিএস ব্যাকআপ রয়েছে কিনা নিশ্চিত হোন।",
      },
      {
        title: "২. সেন্ট্রাল পাইপলাইন মেডিকেল অক্সিজেন ও গ্যাস নিরাপত্তা",
        desc: "আইসিইউ ও সিসিইউতে পৃথক সিলিন্ডারের ঝামেলার বদলে আধুনিক লিকুইড অক্সিজেন ও সেন্ট্রাল পাইপলাইন গ্যাস সাপ্লাই আছে এমন প্রতিষ্ঠান নির্বাচন করুন।",
      },
      {
        title: "৩. সার্বক্ষণিক অন-ডিউটি অ্যানেস্থেটিস্ট ও প্রশিক্ষিত ১:১ নার্সিং স্টাফ",
        desc: "সংকটজনক রোগীর তাৎক্ষণিক রেসপিরেটরি ক্রাইসিস সামাল দিতে সার্বক্ষণিক অ্যানেস্থেসিওলজিস্ট চিকিৎসক ও আইসিইউ প্রশিক্ষিত নার্সের উপস্থিতি অপরিহার্য।",
      },
      {
        title: "৪. ইন-হাউস জরুরি আর্টেরিয়াল ব্লাড গ্যাস (ABG) ও ডিজিটাল এক্স-রে",
        desc: "ভেন্টিলেটরে থাকা রোগীর ফুসফুসের কার্যকারিতা ও রক্তের অ্যাসিড-বেস ভারসাম্য তাৎক্ষণিক মূল্যায়নে হাসপাতালের নিজস্ব এবিজি অ্যানালাইজার থাকা জরুরি।",
      },
    ],
  },
  emergencyDirectoryBn: {
    titleBn: "ফেনী আইসিইউ, সিসিইউ, এনআইসিইউ ও জরুরি অ্যাম্বুলেন্স ২৪/৭ হটলাইন ডিরেক্টরি",
    services: [
      {
        name: "আল-আকসা হাসপাতাল লিঃ ফেনী (হেলথ ক্লাব পার্টনার)",
        phone: "01815076266",
        note: "খাজুরিয়া কোট বিল্ডিং, ট্রাংক রোড। এইচডিইউ, আইসিইউ মনিটরিং ও মেম্বারদের ১০-৩০% বিশেষ ছাড়",
      },
      {
        name: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল (সরকারি আইসিইউ ও স্ক্যানু)",
        phone: "02334473344",
        note: "জেল রোড, সদর হাসপাতাল মোড়। ১০ শয্যা সরকারি আইসিইউ/সিসিইউ ও নবজাতক স্ক্যানু কেয়ার",
      },
      {
        name: "আল-কেমী হাসপাতাল লিঃ (অ্যাডাল্ট আইসিইউ ও এনআইসিইউ)",
        phone: "01847222288",
        note: "শহীদ শহিদুল্লাহ কায়সার সড়ক (এসএসকে রোড)। ভেন্টিলেটর সাপোর্ট, নিওনেটাল ইনকিউবেটর ও সার্বক্ষণিক অ্যানেস্থেটিস্ট",
      },
      {
        name: "জেড ইউ মডেল হাসপাতাল (মেটারনিটি ও নিওনেটাল এনআইসিইউ)",
        phone: "01711394858",
        note: "শহীদ শহিদুল্লাহ কায়সার সড়ক। নবজাতক ইনকিউবেটর, তীব্র জন্ডিস ফটোথেরাপি ও মেটারনিটি এইচডিইউ",
      },
      {
        name: "ফেনী হার্ট ফাউন্ডেশন হাসপাতাল (সার্বক্ষণিক সিসিইউ)",
        phone: "01715998877",
        note: "রামপুর, ফেনী। ডেডিকেটেড করোনারি কেয়ার ইউনিট (CCU), ডিফিব্রিলেটর ও থ্রম্বোলাইসিস প্রোটোকল",
      },
      {
        name: "ফেনী ডায়াবেটিক সমিতি হাসপাতাল (এইচডিইউ ও ডায়াবেটিক কেয়ার)",
        phone: "02334474512",
        note: "মিজান রোড, ফেনী। ডায়াবেটিক কোমা, হাইপোগ্লাইসেমিয়া ও রেনাল ডায়ালাইসিস জরুরি সাপোর্ট",
      },
      {
        name: "নিউ উপশম জেনারেল হাসপাতাল (সার্জিক্যাল এইচডিইউ/আইসিইউ)",
        phone: "01824601888",
        note: "শহীদ শহিদুল্লাহ কায়সার সড়ক। পোস্ট-সার্জিক্যাল জটিলতা ও ক্রিটিক্যাল কেয়ার অবজারভেশন",
      },
      {
        name: "ফেনী সেন্ট্রাল আইসিইউ অ্যাম্বুলেন্স ও লাইফ সাপোর্ট ফ্লিট",
        phone: "01819000111",
        note: "ঢাকা ও চট্টগ্রাম স্থানান্তরে পোর্টেবল ভেন্টিলেটর ও অক্সিজেন সংবলিত জরুরি আইসিইউ অ্যাম্বুলেন্স",
      },
    ],
  },
  faqs: [
    {
      questionBn: "কোন ধরনের রোগীদের জন্য হাসপাতালে আইসিইউ (ICU) বা নিবিড় পরিচর্যা অপরিহার্য হয়ে পড়ে?",
      questionEn: "What clinical conditions necessitate immediate admission to an Intensive Care Unit (ICU)?",
      answerBn:
        "তীব্র শ্বাসকষ্ট যার জন্য কৃত্রিম ভেন্টিলেটর প্রয়োজন, বড় সড়ক দুর্ঘটনা ও পলিট্রমা, সেপটিক শক বা রক্তচাপ বিপজ্জনকভাবে কমে যাওয়া, মারাত্মক স্ট্রোক বা ব্রেন হেমারেজ, বিষক্রিয়া এবং দীর্ঘমেয়াদি জটিল অপারেশনের পর ভাইটাল সাইন ওঠানামা করলে রোগীকে আইসিইউতে স্থানান্তর করা হয়। এখানে রোগীর প্রতি মিনিটে রক্তচাপ, হার্টরেট ও অক্সিজেন স্যাচুরেশন মনিটর করা হয়।",
      answerEn:
        "Patients requiring ICU admission typically present with acute respiratory failure mandating mechanical ventilation, polytrauma and severe head injury, septic shock with refractory hypotension, massive hemorrhagic or ischemic stroke, acute poisoning, or unstable post-operative physiological status. The ICU ensures continuous hemodynamic monitoring, arterial blood gas optimization, and immediate physician intervention.",
    },
    {
      questionBn: "আইসিইউ (ICU) এবং সিসিইউ (CCU)-এর মধ্যে মূল পার্থক্য কী?",
      questionEn: "What is the primary clinical distinction between an Intensive Care Unit (ICU) and a Coronary Care Unit (CCU)?",
      answerBn:
        "আইসিইউ মূলত বহুমুখী সংকটজনক রোগের জন্য—যেমন শ্বাসকষ্ট, সার্জারি পরবর্তী জটিলতা, কিডনি বা লিভার ফেইলিউর এবং ট্রমা। অন্যদিকে সিসিইউ (Coronary Care Unit) সম্পূর্ণভাবে হৃদরোগ ও কার্ডিয়াক সংকটের জন্য নিবেদিত। হঠাৎ তীব্র হার্ট অ্যাটাক (Acute MI), প্রাণঘাতী অ্যারিদমিয়া বা অনিয়মিত হৃদস্পন্দন, হার্ট ফেইলিউর এবং অ্যানজিওপ্লাস্টির রোগীদের নিবিড় পর্যবেক্ষণ ও তাৎক্ষণিক শক (ডিফিব্রিলেশন) দেওয়ার জন্য সিসিইউ তৈরি করা হয়।",
      answerEn:
        "While an ICU provides broad multidisciplinary life support for multi-organ failure, trauma, sepsis, and mechanical ventilation, a CCU (Coronary Care Unit) specializes exclusively in acute cardiovascular crises. CCUs manage acute myocardial infarction (heart attack), life-threatening ventricular arrhythmias, decompensated cardiogenic shock, and post-angioplasty care using specialized cardiac telemetry and defibrillation protocols.",
    },
    {
      questionBn: "নবজাতক নিবিড় পরিচর্যাকেন্দ্র বা এনআইসিইউ (NICU) কখন প্রয়োজন হয়?",
      questionEn: "When is admission to a Neonatal Intensive Care Unit (NICU) medically indicated for a newborn?",
      answerBn:
        "গর্ভকালীন ৩৭ সপ্তাহের পূর্বে জন্ম নেওয়া অপরিপক্ব শিশু (Preterm Baby), আড়াই কেজির কম ওজনের শিশু (Low Birth Weight), জন্মের পর কান্না না করা বা শ্বাসকষ্টে ভোগা শিশু (Birth Asphyxia / RDS), মেকোনিয়াম গিলে ফেলা শিশু এবং তীব্র নবজাতকের জন্ডিসে (Hyperbilirubinemia) আক্রান্ত শিশুদের এনআইসিইউতে রাখা হয়। সেখানে ইনকিউবেটরের মাধ্যমে শরীরের আদর্শ তাপমাত্রা রক্ষা ও ফটোথেরাপি প্রদান করা হয়।",
      answerEn:
        "NICU admission is vital for premature neonates born prior to 37 completed gestational weeks, low birth weight infants (<2.5 kg), newborns suffering from birth asphyxia or Respiratory Distress Syndrome (RDS), meconium aspiration syndrome, severe neonatal sepsis, and pronounced hyperbilirubinemia requiring phototherapy or exchange transfusion.",
    },
    {
      questionBn: "ফেনীতে বেসরকারি হাসপাতালে আইসিইউ ও ভেন্টিলেটর বেডের দৈনিক খরচ কেমন হতে পারে?",
      questionEn: "What are the benchmark daily costs for private ICU and mechanical ventilator beds in Feni?",
      answerBn:
        "ফেনীর বেসরকারি হাসপাতালগুলোতে জেনারেল আইসিইউ বেড চার্জ প্রতিদিন গড়ে ৪,০০০ থেকে ৭,৫০০ টাকার মধ্যে থাকে। রোগীর কৃত্রিম শ্বাসপ্রশ্বাসের জন্য মেকানিক্যাল ভেন্টিলেটর প্রয়োজন হলে অতিরিক্ত ৩,০০০ থেকে ৬,০০০ টাকা যুক্ত হয়। এছাড়া ওষুধ, স্যালাইন, সেন্ট্রাল অক্সিজেন ও বিশেষায়িত নার্সিং চার্জ আলাদাভাবে যুক্ত হয়। হেলথ ক্লাবের নিবন্ধিত মেম্বাররা অফিসিয়াল পার্টনার হাসপাতালে ভর্তি ও পরীক্ষায় ১০-৩০% মেম্বার ছাড় উপভোগ করেন।",
      answerEn:
        "Across accredited private hospitals in Feni Sadar, general adult ICU bed rentals range from ৳4,000 to ৳7,500 per 24 hours. If invasive mechanical ventilation is required, ventilator circuit charges range between ৳3,000 and ৳6,000 per day. Medications, arterial blood gases, and consumables are billed based on consumption. Health Club members receive guaranteed 10-30% discounts at official partner facilities.",
    },
    {
      questionBn: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সরকারি আইসিইউ ও স্ক্যানু (SCANU) সুবিধা পাওয়ার নিয়ম কী?",
      questionEn: "How can patients access government ICU and SCANU neonatal care at Feni 250-Bed General Hospital?",
      answerBn:
        "ফেনী সদর হাসপাতালে ১০ শয্যার সরকারি আইসিইউ ও বিশেষায়িত নবজাতক স্ক্যানু কেয়ার ইউনিট রয়েছে। হাসপাতালের জরুরি বিভাগে রোগী নিয়ে এলে ডিউটি চিকিৎসক রোগীর তীব্রতা মূল্যায়ন করে শয্যা খালি থাকা সাপেক্ষে আইসিইউতে রেফার করেন। সরকারি হাসপাতালে বেড ভাড়া ও সেন্ট্রাল অক্সিজেন নামমাত্র ফিতে দেওয়া হয়, যা যেকোনো বেসরকারি হাসপাতালের তুলনায় অত্যন্ত সাশ্রয়ী।",
      answerEn:
        "Feni 250-Bed General Hospital operates a 10-bed government ICU/CCU and a dedicated Special Care Newborn Unit (SCANU). Patients admitted through the 24/7 Emergency Department are triaged by medical officers; if beds are available, critical patients are transitioned immediately. Government bed and oxygen charges are nominal, offering immense financial relief compared to private tertiary facilities.",
    },
    {
      questionBn: "আইসিইউতে রোগীর সাথে স্বজনদের সার্বক্ষণিক থাকতে দেওয়া হয় না কেন?",
      questionEn: "Why are family members restricted from continuously staying bedside inside the ICU?",
      answerBn:
        "আইসিইউতে চিকিৎসাধীন রোগীরা অত্যন্ত দুর্বল ও ঝুঁকিপূর্ণ অবস্থায় থাকেন। বাইরের পোশাকে অতিরিক্ত মানুষের যাতায়াতের ফলে রোগীর শরীরে মারাত্মক ব্যাকটেরিয়াল সংক্রমণ (Nosocomial Infection) ছড়িয়ে পড়তে পারে, যা জীবনঘাতী হতে পারে। এছাড়া ভেন্টিলেটর ও জটিল মনিটরের শান্ত পরিবেশ বজায় রাখতে এবং চিকিৎসকদের নির্বিঘ্ন সেবা দিতে রোগীর কাছে দর্শনার্থী প্রবেশ কঠোরভাবে সীমিত রাখা হয়।",
      answerEn:
        "Critical ICU patients are profoundly immunocompromised and vulnerable to hospital-acquired superinfections (nosocomial pathogens). Limiting bedside visitors minimizes cross-contamination, maintains strict microbiological sterility, prevents accidental dislodgement of vascular cannulas or endotracheal tubes, and enables the medical team to execute emergency resuscitations without obstruction.",
    },
    {
      questionBn: "ফেনীর স্থানীয় আইসিইউ থেকে ঢাকা বা চট্টগ্রামে রোগী স্থানান্তরের ঝুঁকি ও নিয়মাবলী কী?",
      questionEn: "What are the clinical protocols and safety considerations when transferring a critical patient from Feni to Dhaka or Chittagong?",
      answerBn:
        "রোগীর ভাইটাল সাইন (রক্তচাপ ও অক্সিজেন) অনিয়ন্ত্রিত অবস্থায় কখনোই সাধারণ গাড়িতে দূরপাল্লার যাত্রা করানো উচিত নয়। স্থানান্তরের পূর্বে রোগীর রক্তচাপ ও পালস স্থিতিশীল করতে হবে। পথিমধ্যে কৃত্রিম শ্বাসপ্রশ্বাস অব্যাহত রাখতে অবশ্যই লাইফ সাপোর্ট ও ভেন্টিলেটর সংবলিত 'আইসিইউ অ্যাম্বুলেন্স' এবং প্রশিক্ষিত প্যারামেডিক বা চিকিৎসকের উপস্থিতি নিশ্চিত করতে হবে।",
      answerEn:
        "Transferring an unstable patient without physiological stabilization is hazardous. Prior to inter-hospital transit, intravascular volume and airways must be secured. The journey to tertiary medical centers in Chittagong or Dhaka mandates an accredited ICU Ambulance equipped with a transport mechanical ventilator, suction unit, central oxygen, defibrillator, and an accompanying doctor or intensive care paramedic.",
    },
    {
      questionBn: "আইসিইউ হাসপাতালে ভর্তির ক্ষেত্রে সেন্ট্রাল পাইপলাইন অক্সিজেন কেন এত গুরুত্বপূর্ণ?",
      questionEn: "Why is a central pipeline medical oxygen supply critical when selecting an ICU or CCU hospital?",
      answerBn:
        "তীব্র শ্বাসকষ্টের একজন রোগীর প্রতি মিনিটে ১৫ থেকে ৬০ লিটার পর্যন্ত একটানা হাই-ফ্লো অক্সিজেনের প্রয়োজন হতে পারে। বিচ্ছিন্ন সিলিন্ডারের গ্যাস দ্রুত ফুরিয়ে যেতে পারে এবং সিলিন্ডার পরিবর্তনের সময় কয়েক মুহূর্তের অক্সিজেন বন্ধও রোগীর মস্তিষ্কের স্থায়ী ক্ষতি বা মৃত্যুর কারণ হতে পারে। সেন্ট্রাল পাইপলাইনে বড় লিকুইড অক্সিজেন ট্যাংক থেকে অবিরাম ও স্থিতিশীল চাপে গ্যাস সরবরাহ নিশ্চিত থাকে।",
      answerEn:
        "Critically ill patients undergoing High-Flow Nasal Cannula (HFNC) or mechanical ventilation consume between 15 and 60 liters of pure medical oxygen per minute. Standalone oxygen cylinders deplete rapidly, and the delay in switching tanks can induce lethal hypoxemia. Central pipeline manifolds and bulk liquid medical oxygen (LMO) tanks provide uninterrupted, stabilized oxygen flow crucial for brain viability.",
    },
  ],
  relatedSlugs: [
    "best-10-hospitals-in-feni",
    "feni-sadar-hospital-guide",
    "feni-diabetic-hospital-guide",
    "best-cardiologists-in-feni",
    "feni-ambulance-and-oxygen-service-guide",
    "feni-blood-bank-and-donors-guide",
    "feni-normal-delivery-and-cesarean-cost-guide",
  ],
};
