import { BlogPost } from "@/types/blog";
import { UpazilaCarePackageItem } from "@/types/upazilaBlog";

const SENBAG_CARE_PACKAGES: UpazilaCarePackageItem[] = [
  {
    id: "snb-opd-ticket",
    categoryBn: "সরকারি সেবা",
    procedureOrTestNameBn: "সেনবাগ উপজেলা স্বাস্থ্য কমপ্লেক্স বহির্বিভাগ (OPD) টিকেট",
    procedureOrTestNameEn: "Senbag Upazila Health Complex OPD Ticket",
    regularPriceRangeBn: "৳৩ - ৳১০",
    durationOrTurnaroundBn: "সকাল ৮:৩০ - দুপুর ২:৩০ (জরুরি বিভাগ ২৪/৭)",
  },
  {
    id: "snb-specialist-visit",
    categoryBn: "প্রাইভেট চেম্বার",
    procedureOrTestNameBn: "ভিজিটিং কনসালটেন্ট বিশেষজ্ঞ ডাক্তার ফি (সেবারহাট ও সেনবাগ)",
    procedureOrTestNameEn: "Visiting Specialist Doctor Consultation Fee (Sebarhat)",
    regularPriceRangeBn: "৳৫০০ - ৳৮০০",
    durationOrTurnaroundBn: "বিকেল ৩:০০ - রাত ৮:৩০",
  },
  {
    id: "snb-cbc-test",
    categoryBn: "প্যাথলজি ও ল্যাব",
    procedureOrTestNameBn: "সম্পূর্ণ রক্তের কাউন্ট ও ইএসআর (CBC with ESR)",
    procedureOrTestNameEn: "Complete Blood Count (CBC with ESR)",
    regularPriceRangeBn: "৳৩০০ - ৳৪৫০",
    durationOrTurnaroundBn: "২-৪ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "snb-digital-xray",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "ডিজিটাল এক্স-রে (বুক বা হাড়ের জয়েন্ট)",
    procedureOrTestNameEn: "Digital X-Ray (Chest / Bone Joint)",
    regularPriceRangeBn: "৳৪০০ - ৳৭০০",
    durationOrTurnaroundBn: "৩০-৬০ মিনিট",
  },
  {
    id: "snb-usg-abdomen",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "পেটের সম্পূর্ণ আল্ট্রাসনোগ্রাফি (USG of Whole Abdomen)",
    procedureOrTestNameEn: "Whole Abdomen Ultrasonography",
    regularPriceRangeBn: "৳৮০০ - ৳১,৪০০",
    durationOrTurnaroundBn: "১-২ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "snb-ecg-test",
    categoryBn: "কার্ডিয়াক টেস্ট",
    procedureOrTestNameBn: "১২-লিড ডিজিটাল ইসিজি (12-Lead ECG)",
    procedureOrTestNameEn: "12-Lead Digital ECG",
    regularPriceRangeBn: "৳২৫০ - ৳৪০০",
    durationOrTurnaroundBn: "তাৎক্ষণিক ডেলিভারি",
  },
  {
    id: "snb-ambulance-sebarhat",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি এসি অ্যাম্বুলেন্স (সেবারহাট ⇄ ফেনী সদর হাসপাতাল/মহিপাল)",
    procedureOrTestNameEn: "Emergency AC Ambulance (Sebarhat to Feni Sadar)",
    regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
    durationOrTurnaroundBn: "২৫-৩৫ মিনিট যাতায়াত সময় (R140 হাইওয়ে)",
  },
  {
    id: "snb-ambulance-senbag-bazar",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি অ্যাম্বুলেন্স (সেনবাগ পৌরসভা ⇄ ফেনী সদর হাসপাতাল)",
    procedureOrTestNameEn: "Emergency Ambulance (Senbag Bazar to Feni Sadar)",
    regularPriceRangeBn: "৳১,৫০০ - ৳২,০০০",
    durationOrTurnaroundBn: "৩৫-৪৫ মিনিট যাতায়াত সময়",
  },
];

