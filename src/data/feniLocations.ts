export interface FeniUpazila {
  id: string;
  nameBn: string;
  nameEn: string;
}

export interface UpazilaLocalHealthProfile {
  govtFacilityNameBn: string;
  govtFacilityDetailsBn: string;
  opdHoursBn: string;
  emergencyPriorityBn: string;
  distanceRouteBn: string;
  travelTimeBn: string;
  referralTriggerBn: string;
  ambulanceGuideBn: string;
  relatedGuideSlug: string;
  relatedGuideTitleBn: string;
}

export interface UpazilaSeoConfig {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  heroHeadlineBn: string;
  metaTitleBn: string;
  metaDescriptionBn: string;
  keywords: string[];
  localHealthProfile: UpazilaLocalHealthProfile;
}

export const FENI_UPAZILAS: readonly FeniUpazila[] = [
  { id: "all", nameBn: "সকল এলাকা", nameEn: "All Areas" },
  { id: "feni-sadar", nameBn: "ফেনী সদর", nameEn: "Feni Sadar" },
  { id: "chhagalnaiya", nameBn: "ছাগলনাইয়া", nameEn: "Chhagalnaiya" },
  { id: "daganbhuiyan", nameBn: "দাগনভূঞা", nameEn: "Daganbhuiyan" },
  { id: "sonagazi", nameBn: "সোনাগাজী", nameEn: "Sonagazi" },
  { id: "parshuram", nameBn: "পরশুরাম", nameEn: "Parshuram" },
  { id: "fulgazi", nameBn: "ফুলগাজী", nameEn: "Fulgazi" },
] as const;

export const VALID_UPAZILA_IDS = [
  "feni-sadar",
  "chhagalnaiya",
  "daganbhuiyan",
  "sonagazi",
  "parshuram",
  "fulgazi",
] as const;

