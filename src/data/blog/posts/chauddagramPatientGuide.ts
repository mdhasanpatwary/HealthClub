import { BlogPost } from "@/types/blog";
import { UpazilaCarePackageItem } from "@/types/upazilaBlog";

const CHAUDDAGRAM_CARE_PACKAGES: UpazilaCarePackageItem[] = [
  {
    id: "chd-opd-ticket",
    categoryBn: "সরকারি সেবা",
    procedureOrTestNameBn: "চৌদ্দগ্রাম উপজেলা স্বাস্থ্য কমপ্লেক্স বহির্বিভাগ (OPD) টিকেট",
    procedureOrTestNameEn: "Chauddagram Upazila Health Complex OPD Ticket",
    regularPriceRangeBn: "৳৩ - ৳১০",
    durationOrTurnaroundBn: "সকাল ৮:৩০ - দুপুর ২:৩০ (জরুরি বিভাগ ২৪/৭)",
  },
  {
    id: "chd-specialist-visit",
    categoryBn: "প্রাইভেট চেম্বার",
    procedureOrTestNameBn: "ভিজিটিং কনসালটেন্ট বিশেষজ্ঞ ডাক্তার ফি (চৌদ্দগ্রাম প্রাইভেট চেম্বার)",
    procedureOrTestNameEn: "Visiting Specialist Doctor Consultation Fee",
    regularPriceRangeBn: "৳৫০০ - ৳৮০০",
    durationOrTurnaroundBn: "বিকেল ৩:০০ - রাত ৮:৩০",
  },
  {
    id: "chd-cbc-test",
    categoryBn: "প্যাথলজি ও ল্যাব",
    procedureOrTestNameBn: "রক্তের রুটিন ও সিবিসি পরীক্ষা (CBC with ESR)",
    procedureOrTestNameEn: "Complete Blood Count (CBC with ESR)",
    regularPriceRangeBn: "৳৩০০ - ৳৪৫০",
    durationOrTurnaroundBn: "২-৩ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "chd-digital-xray",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "ডিজিটাল এক্স-রে (বুক বা হাড়ের জয়েন্ট)",
    procedureOrTestNameEn: "Digital X-Ray (Chest / Bone)",
    regularPriceRangeBn: "৳৪০০ - ৳৭০০",
    durationOrTurnaroundBn: "৩০-৪৫ মিনিট",
  },
  {
    id: "chd-usg-pregnancy",
    categoryBn: "ইমেজিং ও এক্স-রে",
    procedureOrTestNameBn: "প্রেগন্যান্সি আল্ট্রাসনোগ্রাফি (USG of Pregnancy Profile)",
    procedureOrTestNameEn: "Pregnancy Ultrasonography Profile",
    regularPriceRangeBn: "৳৮০০ - ৳১,৩০০",
    durationOrTurnaroundBn: "১ ঘণ্টার মধ্যে রিপোর্ট",
  },
  {
    id: "chd-ecg-test",
    categoryBn: "কার্ডিয়াক টেস্ট",
    procedureOrTestNameBn: "১২-লিড ডিজিটাল ইসিজি (12-Lead ECG)",
    procedureOrTestNameEn: "12-Lead Digital ECG",
    regularPriceRangeBn: "৳২৫০ - ৳৪০০",
    durationOrTurnaroundBn: "তাৎক্ষণিক ডেলিভারি",
  },
  {
    id: "chd-ambulance-highway",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি এসি অ্যাম্বুলেন্স (চৌদ্দগ্রাম ⇄ ফেনী সদর হাসপাতাল/মহিপাল)",
    procedureOrTestNameEn: "Emergency AC Ambulance (Chauddagram to Feni Sadar)",
    regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
    durationOrTurnaroundBn: "১৮-২৫ মিনিট যাতায়াত সময় (N1 মহাসড়ক)",
  },
  {
    id: "chd-ambulance-gunabati",
    categoryBn: "অ্যাম্বুলেন্স রেফারেল",
    procedureOrTestNameBn: "জরুরি অ্যাম্বুলেন্স (গুণবতী/চিওড়া ⇄ ফেনী সদর)",
    procedureOrTestNameEn: "Emergency Ambulance (Gunabati/Chiora to Feni Sadar)",
    regularPriceRangeBn: "৳১,০০০ - ৳১,৫০০",
    durationOrTurnaroundBn: "১৫-২০ মিনিট যাতায়াত সময়",
  },
];