export const SENBAG_PATIENT_GUIDE: BlogPost = {
  slug: "senbag-patient-guide",
  titleBn: "সেনবাগ ও বেগমগঞ্জের রোগীর স্বাস্থ্যসেবা ও ফেনী সদর প্রাইভেট হাসপাতাল গাইড ২০২৬",
  titleEn: "Senbag & Begumganj Patient Healthcare & Feni Hospital Referral Guide (2026)",
  excerptBn:
    "সেনবাগ ও বেগমগঞ্জ (চৌমুহনী) থেকে ফেনী-নোয়াখালী মহাসড়ক দিয়ে ৩৫-৫০ মিনিটে ট্রাঙ্ক রোড ও এসএসকে রোডের হাসপাতালে যাতায়াত, বিশেষজ্ঞ ডাক্তার সিরিয়াল ও পার্টনার ল্যাবে ১০-৩০% মেম্বার ছাড়ের পূর্ণাঙ্গ গাইড।",
  excerptEn:
    "Complete patient guide for Senbag and Begumganj (Chowmuhani) residents covering fast 35-50 minute R140 highway transit to Feni Sadar Trunk Road and SSK Road hospitals, specialist doctor serials, and 10-30% Health Club member discounts at verified Feni Sadar partner hospitals.",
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
  coverImage: "/images/blog/senbag-patient-guide.webp",
  coverImageAlt: "Senbag and Begumganj to Feni Sadar Patient Transport, Private Hospitals, Diagnostics & Referral Guide - Health Club Feni",
  tags: [
    "সেনবাগ স্বাস্থ্যসেবা",
    "বেগমগঞ্জ থেকে ফেনী ডাক্তার সিরিয়াল",
    "সেনবাগ থেকে ফেনী প্রাইভেট হাসপাতাল",
    "সেবারহাট স্বাস্থ্য হাব",
    "Senbag Patient Guide",
    "নোয়াখালী ফেনী রেফারেল",
    "Feni Sadar Referral",
    "Health Club Feni",
  ],
  metaKeywords: [
    "senbag to feni hospital",
    "begumganj to feni specialist doctor",
    "সেনবাগ থেকে ফেনী প্রাইভেট হাসপাতাল যাতায়াত ও টেস্ট",
    "বেগমগঞ্জ রোগীর ফেনী ডাক্তার সিরিয়াল",
    "সেবারহাট থেকে ফেনী হাসপাতাল",
    "senbag patient guide",
    "চৌমুহনী থেকে ফেনী হাসপাতাল",
    "সেনবাগ উপজেলা স্বাস্থ্য কমপ্লেক্স",
    "সেবারহাট জেনারেল হাসপাতাল",
    "সেনবাগ অ্যাম্বুলেন্স নম্বর",
    "ফেনী ট্রাঙ্ক রোড ও এসএসকে রোড হাসপাতাল",
    "ফেনী সদর পার্টনার হাসপাতাল ছাড়",
    "senbag to feni hospital referral",
    "sebarhat to feni doctor serial",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "নোয়াখালীর সেনবাগ ও সেবারহাট থেকে ফেনী জেলা সদরের দূরত্ব প্রায় ২২-২৬ কিমি, যা ফেনী-নোয়াখালী আঞ্চলিক মহাসড়ক (R140) দিয়ে মাত্র ৩৫-৪৫ মিনিটে পৌঁছানো যায়। সেনবাগের রোগীরা উন্নত ডায়াগনস্টিক টেস্ট (১.৫ টেসলা এমআরআই, ১২৮-স্লাইস সিটি স্ক্যান, ৪ডি আল্ট্রাসাউন্ড) এবং ঢাকা-চট্টগ্রামের বিশেষজ্ঞ ডাক্তারদের পরামর্শের জন্য ফেনী সদর হাসপাতাল ও এসএসকে রোডের আধুনিক প্রাইভেট হাসপাতালগুলোকে প্রধান গন্তব্য হিসেবে বেছে নেন।",
    directAnswerEn:
      "Senbag and Sebarhat are approximately 22-26 km from Feni Sadar via the Feni-Noakhali Regional Highway (R140), accessible in just 35-45 minutes. Due to the high concentration of advanced diagnostic centers (1.5T MRI, 128-slice CT, 4D USG) and tertiary private hospitals along SSK Road in Feni Sadar, Senbag residents frequently commute to Feni for specialized healthcare.",
    quickTakeawaysBn: [
      "ফেনী-নোয়াখালী মহাসড়ক (R140) ধরে সেবারহাট থেকে দাগনভূঞা হয়ে ফেনী মহিপালে বাসে ৩০-৩৫ মিনিট এবং সেনবাগ পৌরসভা থেকে ৪০-৪৫ মিনিট সময় লাগে।",
      "সেনবাগ ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে মাত্র ৩-১০ টাকার টিকেটে বহির্বিভাগ চিকিৎসা ও বিনামূল্যে প্রসবকালীন সেবা রয়েছে।",
      "হৃদরোগ (হার্ট অ্যাটাক), স্ট্রোক, ক্রিটিক্যাল আইসিইউ ও ল্যাপারোস্কপিক সার্জারির জন্য রোগীকে কালক্ষেপণ না করে দ্রুত ফেনী সদরের হাসপাতালে স্থানান্তর করা জরুরি।",
      "সেনবাগের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই; তবে উন্নত চিকিৎসার জন্য ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে গেলে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    ],
    referenceFees: [
      {
        serviceNameBn: "উপজেলা স্বাস্থ্য কমপ্লেক্স ওপিডি টিকেট",
        serviceNameEn: "Upazila Health Complex OPD Ticket",
        regularPriceRangeBn: "৳৩ - ৳১০",
      },
      {
        serviceNameBn: "জরুরি এসি অ্যাম্বুলেন্স (সেবারহাট ⇄ ফেনী সদর)",
        serviceNameEn: "AC Ambulance (Sebarhat to Feni Sadar)",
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
      "হেলথ ক্লাবের চুক্তিবদ্ধ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলো শুধুমাত্র ফেনী সদরে অবস্থিত। সেনবাগ থেকে রেফারেল রোগীরা ফেনী সদরের পার্টনার প্রতিষ্ঠানে এই বিশেষ সুবিধা পাবেন।",
  },
  keyHighlightsBn: [
    "সেনবাগ ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে মাত্র ৩-১০ টাকার টিকেটে বহির্বিভাগ (OPD) ডাক্তার ও ফ্রি এনসিডি কর্নার সুবিধা।",
    "ফেনী-নোয়াখালী আঞ্চলিক মহাসড়ক (R140) ধরে সেবারহাট ও দাগনভূঞা হয়ে মাত্র ৩৫-৪০ মিনিটে ফেনী সদরে পৌঁছানোর সহজ পরিবহন রুট।",
    "সেবারহাট জংশন থেকে সরাসরি বাস ও সিএনজি যোগে দিনে-রাতে সহজেই ফেনী মহিপাল ও এসএসকে রোডের হাসপাতাল হাবগুলোতে যাতায়াত।",
    "জটিল পরীক্ষা, সিটি স্ক্যান, এমআরআই, আইসিইউ ও অপারেশনের জন্য ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়।",
  ],
  introParagraphsBn: [
    "নোয়াখালী জেলার পূর্বাঞ্চলীয় ব্যস্ততম ও প্রবাসী অধ্যুষিত উপজেলা সেনবাগ। নোয়াখালী জেলা সদর (মাইজদী) প্রায় ৩০ কিলোমিটার দক্ষিণ-পশ্চিমে অবস্থিত হলেও সেনবাগের বাণিজ্যিক প্রাণকেন্দ্র সেবারহাট থেকে ফেনী জেলা সদরের দূরত্ব মাত্র ১৮-২০ কিলোমিটার এবং সেনবাগ পৌরসভা থেকে প্রায় ২৪-২৬ কিলোমিটার। ফেনী-নোয়াখালী আঞ্চলিক মহাসড়ক (R140) প্রশস্ত ও উন্নত হওয়ায় সেনবাগ ও সেবারহাটের মানুষ উন্নত চিকিৎসার জন্য মাইজদীর চেয়ে ফেনী সদরে যাতায়াত করতে বেশি স্বাচ্ছন্দ্যবোধ করেন।",
    "সেনবাগ ৫০ শয্যা উপজেলা স্বাস্থ্য কমপ্লেক্স, সেবারহাট জেনারেল হাসপাতাল এবং স্থানীয় ডায়াগনস্টিক সেন্টারগুলো প্রাথমিক চিকিৎসা, সাধারণ প্যাথলজি ও নরমাল ডেলিভারিতে অগ্রণী ভূমিকা পালন করে। কিন্তু তীব্র হার্ট অ্যাটাক, মস্তিষ্কে রক্তক্ষরণ (স্ট্রোক), মহাসড়কের বড় ট্রমা দুর্ঘটনা, আইসিইউ/সিসিইউ ভেন্টিলেটর সাপোর্ট এবং অর্থোপেডিক ও কিডনি জটিলতায় স্থানীয় ডাক্তাররা রোগীকে তাৎক্ষণিকভাবে [ফেনী ২৫০ শয্যা সদর হাসপাতাল](/blog/feni-sadar-hospital-guide) বা [ফেনীর সেরা বেসরকারি হাসপাতালে](/blog/best-10-hospitals-in-feni) রেফার করে থাকেন।",
    "স্বাস্থ্যসেবা প্ল্যাটফর্ম 'হেলথ ক্লাব' (Health Club)-এর এই অনুসন্ধানী গাইডে সেনবাগ ও সেবারহাটের রোগীদের জন্য চিকিৎসাকেন্দ্রের তালিকা, যাতায়াত ভাড়া, ফেনী সদরে ডাক্তার সিরিয়ালের নিয়মাবলী এবং চুক্তিবদ্ধ পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড় পাওয়ার নির্ভরযোগ্য দিকনির্দেশনা প্রদান করা হলো। জেলা সদরের অভিজ্ঞ ডাক্তারদের জন্য [ফেনীর সেরা বিশেষজ্ঞ ডাক্তার তালিকা](/blog/best-doctors-in-feni) এবং [২৪/৭ জরুরি রেফারেল ডিরেক্টরি](/emergency) সার্বক্ষণিক সক্রিয়।",
  ],
  comparisonTable: [
    {
      rank: 1,
      nameBn: "সেনবাগ উপজেলা স্বাস্থ্য কমপ্লেক্স",
      nameEn: "Senbag Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি হাসপাতাল",
      bedCountBn: "৫০",
      icu: "রেফারেল",
      emergency: "২৪/৭ খোলা",
      discountBn: "সরকারি নামমাত্র ফি (৩-১০ টাকা)",
      locationBn: "সেনবাগ পৌরসভা (২৪ কিমি ফেনী সদরে)",
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "সেবারহাট জেনারেল হাসপাতাল ও ডায়াগনস্টিক",
      nameEn: "Sebarhat General Hospital",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      bedCountBn: "২৫",
      icu: "এইচডিইউ",
      emergency: "২৪/৭ খোলা",
      discountBn: "প্রাইভেট ফি (সদরে ১০-৩০% মেম্বার ছাড়)",
      locationBn: "মেইন রোড, সেবারহাট বাজার (১৮ কিমি ফেনী সদরে)",
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "সেনবাগ সেন্ট্রাল হাসপাতাল ও ট্রমা কেয়ার",
      nameEn: "Senbag Central Hospital",
      typeBn: "প্রাইভেট হাসপাতাল ও ল্যাব",
      bedCountBn: "২০",
      icu: "নেই",
      emergency: "২৪/৭ খোলা",
      discountBn: "প্রাইভেট ফি",
      locationBn: "কলেজ রোড, সেনবাগ পৌরসভা",
      partnerStatus: false,
    },
    {
      rank: 4,
      nameBn: "পপুলার ডিজিটাল ডায়াগনস্টিক অ্যান্ড কনসালটেশন",
      nameEn: "Popular Diagnostic Sebarhat",
      typeBn: "কনসালটেশন ও ল্যাব",
      bedCountBn: "ডে-কেয়ার",
      icu: "নেই",
      emergency: "সকাল ৮ - রাত ৯টা",
      discountBn: "প্রাইভেট ফি",
      locationBn: "হাইওয়ে মোড়, সেবারহাট",
      partnerStatus: false,
    },
  ],
  hospitals: [
    {
      rank: 1,
      nameBn: "সেনবাগ উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      nameEn: "Senbag Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি উপজেলা স্বাস্থ্য কমপ্লেক্স",
      typeEn: "50-Bed Government Upazila Health Complex",
      addressBn: "হাসপাতাল রোড, সেনবাগ পৌরসভা, নোয়াখালী",
      addressEn: "Hospital Road, Senbag Municipality, Noakhali",
      phone: "01730-324750",
      emergencyPhone: "01730-324750",
      descriptionBn:
        "সেনবাগ উপজেলার প্রধান সরকারি স্বাস্থ্য প্রতিষ্ঠান। বহির্বিভাগে মাত্র ৩-১০ টাকার টিকেটে ডাক্তার দেখানো ও বিনামূল্যে সরকারি ওষুধ পাওয়া যায়। জরুরি বিভাগ ২৪ ঘণ্টা খোলা থাকে। তবে আইসিইউ ও বিশেষায়িত অস্ত্রোপচার সুবিধা না থাকায় জটিল রোগীদের দ্রুত ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে পাঠানো হয়।",
      descriptionEn:
        "Primary government health institution in Senbag offering 24/7 casualty, normal deliveries, and subsidized OPD care. Critical patients are referred to Feni Sadar Hospital.",
      keyFeaturesBn: [
        "২৪/৭ সার্বক্ষণিক ইমার্জেন্সি ক্যাজুয়ালটি সার্ভিস",
        "নামমাত্র মূল্যে সরকারি বহির্বিভাগ সেবা ও এএনসি/পিএনসি কর্নার",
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
      nameBn: "সেবারহাট জেনারেল হাসপাতাল ও ডায়াগনস্টিক",
      nameEn: "Sebarhat General Hospital & Diagnostic",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      typeEn: "Private General Hospital",
      addressBn: "ফেনী-নোয়াখালী মহাসড়ক, সেবারহাট বাজার, নোয়াখালী",
      addressEn: "Feni-Noakhali Highway, Sebarhat Bazar, Noakhali",
      phone: "01817-554433",
      descriptionBn:
        "সেবারহাটের অন্যতম প্রধান বেসরকারি হাসপাতাল। মহাসড়ক সংলগ্ন হওয়ায় জরুরি সড়ক দুর্ঘটনা ও প্রসূতি রোগীদের তাৎক্ষণিক ভর্তি করা হয়। এখানে নিয়মিত সিজারিয়ান অপারেশন এবং রুটিন রক্ত পরীক্ষা করা হয়।",
      keyFeaturesBn: [
        "মহাসড়ক সংলগ্ন সার্বক্ষণিক জরুরি বিভাগ ও ফার্মেসি",
        "আধুনিক অপারেশন থিয়েটার ও নিয়মিত সিজারিয়ান ডেলিভারি",
        "ডিজিটাল এক্স-রে ও পূর্ণাঙ্গ প্যাথলজি ল্যাব",
        "ভিজিটিং বিশেষজ্ঞ চিকিৎসকদের সাপ্তাহিক চেম্বার",
      ],
      specialtiesBn: ["গাইনি ও অবস", "জেনারেল সার্জারি", "মেডিসিন", "অর্থোপেডিক্স"],
      bedCountBn: "২৫ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "সেনবাগ সেন্ট্রাল হাসপাতাল ও ট্রমা কেয়ার",
      nameEn: "Senbag Central Hospital & Trauma Care",
      typeBn: "বেসরকারি হাসপাতাল ও ক্লিনিক",
      typeEn: "Private Hospital & Clinic",
      addressBn: "কলেজ রোড, সেনবাগ পৌরসভা, নোয়াখালী",
      addressEn: "College Road, Senbag Municipality, Noakhali",
      phone: "01825-887766",
      descriptionBn:
        "সেনবাগ পৌর এলাকার রোগীদের জন্য নির্ভরযোগ্য প্রাইভেট ক্লিনিক। মা ও শিশু স্বাস্থ্য এবং অর্থোপেডিক ট্রমা ম্যানেজমেন্টে কাজ করে। জটিল ট্রমা ও নিউরোলজিক্যাল কেসে রোগীদের ফেনী সদরে দ্রুত ট্রান্সফার করা হয়।",
      keyFeaturesBn: [
        "জরুরি ক্ষত ড্রেসিং, সেলাই ও প্লাস্টার সুবিধা",
        "মা ও শিশু ওয়ার্ড এবং পোস্ট-অপারেটিভ কেবিন",
        "প্রেগন্যান্সি আল্ট্রাসাউন্ড ও ল্যাব পরীক্ষা",
      ],
      specialtiesBn: ["মেডিসিন", "অর্থোপেডিক ট্রমা", "গাইনি ও প্রসূতি"],
      bedCountBn: "২০ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 4,
      nameBn: "পপুলার ডিজিটাল ডায়াগনস্টিক অ্যান্ড কনসালটেশন",
      nameEn: "Popular Digital Diagnostic Sebarhat",
      typeBn: "কনসালটেশন ও ল্যাব",
      typeEn: "Consultation & Laboratory",
      addressBn: "হাইওয়ে মোড়, সেবারহাট, নোয়াখালী",
      addressEn: "Highway Crossing, Sebarhat, Noakhali",
      phone: "01834-223344",
      descriptionBn:
        "সেবারহাটের ব্যস্ততম ল্যাব ও কনসালটেশন সেন্টার। এখানে প্রতিদিন সান্ধ্যকালীন চেম্বারে ফেনী ও চট্টগ্রাম থেকে আগত কনসালটেন্ট চিকিৎসকরা রোগী দেখেন। সঠিক রিপোর্ট নিশ্চিত করতে আধুনিক অ্যানালাইজার ব্যবহার করা হয়।",
      keyFeaturesBn: [
        "অটোমেটেড রক্ত ও বায়োকেমিস্ট্রি পরীক্ষা",
        "৪ডি আল্ট্রাসনোগ্রাফি ও ডিজিটাল ইসিজি",
        "ফেনী সদর পার্টনার রেফারেল সংযোগ",
      ],
      specialtiesBn: ["মেডিসিন", "কার্ডিওলজি", "গাইনি"],
      bedCountBn: "ডে-কেয়ার",
      icuAvailable: false,
      emergency24x7: false,
      partnerStatus: false,
    },
  ],
  upazilaCarePricingBn: {
    titleBn: "সেনবাগ ও ফেনী সদর রেফারেল স্বাস্থ্যসেবা ও টেস্ট ফি তালিকা (২০২৬)",
    subtitleBn:
      "সেনবাগ উপজেলা সরকারি হাসপাতাল ও স্থানীয় বেসরকারি ক্লিনিকের স্ট্যান্ডার্ড ফি তালিকা। জটিল রোগ ও উন্নত ডায়াগনস্টিক টেস্টের জন্য ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাব মেম্বার কার্ডে ১০-৩০% মেম্বার ছাড় কার্যকর।",
    packages: SENBAG_CARE_PACKAGES,
  },
  bookingGuideBn: {
    titleBn: "সেনবাগ ও সেবারহাট থেকে ফেনী ডাক্তার সিরিয়াল ও সদর রেফারেল বুকিং নিয়মাবলী",
    stepsBn: [
      {
        step: "০১",
        title: "ফেনীর বিশেষজ্ঞ ডাক্তারের উপস্থিতি ও সময় নিশ্চিত করুন",
        desc: "ফেনী শহরের এসএসকে রোড ও শহীদ শহীদুল্লা কায়সার রোডের ডায়াগনস্টিক সেন্টারে নিয়মিত রোগী দেখেন ঢাকা ও চট্টগ্রামের শীর্ষ চিকিৎসকরা। চেম্বার শুরুর আগেই ফোনে শিডিউল জেনে নিন।",
      },
      {
        step: "০২",
        title: "সেনবাগ থেকে রওয়ানা হওয়ার আগেই অগ্রিম সিরিয়াল নম্বর নিন",
        desc: "ফেনীর নামকরা চিকিৎসকদের চেম্বারে রোগীর অনেক চাপ থাকে। সকালে বা আগের দিন নাম ও মোবাইল নম্বর দিয়ে সিরিয়াল বুকিং সম্পন্ন করুন যাতে অতিরিক্ত সময় নষ্ট না হয়।",
      },
      {
        step: "০৩",
        title: "আঞ্চলিক মহাসড়ক (R140) দিয়ে সরাসরি ফেনী পৌঁছান",
        desc: "সেবারহাট বা সেনবাগ থেকে দাগনভূঞা হয়ে সরাসরি বাস, হাইওয়ে মাইক্রোবাস বা সিএনজি রিজার্ভ নিয়ে মাত্র ৩৫-৪০ মিনিটে মহিপাল জংশনে পৌঁছানো যায়।",
      },
      {
        step: "০৪",
        title: "ফেনী সদর পার্টনার হাসপাতালে হেলথ ক্লাব মেম্বার ছাড় নিন",
        desc: "এমআরআই, সিটি স্ক্যান, ইকোকার্ডিওগ্রাম বা অপারেশনের জন্য ফেনীর চুক্তিবদ্ধ পার্টনার হাসপাতালে আপনার ডিজিটাল মেম্বার কার্ড দেখিয়ে সরাসরি ১০-৩০% মেম্বার ছাড় বুঝে নিন।",
      },
    ],
  },
  selectionGuideBn: {
    titleBn: "সেনবাগে চিকিৎসা বনাম ফেনী সদর রেফারেল: কখন দ্রুত সদরে যাবেন?",
    pointsBn: [
      {
        title: "১. সেনবাগে যে চিকিৎসাগুলো নিরাপদে করানো যায়",
        desc: "মৌসুমি সর্দি-জ্বর, পেটের সমস্যা, নিয়মিত প্রেশার ও ডায়াবেটিস ফলোআপ, রুটিন রক্ত-প্রস্রাব পরীক্ষা এবং স্বাভাবিক নরমাল ডেলিভারি সেনবাগ স্বাস্থ্য কমপ্লেক্স ও সেবারহাটের প্রাইভেট হাসপাতালেই সাশ্রয়ী মূল্যে সম্ভব।",
      },
      {
        title: "২. তীব্র বুকের ব্যথা বা হার্ট অ্যাটাকের লক্ষণ দেখা দিলে",
        desc: "বুকে অসহ্য চাপ, শ্বাসকষ্ট, ঘাম ও বাঁ কাঁধে ব্যথা ছড়ালে সেবারহাটে কালক্ষেপণ না করে দ্রুত দাগনভূঞা হয়ে ফেনী সদর জেনারেল হাসপাতাল বা ফেনী ন্যাশনাল হার্ট ফাউন্ডেশনে স্থানান্তর করুন।",
      },
      {
        title: "৩. ব্রেন স্ট্রোক ও হাইওয়ে সড়ক দুর্ঘটনা ট্রমা",
        desc: "মুখ বেঁকে যাওয়া, কথা জড়িয়ে যাওয়া, হঠাৎ প্যারালাইসিস বা মহাসড়কে তীব্র সড়ক দুর্ঘটনায় মাথায় আঘাত পেলে অবিলম্বে ফেনী সদর ট্রমা সেন্টার ও সিটি স্ক্যান সেন্টারে যেতে হবে।",
      },
      {
        title: "৪. উন্নত এমআরআই, সিটি স্ক্যান ও আইসিইউ প্রয়োজন হলে",
        desc: "সেনবাগ বা সেবারহাটে ১.৫টি এমআরআই কিংবা মাল্টি-স্লাইস সিটি স্ক্যান নেই। তাই এসব ইমেজিং ও আইসিইউ বেডের প্রয়োজনে সরাসরি ফেনী সদরের আধুনিক ডায়াগনস্টিক ও প্রাইভেট হাসপাতালে যেতে হবে।",
      },
    ],
  },
  emergencyDirectoryBn: {
    titleBn: "সেনবাগ ও ফেনী সদর জরুরি স্বাস্থ্য হেল্পলাইন ও হটলাইন",
    services: [
      {
        name: "সেনবাগ উপজেলা স্বাস্থ্য কমপ্লেক্স কন্ট্রোল রুম",
        phone: "01730-324750",
        note: "উপজেলা সরকারি স্বাস্থ্য সেবা, ইমার্জেন্সি ক্যাজুয়ালটি ও ডিউটি ডাক্তার",
      },
      {
        name: "সেবারহাট হাইওয়ে পুলিশ ফাঁড়ি (মহাসড়ক দুর্ঘটনা জরুরি সহায়তা)",
        phone: "01320-183010",
        note: "ফেনী-নোয়াখালী মহাসড়কে যেকোনো জরুরি অ্যাম্বুলেন্স ও পুলিশ সহায়তা",
      },
      {
        name: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল আইসিইউ ও জরুরি বিভাগ",
        phone: "02334473344",
        note: "জেলায় সর্বোচ্চ সরকারি টারশিয়ারি কেয়ার, ট্রমা সেন্টার ও আইসিইউ",
      },
      {
        name: "ফেনী সেন্ট্রাল অ্যাম্বুলেন্স সার্ভিস (সেনবাগ ও সেবারহাট পিকআপ)",
        phone: "01819-612345",
        note: "অক্সিজেন ও আইসিইউ সুবিধাসহ সেনবাগ থেকে ফেনী সদর বা ঢাকা স্থানান্তর",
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
      questionBn: "সেনবাগ ও সেবারহাট থেকে ফেনী সদর হাসপাতালে যাতায়াতের সময় ও ভাড়া কেমন?",
      questionEn: "What is the travel time and fare from Senbag and Sebarhat to Feni Sadar Hospital?",
      answerBn:
        "সেবারহাট থেকে ফেনী মহিপালের দূরত্ব মাত্র ১৮-২০ কিলোমিটার এবং সেনবাগ বাজার থেকে প্রায় ২৪-২৬ কিলোমিটার। ফেনী-নোয়াখালী আঞ্চলিক মহাসড়ক (R140) দিয়ে লোকাল বাসে সময় লাগে ৩০ থেকে ৪০ মিনিট (ভাড়া ৪০-৬০ টাকা)। সিএনজিতে সময় লাগে ৩৫-৪৫ মিনিট (শেয়ারিং ৬০-৮০ টাকা, রিজার্ভ ৩৫০-৪৫০ টাকা) এবং জরুরি অ্যাম্বুলেন্সে সময় লাগে মাত্র ২৫-৩৫ মিনিট (ভাড়া ১,২০০-১,৮০০ টাকা)।",
      answerEn:
        "The distance is 18-20 km from Sebarhat and 24-26 km from Senbag via the R140 highway. Travel takes 30-40 minutes by bus (৳40-60), 35-45 minutes by CNG (৳60-80 shared, ৳350-450 reserve), and 25-35 minutes by ambulance (৳1,200-1,800).",
    },
    {
      questionBn: "সেনবাগের রোগীরা কেন মাইজদী শহরের চেয়ে ফেনী সদরে চিকিৎসা নিতে বেশি স্বাচ্ছন্দ্যবোধ করেন?",
      questionEn: "Why do Senbag patients often prefer Feni Sadar over Maijdee for specialized care?",
      answerBn:
        "নোয়াখালী জেলা সদর মাইজদী প্রায় ৩০ কিমি দূরে এবং রাস্তা তুলনামূলক অপ্রশস্ত হওয়ায় যাতায়াত সময় বেশি লাগে। অন্যদিকে ফেনী-নোয়াখালী আঞ্চলিক মহাসড়ক ধরে সেবারহাট থেকে দাগনভূঞা হয়ে মাত্র ৩৫ মিনিটে সরাসরি ফেনীর উন্নত প্রাইভেট হাসপাতাল ও ডায়াগনস্টিক হাবগুলোতে পৌঁছানো যায়। এছাড়া ঢাকা ও চট্টগ্রামের ভিজিটিং বিশেষজ্ঞ ডাক্তারদের উপস্থিতি ফেনীতে বেশি।",
      answerEn:
        "Maijdee is about 30 km away with narrower transit roads, whereas the wide R140 highway provides a straight 35-minute commute from Sebarhat to Feni Sadar's specialized private hospitals, diagnostic hubs, and visiting professors.",
    },
    {
      questionBn: "সেনবাগের রোগীদের জন্য ফেনী সদরে হেলথ ক্লাব মেম্বারশিপে কী সুবিধা রয়েছে?",
      questionEn: "What Health Club membership benefits are available for Senbag residents in Feni Sadar?",
      answerBn:
        "সেনবাগের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই। তবে সেনবাগের রোগীরা যখন উন্নত পরীক্ষা, বিশেষজ্ঞ ডাক্তার বা অপারেশনের জন্য ফেনী সদরে যান, তখন হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড প্রদর্শন করে সদরের ভেরিফাইড পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে প্যাথলজি, এক্স-রে, সিটি স্ক্যান, এমআরআই ও কেবিনে নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারেন।",
      answerEn:
        "While local clinics in Senbag do not have direct discount contracts, Senbag residents referred to Feni Sadar receive guaranteed 10-30% member discounts across verified partner hospitals and labs upon presenting their Health Club card.",
    },
    {
      questionBn: "সেবারহাট বা সেনবাগ থেকে ফেনীর বিশেষজ্ঞ ডাক্তারদের সিরিয়াল কীভাবে সহজে পাবেন?",
      questionEn: "How to easily book specialist doctor appointments in Feni from Sebarhat or Senbag?",
      answerBn:
        "ফেনীর এসএসকে রোড ও শহীদ শহীদুল্লা কায়সার রোডের ডায়াগনস্টিক সেন্টারগুলোতে নিয়মিত রোগী দেখা বিশেষজ্ঞ চিকিৎসকদের সিরিয়াল হেলথ ক্লাবের ডিরেক্টরি হটলাইনে ফোন করে অথবা সরাসরি চেম্বার নম্বরে আগের দিন ফোন দিয়ে বুকিং করা যায়। বাড়ি থেকে বের হওয়ার আগেই সিরিয়াল নিশ্চিত করা উত্তম।",
      answerEn:
        "Patients can secure appointments by contacting the diagnostic chambers along SSK Road or Shahid Shahidullah Kaiser Road the day before, or by utilizing the Health Club directory hotline.",
    },
    {
      questionBn: "জরুরি অ্যাম্বুলেন্সের প্রয়োজনে সেনবাগ থেকে কোথায় ফোন করবেন?",
      questionEn: "Where to call for an emergency ambulance in Senbag?",
      answerBn:
        "সেনবাগ উপজেলা স্বাস্থ্য কমপ্লেক্সের কন্ট্রোল রুম (০১৭৩০-৩২৪৭৫০) কিংবা ফেনী সেন্ট্রাল অ্যাম্বুলেন্স সার্ভিসে (০১৮১৯-৬১২৩৪৫) সরাসরি কল করে তাৎক্ষণিক অক্সিজেন ও প্যারামেডিকযুক্ত জরুরি এসি অ্যাম্বুলেন্স বুক করা যায়। এছাড়া হাইওয়ে পুলিশের (০১৩২০-১৮৩০১০) সহায়তা নেওয়া যায়।",
      answerEn:
        "Call Senbag Health Complex control room (01730-324750) or Feni Central Ambulance Service (01819-612345) for prompt oxygen-equipped 24/7 ambulance support.",
    },
  ],
  relatedSlugs: [
    "daganbhuiyan-patient-guide",
    "feni-sadar-hospital-guide",
    "best-10-hospitals-in-feni",
    "best-doctors-in-feni",
    "feni-ct-scan-and-mri-test-price-guide",
    "feni-ambulance-and-oxygen-service-guide",
  ],
};