export const UPAZILA_SEO_CONFIG: Record<string, UpazilaSeoConfig> = {
  "feni-sadar": {
    id: "feni-sadar",
    slug: "feni-sadar",
    nameBn: "ফেনী সদর",
    nameEn: "Feni Sadar",
    heroHeadlineBn: "ফেনী সদর ডাক্তার তালিকা (Feni Sadar Doctor List)",
    metaTitleBn: "ফেনী সদর ডাক্তার তালিকা ২০২৬ | Feni Sadar Doctor List",
    metaDescriptionBn: "ফেনী সদর ডাক্তার তালিকা (Feni Sadar Doctor List): ট্রাঙ্ক রোড ও এসএসকে রোডের বিশেষজ্ঞ ডাক্তারদের চেম্বার শিডিউল ও সরাসরি সিরিয়াল হটলাইন নম্বর।",
    keywords: [
      "ফেনী সদর ডাক্তার তালিকা",
      "feni sadar doctor list",
      "feni doctor appointment",
      "ফেনী সদর ডায়াগনস্টিক টেস্টের খরচ",
      "ফেনীতে সেরা মেডিসিন বিশেষজ্ঞ",
      "ফেনী হাসপাতাল সিরিয়াল",
      "Feni specialist doctor",
      "doctor chamber in Feni Sadar",
    ],
    localHealthProfile: {
      govtFacilityNameBn: "২৫০ শয্যা বিশিষ্ট জেনারেল হাসপাতাল, ফেনী (সদর হাসপাতাল)",
      govtFacilityDetailsBn: "ফেনী জেলার প্রধান সরকারি রেফারেল হাসপাতাল (হটলাইন: 0331-74011)। এখানে ২৪ ঘণ্টা জরুরি বিভাগ, মেডিসিন-সার্জারি-গাইনি-শিশু ওয়ার্ড, সিসিইউ এবং সরকারি খরচে মৌলিক পরীক্ষা ও ওষুধ সেবা দেওয়া হয়।",
      opdHoursBn: "শনি–বৃহঃ সকাল ৮:৩০ – দুপুর ২:৩০ (সরকারি টিকিট ৩–১০ টাকা); জরুরি বিভাগ ২৪/৭ খোলা।",
      emergencyPriorityBn: "বুক ব্যথা, স্ট্রোক, পলিট্রমা, জটিল প্রসব ও হাই-রিস্ক নবজাতকের তাৎক্ষণিক জরুরি ব্যবস্থাপনা।",
      distanceRouteBn: "ট্রাঙ্ক রোড, এসএসকে রোড, হাসপাতাল মোড় ও শহীদ শহীদুল্লা কায়সার সড়ক (ফেনী শহরের মূল স্বাস্থ্য হাব)।",
      travelTimeBn: "শহরের ভেতরে ৫–১৫ মিনিট; মহিপাল ঢাকা-চট্টগ্রাম হাইওয়ে পয়েন্ট থেকে ১০ মিনিট।",
      referralTriggerBn: "উপজেলা স্বাস্থ্য কমপ্লেক্সগুলো থেকে সিসিইউ, সিটি স্ক্যান, এমআরআই ও মেজর সার্জারির রোগী সরাসরি ফেনী সদরে রেফার করা হয়।",
      ambulanceGuideBn: "জাতীয় জরুরি সেবা ৯৯৯ অথবা ফেনী সদর হাসপাতালের জরুরি বিভাগ ও হেলথ ক্লাবের ২৪/৭ এসি/আইসিইউ অ্যাম্বুলেন্স ডিরেক্টরি ব্যবহার করুন।",
      relatedGuideSlug: "feni-sadar-hospital-guide",
      relatedGuideTitleBn: "ফেনী ২৫০ শয্যা সদর হাসপাতাল সেবা ও টিকেট গাইড",
    },
  },
  chhagalnaiya: {
    id: "chhagalnaiya",
    slug: "chhagalnaiya",
    nameBn: "ছাগলনাইয়া",
    nameEn: "Chhagalnaiya",
    heroHeadlineBn: "ছাগলনাইয়ার রোগীদের জন্য ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা",
    metaTitleBn: "ছাগলনাইয়া ডাক্তার তালিকা ২০২৬ | Chhagalnaiya Doctor List",
    metaDescriptionBn: "ছাগলনাইয়া ডাক্তার তালিকা (Chhagalnaiya Doctor List, Feni): ছাগলনাইয়া স্বাস্থ্য কমপ্লেক্স তথ্য, অ্যাম্বুলেন্স ও নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা।",
    keywords: [
      "ছাগলনাইয়ার রোগীদের জন্য ফেনীর ডাক্তার",
      "ছাগলনাইয়া ডাক্তার তালিকা",
      "chhagalnaiya doctor list",
      "ফেনী ডাক্তারের চেম্বার",
      "ছাগলনাইয়া ডাক্তার সিরিয়াল",
      "specialist doctor near Chhagalnaiya",
      "ফেনী সদর রেফারেল হাসপাতাল",
    ],
    localHealthProfile: {
      govtFacilityNameBn: "ছাগলনাইয়া উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      govtFacilityDetailsBn: "ছাগলনাইয়া থানা ও পৌর এলাকায় অবস্থিত ৫০ শয্যা সরকারি হাসপাতাল। এখানে স্বল্প মূল্যে বহির্বিভাগ পরামর্শ, ২৪ ঘণ্টা জরুরি ট্রমা ফার্স্ট এইড, নরমাল ডেলিভারি, এনসিডি কর্নার ও সরকারি টিকাদান সেবা পাওয়া যায়।",
      opdHoursBn: "শনি–বৃহঃ সকাল ৮:৩০ – দুপুর ২:৩০ (৩–১০ টাকা সরকারি টিকিট); জরুরি বিভাগ ও ডেলিভারি ২৪/৭।",
      emergencyPriorityBn: "হাইওয়ে সড়ক দুর্ঘটনায় প্রাথমিক স্থিতিশীলতা (Stabilization), বিষক্রিয়া, সাপের কামড়ে অ্যান্টিভেনম (ASV) ও স্বাভাবিক প্রসব।",
      distanceRouteBn: "ছাগলনাইয়া পৌরসভা → ছাগলনাইয়া-ফেনী সড়ক (রানীহাট ও বারাহিপুর) → ফেনী ট্রাঙ্ক রোড ও হাসপাতাল মোড় (~১৬ কিমি)।",
      travelTimeBn: "অ্যাম্বুলেন্স বা প্রাইভেট কারে ২০–২৫ মিনিট; লোকাল বাস বা সিএনজিতে ৩০–৩৫ মিনিট।",
      referralTriggerBn: "সিটি স্ক্যান, ১.৫ টেসলা এমআরআই, কার্ডিয়াক ইকো/ইটিটি, ল্যাপারোস্কোপিক সার্জারি বা এনআইসিইউ প্রয়োজন হলে দ্রুত ফেনী সদরে রেফার করুন।",
      ambulanceGuideBn: "জরুরি অ্যাম্বুলেন্সের জন্য জাতীয় জরুরি সেবা ৯৯৯-এ কল করুন, ছাগলনাইয়া স্বাস্থ্য কমপ্লেক্সের ইমার্জেন্সি ডেস্কে যোগাযোগ করুন অথবা হেলথ ক্লাবের জেলা অ্যাম্বুলেন্স তালিকা দেখুন।",
      relatedGuideSlug: "chhagalnaiya-patient-guide",
      relatedGuideTitleBn: "ছাগলনাইয়ার রোগীদের স্বাস্থ্যসেবা ও ফেনী সদর রেফারেল গাইড",
    },
  },
  daganbhuiyan: {
    id: "daganbhuiyan",
    slug: "daganbhuiyan",
    nameBn: "দাগনভূঞা",
    nameEn: "Daganbhuiyan",
    heroHeadlineBn: "দাগনভূঞার রোগীদের জন্য ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা",
    metaTitleBn: "দাগনভূঞা ডাক্তার তালিকা ২০২৬ | Daganbhuiyan Doctor List",
    metaDescriptionBn: "দাগনভূঞা ডাক্তার তালিকা (Daganbhuiyan Doctor List, Feni): দাগনভূঞা স্বাস্থ্য কমপ্লেক্স তথ্য, যাতায়াত ও নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞ গাইড।",
    keywords: [
      "দাগনভূঞার রোগীদের জন্য ফেনীর বিশেষজ্ঞ ডাক্তার তালিকা",
      "দাগনভূঞা ডাক্তার তালিকা",
      "daganbhuiyan doctor list",
      "দাগনভূঞা ডাক্তার সিরিয়াল",
      "ফেনী সদর বিশেষজ্ঞ ডাক্তার",
      "দাগনভূঞা হাসপাতাল সিরিয়াল",
      "Feni specialist appointment Daganbhuiyan",
    ],
    localHealthProfile: {
      govtFacilityNameBn: "দাগনভূঞা উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      govtFacilityDetailsBn: "ফেনী-নোয়াখালী আঞ্চলিক মহাসড়কের পাশে দাগনভূঞায় অবস্থিত ৫০ শয্যার প্রধান সরকারি চিকিৎসা কেন্দ্র। প্রাথমিক মেডিসিন, মা ও শিশু স্বাস্থ্য, নরমাল ডেলিভারি এবং জরুরি আঘাত ব্যবস্থাপনা এখানে পাওয়া যায়।",
      opdHoursBn: "শনি–বৃহঃ সকাল ৮:৩০ – দুপুর ২:৩০ (৩–১০ টাকা সরকারি টিকিট); জরুরি ও প্রসব ইউনিট ২৪/৭।",
      emergencyPriorityBn: "আঞ্চলিক মহাসড়কের দুর্ঘটনা ও ফ্র্যাকচারের প্রাথমিক চিকিৎসা, উচ্চ রক্তচাপ-ডায়াবেটিস নিয়ন্ত্রণ ও জরুরি নরমাল ডেলিভারি।",
      distanceRouteBn: "দাগনভূঞা জিরো পয়েন্ট → ফেনী-নোয়াখালী আঞ্চলিক মহাসড়ক (সিলোনিয়া-তেমুহনী) → মহিপাল ও এসএসকে রোড, ফেনী (~১৫ কিমি)।",
      travelTimeBn: "অ্যাম্বুলেন্স বা প্রাইভেট কারে ১৫–২০ মিনিট; লোকাল বাসে ২৫–৩০ মিনিট (সবচেয়ে দ্রুত করিডোর)।",
      referralTriggerBn: "স্ট্রোক, হার্ট অ্যাটাক (ECG/Troponin/Echo), জটিল অর্থোপেডিক সার্জারি ও হাই-রিস্ক সিজারিয়ান বা ডায়ালাইসিসের জন্য মহিপাল হয়ে ফেনী সদরে আসুন।",
      ambulanceGuideBn: "সিলোনিয়া-মহিপাল মহাসড়কে দ্রুত রোগী স্থানান্তরের জন্য ৯৯৯, স্বাস্থ্য কমপ্লেক্স অ্যাম্বুলেন্স বা মহিপাল-ভিত্তিক ২৪/৭ এসি অ্যাম্বুলেন্স ব্যবহার করুন।",
      relatedGuideSlug: "daganbhuiyan-patient-guide",
      relatedGuideTitleBn: "দাগনভূঞার রোগীদের স্বাস্থ্যসেবা ও ফেনী সদর রেফারেল গাইড",
    },
  },
  sonagazi: {
    id: "sonagazi",
    slug: "sonagazi",
    nameBn: "সোনাগাজী",
    nameEn: "Sonagazi",
    heroHeadlineBn: "সোনাগাজীর রোগীদের জন্য ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা",
    metaTitleBn: "সোনাগাজী ডাক্তার তালিকা ২০২৬ | Sonagazi Doctor List Feni",
    metaDescriptionBn: "সোনাগাজী ডাক্তার তালিকা (Sonagazi Doctor List, Feni): সোনাগাজী স্বাস্থ্য কমপ্লেক্স, অ্যাম্বুলেন্স রুট ও নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা।",
    keywords: [
      "সোনাগাজীর রোগীদের জন্য ফেনীর ডাক্তার",
      "সোনাগাজী ডাক্তার তালিকা",
      "sonagazi doctor list",
      "সোনাগাজী ডাক্তার সিরিয়াল",
      "ফেনী সদর রোগী দেখার সময়",
      "সোনাগাজী চেম্বার",
      "feni specialist doctor Sonagazi",
    ],
    localHealthProfile: {
      govtFacilityNameBn: "সোনাগাজী উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      govtFacilityDetailsBn: "উপকূলীয় সোনাগাজী উপজেলার মানুষের প্রথম সারির সরকারি চিকিৎসাকেন্দ্র। এখানে জরুরি বিভাগে সাপের কামড়ের পলিভ্যালেন্ট অ্যান্টিভেনম (ASV), পানিতে ডোবা রোগীর রিসাসিটেশন ও ২৪/৭ নরমাল ডেলিভারি সেবা দেওয়া হয়।",
      opdHoursBn: "শনি–বৃহঃ সকাল ৮:৩০ – দুপুর ২:৩০ (৩–১০ টাকা সরকারি টিকিট); জরুরি বিভাগ ২৪/৭ চালু।",
      emergencyPriorityBn: "সাপের কামড়ে বিনামূল্যে অ্যান্টিভেনম (ASV), উপকূলীয় জলাবদ্ধতায় সংক্রমণ, হাই-রিস্ক প্রসব ও প্রাথমিক ট্রমা ব্যবস্থাপনা।",
      distanceRouteBn: "সোনাগাজী জিরো পয়েন্ট → সোনাগাজী-ফেনী আঞ্চলিক সড়ক (কাজিরহাট-তাকিয়া বাজার) → ফেনী সদর (~২০ কিমি)।",
      travelTimeBn: "অ্যাম্বুলেন্স বা ব্যক্তিগত গাড়িতে ২৫–৩৫ মিনিট; লোকাল বাস বা সিএনজিতে ৪০–৪৫ মিনিট।",
      referralTriggerBn: "৪ডি অ্যানোমালি স্ক্যান, সিটি স্ক্যান, অক্সিজেন-ভেন্টিলেটর বা বিশেষজ্ঞ কার্ডিওলজি ও নিউরোলজি কনসালটেশনের জন্য ফেনী সদরে রেফার করা হয়।",
      ambulanceGuideBn: "উপকূলীয় ও দূরবর্তী ইউনিয়ন থেকে ফেনী সদরে রোগী আনার জন্য ৯৯৯, স্বাস্থ্য কমপ্লেক্স ইমার্জেন্সি বা হেলথ ক্লাব জেলা অ্যাম্বুলেন্স হাবের সহায়তা নিন।",
      relatedGuideSlug: "sonagazi-patient-guide",
      relatedGuideTitleBn: "সোনাগাজীর রোগীদের স্বাস্থ্যসেবা ও ফেনী সদর রেফারেল গাইড",
    },
  },
  parshuram: {
    id: "parshuram",
    slug: "parshuram",
    nameBn: "পরশুরাম",
    nameEn: "Parshuram",
    heroHeadlineBn: "পরশুরামের রোগীদের জন্য ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা",
    metaTitleBn: "পরশুরাম ডাক্তার তালিকা ২০২৬ | Parshuram Doctor List Feni",
    metaDescriptionBn: "পরশুরাম ডাক্তার তালিকা (Parshuram Doctor List, Feni): পরশুরাম স্বাস্থ্য কমপ্লেক্স তথ্য, অ্যাম্বুলেন্স ও নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা।",
    keywords: [
      "পরশুরামের রোগীদের জন্য ফেনীর ডাক্তার",
      "পরশুরাম ডাক্তার তালিকা",
      "parshuram doctor list",
      "পরশুরাম ডাক্তার সিরিয়াল",
      "ফেনী সদর ডাক্তারের সিরিয়াল",
      "Parshuram specialist doctor",
      "ফেনী হাসপাতাল রেফারেল",
    ],
    localHealthProfile: {
      govtFacilityNameBn: "পরশুরাম উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      govtFacilityDetailsBn: "ফেনীর উত্তর সীমান্তবর্তী পরশুরাম ও বিলোনিয়া অঞ্চলের প্রধান সরকারি হাসপাতাল। পাহাড়ি ঢল ও বন্যাপ্রবণ এলাকা হওয়ায় এখানে সরকারি অ্যান্টিভেনম (ASV), ডায়রিয়া-পানিবাহিত রোগের চিকিৎসা ও ২৪/৭ জরুরি বিভাগ সক্রিয় থাকে।",
      opdHoursBn: "শনি–বৃহঃ সকাল ৮:৩০ – দুপুর ২:৩০ (৩–১০ টাকা সরকারি টিকিট); জরুরি ও প্রসব সেবা ২৪/৭।",
      emergencyPriorityBn: "সাপের কামড়ে অ্যান্টিভেনম (ASV), পানিবাহিত রোগ ও ডিহাইড্রেশন, জরুরি অক্সিজেন এবং স্বাভাবিক প্রসব ব্যবস্থাপনা।",
      distanceRouteBn: "পরশুরাম পৌরসভা → ফুলগাজী বাজার → ফেনী-পরশুরাম আঞ্চলিক সড়ক → ট্রাঙ্ক রোড, ফেনী (~২৪ কিমি)।",
      travelTimeBn: "অ্যাম্বুলেন্স বা প্রাইভেট কারে ৩৫–৫০ মিনিট; লোকাল বাস বা সিএনজিতে ৫৫–৬৫ মিনিট।",
      referralTriggerBn: "দূরত্ব বেশি হওয়ায় জটিল গাইনি অপারেশন, এনআইসিইউ, ব্রেন স্ট্রোক, সিটি স্ক্যান বা বিশেষজ্ঞ সার্জারির ক্ষেত্রে ফোনে সিরিয়াল নিয়ে সরাসরি ফেনী সদরে আসুন।",
      ambulanceGuideBn: "বিলোনিয়া ও পরশুরাম থেকে দ্রুত ফেনী সদরে পৌঁছাতে জাতীয় জরুরি সেবা ৯৯৯ অথবা ফেনী সদর থেকে আগত এসি/আইসিইউ অ্যাম্বুলেন্স আগেভাগে বুক করুন।",
      relatedGuideSlug: "parshuram-fulgazi-healthcare-guide",
      relatedGuideTitleBn: "পরশুরাম ও ফুলগাজী উপজেলা স্বাস্থ্যসেবা ও রেফারেল গাইড",
    },
  },
  fulgazi: {
    id: "fulgazi",
    slug: "fulgazi",
    nameBn: "ফুলগাজী",
    nameEn: "Fulgazi",
    heroHeadlineBn: "ফুলগাজীর রোগীদের জন্য ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা",
    metaTitleBn: "ফুলগাজী ডাক্তার তালিকা ২০২৬ | Fulgazi Doctor List Feni",
    metaDescriptionBn: "ফুলগাজী ডাক্তার তালিকা (Fulgazi Doctor List, Feni): ফুলগাজী স্বাস্থ্য কমপ্লেক্স, যাতায়াত রুট, অ্যাম্বুলেন্স ও ফেনী সদর রেফারেল বিশেষজ্ঞ তালিকা।",
    keywords: [
      "ফুলগাজীর রোগীদের জন্য ফেনীর ডাক্তার",
      "ফুলগাজী ডাক্তার তালিকা",
      "fulgazi doctor list",
      "ফুলগাজী ডাক্তার সিরিয়াল",
      "ফেনী সদর চেম্বার",
      "specialist doctor in Fulgazi",
      "ফেনী ডায়াগনস্টিক রেফারেল",
    ],
    localHealthProfile: {
      govtFacilityNameBn: "ফুলগাজী উপজেলা স্বাস্থ্য কমপ্লেক্স (৫০ শয্যা সরকারি হাসপাতাল)",
      govtFacilityDetailsBn: "ফেনী-পরশুরাম আঞ্চলিক সড়কের পাশে অবস্থিত মধ্য-উত্তর ফেনীর ৫০ শয্যা বিশিষ্ট সরকারি স্বাস্থ্যকেন্দ্র। বহির্বিভাগে স্বল্প মূল্যের পরামর্শ, ২৪/৭ ইমার্জেন্সি ট্রমা কেয়ার, নরমাল ডেলিভারি ও সরকারি অ্যান্টিভেনম (ASV) সেবা রয়েছে।",
      opdHoursBn: "শনি–বৃহঃ সকাল ৮:৩০ – দুপুর ২:৩০ (৩–১০ টাকা সরকারি টিকিট); জরুরি বিভাগ ২৪/৭।",
      emergencyPriorityBn: "মুহুরী অববাহিকার সাপের কামড়ে অ্যান্টিভেনম (ASV), শিশু নিউমোনিয়া প্রাথমিক সাপোর্ট ও জরুরি আঘাত ব্যবস্থাপনা।",
      distanceRouteBn: "ফুলগাজী বাজার → ফেনী-পরশুরাম আঞ্চলিক সড়ক (মুন্সিরহাট) → ফেনী সদর (~১৫ কিমি)।",
      travelTimeBn: "অ্যাম্বুলেন্স বা প্রাইভেট কারে ২০–৩০ মিনিট; লোকাল বাস বা সিএনজিতে প্রায় ৩৫ মিনিট।",
      referralTriggerBn: "উন্নত প্যাথলজি, কালার ডপলার আল্ট্রাসনোগ্রাম, এক্স-রে/সিটি স্ক্যান ও সিনিয়র কনসালটেন্ট দেখানোর জন্য মাত্র ২০–৩০ মিনিটের দূরত্বে ফেনী সদরে রেফার করুন।",
      ambulanceGuideBn: "সর্প দংশন, শ্বাসকষ্ট বা প্রসূতি জটিলতায় কালক্ষেপণ না করে ৯৯৯ বা স্বাস্থ্য কমপ্লেক্স ইমার্জেন্সি ডেস্ক এবং হেলথ ক্লাব জেলা অ্যাম্বুলেন্স ব্যবহার করুন।",
      relatedGuideSlug: "parshuram-fulgazi-healthcare-guide",
      relatedGuideTitleBn: "পরশুরাম ও ফুলগাজী উপজেলা স্বাস্থ্যসেবা ও রেফারেল গাইড",
    },
  },
};

