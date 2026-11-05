import { BlogPost } from "@/types/blog";
import { UpazilaCarePackageItem } from "@/types/upazilaBlog";

const COMPANIGANJ_CARE_PACKAGES: UpazilaCarePackageItem[] = [
  {
    id: "cmp-opd-ticket",
    categoryBn: "সরকারি সেবা",
    procedureOrTestNameBn: "কোম্পানীগঞ্জ (বসুরহাট) উপজেলা স্বাস্থ্য কমপ্লেক্স বহির্বিভাগ (OPD) টিকেট",
    procedureOrTestNameEn: "Companiganj (Basurhat) Health Complex OPD Ticket",
    regularPriceRangeBn: "৳৩ - ৳১০",
    durationOrTurnaroundBn: "সকাল ৮:৩০ - দুপুর ২:৩০ (জরুরি বিভাগ ২৪/৭)",
  },
  {
    id: "cmp-specialist-visit",
    categoryBn: "প্রাইভেট চেম্বার",
    procedureOrTestNameBn: "ভিজিটিং কনসালটেন্ট বিশেষজ্ঞ ডাক্তার ফি (বসুরহাট প্রাইভেট ক্লিনিক)",
    procedureOrTestNameEn: "Visiting Specialist Doctor Consultation Fee (Basurhat)",
    regularPriceRangeBn: "৳৫০০ - ৳৮০০",
    durationOrTurnaroundBn: "বিকেল ৩:০০ - রাত ৯:০০",
  },
  {
    id: "cmp-cbc-test",
    categoryBn: "প্যাথলজি ও ল্যাব",
    procedureOrTestNameBn: "সম্পূর্ণ রক্তের কাউন্ট ও হিমোগ্লোবিন (CBC with ESR)",
    procedureOrTestNameEn: "Complete Blood Count (CBC with ESR)",
    regularPriceRangeBn: "৳৩০০ - ৳৪৫০",
    durationOrTurnaroundBn: "২-৪ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "cmp-digital-xray",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "ডিজিটাল এক্স-রে (বুক বা হাড়ের জয়েন্ট)",
    procedureOrTestNameEn: "Digital X-Ray (Chest / Bone Joint)",
    regularPriceRangeBn: "৳৪০০ - ৳৭০০",
    durationOrTurnaroundBn: "৩০-৬০ মিনিট",
  },
  {
    id: "cmp-usg-pregnancy",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "প্রেগন্যান্সি আল্ট্রাসনোগ্রাফি (USG of Pregnancy Profile)",
    procedureOrTestNameEn: "Pregnancy Profile Ultrasonography",
    regularPriceRangeBn: "৳৮০০ - ৳১,৪০০",
    durationOrTurnaroundBn: "১-২ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "cmp-ecg-test",
    categoryBn: "কার্ডিয়াক টেস্ট",
    procedureOrTestNameBn: "১২-লিড ডিজিটাল ইসিজি (12-Lead ECG)",
    procedureOrTestNameEn: "12-Lead Digital ECG",
    regularPriceRangeBn: "৳২৫০ - ৳৪০০",
    durationOrTurnaroundBn: "তাৎক্ষণিক ডেলিভারি",
  },
  {
    id: "cmp-ambulance-basurhat",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি এসি অ্যাম্বুলেন্স (বসুরহাট ⇄ ফেনী সদর হাসপাতাল/মহিপাল)",
    procedureOrTestNameEn: "Emergency AC Ambulance (Basurhat to Feni Sadar)",
    regularPriceRangeBn: "৳১,৫০০ - ৳২,২০০",
    durationOrTurnaroundBn: "৪০-৫০ মিনিট যাতায়াত সময়",
  },
  {
    id: "cmp-ambulance-sonagazi-route",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি অ্যাম্বুলেন্স (কোম্পানীগঞ্জ ⇄ সোনাগাজী রুট ⇄ ফেনী)",
    procedureOrTestNameEn: "Emergency Ambulance (Companiganj via Sonagazi to Feni)",
    regularPriceRangeBn: "৳১,৬০০ - ৳২,৪০০",
    durationOrTurnaroundBn: "৪৫-৫৫ মিনিট যাতায়াত সময়",
  },
];