export const CHAUDDAGRAM_PATIENT_GUIDE: BlogPost = {
  slug: "chauddagram-patient-guide",
  titleBn: "চৌদ্দগ্রামের রোগীদের স্বাস্থ্যসেবা ও ফেনী সদর ডাক্তার সিরিয়াল ও হাসপাতাল গাইড ২০২৬",
  titleEn: "Chauddagram Patient Healthcare & Feni Sadar Doctor Serial & Hospital Guide (2026)",
  excerptBn:
    "চৌদ্দগ্রাম উপজেলার ৫০ শয্যা স্বাস্থ্য কমপ্লেক্স, ঢাকা-চট্টগ্রাম মহাসড়ক রুট দিয়ে মাত্র ২০-২৫ মিনিটে মহিপাল ও ফেনী সদর হাসপাতালে স্থানান্তর, চেম্বার সিরিয়াল এবং সদরের পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়ের গাইড।",
  excerptEn:
    "Complete patient guide for Chauddagram residents covering 50-bed Upazila Health Complex, fast 20-minute N1 highway referral to Feni Sadar hospitals, specialist doctor serials, and 10-30% Health Club member discounts at verified Feni Sadar partner hospitals.",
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
  coverImageAlt: "Chauddagram to Feni Sadar Patient Referral, Doctor Serial and Healthcare Guide - Health Club Feni",
  tags: [
    "চৌদ্দগ্রাম স্বাস্থ্যসেবা",
    "চৌদ্দগ্রাম থেকে ফেনী ডাক্তার সিরিয়াল",
    "চৌদ্দগ্রাম হাসপাতাল",
    "Chauddagram Patient Guide",
    "গুণবতী স্বাস্থ্যসেবা",
    "Feni Sadar Referral",
    "Health Club Feni",
  ],
  metaKeywords: [
    "chauddagram to feni doctor chamber",
    "চৌদ্দগ্রাম থেকে ফেনী ডাক্তার সিরিয়াল",
    "চৌদ্দগ্রাম স্বাস্থ্যসেবা",
    "চৌদ্দগ্রাম উপজেলা স্বাস্থ্য কমপ্লেক্স",
    "chauddagram patient guide",
    "গুণবতী থেকে ফেনী হাসপাতাল",
    "চিওড়া থেকে ফেনী যাতায়াত",
    "চৌদ্দগ্রাম সেন্ট্রাল হাসপাতাল",
    "চৌদ্দগ্রাম অ্যাম্বুলেন্স নম্বর",
    "মহিপাল ডাক্তার চেম্বার চৌদ্দগ্রাম",
    "ফেনী সদর পার্টনার হাসপাতাল ছাড়",
    "chauddagram to feni doctor serial",
    "chauddagram feni referral",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "কুমিল্লার চৌদ্দগ্রাম থেকে ফেনী জেলা সদরের দূরত্ব মাত্র ১৮-২২ কিমি, যা ঢাকা-চট্টগ্রাম জাতীয় মহাসড়ক (N1) দিয়ে মাত্র ২০-২৫ মিনিটে অতিক্রম করা যায়। কুমিল্লা সদরের তুলনায় ফেনী সদর অনেক কাছে হওয়ায় চৌদ্দগ্রাম, গুণবতী ও চিওড়ার রোগীরা হার্ট অ্যাটাক, স্ট্রোক, ট্রমা ও উন্নত ডায়াগনস্টিক পরীক্ষার জন্য ফেনী সদর হাসপাতাল ও এসএসকে রোডের বিশেষায়িত হাসপাতালে চিকিৎসা নিতে অগ্রাধিকার দেন।",
    directAnswerEn:
      "Chauddagram is only 18-22 km from Feni Sadar via the Dhaka-Chattogram Highway (N1), reachable in just 20-25 minutes. Due to its closer proximity compared to Cumilla city (45+ km), residents of Chauddagram, Gunabati, and Chiora prioritize Feni Sadar General Hospital and private clinics for acute cardiac care, trauma, and advanced diagnostics.",
    quickTakeawaysBn: [
      "ঢাকা-চট্টগ্রাম মহাসড়ক (N1) ধরে চৌদ্দগ্রাম বাজার থেকে ফেনী মহিপালে বাসে ২০-২৫ মিনিট এবং গুণবতী/চিওড়া থেকে মাত্র ১৫-২০ মিনিট সময় লাগে।",
      "চৌদ্দগ্রাম ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে ৩-১০ টাকার টিকেটে বহির্বিভাগ চিকিৎসা ও বিনামূল্যে প্রসবকালীন সেবা পাওয়া যায়।",
      "তীব্র বুকে ব্যথা, ব্রেন স্ট্রোক, পলিট্রমা কিংবা আইসিইউ ব্যাকআপের প্রয়োজনে রোগীকে কালক্ষেপণ না করে দ্রুত ফেনী সদর হাসপাতালে রেফার করা জরুরি।",
      "চৌদ্দগ্রামের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই; তবে উন্নত পরীক্ষার জন্য ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে গেলে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    ],
    referenceFees: [
      {
        serviceNameBn: "উপজেলা স্বাস্থ্য কমপ্লেক্স ওপিডি টিকেট",
        serviceNameEn: "Upazila Health Complex OPD Ticket",
        regularPriceRangeBn: "৳৩ - ৳১০",
      },
      {
        serviceNameBn: "জরুরি এসি অ্যাম্বুলেন্স (চৌদ্দগ্রাম ⇄ ফেনী সদর)",
        serviceNameEn: "AC Ambulance (Chauddagram to Feni)",
        regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
      },
      {
        serviceNameBn: "ফেনী সদর পার্টনার হাসপাতালে প্যাথলজি ও টেস্ট",
        serviceNameEn: "Feni Sadar Partner Hospital Diagnostics",
        regularPriceRangeBn: "বাজারদর অনুযায়ী",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "হেলথ ক্লাবের চুক্তিবদ্ধ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলো শুধুমাত্র ফেনী সদরে অবস্থিত। চৌদ্দগ্রাম থেকে রেফারেল রোগীরা ফেনী সদরের পার্টনার প্রতিষ্ঠানে এই বিশেষ সুবিধা পাবেন।",
  },
  keyHighlightsBn: [
    "চৌদ্দগ্রাম ৫০ শয্যা সরকারি স্বাস্থ্য কমপ্লেক্সে মাত্র ৩-১০ টাকার টিকেটে বহির্বিভাগ (OPD) ডাক্তার ও ফ্রি এনসিডি কর্নার সুবিধা।",
    "ঢাকা-চট্টগ্রাম জাতীয় মহাসড়ক (N1) দিয়ে মাত্র ২০-২৫ মিনিটে চৌদ্দগ্রাম থেকে সরাসরি মহিপাল হয়ে ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে রোগী স্থানান্তর।",
    "গুণবতী, চিওড়া ও বাতিসা অঞ্চলের রোগীদের জন্য কুমিল্লা শহরের (৪৫ কিমি) চেয়ে ফেনী সদর (১৫-২০ কিমি) অনেক বেশি দ্রুত ও সহজগম্য।",
    "জটিল পরীক্ষা, সিটি স্ক্যান, এমআরআই, আইসিইউ ও অপারেশনের জন্য ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়।",
  ],
  introParagraphsBn: [
    "কুমিল্লা জেলার দক্ষিণাঞ্চলীয় গুরুত্বপূর্ণ সীমান্ত উপজেলা চৌদ্দগ্রাম। ভৌগোলিক অবস্থানের কারণে জেলা সদর কুমিল্লা শহর (কান্দিরপাড়) থেকে চৌদ্দগ্রামের দূরত্ব প্রায় ৪৫-৫০ কিলোমিটার, যা পাড়ি দিতে মহাসড়কের যানজটে ১ থেকে দেড় ঘণ্টার বেশি সময় লাগে। অন্যদিকে, ঢাকা-চট্টগ্রাম জাতীয় মহাসড়ক (N1) দিয়ে চৌদ্দগ্রাম বাজার থেকে ফেনীর প্রবেশদ্বার মহিপালের দূরত্ব মাত্র ১৮-২২ কিলোমিটার এবং গুণবতী বা চিওড়া থেকে মাত্র ১২-১৫ কিলোমিটার। ফলে সাধারণ চিকিৎসা ছাড়াও যেকোনো জরুরি স্বাস্থ্য সংকটে চৌদ্দগ্রামবাসীর প্রধান লাইফলাইন হলো ফেনী শহর।",
    "চৌদ্দগ্রাম ৫০ শয্যা উপজেলা স্বাস্থ্য কমপ্লেক্স এবং স্থানীয় প্রাইভেট ক্লিনিকগুলো সাধারণ জ্বর-সর্দি, ডায়রিয়া, ডায়াবেটিস ফলোআপ ও নরমাল প্রসব সেবায় অত্যন্ত কার্যকর। তবে তীব্র বুকে ব্যথা (হার্ট অ্যাটাক), ব্রেন স্ট্রোক, মহাসড়কের বড় সড়ক দুর্ঘটনা, মেকানিক্যাল ভেন্টিলেটর বা আইসিইউ কেয়ার এবং জটিল অর্থোপেডিক ও ল্যাপারোস্কপিক সার্জারির ক্ষেত্রে চৌদ্দগ্রামের ডাক্তাররা তাৎক্ষণিকভাবে রোগীকে [ফেনী ২৫০ শয্যা সদর হাসপাতাল](/blog/feni-sadar-hospital-guide) বা [ফেনীর সেরা বেসরকারি হাসপাতালে](/blog/best-10-hospitals-in-feni) রেফার করেন।",
    "স্বাস্থ্যসেবা প্ল্যাটফর্ম 'হেলথ ক্লাব' (Health Club)-এর এই বিশেষ আঞ্চলিক গাইডে চৌদ্দগ্রামের রোগীদের জন্য স্থানীয় চিকিৎসাকেন্দ্রের তালিকা, যাতায়াত সময়, মহিপাল ও এসএসকে রোডের ডাক্তার চেম্বার শিডিউল এবং জেলা সদরের চুক্তিবদ্ধ পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড় পাওয়ার নির্ভরযোগ্য তথ্য তুলে ধরা হলো। জেলা সদরের অভিজ্ঞ ডাক্তারদের জন্য [ফেনীর সেরা বিশেষজ্ঞ ডাক্তার তালিকা](/blog/best-doctors-in-feni) এবং [২৪/৭ জরুরি রেফারেল ডিরেক্টরি](/emergency) সার্বক্ষণিক প্রস্তুত।",
  ],
  comparisonTable: [
    {
      rank: 1,
      nameBn: "চৌদ্দগ্রাম উপজেলা স্বাস্থ্য কমপ্লেক্স",
      nameEn: "Chauddagram Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি হাসপাতাল",
      bedCountBn: "৫০",
      icu: "রেফারেল",
      emergency: "২৪/৭ খোলা",
      discountBn: "সরকারি নামমাত্র ফি (৩-১০ টাকা)",
      locationBn: "চৌদ্দগ্রাম পৌরসভা (১৮ কিমি ফেনী সদরে)",
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "চৌদ্দগ্রাম সেন্ট্রাল হাসপাতাল অ্যান্ড ট্রমা সেন্টার",
      nameEn: "Chauddagram Central Hospital",
      typeBn: "প্রাইভেট জেনারেল হাসপাতাল",
      bedCountBn: "২৫",
      icu: "এইচডিইউ",
      emergency: "২৪/৭ খোলা",
      discountBn: "প্রাইভেট ফি (সদরে ১০-৩০% মেম্বার ছাড়)",
      locationBn: "ঢাকা-চট্টগ্রাম মহাসড়ক সংলগ্ন, চৌদ্দগ্রাম",
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "আল-মদিনা হাসপাতাল অ্যান্ড ডায়াগনস্টিক",
      nameEn: "Al-Madina Hospital Chauddagram",
      typeBn: "ক্লিনিক ও ডায়াগনস্টিক",
      bedCountBn: "২০",
      icu: "নেই",
      emergency: "২৪/৭ খোলা",
      discountBn: "প্রাইভেট ফি",
      locationBn: "বাজার রোড, চৌদ্দগ্রাম",
      partnerStatus: false,
    },
    {
      rank: 4,
      nameBn: "গুণবতী ফ্রেন্ডস ডায়াগনস্টিক অ্যান্ড কনসালটেশন",
      nameEn: "Gunabati Friends Diagnostic",
      typeBn: "কনসালটেশন ও ল্যাব",
      bedCountBn: "ডে-কেয়ার",
      icu: "নেই",
      emergency: "সকাল ৮ - রাত ৯টা",
      discountBn: "প্রাইভেট ফি",
      locationBn: "গুণবতী বাজার, চৌদ্দগ্রাম",
      partnerStatus: false,
    },
  ],
  hospitals: [
    {
      rank: 1,
      nameBn: "চৌদ্দগ্রাম উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      nameEn: "Chauddagram Upazila Health Complex",
      typeBn: "৫০ শয্যা সরকারি উপজেলা হাসপাতাল",
      typeEn: "50-Bed Government Upazila Health Complex",
      addressBn: "মহাসড়ক সংলগ্ন, চৌদ্দগ্রাম পৌরসভা, কুমিল্লা",
      addressEn: "Highway Road, Chauddagram Municipality, Cumilla",
      phone: "01730-324700",
      emergencyPhone: "01730-324700",
      descriptionBn:
        "চৌদ্দগ্রাম উপজেলার প্রধান সরকারি চিকিৎসাকেন্দ্র। এখানে বহির্বিভাগে মাত্র ৩-১০ টাকার টিকেটে ডাক্তার দেখানো যায়। জরুরি বিভাগ সার্বক্ষণিক ২৪ ঘণ্টা খোলা থাকে। সাধারণ নরমাল ডেলিভারি, ভ্যাকসিনেশন ও জরুরি ফার্স্ট এইড সেবা দেওয়া হয়। তবে আইসিইউ, সিসিইউ বা সিটি স্ক্যানের সুবিধা না থাকায় গুরুতর রোগীদের সরাসরি ফেনী সদরে স্থানান্তর করা হয়।",
      descriptionEn:
        "Primary government healthcare facility in Chauddagram offering 24/7 casualty, normal delivery, and OPD clinics. Critical patients requiring ICU or CT scans are transferred to Feni Sadar.",
      keyFeaturesBn: [
        "২৪/৭ জরুরি বিভাগ ও সার্বক্ষণিক মেডিকেল অফিসার ডিউটি",
        "মাত্র ৩-১০ টাকায় সরকারি বহির্বিভাগ কনসালটেশন ও ফ্রি ওষুধ",
        "এনসিডি (NCD) কর্নার থেকে ডায়াবেটিস ও উচ্চ রক্তচাপের নিয়মিত ফলোআপ",
        "স্বাভাবিক প্রসব (নরমাল ডেলিভারি) ও এএনসি/পিএনসি কেয়ার",
      ],
      specialtiesBn: ["জেনারেল মেডিসিন", "জরুরি ফার্স্ট এইড", "গাইনি ও প্রসূতি", "শিশু স্বাস্থ্য"],
      bedCountBn: "৫০ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 2,
      nameBn: "চৌদ্দগ্রাম সেন্ট্রাল হাসপাতাল অ্যান্ড ট্রমা সেন্টার",
      nameEn: "Chauddagram Central Hospital & Trauma Center",
      typeBn: "প্রাইভেট জেনারেল ও ট্রমা হাসপাতাল",
      typeEn: "Private General & Trauma Hospital",
      addressBn: "ঢাকা-চট্টগ্রাম মহাসড়ক, চৌদ্দগ্রাম বাজার, কুমিল্লা",
      addressEn: "Dhaka-Chittagong Highway, Chauddagram Bazar, Cumilla",
      phone: "01815-998877",
      descriptionBn:
        "মহাসড়ক সংলগ্ন হওয়ায় সড়ক দুর্ঘটনা ও জরুরি রোগীদের প্রাথমিক ট্রমা কেয়ার ও অপারেশনের জন্য একটি নির্ভরযোগ্য বেসরকারি হাসপাতাল। সিজারিয়ান অপারেশন ও নিয়মিত ল্যাব টেস্ট করা হয়। জটিল কেসে ফেনী সদর রেফারেল সাপোর্ট প্রদান করে।",
      keyFeaturesBn: [
        "মহাসড়কের জরুরি ট্রমা ও এক্সিডেন্ট প্রাইমারি কেয়ার",
        "আধুনিক অপারেশন থিয়েটার ও নিয়মিত সিজারিয়ান ডেলিভারি",
        "ডিজিটাল এক্স-রে ও প্যাথলজিক্যাল ডায়াগনস্টিক ল্যাব",
        "২৪ ঘণ্টা সার্বক্ষণিক জরুরি ফার্মেসি ও ডাক্তার সাপোর্ট",
      ],
      specialtiesBn: ["ট্রমা ও অর্থোপেডিক্স", "গাইনি ও প্রসূতি", "জেনারেল সার্জারি", "মেডিসিন"],
      bedCountBn: "২৫ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 3,
      nameBn: "আল-মদিনা হাসপাতাল অ্যান্ড ডায়াগনস্টিক কমপ্লেক্স",
      nameEn: "Al-Madina Hospital & Diagnostic Complex",
      typeBn: "বেসরকারি ক্লিনিক ও ডায়াগনস্টিক সেন্টার",
      typeEn: "Private Clinic & Diagnostic Center",
      addressBn: "বাজার রোড, চৌদ্দগ্রাম পৌরসভা, কুমিল্লা",
      addressEn: "Bazar Road, Chauddagram Municipality, Cumilla",
      phone: "01822-445566",
      descriptionBn:
        "চৌদ্দগ্রাম বাজারের অভ্যন্তরে অবস্থিত অন্যতম সুপরিচিত ক্লিনিক। এখানে নিয়মিত গাইনি ও মেডিসিন কনসালটেন্টরা বসেন। সাধারণ রক্ত ও প্রস্রাব পরীক্ষা এবং পেটের আল্ট্রাসনোগ্রাফি করা হয়।",
      keyFeaturesBn: [
        "গাইনি ও মেডিসিন বিশেষজ্ঞ কনসালটেন্ট চেম্বার",
        "৪ডি প্রেগন্যান্সি আল্ট্রাসনোগ্রাফি ও ইসিজি",
        "ইনডোর ভর্তি ও পোস্ট-অপারেটিভ কেয়ার সুবিধা",
      ],
      specialtiesBn: ["গাইনি ও অবস", "মেডিসিন", "ডায়াবেটিস কেয়ার"],
      bedCountBn: "২০ শয্যা",
      icuAvailable: false,
      emergency24x7: true,
      partnerStatus: false,
    },
    {
      rank: 4,
      nameBn: "গুণবতী ফ্রেন্ডস ডায়াগনস্টিক অ্যান্ড কনসালটেশন সেন্টার",
      nameEn: "Gunabati Friends Diagnostic & Consultation Center",
      typeBn: "কনসালটেশন ও প্যাথলজি ল্যাব",
      typeEn: "Consultation & Pathology Lab",
      addressBn: "গুণবতী বাজার, চৌদ্দগ্রাম, কুমিল্লা (ফেনীর নিকটবর্তী)",
      addressEn: "Gunabati Bazar, Chauddagram, Cumilla",
      phone: "01833-112233",
      descriptionBn:
        "গুণবতী অঞ্চলের মানুষের জন্য স্থানীয় ডায়াগনস্টিক হাব। ফেনী ও চট্টগ্রাম থেকে নিয়মিত বিশেষজ্ঞ চিকিৎসকরা এখানে সান্ধ্যকালীন চেম্বার করেন। ফেনী সদরের খুব কাছাকাছি হওয়ায় রোগীরা সরাসরি ফেনীতে টেস্ট করাতে স্বাচ্ছন্দ্যবোধ করেন।",
      keyFeaturesBn: [
        "রুটিন প্যাথলজি, বায়োকেমিস্ট্রি ও হরমোন টেস্ট",
        "ভিজিটিং কনসালটেন্ট চেম্বার শিডিউল",
        "ফেনী সদর রেফারেল ও অ্যাম্বুলেন্স সংযোগ",
      ],
      specialtiesBn: ["মেডিসিন", "হৃদরোগ", "শিশু রোগ"],
      bedCountBn: "ডে-কেয়ার",
      icuAvailable: false,
      emergency24x7: false,
      partnerStatus: false,
    },
  ],
  upazilaCarePricingBn: {
    titleBn: "চৌদ্দগ্রাম ও ফেনী সদর রেফারেল স্বাস্থ্যসেবা ও টেস্ট ফি তালিকা (২০২৬)",
    subtitleBn:
      "চৌদ্দগ্রাম উপজেলা সরকারি হাসপাতাল ও স্থানীয় ক্লিনিকের স্ট্যান্ডার্ড ফি তালিকা। উন্নত ডায়াগনস্টিক পরীক্ষা ও জটিল চিকিৎসার জন্য ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাব মেম্বার কার্ডে ১০-৩০% মেম্বার ছাড় কার্যকর।",
    packages: CHAUDDAGRAM_CARE_PACKAGES,
  },
  bookingGuideBn: {
    titleBn: "চৌদ্দগ্রাম থেকে ফেনী ডাক্তার সিরিয়াল ও সদর রেফারেল বুকিং নিয়মাবলী",
    stepsBn: [
      {
        step: "০১",
        title: "ফেনীর বিশেষজ্ঞ ডাক্তারের চেম্বার ও দিন নিশ্চিত করুন",
        desc: "ফেনী শহরের এসএসকে রোড, শহীদ শহীদুল্লা কায়সার রোড ও ট্রাঙ্ক রোডের ডায়াগনস্টিক সেন্টারে ঢাকা ও চট্টগ্রামের শীর্ষ চিকিৎসকরা রোগী দেখেন। আসার আগেই ফোনে শিডিউল জেনে নিন।",
      },
      {
        step: "০২",
        title: "চৌদ্দগ্রাম থেকে বের হওয়ার আগেই সিরিয়াল নম্বর সংগ্রহ করুন",
        desc: "ফেনীর জনপ্রিয় চিকিৎসকদের চেম্বারে রোগীর অনেক চাপ থাকে। সকালে বা আগের দিন ফোনে সিরিয়াল কনফার্ম করে রওয়ানা দিলে মহিপালে নেমে সরাসরি চেম্বারে পৌঁছানো যায়।",
      },
      {
        step: "০৩",
        title: "জাতীয় মহাসড়ক (N1) দিয়ে দ্রুত যাতায়াত পরিকল্পনা করুন",
        desc: "চৌদ্দগ্রাম বাজার বা গুণবতী থেকে সরাসরি বাস, হাইওয়ে মাইক্রোবাস বা সিএনজিতে মাত্র ২০-২৫ মিনিটে মহিপাল ফ্লাইওভারের নিচে নেমে সহজে চেম্বারে যাওয়া যায়।",
      },
      {
        step: "০৪",
        title: "ফেনী সদর পার্টনার হাসপাতালে হেলথ ক্লাব মেম্বার ছাড় নিন",
        desc: "এমআরআই, সিটি স্ক্যান, ইকোকার্ডিওগ্রাম বা অপারেশনের জন্য ফেনীর চুক্তিবদ্ধ পার্টনার হাসপাতালে আপনার ডিজিটাল মেম্বার কার্ড দেখিয়ে সরাসরি ১০-৩০% মেম্বার ছাড় বুঝে নিন।",
      },
    ],
  },
  selectionGuideBn: {
    titleBn: "চৌদ্দগ্রামে প্রাথমিক চিকিৎসা বনাম ফেনী সদর রেফারেল: কখন দ্রুত সদরে যাবেন?",
    pointsBn: [
      {
        title: "১. চৌদ্দগ্রামে যে চিকিৎসাগুলো নিরাপদে করানো যায়",
        desc: "মৌসুমি সর্দি-কাশি, সাধারণ ডায়রিয়া, নিয়মিত প্রেসার ও ডায়াবেটিস চেকআপ, রুটিন রক্ত পরীক্ষা এবং স্বাভাবিক নরমাল ডেলিভারি চৌদ্দগ্রাম স্বাস্থ্য কমপ্লেক্স ও স্থানীয় প্রাইভেট হাসপাতালেই সাশ্রয়ী মূল্যে সম্ভব।",
      },
      {
        title: "২. তীব্র হার্ট অ্যাটাক বা বুকের ব্যথায় অবিলম্বে ফেনী সদরে",
        desc: "বুকে অসহ্য চাপ, ঘাম ও বাঁ হাতে ব্যথা ছড়ালে চৌদ্দগ্রামে কালক্ষেপণ না করে দ্রুত ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল বা ন্যাশনাল হার্ট ফাউন্ডেশন ফেনীর সিসিইউতে স্থানান্তর করুন। গোল্ডেন আওয়ার মিস করা যাবে না।",
      },
      {
        title: "৩. ব্রেন স্ট্রোক ও হাইওয়ে সড়ক দুর্ঘটনা ট্রমা",
        desc: "মুখ বেঁকে যাওয়া, এক পাশ অবশ হওয়া কিংবা মহাসড়কের বড় সড়ক দুর্ঘটনায় মাথায় আঘাত ও ফ্র্যাকচারে অবিলম্বে ফেনী সদর ট্রমা সেন্টার ও সিটি স্ক্যান সুবিধাযুক্ত সেন্টারে যেতে হবে।",
      },
      {
        title: "৪. উন্নত এমআরআই, সিটি স্ক্যান ও আইসিইউ প্রয়োজন হলে",
        desc: "চৌদ্দগ্রামে ১.৫টি এমআরআই কিংবা মাল্টি-স্লাইস সিটি স্ক্যান নেই। তাই এসব ডায়াগনস্টিক ও আইসিইউ বেডের প্রয়োজনে সরাসরি ফেনী সদরের আধুনিক ডায়াগনস্টিক ও প্রাইভেট হাসপাতালে যেতে হবে।",
      },
    ],
  },
  emergencyDirectoryBn: {
    titleBn: "চৌদ্দগ্রাম ও ফেনী সদর জরুরি স্বাস্থ্য হেল্পলাইন ও হটলাইন",
    services: [
      {
        name: "চৌদ্দগ্রাম উপজেলা স্বাস্থ্য কমপ্লেক্স কন্ট্রোল রুম",
        phone: "01730-324700",
        note: "উপজেলা সরকারি স্বাস্থ্য সেবা, ইমার্জেন্সি ক্যাজুয়ালটি ও ডিউটি ডাক্তার",
      },
      {
        name: "চৌদ্দগ্রাম হাইওয়ে পুলিশ ফাঁড়ি (মহাসড়ক দুর্ঘটনা জরুরি সহায়তা)",
        phone: "01320-182995",
        note: "ঢাকা-চট্টগ্রাম মহাসড়কে যেকোনো জরুরি অ্যাম্বুলেন্স ও ট্রাফিক এসকর্ট",
      },
      {
        name: "ফেনী ২৫০ শয্যা জেনারেল হাসপাতাল আইসিইউ ও জরুরি বিভাগ",
        phone: "02334473344",
        note: "জেলায় সর্বোচ্চ সরকারি টারশিয়ারি কেয়ার, ট্রমা সেন্টার ও আইসিইউ",
      },
      {
        name: "ফেনী সেন্ট্রাল অ্যাম্বুলেন্স সার্ভিস (চৌদ্দগ্রাম পিকআপ)",
        phone: "01819-612345",
        note: "অক্সিজেন ও আইসিইউ সুবিধাসহ চৌদ্দগ্রাম থেকে ফেনী সদর বা ঢাকা স্থানান্তর",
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
      questionBn: "চৌদ্দগ্রাম থেকে ফেনী সদর হাসপাতাল বা মহিপালে যাতায়াতের সময় ও ভাড়া কেমন?",
      questionEn: "What is the travel time and fare from Chauddagram to Feni Sadar or Mahipal?",
      answerBn:
        "চৌদ্দগ্রাম বাজার থেকে ফেনী মহিপালের দূরত্ব মাত্র ১৮-২২ কিলোমিটার। ঢাকা-চট্টগ্রাম মহাসড়ক (N1) দিয়ে লোকাল বাসে সময় লাগে ২০ থেকে ২৫ মিনিট (ভাড়া ৩০-৫০ টাকা)। সিএনজিতে সময় লাগে ২০-২৫ মিনিট (শেয়ারিং ৫০-৭০ টাকা, রিজার্ভ ২৫০-৩৫০ টাকা) এবং জরুরি অ্যাম্বুলেন্সে সময় লাগে মাত্র ১৫-২০ মিনিট (ভাড়া ১,২০০-১,৮০০ টাকা)। গুণবতী বা চিওড়া থেকে সময় আরও কম (১৫-১৮ মিনিট) লাগে।",
      answerEn:
        "The distance is only 18-22 km via the Dhaka-Chattogram Highway (N1). It takes 20-25 minutes by bus (৳30-50), 20-25 minutes by CNG (৳50-70 shared, ৳250-350 reserve), and 15-20 minutes by ambulance (৳1,200-1,800). Travel from Gunabati or Chiora takes only 15-18 minutes.",
    },
    {
      questionBn: "চৌদ্দগ্রামের রোগীরা কেন কুমিল্লা শহরের চেয়ে ফেনী সদরে চিকিৎসা নিতে অগ্রাধিকার দেন?",
      questionEn: "Why do Chauddagram patients prefer Feni Sadar over Cumilla city for healthcare?",
      answerBn:
        "কুমিল্লা জেলা সদর (কান্দিরপাড়) চৌদ্দগ্রাম থেকে প্রায় ৪৫-৫০ কিলোমিটার দূরে এবং যানজটের কারণে পৌঁছাতে ১.৫ ঘণ্টা পর্যন্ত লেগে যায়। পক্ষান্তরে, ফেনী জেলা সদর মাত্র ১৮-২২ কিলোমিটার দূরে এবং হাইওয়ে দিয়ে মাত্র ২০ মিনিটে পৌঁছানো সম্ভব। জরুরি ট্রমা, হার্ট অ্যাটাক, স্ট্রোক ও উন্নত ডায়াগনস্টিক সুবিধার জন্য ফেনী সদর চৌদ্দগ্রামবাসীর সবচেয়ে দ্রুত ও নির্ভরযোগ্য চিকিৎসা কেন্দ্র।",
      answerEn:
        "Cumilla city is 45-50 km away and takes over 1.5 hours in traffic, whereas Feni Sadar is only 18-22 km away and accessible in just 20 minutes via the N1 highway. For acute trauma, heart attacks, strokes, and advanced diagnostics, Feni Sadar is far closer and faster.",
    },
    {
      questionBn: "চৌদ্দগ্রামের রোগীদের জন্য ফেনী সদরে হেলথ ক্লাব মেম্বারশিপে কী সুবিধা রয়েছে?",
      questionEn: "What Health Club membership benefits are available for Chauddagram patients in Feni Sadar?",
      answerBn:
        "চৌদ্দগ্রামের স্থানীয় ক্লিনিকে কোনো সরাসরি চুক্তি নেই। তবে যখন চৌদ্দগ্রামের রোগীরা উন্নত পরীক্ষা, বিশেষজ্ঞ ডাক্তার বা অপারেশনের জন্য ফেনী সদরে যান, তখন হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড প্রদর্শন করে সদরের ভেরিফাইড পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে প্যাথলজি, এক্স-রে, সিটি স্ক্যান, এমআরআই ও কেবিনে নিশ্চিত ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারেন।",
      answerEn:
        "While local clinics in Chauddagram do not have direct discount contracts, Chauddagram residents referred to Feni Sadar receive guaranteed 10-30% member discounts at verified partner hospitals and labs upon presenting their Health Club card.",
    },
    {
      questionBn: "চৌদ্দগ্রাম থেকে ফেনীর বিশেষজ্ঞ ডাক্তারদের সিরিয়াল কীভাবে সহজে বুকিং করবেন?",
      questionEn: "How can patients from Chauddagram easily book specialist doctor appointments in Feni?",
      answerBn:
        "ফেনীর এসএসকে রোড ও শহীদ শহীদুল্লা কায়সার রোডের ডায়াগনস্টিক সেন্টারগুলোতে নিয়মিত রোগী দেখা বিশেষজ্ঞ চিকিৎসকদের সিরিয়াল হেলথ ক্লাবের ডিরেক্টরি হটলাইনে ফোন করে অথবা সরাসরি চেম্বার নম্বরে আগের দিন ফোন দিয়ে বুকিং করা যায়। বাড়ি থেকে বের হওয়ার আগেই সিরিয়াল নিশ্চিত করা উত্তম।",
      answerEn:
        "Patients can book doctor serials by calling the respective diagnostic chambers along SSK Road or Shahid Shahidullah Kaiser Road a day prior, or via Health Club directory assistance before commencing highway travel.",
    },
    {
      questionBn: "মহাসড়কে সড়ক দুর্ঘটনা বা হার্ট অ্যাটাকে চৌদ্দগ্রাম থেকে তাৎক্ষণিক অ্যাম্বুলেন্স কীভাবে পাওয়া যাবে?",
      questionEn: "How to get an emergency ambulance from Chauddagram during highway accidents or heart attacks?",
      answerBn:
        "চৌদ্দগ্রাম উপজেলা স্বাস্থ্য কমপ্লেক্সের কন্ট্রোল রুম (০১৭৩০-৩২৪৭০০) কিংবা ফেনী সেন্ট্রাল অ্যাম্বুলেন্স সার্ভিসে (০১৮১৯-৬১২৩৪৫) সরাসরি কল করে তাৎক্ষণিক অক্সিজেন ও প্যারামেডিকযুক্ত জরুরি অ্যাম্বুলেন্স বুক করা যায়। এছাড়া মহাসড়কে হাইওয়ে পুলিশের (০১৩২০-১৮২৯৯৫) সহায়তা নেওয়া যায়।",
      answerEn:
        "Patients can call the Chauddagram Health Complex control room (01730-324700) or Feni Central Ambulance Service (01819-612345) for immediate 24/7 oxygen-supported ambulance dispatch.",
    },
  ],
  relatedSlugs: [
    "feni-sadar-hospital-guide",
    "best-10-hospitals-in-feni",
    "best-doctors-in-feni",
    "feni-trauma-center-emergency-highway-accident-guide",
    "feni-ambulance-and-oxygen-service-guide",
    "feni-ct-scan-and-mri-test-price-guide",
  ],
};