export type UpazilaId = (typeof VALID_UPAZILA_IDS)[number];

export function getUpazilaLabel(upazilaId?: string | null): string {
  if (!upazilaId) {
    return "ফেনী সদর";
  }
  const match = FENI_UPAZILAS.find((u) => u.id === upazilaId);
  return match ? match.nameBn : "ফেনী সদর";
}

export function getUpazilaSeoConfig(upazilaId?: string | null): UpazilaSeoConfig | null {
  if (!upazilaId) return UPAZILA_SEO_CONFIG["feni-sadar"] || null;
  return UPAZILA_SEO_CONFIG[upazilaId] || null;
}

export function getAllUpazilaSlugs(): string[] {
  return FENI_UPAZILAS.filter((entry) => entry.id !== "all").map((entry) => entry.id);
}

/**
 * Detects upazila key from address/chamber text as a smart fallback
 */
export function detectUpazilaFromText(text?: string | null): UpazilaId {
  if (!text) return "feni-sadar";
  const lower = text.toLowerCase();

  if (
    lower.includes("দাগনভূঞা") ||
    lower.includes("দাগনভুঁইয়া") ||
    lower.includes("দাগনভূঁইয়া") ||
    lower.includes("daganbhuiyan") ||
    lower.includes("daganbhuiya")
  ) {
    return "daganbhuiyan";
  }

  if (
    lower.includes("ছাগলনাইয়া") ||
    lower.includes("ছাগলনাইয়া") ||
    lower.includes("chhagalnaiya") ||
    lower.includes("chagalnaiya")
  ) {
    return "chhagalnaiya";
  }

  if (
    lower.includes("সোনাগাজী") ||
    lower.includes("sonagazi")
  ) {
    return "sonagazi";
  }

  if (
    lower.includes("পরশুরাম") ||
    lower.includes("parshuram") ||
    lower.includes("parashuram")
  ) {
    return "parshuram";
  }

  if (
    lower.includes("ফুলগাজী") ||
    lower.includes("fulgazi") ||
    lower.includes("phulgazi")
  ) {
    return "fulgazi";
  }

  return "feni-sadar";
}