export const COMPANIGANJ_PATIENT_GUIDE: BlogPost = {
  slug: "companiganj-patient-guide",
  titleBn: "কোম্পানীগঞ্জ (বসুরহাট) রোগীর ফেনী টেস্ট গাইড ও সদর হাসপাতাল রেফারেল নির্দেশিকা ২০২৬",
  titleEn: "Companiganj (Basurhat) Patient Diagnostic Test & Feni Sadar Hospital Referral Guide (2026)",
  excerptBn:
    "কোম্পানীগঞ্জ ৫০ শয্যা স্বাস্থ্য কমপ্লেক্স, বসুরহাট ডায়াগনস্টিক হাব, দাগনভূঞা ও সোনাগাজী হয়ে ফেনী সদরে দ্রুত স্থানান্তর, বিশেষজ্ঞ ডাক্তার চেম্বার ও ফেনী পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়ের পূর্ণাঙ্গ গাইড।",
  excerptEn:
    "Complete patient guide for Companiganj and Basurhat residents covering 50-bed Upazila Health Complex, fast 40-minute highway referral to Feni Sadar private hospitals, specialist doctor serials, and 10-30% Health Club member discounts at verified Feni Sadar partner hospitals.",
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
  coverImage: "/images/blog/companiganj-patient-guide.webp",
  coverImageAlt: "Companiganj Basurhat to Feni Sadar Patient Referral, Diagnostic Test and Healthcare Guide - Health Club Feni",
  tags: [
    "কোম্পানীগঞ্জ স্বাস্থ্যসেবা",
    "বসুরহাট থেকে ফেনী ডাক্তার সিরিয়াল",
    "কোম্পানীগঞ্জ রোগীর ফেনী টেস্ট গাইড",
    "Companiganj Patient Guide",
    "Basurhat Healthcare",
    "Feni Sadar Referral",
    "Health Club Feni",
  ],
  metaKeywords: [
    "companyganj to feni healthcare",
    "companiganj to feni specialist doctor",
    "basurhat to feni doctor chamber",
    "কোম্পানীগঞ্জ রোগীর ফেনী টেস্ট গাইড",
    "বসুরহাট থেকে ফেনী ডাক্তার সিরিয়াল",
    "কোম্পানীগঞ্জ থেকে ফেনী হাসপাতাল",
    "companiganj patient guide",
    "বসুরহাট সেন্ট্রাল হাসপাতাল",
    "কোম্পানীগঞ্জ উপজেলা স্বাস্থ্য কমপ্লেক্স",
    "বসুরহাট অ্যাম্বুলেন্স নম্বর",
    "দাগনভূঞা হয়ে ফেনী রোগী স্থানান্তর",
    "ফেনী সদর পার্টনার হাসপাতাল ছাড়",
    "basurhat to feni hospital referral",
    "companiganj doctor serial",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "নোয়াখালীর কোম্পানীগঞ্জ ও বসুরহাট পৌরসভা থেকে ফেনী জেলা সদরের দূরত্ব মাত্র ২৫-৩০ কিমি, যা দাগনভূঞা অথবা সোনাগাজী রুট দিয়ে মাত্র ৪০-৫০ মিনিটে পৌঁছানো যায়। বসুরহাটে সাধারণ ডায়াগনস্টিক সুবিধা থাকলেও ১.৫ টেসলা এমআরআই, মাল্টি-স্লাইস সিটি স্ক্যান, কার্ডিয়াক ইকো/ইটিটি এবং পূর্ণাঙ্গ আইসিইউ ব্যাকআপের জন্য রোগীরা সরাসরি ফেনী সদর জেনারেল হাসপাতাল ও এসএসকে রোডের বিশেষায়িত বেসরকারি হাসপাতালকে প্রধান রেফারেল সেন্টার হিসেবে গ্রহণ করেন।",
    directAnswerEn:
      "Companiganj and Basurhat are approximately 25-30 km from Feni Sadar via the Daganbhuiyan or Sonagazi routes, reachable in 40-50 minutes. While Basurhat offers primary diagnostics, residents rely on Feni Sadar General Hospital and private medical hubs along SSK Road for 1.5T MRI, multi-slice CT, cardiac echo/ETT, and ICU backup.",
    quickTakeawaysBn: [
      "বসুরহাট থেকে দাগনভূঞা হয়ে ফেনী মহিপালে বাসে ৪৫-৫০ মিনিট এবং সিএনজি বা অ্যাম্বুলেন্সে মাত্র ৪০-৪৫ মিনিট সময় লাগে।",
      "কোম্পানীগঞ্জ ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে মাত্র ৩-১০ টাকার টিকেটে বহির্বিভাগ চিকিৎসা ও বিনামূল্যে সরকারি ওষুধ পাওয়া যায়।",
      "তীব্র হার্ট অ্যাটাক, ব্রেন স্ট্রোক, বড় সড়ক দুর্ঘটনা ট্রমা কিংবা আইসিইউ ভেন্টিলেটরের প্রয়োজনে কালক্ষেপণ না করে দ্রুত ফেনী সদরের হাসপাতালে যেতে হবে।",
      "কোম্পানীগঞ্জের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই; তবে উন্নত চিকিৎসার জন্য ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে গেলে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    ],
    referenceFees: [
      {
        serviceNameBn: "উপজেলা স্বাস্থ্য কমপ্লেক্স ওপিডি টিকেট",
        serviceNameEn: "Upazila Health Complex OPD Ticket",
        regularPriceRangeBn: "৳৩ - ৳১০",
      },
      {
        serviceNameBn: "জরুরি এসি অ্যাম্বুলেন্স (বসুরহাট ⇄ ফেনী সদর)",
        serviceNameEn: "AC Ambulance (Basurhat to Feni Sadar)",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,২০০",
      },
      {
        serviceNameBn: "ফেনী সদর পার্টনার হাসপাতালে ল্যাব ও টেস্ট",
        serviceNameEn: "Feni Sadar Partner Hospital Diagnostics",
        regularPriceRangeBn: "বাজারদর অনুযায়ী",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "হেলথ ক্লাবের চুক্তিবদ্ধ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলো শুধুমাত্র ফেনী সদরে অবস্থিত। কোম্পানীগঞ্জ থেকে রেফারেল রোগীরা ফেনী সদরের পার্টনার প্রতিষ্ঠানে এই বিশেষ সুবিধা পাবেন।",
  },
  keyHighlightsBn: [
    "কোম্পানীগঞ্জ ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে মাত্র ৩-১০ টাকার টিকেটে বহির্বিভাগ (OPD) ডাক্তার ও ফ্রি এনসিডি কর্নার সুবিধা।",
    "বসুরহাট থেকে দাগনভূঞা হয়ে মাত্র ৪০-৫০ মিনিটে সরাসরি ফেনী মহিপাল ও এসএসকে রোডের বিশেষায়িত হাসপাতালে পৌঁছানোর সহজ রুট।",
    "বসুরহাট বাজারে স্থানীয় প্রাইভেট ক্লিনিকে সাধারণ টেস্ট সম্ভব হলেও জটিল ইমেজিং ও আইসিইউর জন্য ফেনী সদরই নিকটতম পূর্ণাঙ্গ সেন্টার।",
    "জটিল পরীক্ষা, সিটি স্ক্যান, এমআরআই, আইসিইউ ও অপারেশনের জন্য ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়।",
  ],
  introParagraphsBn: [
    "নোয়াখালী জেলার পূর্বাঞ্চলীয় বঙ্গোপসাগর উপকূলবর্তী ঐতিহ্যবাহী ও বাণিজ্যিক জনপদ কোম্পানীগঞ্জ। এই উপজেলার প্রধান প্রশাসনিক ও অর্থনৈতিক কেন্দ্র হলো বসুরহাট পৌরসভা। কোম্পানীগঞ্জ থেকে নোয়াখালী জেলা সদর মাইজদীর দূরত্ব প্রায় ৩৫-৩৮ কিলোমিটার এবং সড়ক যোগাযোগ সময়সাপেক্ষ। পক্ষান্তরে, বসুরহাট থেকে দাগনভূঞা হয়ে ফেনীর প্রবেশদ্বার মহিপালের দূরত্ব মাত্র ২৬-২৮ কিলোমিটার এবং সোনাগাজী হয়ে ফেনী সদরের দূরত্ব প্রায় ৩০ কিলোমিটার। ফলে উন্নত চিকিৎসাসেবা ও বিশেষজ্ঞ কনসালটেশনের জন্য বসুরহাটের মানুষের প্রথম পছন্দ ফেনী শহর।",
    "কোম্পানীগঞ্জ ৫০ শয্যা উপজেলা স্বাস্থ্য কমপ্লেক্স এবং বসুরহাটের স্থানীয় প্রাইভেট ক্লিনিকগুলো মৌসুমি জ্বর, সাধারণ ডায়রিয়া, ডায়াবেটিস নিয়ন্ত্রণ ও নরমাল ডেলিভারিতে আন্তরিক সেবা প্রদান করে। তবে তীব্র বুকে ব্যথা (হার্ট অ্যাটাক), ব্রেন স্ট্রোক, সংকটাপন্ন আইসিইউ ভেন্টিলেটর সাপোর্ট, ল্যাপারোস্কপিক ও অর্থোপেডিক ট্রমা সার্জারি এবং ১.৫টি এমআরআই বা সিটি স্ক্যানের ক্ষেত্রে চিকিৎসকরা রোগীকে অবিলম্বে [ফেনী ২৫০ শয্যা সদর হাসপাতাল](/blog/feni-sadar-hospital-guide) বা [ফেনীর সেরা বেসরকারি হাসপাতালে](/blog/best-10-hospitals-in-feni) রেফার করেন।",
    "স্বাস্থ্যসেবা প্ল্যাটফর্ম 'হেলথ ক্লাব' (Health Club)-এর অনুসন্ধানী প্রতিবেদনে কোম্পানীগঞ্জ ও বসুরহাটের রোগীদের জন্য চিকিৎসাকেন্দ্রের তালিকা, যাতায়াত তথ্য, ডাক্তার সিরিয়ালের সঠিক নিয়ম এবং জেলা সদরের চুক্তিবদ্ধ পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড় পাওয়ার পূর্ণাঙ্গ বিবরণ তুলে ধরা হলো। জেলা সদরের অভিজ্ঞ ডাক্তারদের জন্য [ফেনীর সেরা বিশেষজ্ঞ ডাক্তার তালিকা](/blog/best-doctors-in-feni) এবং [২৪/৭ জরুরি রেফারেল ডিরেক্টরি](/emergency) রোগীবান্ধব সেবা নিশ্চিত করে।",
  ],
  comparisonTable: [
    {
      rank: 1,
      nameBn: "কোম্পানীগঞ্জ উপজেলা স্বাস্থ্য কমপ্লেক্স",
      nameEn: "Companiganj Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি হাসপাতাল",
      bedCountBn: "৫০",
      icu: "রেফারেল",
      emergency: "২৪/৭ খোলা",
      discountBn: "সরকারি নামমাত্র ফি (৩-১০ টাকা)",
      locationBn: "বসুরহাট পৌরসভা (২৬ কিমি ফেনী সদরে)",
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "বসুরহাট সেন্ট্রাল হাসপাতাল অ্যান্ড ডায়াগনস্টিক",
      nameEn: "Basurhat Central Hospital",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      bedCountBn: "২৫",
      icu: "এইচডিইউ",
      emergency: "২৪/৭ খোলা",
      discountBn: "প্রাইভেট ফি (সদরে ১০-৩০% মেম্বার ছাড়)",
      locationBn: "পৌর রোড, বসুরহাট বাজার",
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "মুক্তি ডায়াবেটিক ও জেনারেল হাসপাতাল",
      nameEn: "Mukti Diabetic Hospital Basurhat",
      typeBn: "ডায়াবেটিস চিকিৎসাকেন্দ্র",
      bedCountBn: "২০",
      icu: "নেই",
      emergency: "সকাল ৮ - রাত ৯টা",
      discountBn: "প্রাইভেট ফি",
      locationBn: "বাজার রোড, বসুরহাট",
      partnerStatus: false,
    },
    {
      rank: 4,
      nameBn: "সেবা ডায়াগনস্টিক অ্যান্ড কনসালটেশন সেন্টার",
      nameEn: "Seba Diagnostic Center Basurhat",
      typeBn: "কনসালটেশন ও ল্যাব",
      bedCountBn: "ডে-কেয়ার",
      icu: "নেই",
      emergency: "সকাল ৮ - রাত ৯টা",
      discountBn: "প্রাইভেট ফি",
      locationBn: "জিরো পয়েন্ট, বসুরহাট",
      partnerStatus: false,
    },
  ],
  hospitals: [
    {
      rank: 1,
      nameBn: "কোম্পানীগঞ্জ উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      nameEn: "Companiganj Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি উপজেলা স্বাস্থ্য কমপ্লেক্স",
      typeEn: "50-Bed Government Upazila Health Complex",
      addressBn: "বসুরহাট পৌরসভা, কোম্পানীগঞ্জ, নোয়াখালী",
      addressEn: "Basurhat Municipality, Companiganj, Noakhali",
      phone: "01730-324740",
      emergencyPhone: "01730-324740",
      descriptionBn:
        "কোম্পানীগঞ্জ উপজেলার প্রধান সরকারি স্বাস্থ্য প্রতিষ্ঠান। বহির্বিভাগে মাত্র ৩-১০ টাকার টিকেটে ডাক্তার দেখানো ও বিনামূল্যে ওষুধ সংগ্রহ করা যায়। জরুরি বিভাগ সার্বক্ষণিক ২৪ ঘণ্টা খোলা থাকে। তবে জটিল অস্ত্রোপচার ও আইসিইউর জন্য রোগীদের ফেনী ২৫০ শয্যা সদর হাসপাতালে রেফার করা হয়।",
      descriptionEn:
        "Main government healthcare facility in Companiganj providing 24/7 casualty, normal deliveries, and subsidized OPD care. Critical patients are transferred to Feni Sadar.",
      keyFeaturesBn: [
        "২৪/৭ সার্বক্ষণিক জরুরি বিভাগ ও মেডিকেল অফিসার ডিউটি",
        "মাত্র ৩-১০ টাকায় সরকারি বহির্বিভাগ চিকিৎসা ও ফ্রি ওষুধ",
        "এনসিডি (NCD) কর্নার থেকে ডায়াবেটিস ও রক্তচাপের নিয়মিত ফলোআপ",
        "স্বাভাবিক প্রসব (নরমাল ডেলিভারি) ও মা ও শিশু স্বাস্থ্য সেবা",
      ],
      specialtiesBn: ["জেনারেল মেডিসিন", "জরুরি ফার্স্ট এইড", "গাইনি ও প্রসূতি", "শিশু রোগ"],
      bedCountBn: "৫০ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "বসুরহাট সেন্ট্রাল হাসপাতাল অ্যান্ড ডায়াগনস্টিক",
      nameEn: "Basurhat Central Hospital & Diagnostic",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      typeEn: "Private General Hospital",
      addressBn: "পৌর রোড, বসুরহাট বাজার, নোয়াখালী",
      addressEn: "Pauro Road, Basurhat Bazar, Noakhali",
      phone: "01818-443322",
      descriptionBn:
        "বসুরহাটের অন্যতম বড় বেসরকারি জেনারেল হাসপাতাল। সিজারিয়ান অপারেশন ও সাধারণ চিকিৎসার জন্য সুপরিচিত। এখানে ডিজিটাল এক্স-রে ও প্যাথলজি ল্যাব সুবিধা রয়েছে।",
      keyFeaturesBn: [
        "সার্বক্ষণিক জরুরি বিভাগ ও আধুনিক অপারেশন থিয়েটার",
        "নিয়মিত সিজারিয়ান ডেলিভারি ও গাইনি চিকিৎসাসেবা",
        "ডিজিটাল এক্স-রে ও পূর্ণাঙ্গ বায়োকেমিস্ট্রি ল্যাব",
        "ভিজিটিং কনসালটেন্ট চিকিৎসকদের সান্ধ্যকালীন চেম্বার",
      ],
      specialtiesBn: ["গাইনি ও অবস", "জেনারেল সার্জারি", "মেডিসিন", "শিশু রোগ"],
      bedCountBn: "২৫ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "মুক্তি ডায়াবেটিক ও জেনারেল হাসপাতাল",
      nameEn: "Mukti Diabetic & General Hospital",
      typeBn: "ডায়াবেটিস ও জেনারেল চিকিৎসাকেন্দ্র",
      typeEn: "Diabetic & General Clinic",
      addressBn: "বাজার রোড, বসুরহাট, কোম্পানীগঞ্জ",
      addressEn: "Bazar Road, Basurhat, Companiganj",
      phone: "01826-778899",
      descriptionBn:
        "ডায়াবেটিস রোগীদের নিয়মিত পর্যবেক্ষণ, ইনসুলিন কাউন্সেলিং ও রক্তের গ্লুকোজ পরীক্ষার বিশেষায়িত কেন্দ্র। কিডনি ও চোখের জটিলতায় রোগীকে ফেনী ডায়াবেটিক হাসপাতালে রেফার করা হয়।",
      keyFeaturesBn: [
        "ডায়াবেটিস ও উচ্চ রক্তচাপ ব্যবস্থাপনা ইউনিট",
        "এইচবিএ১সি (HbA1c) ও সিরাম ক্রিয়েটিনিন টেস্ট",
        "ডায়াবেটিস রোগীদের খাদ্যাভ্যাস ও লাইফস্টাইল কাউন্সেলিং",
      ],
      specialtiesBn: ["ডায়াবেটোলজি", "মেডিসিন", "কার্ডিওভাসকুলার প্রিভেনশন"],
      bedCountBn: "২০ শয্যা",
      icuAvailable: false,
      emergency24x7: false,
      partnerStatus: false,
    },
    {
      rank: 4,
      nameBn: "সেবা ডায়াগনস্টিক অ্যান্ড কনসালটেশন সেন্টার",
      nameEn: "Seba Diagnostic Center Basurhat",
      typeBn: "কনসালটেশন ও প্যাথলজি ল্যাব",
      typeEn: "Consultation & Pathology Lab",
      addressBn: "জিরো পয়েন্ট, বসুরহাট পৌরসভা, নোয়াখালী",
      addressEn: "Zero Point, Basurhat Municipality, Noakhali",
      phone: "01835-990011",
      descriptionBn:
        "বসুরহাট জিরো পয়েন্টে অবস্থিত ব্যস্ততম প্যাথলজি ও ডায়াগনস্টিক সেন্টার। এখানে ঢাকা ও চট্টগ্রাম থেকে আগত চিকিৎসকরা নিয়মিত কনসালটেশন প্রদান করেন।",
      keyFeaturesBn: [
        "কম্পিউটারাইজড প্যাথলজি ও হরমোন টেস্ট",
        "৪ডি আল্ট্রাসনোগ্রাফি ও ডিজিটাল ইসিজি",
        "ফেনী সদর পার্টনার রেফারেল সংযোগ",
      ],
      specialtiesBn: ["মেডিসিন", "হৃদরোগ", "গাইনি"],
      bedCountBn: "ডে-কেয়ার",
      icuAvailable: false,
      emergency24x7: false,
      partnerStatus: false,
    },
  ],
  upazilaCarePricingBn: {
    titleBn: "কোম্পানীগঞ্জ ও ফেনী সদর রেফারেল স্বাস্থ্যসেবা ও টেস্ট ফি তালিকা (২০২৬)",
    subtitleBn:
      "কোম্পানীগঞ্জ উপজেলা সরকারি হাসপাতাল ও বসুরহাটের বেসরকারি ক্লিনিকের স্ট্যান্ডার্ড ফি তালিকা। জটিল রোগ ও উন্নত ডায়াগনস্টিক পরীক্ষার জন্য ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাব মেম্বার কার্ডে ১০-৩০% মেম্বার ছাড় কার্যকর।",
    packages: COMPANIGANJ_CARE_PACKAGES,
  },
  bookingGuideBn: {
    titleBn: "বসুরহাট থেকে ফেনী ডাক্তার সিরিয়াল ও সদর রেফারেল বুকিং নিয়মাবলী",
    stepsBn: [
      {
        step: "০১",
        title: "ফেনীর বিশেষজ্ঞ ডাক্তারের শিডিউল ফোনে নিশ্চিত করুন",
        desc: "ফেনী শহরের এসএসকে রোড, ট্রাঙ্ক রোড ও শহীদ শহীদুল্লা কায়সার রোডের ডায়াগনস্টিক সেন্টারে নিয়মিত রোগী দেখেন ঢাকা ও চট্টগ্রামের শীর্ষ চিকিৎসকরা। আসার আগেই চেম্বারের দিনক্ষণ জেনে নিন।",
      },
      {
        step: "০২",
        title: "বসুরহাট থেকে রওয়ানা হওয়ার আগেই সিরিয়াল কনফার্ম করুন",
        desc: "ফেনীর জনপ্রিয় চিকিৎসকদের চেম্বারে রোগীর অনেক চাপ থাকে। সকালে বা আগের দিন নাম ও মোবাইল নম্বর দিয়ে সিরিয়াল বুকিং সম্পন্ন করলে সিরিয়ালের জন্য দীর্ঘ অপেক্ষা করতে হয় না।",
      },
      {
        step: "০৩",
        title: "দাগনভূঞা অথবা সোনাগাজী হয়ে দ্রুত ফেনী পৌঁছান",
        desc: "বসুরহাট থেকে দাগনভূঞা হয়ে সরাসরি বাস বা সিএনজিতে মাত্র ৪০-৫০ মিনিটে ফেনী মহিপাল জংশনে পৌঁছানো যায়। এছাড়া সোনাগাজী হয়েও সহজে সদর ট্রাঙ্ক রোডে যাওয়া যায়।",
      },
      {
        step: "০৪",
        title: "ফেনী সদর পার্টনার হাসপাতালে হেলথ ক্লাব মেম্বার ছাড় নিন",
        desc: "এমআরআই, সিটি স্ক্যান, ইকোকার্ডিওগ্রাম বা অপারেশনের জন্য ফেনীর চুক্তিবদ্ধ পার্টনার হাসপাতালে আপনার ডিজিটাল মেম্বার কার্ড দেখিয়ে সরাসরি ১০-৩০% মেম্বার ছাড় বুঝে নিন।",
      },
    ],
  },
  selectionGuideBn: {
    titleBn: "কোম্পানীগঞ্জে চিকিৎসা বনাম ফেনী সদর রেফারেল: কখন দ্রুত সদরে যাবেন?",
    pointsBn: [
      {
        title: "১. কোম্পানীগঞ্জে যে চিকিৎসাগুলো নিরাপদে সম্ভব",
        desc: "মৌসুমি সর্দি-কাশি, সাধারণ ডায়রিয়া, ডায়াবেটিস-প্রেসার নিয়মিত ফলোআপ, রুটিন রক্ত-প্রস্রাব পরীক্ষা এবং স্বাভাবিক ডেলিভারি কোম্পানীগঞ্জ স্বাস্থ্য কমপ্লেক্স ও বসুরহাটের প্রাইভেট হাসপাতালেই সাশ্রয়ী মূল্যে করানো যায়।",
      },
      {
        title: "২. তীব্র বুকে ব্যথা বা হার্ট অ্যাটাকের লক্ষণ দেখা দিলে",
        desc: "বুকে অসহ্য চাপ, ঘাম ও বাঁ হাতে ব্যথা ছড়ালে বসুরহাটে কালক্ষেপণ না করে দ্রুত দাগনভূঞা হয়ে ফেনী ২৫০ শয্যা সদর হাসপাতাল বা ফেনী হার্ট সেন্টারের সিসিইউতে স্থানান্তর করুন।",
      },
      {
        title: "৩. ব্রেন স্ট্রোক ও মারাত্মক সড়ক দুর্ঘটনা ট্রমা",
        desc: "মুখ বেঁকে যাওয়া, কথা জড়িয়ে যাওয়া, হঠাৎ প্যারালাইসিস বা বড় সড়ক দুর্ঘটনায় মাথায় আঘাত পেলে অবিলম্বে ফেনী সদর ট্রমা সেন্টার ও সিটি স্ক্যান সেন্টারে যেতে হবে।",
      },
      {
        title: "৪. উন্নত এমআরআই, সিটি স্ক্যান ও আইসিইউ প্রয়োজন হলে",
        desc: "কোম্পানীগঞ্জে ১.৫টি এমআরআই কিংবা মাল্টি-স্লাইস সিটি স্ক্যান নেই। তাই এসব ইমেজিং ও আইসিইউ বেডের প্রয়োজনে সরাসরি ফেনী সদরের আধুনিক ডায়াগনস্টিক ও প্রাইভেট হাসপাতালে যেতে হবে।",
      },
    ],
  },
  emergencyDirectoryBn: {
    titleBn: "কোম্পানীগঞ্জ ও ফেনী সদর জরুরি স্বাস্থ্য হেল্পলাইন ও হটলাইন",
    services: [
      {
        name: "কোম্পানীগঞ্জ উপজেলা স্বাস্থ্য কমপ্লেক্স কন্ট্রোল রুম",
        phone: "01730-324740",
        note: "উপজেলা সরকারি স্বাস্থ্য সেবা, ইমার্জেন্সি ক্যাজুয়ালটি ও ডিউটি ডাক্তার",
      },
      {
        name: "বসুরহাট পুলিশ ফাঁড়ি (জরুরি ট্রাফিক ও অ্যাম্বুলেন্স এসকর্ট)",
        phone: "01320-183050",
        note: "জরুরি রোগী স্থানান্তরে পুলিশ ও স্থানীয় সার্বিক সহায়তা",
      },
      {
        name: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল আইসিইউ ও জরুরি বিভাগ",
        phone: "02334473344",
        note: "জেলায় সর্বোচ্চ সরকারি টারশিয়ারি কেয়ার, ট্রমা সেন্টার ও আইসিইউ",
      },
      {
        name: "ফেনী সেন্ট্রাল অ্যাম্বুলেন্স সার্ভিস (বসুরহাট পিকআপ)",
        phone: "01819-612345",
        note: "অক্সিজেন ও আইসিইউ সুবিধাসহ কোম্পানীগঞ্জ থেকে ফেনী সদর বা ঢাকা স্থানান্তর",
      },
      {
        name: "হেলথ ক্লাব ফেনী ২৪/৭ হেল্পলাইন",
        phone: "01810-000000",
        note: "ফেনী সদর পার্টনার হাসপাতালের ছাড় ও ডাক্তার সিরিয়াল সহায়তা",
      },
    ],
  },
  faqs: [
    {
      questionBn: "বসুরহাট থেকে ফেনী সদর হাসপাতালে যাতায়াতের সময় ও ভাড়া কেমন?",
      questionEn: "What is the travel time and fare from Basurhat to Feni Sadar Hospital?",
      answerBn:
        "বসুরহাট থেকে ফেনী মহিপালের দূরত্ব প্রায় ২৬-২৮ কিলোমিটার। দাগনভূঞা হয়ে লোকাল বাসে সময় লাগে ৪০ থেকে ৫০ মিনিট (ভাড়া ৫০-৭০ টাকা)। সিএনজিতে সময় লাগে ৪০-৪৫ মিনিট (শেয়ারিং ৭০-৯০ টাকা, রিজার্ভ ৪০০-৫০০ টাকা) এবং জরুরি অ্যাম্বুলেন্সে সময় লাগে মাত্র ৩৫-৪৫ মিনিট (ভাড়া ১,৫০০-২,২০০ টাকা)।",
      answerEn:
        "The distance from Basurhat to Feni Mahipal is approximately 26-28 km via Daganbhuiyan. Travel takes 40-50 minutes by bus (৳50-70), 40-45 minutes by CNG (৳70-90 shared, ৳400-500 reserve), and 35-45 minutes by ambulance (৳1,500-2,200).",
    },
    {
      questionBn: "কোম্পানীগঞ্জের রোগীরা কেন মাইজদী শহরের চেয়ে ফেনী সদরে টেস্ট করাতে অগ্রাধিকার দেন?",
      questionEn: "Why do Companiganj patients prefer Feni Sadar over Maijdee for diagnostic tests?",
      answerBn:
        "কোম্পানীগঞ্জ থেকে নোয়াখালী জেলা সদর মাইজদীর দূরত্ব প্রায় ৩৫-৩৮ কিলোমিটার এবং সড়কপথে সময় বেশি লাগে। পক্ষান্তরে বসুরহাট থেকে দাগনভূঞা হয়ে ফেনী সদর অনেক সহজে পৌঁছানো যায়। ফেনীর এসএসকে রোড ও ট্রাঙ্ক রোডে ১.৫টি এমআরআই, ১২৮-স্লাইস সিটি স্ক্যান, ৪ডি আল্ট্রাসাউন্ড এবং ঢাকা-চট্টগ্রামের শীর্ষ অধ্যাপকদের চেম্বার থাকার কারণে রোগীরা ফেনীকে বেছে নেন।",
      answerEn:
        "Maijdee is 35-38 km away, whereas Feni Sadar via Daganbhuiyan is quicker to reach. Feni's SSK Road cluster offers 1.5T MRI, 128-slice CT scans, 4D USG, and visiting professors from Dhaka and Chittagong.",
    },
    {
      questionBn: "কোম্পানীগঞ্জের রোগীদের জন্য ফেনী সদরে হেলথ ক্লাব মেম্বারশিপে কী সুবিধা রয়েছে?",
      questionEn: "What Health Club membership benefits are available for Companiganj residents in Feni Sadar?",
      answerBn:
        "কোম্পানীগঞ্জের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই। তবে কোম্পানীগঞ্জের রোগীরা যখন উন্নত পরীক্ষা, বিশেষজ্ঞ ডাক্তার বা অপারেশনের জন্য ফেনী সদরে যান, তখন হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড প্রদর্শন করে সদরের ভেরিফাইড পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে প্যাথলজি, এক্স-রে, সিটি স্ক্যান, এমআরআই ও কেবিনে নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারেন।",
      answerEn:
        "While local clinics in Companiganj do not have direct discount contracts, residents referred to Feni Sadar receive guaranteed 10-30% member discounts at verified partner hospitals and labs upon presenting their Health Club card.",
    },
    {
      questionBn: "বসুরহাট থেকে ফেনীর বিশেষজ্ঞ ডাক্তারদের সিরিয়াল কীভাবে সহজে বুক করবেন?",
      questionEn: "How to book specialist doctor appointments in Feni from Basurhat?",
      answerBn:
        "ফেনীর এসএসকে রোড ও শহীদ শহীদুল্লা কায়সার রোডের ডায়াগনস্টিক সেন্টারগুলোতে নিয়মিত রোগী দেখা বিশেষজ্ঞ চিকিৎসকদের সিরিয়াল হেলথ ক্লাবের ডিরেক্টরি হটলাইনে ফোন করে অথবা সরাসরি চেম্বার নম্বরে আগের দিন ফোন দিয়ে বুকিং করা যায়। বাড়ি থেকে বের হওয়ার আগেই সিরিয়াল নিশ্চিত করা উত্তম।",
      answerEn:
        "Appointments can be booked by calling the diagnostic centers along SSK Road or Shahid Shahidullah Kaiser Road the day before, or by utilizing the Health Club directory hotline.",
    },
    {
      questionBn: "কোম্পানীগঞ্জ বা বসুরহাট থেকে জরুরি অ্যাম্বুলেন্স পেতে কোথায় যোগাযোগ করবেন?",
      questionEn: "Where to contact for emergency ambulance services in Companiganj or Basurhat?",
      answerBn:
        "কোম্পানীগঞ্জ উপজেলা স্বাস্থ্য কমপ্লেক্সের কন্ট্রোল রুম (০১৭৩০-৩২৪৭৪০) অথবা ফেনী সেন্ট্রাল অ্যাম্বুলেন্স সার্ভিসে (০১৮১৯-৬১২৩৪৫) সরাসরি কল করে তাৎক্ষণিক অক্সিজেন ও প্যারামেডিকযুক্ত জরুরি এসি অ্যাম্বুলেন্স বুক করা যায়।",
      answerEn:
        "Contact Companiganj Health Complex control room (01730-324740) or Feni Central Ambulance Service (01819-612345) for prompt oxygen-equipped 24/7 ambulance support.",
    },
  ],
  relatedSlugs: [
    "sonagazi-patient-guide",
    "daganbhuiyan-patient-guide",
    "feni-sadar-hospital-guide",
    "best-10-hospitals-in-feni",
    "best-doctors-in-feni",
    "feni-ambulance-and-oxygen-service-guide",
  ],
};

