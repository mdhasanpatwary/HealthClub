import { BlogPost } from "@/types/blog";
import { UpazilaCarePackageItem } from "@/types/upazilaBlog";

const MIRSHARAI_CARE_PACKAGES: UpazilaCarePackageItem[] = [
  {
    id: "msr-opd-ticket",
    categoryBn: "সরকারি সেবা",
    procedureOrTestNameBn: "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্স বহির্বিভাগ (OPD) টিকেট",
    procedureOrTestNameEn: "Mirsharai Upazila Health Complex OPD Ticket",
    regularPriceRangeBn: "৳৩ - ৳১০",
    durationOrTurnaroundBn: "সকাল ৮:৩০ - দুপুর ২:৩০ (জরুরি বিভাগ ২৪/৭)",
  },
  {
    id: "msr-specialist-visit",
    categoryBn: "প্রাইভেট চেম্বার",
    procedureOrTestNameBn: "ভিজিটিং কনসালটেন্ট বিশেষজ্ঞ ডাক্তার ফি (বারৈয়ারহাট ও মীরসরাই)",
    procedureOrTestNameEn: "Visiting Specialist Doctor Consultation Fee (Baraiyarhat)",
    regularPriceRangeBn: "৳৫০০ - ৳৮০০",
    durationOrTurnaroundBn: "বিকেল ৪:০০ - রাত ৮:৩০",
  },
  {
    id: "msr-cbc-test",
    categoryBn: "প্যাথলজি ও ল্যাব",
    procedureOrTestNameBn: "সম্পূর্ণ রক্তের কাউন্ট ও ইএসআর (CBC with ESR)",
    procedureOrTestNameEn: "Complete Blood Count (CBC with ESR)",
    regularPriceRangeBn: "৳৩০০ - ৳৪৫০",
    durationOrTurnaroundBn: "২-৩ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "msr-digital-xray",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "ডিজিটাল এক্স-রে (বুক বা হাড়ের জয়েন্ট)",
    procedureOrTestNameEn: "Digital X-Ray (Chest / Bone Joint)",
    regularPriceRangeBn: "৳৪০০ - ৳৭০০",
    durationOrTurnaroundBn: "৩০-৪৫ মিনিট",
  },
  {
    id: "msr-usg-abdomen",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "পেটের সম্পূর্ণ আল্ট্রাসনোগ্রাফি (USG of Whole Abdomen)",
    procedureOrTestNameEn: "Whole Abdomen Ultrasonography",
    regularPriceRangeBn: "৳৮০০ - ৳১,৪০০",
    durationOrTurnaroundBn: "১-২ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "msr-ecg-test",
    categoryBn: "কার্ডিয়াক টেস্ট",
    procedureOrTestNameBn: "১২-লিড ডিজিটাল ইসিজি (12-Lead ECG)",
    procedureOrTestNameEn: "12-Lead Digital ECG",
    regularPriceRangeBn: "৳২৫০ - ৳৪০০",
    durationOrTurnaroundBn: "তাৎক্ষণিক ডেলিভারি",
  },
  {
    id: "msr-ambulance-baraiyarhat",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি এসি অ্যাম্বুলেন্স (বারৈয়ারহাট ⇄ ফেনী সদর হাসপাতাল/মহিপাল)",
    procedureOrTestNameEn: "Emergency AC Ambulance (Baraiyarhat to Feni Sadar)",
    regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
    durationOrTurnaroundBn: "১৫-২৫ মিনিট যাতায়াত সময় (N1 হাইওয়ে)",
  },
  {
    id: "msr-ambulance-mirsharai-sadar",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি অ্যাম্বুলেন্স (মীরসরাই পৌর সদর ⇄ ফেনী সদর হাসপাতাল)",
    procedureOrTestNameEn: "Emergency Ambulance (Mirsharai to Feni Sadar)",
    regularPriceRangeBn: "৳১,৫০০ - ৳২,০০০",
    durationOrTurnaroundBn: "২৫-৩৫ মিনিট যাতায়াত সময়",
  },
];

export const MIRSHARAI_PATIENT_GUIDE: BlogPost = {
  slug: "mirsharai-patient-guide",
  titleBn: "মীরসরাই ও বারৈয়ারহাট রোগীর ফেনী ডায়াগনস্টিক টেস্ট ও হাসপাতাল গাইড ২০২৬",
  titleEn: "Mirsharai & Baraiyarhat Patient Diagnostic Tests & Feni Hospital Referral Guide (2026)",
  excerptBn:
    "মীরসরাই ও বারৈয়ারহাট থেকে মাত্র ১৫-২৫ মিনিটে ফেনী সদরে দ্রুত যাতায়াত, সাশ্রয়ী এমআরআই, সিটি স্ক্যান, ৪ডি আল্ট্রাসাউন্ড, বিশেষজ্ঞ ডাক্তার সিরিয়াল ও পার্টনার ল্যাবে ১০-৩০% মেম্বার ছাড়ের পূর্ণাঙ্গ গাইড।",
  excerptEn:
    "Complete patient guide for Mirsharai and Baraiyarhat residents covering fast 15-25 minute highway referral to Feni Sadar, affordable 1.5T MRI, 128-slice CT scans, specialist doctor serials, and 10-30% Health Club member discounts at verified Feni Sadar partner hospitals.",
  category: "upazila-healthcare",
  categoryNameBn: "উপজেলা স্বাস্থ্যসেবা",
  categoryNameEn: "Upazila Healthcare",
  publishedDate: "2026-03-24",
  modifiedDate: "2026-11-06",
  readTimeBn: "৮ মিনিট পাঠ",
  readTimeEn: "8 min read",
  author: {
    nameBn: "মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Medical Editorial Team",
    roleBn: "হেলথ ক্লাব স্বাস্থ্য ও ক্লিনিক্যাল রিসার্চ",
    roleEn: "Health Club Clinical & Health Research",
    avatarUrl: "/images/member-card-logo.webp",
  },
  coverImage: "/images/blog/chauddagram-patient-guide.webp",
  coverImageAlt: "Mirsharai to Feni Sadar Diagnostic Center, Patient Transport and Healthcare Guide - Health Club Feni",
  tags: [
    "মীরসরাই স্বাস্থ্যসেবা",
    "বারৈয়ারহাট থেকে ফেনী হাসপাতাল",
    "মীরসরাই ডায়াগনস্টিক টেস্ট",
    "Mirsharai Patient Guide",
    "উত্তর চট্টগ্রাম করিডোর",
    "Feni Sadar Referral",
    "Health Club Feni",
  ],
  metaKeywords: [
    "মীরসরাই থেকে ফেনী ডায়াগনস্টিক সেন্টার",
    "বারৈয়ারহাট রোগীর ফেনী টেস্ট খরচ",
    "বারৈয়ারহাট থেকে ফেনী হাসপাতাল",
    "mirsharai to feni diagnostic center",
    "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্স",
    "বারৈয়ারহাট জেনারেল হাসপাতাল",
    "মীরসরাই অ্যাম্বুলেন্স নম্বর",
    "ঢাকা-চট্টগ্রাম মহাসড়ক রোগী যাতায়াত",
    "ফেনী সদর পার্টনার হাসপাতাল ছাড়",
    "mirsharai feni referral",
    "baraiyarhat to feni doctor serial",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "উত্তর চট্টগ্রামের বারৈয়ারহাট ও মীরসরাই থেকে ফেনী জেলা সদরের দূরত্ব মাত্র ১৪-২৮ কিমি, যা ঢাকা-চট্টগ্রাম মহাসড়ক (N1) দিয়ে মাত্র ১৫-৩৫ মিনিটে পৌঁছানো যায়। চট্টগ্রাম শহরের (৬৫+ কিমি, তীব্র ট্রাফিকসহ ১.৫-২ ঘণ্টা) তুলনায় ফেনী সদর ৩ গুণ বেশি নিকটবর্তী ও যানজটমুক্ত হওয়ায় বারৈয়ারহাট, জোরারগঞ্জ ও মীরসরাইয়ের রোগীরা সাশ্রয়ী ১.৫ টেসলা এমআরআই, ১২৮-স্লাইস সিটি স্ক্যান, ৪ডি আল্ট্রাসাউন্ড ও বিশেষজ্ঞ ডাক্তারের জন্য ফেনী সদরের ডায়াগনস্টিক কমপ্লেক্স ও ট্রমা কেয়ার হাসপাতালকে প্রধান গন্তব্য হিসেবে বেছে নেন।",
    directAnswerEn:
      "Baraiyarhat and Mirsharai are just 14-28 km south of Feni Sadar via the Dhaka-Chattogram Highway (N1), reachable in 15-35 minutes. Compared to Chittagong city center (65+ km, 1.5-2 hours in traffic), Feni Sadar is 3 times faster and offers affordable 1.5T MRI, 128-slice CT scans, and senior specialist doctor consultations.",
    quickTakeawaysBn: [
      "বারৈয়ারহাট পৌরসভা থেকে ফেনী মহিপালে বাসে মাত্র ১৫-২০ মিনিট এবং মীরসরাই সদর থেকে ৩০-৩৫ মিনিট সময় লাগে।",
      "চট্টগ্রাম শহরের অতিরিক্ত যাতায়াত খরচ ও যানজট এড়িয়ে রোগীরা কম খরচে ফেনীতে সকল ডায়াগনস্টিক পরীক্ষা সম্পন্ন করতে পারেন।",
      "ফেনী সদরের লাইফ কেয়ার, নিরাময়, ফেনী কেয়ার ও ম্যাক্স ডায়াগনস্টিকে বারৈয়ারহাটের রোগীরা অগ্রাধিকার সেবা পান।",
      "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনী সদরের অফিশিয়াল পার্টনার প্রতিষ্ঠানে ল্যাব ও টেস্টে ১০-৩০% নিশ্চিত ছাড় পাওয়া যায়।",
    ],
    referenceFees: [
      {
        serviceNameBn: "উপজেলা স্বাস্থ্য কমপ্লেক্স ওপিডি টিকেট",
        serviceNameEn: "Upazila Health Complex OPD Ticket",
        regularPriceRangeBn: "৳৩ - ৳১০",
      },
      {
        serviceNameBn: "জরুরি এসি অ্যাম্বুলেন্স (বারৈয়ারহাট ⇄ ফেনী সদর)",
        serviceNameEn: "AC Ambulance (Baraiyarhat to Feni Sadar)",
        regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
      },
      {
        serviceNameBn: "ফেনী সদর পার্টনার হাসপাতালে ল্যাব ও টেস্ট",
        serviceNameEn: "Feni Sadar Partner Hospital Diagnostics",
        regularPriceRangeBn: "বাজারদর অনুযায়ী",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "হেলথ ক্লাবের চুক্তিবদ্ধ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলো শুধুমাত্র ফেনী সদরে অবস্থিত। মীরসরাই বা বারৈয়ারহাটে কোনো পার্টনার চুক্তি নেই। রোগীরা ফেনী সদরের পার্টনার প্রতিষ্ঠানে আসলে এই বিশেষ ছাড় উপভোগ করতে পারবেন।",
  },
  keyHighlightsBn: [
    "মীরসরাই ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে মাত্র ৩-১০ টাকার টিকেটে বহির্বিভাগ (OPD) ডাক্তার ও জরুরি ফার্স্ট এইড সুবিধা।",
    "ঢাকা-চট্টগ্রাম চার লেন জাতীয় মহাসড়ক (N1) ধরে বারৈয়ারহাট থেকে মাত্র ১৫-২০ মিনিটে ফেনী মহিপাল জংশনে পৌঁছানোর সহজ পরিবহন রুট।",
    "চট্টগ্রাম মেডিকেলের দূরবর্তী জ্যাম এড়িয়ে মাত্র আধঘণ্টায় ফেনী ২৫০ শয্যা ট্রমা সেন্টার ও এসএসকে রোডের ডায়াগনস্টিক হাবে প্রবেশ।",
    "উন্নত এমআরআই, সিটি স্ক্যান, ৪ডি আল্ট্রাসাউন্ড ও সিজারিয়ানে ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়।",
  ],
  introParagraphsBn: [
    "চট্টগ্রাম জেলার উত্তর সীমান্তবর্তী অর্থনৈতিক অঞ্চল ও বাণিজ্যিক প্রাণকেন্দ্র মীরসরাই এবং বারৈয়ারহাট পৌরসভা। জেলা সদর চট্টগ্রাম শহর (আগ্রাবাদ বা চকবাজার) প্রায় ৬৫-৭৫ কিলোমিটার দূরে অবস্থিত হওয়ায় স্বাভাবিক সময়েও সেখানে যেতে ২ ঘণ্টার বেশি সময় লাগে। বিপরীতে বারৈয়ারহাট পৌরসভা থেকে ফেনী জেলা সদরের দূরত্ব মাত্র ১৪-১৬ কিলোমিটার এবং মীরসরাই সদর থেকে প্রায় ২৪-২৮ কিলোমিটার। ঢাকা-চট্টগ্রাম চার লেন মহাসড়ক (N1) থাকায় বারৈয়ারহাট ও জোরারগঞ্জের মানুষ চিকিৎসার প্রয়োজনে চট্টগ্রাম শহরের চেয়ে ফেনী সদরে আসতেই বেশি পছন্দ করেন।",
    "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্স এবং বারৈয়ারহাটের স্থানীয় প্রাইভেট ক্লিনিকগুলো সাধারণ সর্দি-জ্বর, প্রাথমিক ট্রমা ও নরমাল ডেলিভারিতে সেবা প্রদান করে। কিন্তু জটিল হৃদরোগ, ব্রেন স্ট্রোক, বড় সড়ক দুর্ঘটনা, ১.৫ টেসলা এমআরআই, মাল্টি-স্লাইস সিটি স্ক্যান কিংবা নবজাতকের আইসিইউ ইনকিউবেটরের প্রয়োজনে রোগীরা তাৎক্ষণিকভাবে [ফেনী ২৫০ শয্যা সদর হাসপাতাল](/blog/feni-sadar-hospital-guide) বা [ফেনীর আধুনিক ডায়াগনস্টিক সেন্টারে](/blog/best-diagnostic-centers-in-feni) চিকিৎসা নেন।",
    "স্বাস্থ্যসেবা প্ল্যাটফর্ম 'হেলথ ক্লাব' (Health Club)-এর এই বিশেষ গাইডে মীরসরাই, বারৈয়ারহাট ও জোরারগঞ্জের রোগীদের জন্য ফেনী সদরের প্রধান চিকিৎসাকেন্দ্রের তালিকা, যাতায়াত ব্যবস্থা, বিশেষজ্ঞ ডাক্তার সিরিয়ালের নিয়মাবলী এবং ফেনী সদরের চুক্তিবদ্ধ পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড় পাওয়ার নির্ভরযোগ্য তথ্য তুলে ধরা হলো। জেলা সদরের অভিজ্ঞ ডাক্তারদের জন্য [ফেনীর সেরা বিশেষজ্ঞ ডাক্তার তালিকা](/blog/best-doctors-in-feni) এবং [২৪/৭ জরুরি রেফারেল ডিরেক্টরি](/emergency) সার্বক্ষণিক সক্রিয়।",
  ],
  comparisonTable: [
    {
      rank: 1,
      nameBn: "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্স (মস্তাননগর)",
      nameEn: "Mirsharai Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি হাসপাতাল",
      bedCountBn: "৫০",
      icu: "রেফারেল",
      emergency: "২৪/৭ খোলা",
      discountBn: "সরকারি নামমাত্র ফি (৩-১০ টাকা)",
      locationBn: "মস্তাননগর, মীরসরাই (২০ কিমি ফেনী সদরে)",
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "বারৈয়ারহাট জেনারেল হাসপাতাল ও ডায়াগনস্টিক",
      nameEn: "Baraiyarhat General Hospital",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      bedCountBn: "২৫",
      icu: "এইচডিইউ",
      emergency: "২৪/৭ খোলা",
      discountBn: "প্রাইভেট ফি (সদরে ১০-৩০% মেম্বার ছাড়)",
      locationBn: "মেইন রোড, বারৈয়ারহাট পৌরসভা (১৪ কিমি ফেনী)",
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "জোরারগঞ্জ সেন্ট্রাল হাসপাতাল ও ডায়াগনস্টিক",
      nameEn: "Zorarganj Central Hospital",
      typeBn: "প্রাইভেট ক্লিনিক ও ল্যাব",
      bedCountBn: "১৫",
      icu: "নেই",
      emergency: "সকাল ৮ - রাত ৯:৩০",
      discountBn: "প্রাইভেট ফি",
      locationBn: "হাইওয়ে মোড়, জোরারগঞ্জ বাজার",
      partnerStatus: false,
    },
  ],
  hospitals: [
    {
      rank: 1,
      nameBn: "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্স (মস্তাননগর ৫০ শয্যা সরকারি হাসপাতাল)",
      nameEn: "Mirsharai Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি উপজেলা স্বাস্থ্য কমপ্লেক্স",
      typeEn: "50-Bed Government Upazila Health Complex",
      addressBn: "ঢাকা-চট্টগ্রাম মহাসড়ক সংলগ্ন, মস্তাননগর, মীরসরাই, চট্টগ্রাম",
      addressEn: "Dhaka-Chattogram Highway, Mastannagar, Mirsharai, Chattogram",
      phone: "01730-324810",
      emergencyPhone: "01730-324810",
      descriptionBn:
        "মীরসরাই উপজেলার প্রধান সরকারি স্বাস্থ্য প্রতিষ্ঠান। বহির্বিভাগে নামমাত্র ৩-১০ টাকার টিকেটে চিকিৎসা ও বিনামূল্যে সরকারি ওষুধ প্রদান করা হয়। মহাসড়ক সংলগ্ন হওয়ায় জরুরি সড়ক দুর্ঘটনার প্রাথমিক চিকিৎসা এখানে দেওয়া হয়। তবে আইসিইউ ও বিশেষায়িত সার্জারির জন্য জটিল রোগীদের দ্রুত ফেনী ২৫০ শয্যা ট্রমা ও সদর হাসপাতালে পাঠানো হয়।",
      keyFeaturesBn: [
        "২৪/৭ সার্বক্ষণিক ইমার্জেন্সি ক্যাজুয়ালটি সার্ভিস",
        "নামমাত্র মূল্যে সরকারি বহির্বিভাগ সেবা ও এএনসি কর্নার",
        "বিনামূল্যে ডায়াবেটিস ও উচ্চ রক্তচাপের নিয়মিত ফলোআপ",
        "প্রসূতি মায়েদের স্বাভাবিক প্রসব (নরমাল ডেলিভারি) সেবা",
      ],
      specialtiesBn: ["জেনারেল মেডিসিন", "জরুরি ফার্স্ট এইড", "গাইনি ও প্রসূতি", "শিশু স্বাস্থ্য"],
      bedCountBn: "৫০ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "বারৈয়ারহাট জেনারেল হাসপাতাল ও ডায়াগনস্টিক",
      nameEn: "Baraiyarhat General Hospital",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      typeEn: "Private General Hospital",
      addressBn: "পৌর মার্কেট চত্বর, বারৈয়ারহাট পৌরসভা, মীরসরাই",
      addressEn: "Pourashava Market, Baraiyarhat, Mirsharai",
      phone: "01824-778899",
      descriptionBn:
        "বারৈয়ারহাটের অন্যতম প্রধান প্রাইভেট চিকিৎসা কেন্দ্র। এখানে নিয়মিত গাইনি ও সিজারিয়ান ডেলিভারি এবং রুটিন রক্ত পরীক্ষা করা হয়। তবে বড় ধরণের ডায়াগনস্টিক ইমেজিং ও আইসিইউর প্রয়োজনে রোগীরা সরাসরি ফেনী সদরকে বেছে নেন।",
      keyFeaturesBn: [
        "সার্বক্ষণিক জরুরি বিভাগ ও নিজস্ব ফার্মেসি",
        "আধুনিক সিজারিয়ান অপারেশন থিয়েটার",
        "ডিজিটাল এক্স-রে ও রুটিন ল্যাব সেবা",
      ],
      specialtiesBn: ["গাইনি ও অবস", "জেনারেল মেডিসিন", "সার্জারি"],
      bedCountBn: "২৫ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
  ],
  upazilaCarePricingBn: {
    titleBn: "মীরসরাই ও ফেনী সদর রেফারেল স্বাস্থ্যসেবা ও টেস্ট ফি তালিকা (২০২৬)",
    subtitleBn:
      "মীরসরাই সরকারি স্বাস্থ্য কমপ্লেক্স ও স্থানীয় প্রাইভেট ক্লিনিকের সাধারণ ফি তালিকা। উচ্চমানের ইমেজিং ও বিশেষায়িত টেস্টের জন্য ফেনী সদরের পার্টনার ল্যাবে হেলথ ক্লাব মেম্বার কার্ডে ১০-৩০% মেম্বার ছাড় প্রযোজ্য।",
    packages: MIRSHARAI_CARE_PACKAGES,
  },
  bookingGuideBn: {
    titleBn: "বারৈয়ারহাট ও মীরসরাই থেকে ফেনী ডাক্তার সিরিয়াল ও ডায়াগনস্টিক বুকিং নিয়মাবলী",
    stepsBn: [
      {
        step: "০১",
        title: "ফেনীর বিশেষজ্ঞ ডাক্তারের শিডিউল নিশ্চিত করুন",
        desc: "চট্টগ্রাম শহরে যাওয়ার ঝামেলা ছাড়াই ফেনী শহরের এসএসকে রোড ও ট্রাঙ্ক রোডের চেম্বারে ঢাকা ও চট্টগ্রামের শীর্ষ চিকিৎসকদের তালিকা ও সময় আগেই ফোনে জেনে নিন।",
      },
      {
        step: "০২",
        title: "বাসায় থাকতেই অগ্রিম সিরিয়াল নম্বর বুক করুন",
        desc: "ফেনীর স্বনামধন্য ডাক্তারদের চেম্বারে অনেক ভিড় থাকে। রোগী নিয়ে বের হওয়ার আগেই নাম ও মোবাইল নম্বর দিয়ে হেলথ ক্লাবের মাধ্যমে সিরিয়াল নিশ্চিত করুন।",
      },
      {
        step: "০৩",
        title: "ঢাকা-চট্টগ্রাম মহাসড়ক (N1) দিয়ে মাত্র ১৫-২০ মিনিটে ফেনী পৌঁছান",
        desc: "বারৈয়ারহাট থেকে যেকোনো উত্তরগামী ড্রিমলাইন, চয়েস বা সরাসরি বাসে মাত্র ১৫-২০ মিনিটে মহিপাল ফ্লাইওভারে নামা যায়। সেখান থেকে রিকশায় ৫ মিনিটে এসএসকে রোড।",
      },
      {
        step: "০৪",
        title: "ফেনী সদর পার্টনার ল্যাবে হেলথ ক্লাব মেম্বার ছাড় গ্রহণ করুন",
        desc: "১.৫ টেসলা এমআরআই, সিটি স্ক্যান, ৪ডি আল্ট্রাসাউন্ড বা কেবিনের জন্য ফেনীর চুক্তিবদ্ধ পার্টনার হাসপাতালে আপনার ডিজিটাল মেম্বার কার্ড প্রদর্শন করে ১০-৩০% মেম্বার ছাড় বুঝে নিন।",
      },
    ],
  },
  selectionGuideBn: {
    titleBn: "মীরসরাইয়ে চিকিৎসা বনাম ফেনী সদর রেফারেল: কখন দ্রুত ফেনী সদরে যাবেন?",
    pointsBn: [
      {
        title: "১. মীরসরাই ও বারৈয়ারহাটে যা সহজে করানো যায়",
        desc: "মৌসুমি জ্বর, সর্দি-কাশি, ডায়রিয়া, সাধারণ ক্ষত ড্রেসিং, রুটিন ডায়াবেটিস ফলোআপ ও স্বাভাবিক প্রসব মীরসরাই স্বাস্থ্য কমপ্লেক্স ও বারৈয়ারহাটের ক্লিনিকগুলোতেই সফলভাবে সম্পন্ন করা যায়।",
      },
      {
        title: "২. তীব্র বুকে ব্যথা বা হার্ট অ্যাটাকের লক্ষণ",
        desc: "বুকে অসহ্য চাপ, শ্বাসকষ্ট ও বাঁ বাহুতে ব্যথা ছড়ালে চট্টগ্রাম শহরের যানজটের দিকে না গিয়ে দ্রুত উত্তরমুখী হয়ে মাত্র ১৫ মিনিটে ফেনী ন্যাশনাল হার্ট ফাউন্ডেশন বা সদর হাসপাতালের সিসিইউতে আনুন।",
      },
      {
        title: "৩. মহাসড়কে তীব্র সড়ক দুর্ঘটনা ও পলিট্রমা",
        desc: "ঢাকা-চট্টগ্রাম মহাসড়কে বড় ধরণের ট্রমা দুর্ঘটনা ঘটলে কালক্ষেপণ না করে দ্রুত ফেনী ২৫০ শয্যা ট্রমা সেন্টার ও সদর হাসপাতালের ক্যাজুয়ালটিতে স্থানান্তর করুন।",
      },
      {
        title: "৪. উন্নত এমআরআই, সিটি স্ক্যান ও আইসিইউ প্রয়োজন হলে",
        desc: "বারৈয়ারহাট বা মীরসরাইয়ে ১.৫ টেসলা এমআরআই বা ১২৮-স্লাইস সিটি স্ক্যান নেই। চট্টগ্রাম শহরে গিয়ে দীর্ঘ সিরিয়ালে সময় নষ্ট না করে ফেনী সদরে একই দিনে রিপোর্ট ও ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
      },
    ],
  },
  emergencyDirectoryBn: {
    titleBn: "মীরসরাই ও ফেনী সদর জরুরি স্বাস্থ্য হেল্পলাইন ও হটলাইন",
    services: [
      {
        name: "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্স কন্ট্রোল রুম",
        phone: "01730-324810",
        note: "উপজেলা সরকারি স্বাস্থ্য সেবা, ইমার্জেন্সি ক্যাজুয়ালটি ও ডিউটি ডাক্তার",
      },
      {
        name: "জোরারগঞ্জ হাইওয়ে পুলিশ ফাঁড়ি (মহাসড়ক দুর্ঘটনা জরুরি উদ্ধার)",
        phone: "01320-183020",
        note: "ঢাকা-চট্টগ্রাম মহাসড়কে জরুরি অ্যাম্বুলেন্স ও পুলিশ সহায়তা",
      },
      {
        name: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল আইসিইউ ও জরুরি বিভাগ",
        phone: "02334473344",
        note: "জেলায় সর্বোচ্চ সরকারি টারশিয়ারি কেয়ার, ট্রমা সেন্টার ও আইসিইউ",
      },
      {
        name: "চট্টগ্রাম-ফেনী হাইওয়ে অ্যাম্বুলেন্স সার্ভিস",
        phone: "01819-612345",
        note: "বারৈয়ারহাট ও মীরসরাই থেকে দ্রুততম সময়ে ফেনী সদর স্থানান্তর",
      },
      {
        name: "হেলথ ক্লাব ফেনী ২৪/৭ হেল্পলাইন",
        phone: "01886763849",
        note: "ফেনী সদর পার্টনার ডায়াগনস্টিক ছাড় ও ডাক্তার সিরিয়াল সহায়তা",
      },
    ],
  },
  faqs: [
    {
      questionBn: "বারৈয়ারহাট ও মীরসরাই থেকে ফেনী সদর হাসপাতালে যাতায়াতের সময় ও ভাড়া কেমন?",
      questionEn: "What is the travel time and fare from Baraiyarhat and Mirsharai to Feni Sadar Hospital?",
      answerBn:
        "বারৈয়ারহাট পৌরসভা থেকে ফেনী মহিপালের দূরত্ব মাত্র ১৪-১৬ কিলোমিটার এবং মীরসরাই সদর থেকে ২৪-২৮ কিলোমিটার। ঢাকা-চট্টগ্রাম চার লেন মহাসড়ক (N1) দিয়ে সরাসরি লোকাল বাসে সময় লাগে ১৫ থেকে ২৫ মিনিট (ভাড়া ৩০-৫০ টাকা)। সিএনজিতে সময় লাগে ১৫-২০ মিনিট (শেয়ারিং ৫০-৭০ টাকা, রিজার্ভ ৩০০-৪৫০ টাকা) এবং জরুরি অ্যাম্বুলেন্সে সময় লাগে মাত্র ১২-২০ মিনিট (ভাড়া ১,২০০-১,৮০০ টাকা)।",
      answerEn:
        "Distance is 14-16 km from Baraiyarhat and 24-28 km from Mirsharai via the N1 4-lane highway. Commute takes 15-25 minutes by direct bus (৳30-50), 15-20 minutes by CNG (৳50-70 shared, ৳300-450 reserved), and 12-20 minutes by ambulance (৳1,200-1,800).",
    },
    {
      questionBn: "মীরসরাই ও বারৈয়ারহাটের রোগীরা চট্টগ্রাম শহরের বদলে কেন ফেনী সদরে পরীক্ষা করাতে আসেন?",
      questionEn: "Why do Mirsharai patients often prefer Feni Sadar over Chittagong city for diagnostic tests?",
      answerBn:
        "চট্টগ্রাম মেডিকেল কলেজ বা চকবাজার পৌঁছাতে সীতাকুণ্ড ও সিটি গেটের তীব্র যানজটে ১.৫ থেকে ২ ঘণ্টার বেশি সময় লাগে এবং ভাড়া ও অন্যান্য খরচ বেশি। অন্যদিকে ফেনী সদর মাত্র ১৫-২০ মিনিটের সোজা মহাসড়ক দূরত্বে অবস্থিত। ফেনীতে কম ভিড়, একই দিনে দ্রুত এমআরআই ও সিটি স্ক্যান রিপোর্ট এবং হেলথ ক্লাব মেম্বার কার্ডে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
      answerEn:
        "Chittagong city involves 1.5 to 2 hours of heavy highway traffic and higher travel costs. Feni Sadar is 3 times closer (15-20 minutes), provides same-day MRI and CT reports without long queues, and offers 10-30% Health Club member discounts.",
    },
    {
      questionBn: "মীরসরাইয়ের রোগীদের জন্য ফেনী সদরে হেলথ ক্লাব মেম্বারশিপে কী কী সুবিধা রয়েছে?",
      questionEn: "What Health Club membership benefits are available for Mirsharai residents in Feni Sadar?",
      answerBn:
        "মীরসরাইয়ের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই। তবে মীরসরাই ও বারৈয়ারহাটের রোগীরা যখন উন্নত পরীক্ষা, রক্ত পরীক্ষা বা বিশেষজ্ঞ ডাক্তারের জন্য ফেনী সদরে আসেন, তখন হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড দেখিয়ে সদরের ভেরিফাইড পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে প্যাথলজি, এক্স-রে, সিটি স্ক্যান, এমআরআই ও কেবিনে নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারেন।",
      answerEn:
        "While local clinics in Mirsharai do not have direct discount contracts, Mirsharai residents visiting Feni Sadar receive guaranteed 10-30% member discounts across verified partner hospitals and labs upon presenting their Health Club card.",
    },
    {
      questionBn: "বারৈয়ারহাট বা মীরসরাই থেকে ফেনীর বিশেষজ্ঞ ডাক্তারদের সিরিয়াল কীভাবে সহজে পাবেন?",
      questionEn: "How to easily book specialist doctor appointments in Feni from Baraiyarhat or Mirsharai?",
      answerBn:
        "ফেনীর এসএসকে রোড ও শহীদ শহীদুল্লা কায়সার রোডের ডায়াগনস্টিক কমপ্লেক্সগুলোতে ঢাকা ও চট্টগ্রামের বিশেষজ্ঞ চিকিৎসকদের সিরিয়াল হেলথ ক্লাবের ডিরেক্টরি হটলাইনে (০১৮৮৬৭৬৩৮৪৯) ফোন করে অথবা সরাসরি চেম্বার নম্বরে আগের দিন ফোন দিয়ে বুকিং করা যায়। বাড়ি থেকে বের হওয়ার আগেই সিরিয়াল নিশ্চিত করা উত্তম।",
      answerEn:
        "Patients can secure appointments by contacting the diagnostic chambers along SSK Road or calling the Health Club directory hotline (01886763849) the day before traveling.",
    },
    {
      questionBn: "জরুরি অ্যাম্বুলেন্সের প্রয়োজনে বারৈয়ারহাট বা মীরসরাই থেকে কোথায় যোগাযোগ করবেন?",
      questionEn: "Where to call for an emergency ambulance in Mirsharai or Baraiyarhat?",
      answerBn:
        "মীরসরাই উপজেলা স্বাস্থ্য কমপ্লেক্সের কন্ট্রোল রুম (০১৭৩০-৩২৪৮১০) অথবা হাইওয়ে জরুরি অ্যাম্বুলেন্স সার্ভিসে (০১৮১৯-৬১২৩৪৫) সরাসরি কল করে তাৎক্ষণিক অক্সিজেনযুক্ত জরুরি এসি অ্যাম্বুলেন্স বুক করা যায়। মহাসড়কে উদ্ধার সহায়তার জন্য জোরারগঞ্জ হাইওয়ে পুলিশ ফাঁড়িতে (০১৩২০-১৮৩০২০) যোগাযোগ করা যাবে।",
      answerEn:
        "Call Mirsharai Health Complex control room (01730-324810) or Highway Ambulance Service (01819-612345) for prompt oxygen-equipped 24/7 ambulance support.",
    },
  ],
  relatedSlugs: [
    "chauddagram-patient-guide",
    "feni-sadar-hospital-guide",
    "best-10-hospitals-in-feni",
    "best-diagnostic-centers-in-feni",
    "feni-ct-scan-and-mri-test-price-guide",
    "feni-ambulance-and-oxygen-service-guide",
  ],
};

