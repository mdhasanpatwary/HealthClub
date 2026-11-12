import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const GERD_ULCER_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "gastroenterology",
    departmentNameBn: "গ্যাস্ট্রোএন্টারোলজি ও লিভার বিশেষজ্ঞ (Gastro & Hepatology)",
    departmentNameEn: "Gastroenterologists & Hepatologists",
    iconName: "Stethoscope",
    descriptionBn:
      "ক্রনিক এসিডিটি, জিইআরডি (GERD), পেপটিক আলসার, হেলিকোব্যাক্টার পাইলোরি ইনফেকশন ও এইচডি ভিডিও এন্ডোস্কপিতে অভিজ্ঞ বিএমডিসি নিবন্ধিত বিশেষজ্ঞ চিকিৎসকবৃন্দ।",
    doctors: [
      {
        id: "doc_feni_asim_saha",
        nameBn: "সহযোগী অধ্যাপক ডাঃ অসীম কুমার সাহা",
        nameEn: "Assoc. Prof. Dr. Asim Kumar Saha",
        specialtyBn: "মেডিসিন ও গ্যাস্ট্রোলিভার বিশেষজ্ঞ",
        specialtyEn: "Medicine & Gastroenterology Specialist",
        department: "gastroenterology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (মেডিসিন), ট্রেনিং ফেলো ইন গ্যাস্ট্রোএন্টারোলজি (চায়না ও থাইল্যান্ড), BMDC Reg: A-30540",
        designationBn: "সহযোগী অধ্যাপক (মেডিসিন বিভাগ), কুমিল্লা মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "ফেনী ম্যাক্স ডায়াগনস্টিক সেন্টার",
        chamberAddressBn: "জাহিরিয়া টাওয়ার, বড় মসজিদের উত্তর পাশে, ট্রাঙ্ক রোড, ফেনী সদর",
        visitingDaysBn: "প্রতি শুক্রবার",
        visitingHoursBn: "বিকাল ৩:০০ - সন্ধ্যা ৬:০০",
        serialPhone: "01849933222",
        consultationFeeBn: "৳৮০০",
        consultantProfileUrl: "/consultants/assoc-prof-dr-asim-kumar-saha",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও গ্যাস্ট্রো বিশেষজ্ঞ",
        partnerStatus: true,
      },
      {
        id: "doc_feni_jaber_abedin",
        nameBn: "ডাঃ মোঃ জাবের আবেদীন",
        nameEn: "Dr. Md. Jaber Abedin",
        specialtyBn: "মেডিসিন, গ্যাস্ট্রো ও লিভার রোগ বিশেষজ্ঞ",
        specialtyEn: "Medicine & Gastroenterology Specialist",
        department: "gastroenterology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (মেডিসিন), সিসিডি (বারডেম), BMDC Reg: A-49812",
        designationBn: "কনসালটেন্ট (মেডিসিন), ফেনী ডায়াবেটিক ও জেনারেল হাসপাতাল",
        chamberNameBn: "ইউনাইটেড মেডিকেল সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের বিপরীতে, এস.এস.কে রোড, ফেনী সদর",
        visitingDaysBn: "প্রতিদিন (শুক্রবার ব্যতীত)",
        visitingHoursBn: "সন্ধ্যা ৬:০০ - রাত ৯:০০",
        serialPhone: "01824917777",
        consultationFeeBn: "৳৭০০",
        consultantProfileUrl: "/consultants/dr-md-jaber-abedin",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও মেডিসিন কনসালটেন্ট",
        partnerStatus: true,
      },
    ],
  },
];

export const GERD_ACIDITY_GASTRIC_ULCER_RELIEF_GUIDE: BlogPost = {
  slug: "gerd-acidity-gastric-ulcer-permanent-relief-guide",
  titleBn:
    "ক্রনিক এসিডিটি, বুকজ্বালা ও গ্যাস্ট্রিক আলসারের স্থায়ী সমাধান ২০২৬ | GERD & Gastric Ulcer Relief in Bangladesh [লক্ষণ, বর্জনীয় খাবার ও ওষুধ]",
  titleEn:
    "GERD, Severe Acidity & Gastric Ulcer Permanent Relief Guide in Bangladesh 2026",
  excerptBn:
    "ক্রনিক এসিডিটি ও বুকজ্বালা (GERD in Bangladesh), গ্যাস্ট্রিক আলসারের স্থায়ী প্রতিকার। এন্ডোস্কপিতে ১০-৩০% মেম্বার ডিসকাউন্ট: ০১৮৮৬৭৬৩৮৪৯।",
  excerptEn:
    "Clinical guide to chronic acidity, severe heartburn, GERD, and gastric ulcers in Bangladesh: H. pylori eradication, PPI side effects, endoscopy, and 10-30% member discounts.",
  category: "medicine-guide",
  categoryNameBn: "মেডিসিন ও ইন্টারনাল কেয়ার গাইড",
  categoryNameEn: "Medicine & Internal Care",
  publishedDate: "2026-11-09",
  modifiedDate: "2026-11-09",
  readTimeBn: "১১ মিনিট পাঠ",
  readTimeEn: "11 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "ক্লিনিক্যাল গ্যাস্ট্রোএন্টারোলজি ও ইন্টারনাল মেডিসিন ডেস্ক",
    roleEn: "Clinical Gastroenterology & Internal Medicine Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৯ নভেম্বর, ২০২৬",
  },
  coverImage:
    "/images/blog/gerd-acidity-gastric-ulcer-permanent-relief-guide.webp",
  coverImageAlt:
    "GERD Acidity Heartburn and Gastric Ulcer Permanent Relief Guide Bangladesh 2026",
  tags: [
    "গ্যাস্ট্রিকের স্থায়ী চিকিৎসা",
    "ক্রনিক এসিডিটি দূর করার উপায়",
    "গ্যাস্ট্রিক আলসারের লক্ষণ",
    "বুকজ্বালা দূর করার ঘরোয়া উপায়",
    "GERD treatment in Bangladesh",
    "acid reflux permanent cure",
    "peptic ulcer symptoms bangla",
    "omeprazole side effects bangla",
    "Health Club Gastro Care",
  ],
  metaKeywords: [
    "গ্যাস্ট্রিকের স্থায়ী চিকিৎসা",
    "ক্রনিক এসিডিটি দূর করার উপায়",
    "গ্যাস্ট্রিক আলসারের লক্ষণ",
    "বুকজ্বালা ও টক ঢেঁকুর প্রতিকার",
    "অতিরিক্ত অ্যান্টাসিড সেবনের ক্ষতি",
    "হেলিকোব্যাক্টার পাইলোরি চিকিৎসা",
    "GERD treatment in Bangladesh",
    "acid reflux permanent cure",
    "endoscopy test cost bangladesh",
    "gastric ulcer diet chart bangla",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "ক্রনিক এসিডিটি ও জিইআরডি (GERD): পাকস্থলীর অ্যাসিড খাদ্যনালীতে উঠে এসে বুকে জ্বালাপোড়া ও গলার কাছে টক তরল অনুভূতি সৃষ্টি করে, যা সাধারণ অ্যান্টাসিডে সাময়িক কমলেও স্থায়ী নিরাময় হয় না।",
    "পেপটিক আলসার বনাম গ্যাস্ট্রিক ইরোশন: খালি পেটে পেটে জ্বালাপোড়া ও খাবার খেলে আরাম লাগা ডিওডেনাল আলসারের লক্ষণ, আর খাবার গ্রহণের পর তীব্র যন্ত্রণা গ্যাস্ট্রিক আলসারের প্রধান বৈশিষ্ট্য।",
    "অতিরিক্ত পিপিআই সেবনের মারাত্মক বিপদ: বছরের পর বছর ওমিপ্রাজল বা ইসোমিপ্রাজল খেলে পাকস্থলীর স্বাভাবিক অ্যাসিড কমে গিয়ে ভিটামিন বি১২ ও ক্যালসিয়ামের মারাত্মক ঘাটতি এবং কিডনির ক্ষতি হতে পারে।",
    "এইচ পাইলোরি ব্যাকটেরিয়ার ভূমিকা: বাংলাদেশে ক্রনিক গ্যাস্ট্রিক আলসারের ৮০% প্রধান কারণ হেলিকোব্যাক্টার পাইলোরি সংক্রমণ, যা সঠিক অ্যান্টিবায়োটিক কোর্স ছাড়া নির্মূল হয় না।",
    "হেলথ ক্লাব সদস্য সুবিধা: ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে এইচডি ভিডিও এন্ডোস্কপি ও এইচ পাইলোরি পরীক্ষায় সরাসরি ১০-৩০% মেম্বার ছাড় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "ক্রনিক এসিডিটি ও বুকজ্বালা (GERD) থেকে স্থায়ী নিরাময় পেতে বছরের পর বছর ওমিপ্রাজল বা পিপিআই সেবনের অভ্যাস ত্যাগ করে মূল কারণ শনাক্ত করা জরুরি। এর প্রধান কারণ হেলিকোব্যাক্টার পাইলোরি (H. Pylori) ব্যাকটেরিয়াল ইনফেকশন, খাদ্যাভ্যাসের অনিয়ম ও লোয়ার ইসোফেজিয়াল স্ফিংটারের শিথিলতা। রোগ নির্ণয়ে ভিডিও এন্ডোস্কপি এবং চিকিৎসকের তত্ত্বাবধানে সুনির্দিষ্ট থেরাপি অপরিহার্য। হেলথ ক্লাবের মাধ্যমে বিশেষজ্ঞ গ্যাস্ট্রোএন্টারোলজিস্ট রেফারেল এবং ফেনী সদরের পার্টনার ল্যাবে এন্ডোস্কপি ও গ্যাস্ট্রিক পরীক্ষায় ১০-৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Permanent relief from chronic acidity and GERD requires identifying underlying causes such as H. pylori infection and lower esophageal sphincter dysfunction rather than indefinite PPI reliance. Timely Upper GI Endoscopy provides definitive mucosal staging. Health Club members receive specialist gastroenterologist referrals and 10-30% discounts on video endoscopy and diagnostic tests at verified partner centers (Hotline: 01886-763849).",
    quickTakeawaysBn: [
      "মূল কারণ: দীর্ঘমেয়াদী অ্যাসিড রিফ্লাক্স, পেপটিক আলসার ও হেলিকোব্যাক্টার পাইলোরি ব্যাকটেরিয়া ইনফেকশন।",
      "পিপিআই সতর্কতা: চিকিৎসকের পরামর্শ ছাড়া একটানা ওমিপ্রাজল খেলে ক্যালসিয়াম ও ভিটামিন বি১২ ঘাটতি তৈরি হয়।",
      "এন্ডোস্কপির গুরুত্ব: খাদ্য গিলতে কষ্ট, রক্তবমি, কালো পায়খানা বা রক্তশূন্যতা দেখা দিলে অবিলম্বে এন্ডোস্কপি আবশ্যক।",
      "মেম্বার ছাড়: ফেনী সদরের পার্টনার সেন্টারে ভিডিও এন্ডোস্কপি ও ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড় (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ভিডিও আপার জিআই এন্ডোস্কপি (Upper GI Video Endoscopy)",
        serviceNameEn: "Upper GI Video Endoscopy (Routine)",
        regularPriceRangeBn: "৳২,৫০০ - ৳৩,৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ব্যথাহীন স্লিপ এন্ডোস্কপি (Painless Endoscopy with IV Sedation)",
        serviceNameEn: "Painless Video Endoscopy with Sedation",
        regularPriceRangeBn: "৳৪,০০০ - ৳৫,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "এইচ পাইলোরি র‍্যাপিড ইউরিয়েজ টেস্ট (H. Pylori RUT)",
        serviceNameEn: "H. Pylori Rapid Urease Test (RUT)",
        regularPriceRangeBn: "৳৬০০ - ৳১,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "এন্ডোস্কপিক বায়োপসি হিস্টোপ্যাথলজি (Biopsy Histopathology)",
        serviceNameEn: "Endoscopic Biopsy Histopathology",
        regularPriceRangeBn: "৳১,২০০ - ৳২,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "পেটের সম্পূর্ণ আল্ট্রাসনোগ্রাফি (Whole Abdomen USG)",
        serviceNameEn: "Whole Abdomen 4D Ultrasonography",
        regularPriceRangeBn: "৳১,২০০ - ৳২,২০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক ও গ্যাস্ট্রো সেন্টারে হেলথ ক্লাব কার্ডধারীদের জন্য উল্লেখিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "বাংলাদেশে প্রায় প্রতিটি ঘরেই বুকজ্বালা, টক ঢেঁকুর, পেট ফাঁপা বা গ্যাস্ট্রিকের সমস্যায় ভোগা মানুষের উপস্থিতি অত্যন্ত স্বাভাবিক একটি দৃশ্য। অনেকে প্রতিদিন ঘুম থেকে উঠেই কিংবা ভারী খাবারের আগে নিজে থেকেই ফার্মেসি থেকে ওমিপ্রাজল, ইসোমিপ্রাজল বা প্যান্টোপ্রাজল জাতীয় গ্যাস্ট্রিকের ওষুধ সেবন করেন। কিন্তু চিকিৎসাবিজ্ঞানের দৃষ্টিভঙ্গিতে গ্যাস্ট্রিক কোনো একক রোগ নয়; এটি বিভিন্ন শারীরিক সমস্যার একটি সম্মিলিত উপসর্গ। নিয়মিত ওষুধ খেয়েও যদি বুকজ্বালা বা এসিডিটি বারবার ফিরে আসে, তবে বুঝতে হবে সমস্যাটি পাকস্থলীর গভীরের প্রদাহ, অ্যাসিড রিফ্লাক্স ডিজিজ (GERD) কিংবা পেপটিক আলসারের সাথে যুক্ত।",
    "গ্যাস্ট্রোইসোফেজিয়াল রিফ্লাক্স ডিজিজ বা জিইআরডি (GERD) তখন ঘটে যখন পাকস্থলী ও খাদ্যনালীর মধ্যবর্তী ভাল্ব বা লোয়ার ইসোফেজিয়াল স্ফিংটার (LES) দুর্বল হয়ে পড়ে। ফলে পাকস্থলীর অম্লীয় হাইড্রোক্লোরিক অ্যাসিড উল্টো খাদ্যনালীতে উঠে আসে এবং বুকের মাঝখানে তীব্র জ্বালাপোড়া তৈরি করে, যা অনেকে হার্ট অ্যাটাকের ব্যথা ভেবে ভুল করেন। অন্যদিকে পেপটিক আলসার ডিজিজ (PUD) হলো পাকস্থলী (Gastric Ulcer) বা ক্ষুদ্রান্ত্রের শুরুর অংশ ডিওডেনামের (Duodenal Ulcer) সুরক্ষাকারী শ্লেষ্মা স্তর ক্ষতিগ্রস্ত হয়ে গভীর ক্ষতের সৃষ্টি হওয়া। ডিওডেনাল আলসারে খালি পেটে তীব্র জ্বালা করে এবং খাবার খেলে স্বস্তি মেলে, কিন্তু গ্যাস্ট্রিক আলসারে খাবার গ্রহণের পরপরই পেটের ওপরের অংশে তীব্র কামড় বা জ্বালা শুরু হয়।",
    "বাংলাদেশে দীর্ঘদিন গ্যাস্ট্রিকের সমস্যায় ভোগার প্রধানতম কারণ হলো হেলিকোব্যাক্টার পাইলোরি (Helicobacter pylori) ব্যাকটেরিয়ার সংক্রমণ। দূষিত পানি ও অস্বাস্থ্যকর খাবারের মাধ্যমে ছড়ানো এই জীবাণু পাকস্থলীর অ্যাসিডিক পরিবেশে দীর্ঘ বছর বেঁচে থেকে মিউকোসাল স্তর ধ্বংস করে এবং বারবার আলসার তৈরি করে। অনেক রোগী সাময়িক ভালো থাকার জন্য মাসের পর মাস পিপিআই (PPI) ওষুধ খান, কিন্তু ব্যাক্টেরিয়ার প্রোটোকল অনুযায়ী সুনির্দিষ্ট অ্যান্টিবায়োটিক কোর্স শেষ না করায় রোগটি স্থায়ীভাবে নির্মূল হয় না। এছাড়া অতিরিক্ত ব্যথানাশক ট্যাবলেট (NSAIDs যেমন নেপ্রোক্সেন, ডাইক্লোফেনাক) সেবন পাকস্থলীর প্রাচীর ফুটো করে মারাত্মক রক্তক্ষরণের ঝুঁকি সৃষ্টি করে।",
    "বছরের পর বছর চিকিৎসকের পরামর্শ ছাড়া একটানা গ্যাস্ট্রিকের ওষুধ খাওয়ার অভ্যাস মারাত্মক স্বাস্থ্যঝুঁকি বয়ে আনে। পাকস্থলীর অ্যাসিড প্রাকৃতিক জীবাণুনাশক হিসেবে কাজ করে এবং খাবার হজমসহ ক্যালসিয়াম, ম্যাগনেসিয়াম ও ভিটামিন বি১২ শোষণে সাহায্য করে। অতিরিক্ত পিপিআই সেবনের ফলে হাইড্রোক্লোরিক অ্যাসিডের ঘাটতি তৈরি হয়, যা অস্টিওপোরোসিস (হাড়ের ক্ষয়), রক্তশূন্যতা, পরিপাকতন্ত্রে সংক্রমণ (Clostridium difficile) এবং দীর্ঘমেয়াদে ক্রনিক কিডনি ডিজিজের ঝুঁকি বাড়িয়ে তোলে। তাই ওষুধ সেবন কমিয়ে পেটের সমস্যার প্রকৃত কারণ শনাক্ত করা অত্যন্ত জরুরি।",
    "যদি কোনো রোগীর বুকজ্বালার সাথে খাবার গিলতে কষ্ট হওয়া (Dysphagia), বমি বা কাশির সাথে রক্ত যাওয়া, আলকাতরার মতো দুর্গন্ধযুক্ত কালো পায়খানা হওয়া (Melena), দ্রুত শরীরের ওজন হ্রাস এবং রক্তশূন্যতা দেখা দেয়, তবে এগুলো মারাত্মক 'অ্যালার্ম সাইন' বা বিপদ সংকেত। এক্ষেত্রে অবিলম্বে ভিডিও আপার জিআই এন্ডোস্কপি (Upper GI Video Endoscopy) পরীক্ষা করিয়ে খাদ্যনালী ও পাকস্থলীর অভ্যন্তরীণ অবস্থা দেখা আবশ্যক। প্রাথমিক অবস্থায় রোগ শনাক্ত হলে খাদ্যনালীর ক্যান্সার ও আলসারজনিত রক্তক্ষরণ শতভাগ নিরাময়যোগ্য।",
    "সারা দেশের রোগীরা হেলথ ক্লাবের মাধ্যমে ডিজিটাল স্বাস্থ্য সেবা, অনলাইন প্রেসক্রিপশন সংরক্ষণ ও বিশেষজ্ঞ চিকিৎসকের পরামর্শ পেয়ে থাকেন। ফেনী ও আশেপাশের রোগীরা এন্ডোস্কপি খরচের পর্যালোচনার জন্য [এন্ডোস্কপি ও কোলনোস্কপি টেস্ট গাইড](/blog/feni-endoscopy-colonoscopy-test-cost-guide), পেট ব্যথার বিশেষজ্ঞ নির্বাচনের জন্য [পেট ব্যথা ও গ্যাস্ট্রো বিশেষজ্ঞ গাইড](/blog/stomach-pain-acidity-gastroenterologist-or-surgeon-guide), সাধারণ মেডিসিন সেবার জন্য [মেডিসিন বিশেষজ্ঞ তালিকা](/blog/best-medicine-doctor-in-feni), এবং সার্বিক চিকিৎসা ব্যয়ে [হেলথ ক্লাব মেম্বারশিপ গাইড](/blog/feni-health-club-membership-discount-guide) দেখতে পারেন। হেলথ ক্লাবের মেম্বার কার্ড থাকলে ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবে ভিডিও এন্ডোস্কপি, ইউএসজি ও প্যাথলজি টেস্টে সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  doctorGroups: GERD_ULCER_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে ক্রনিক এসিডিটি ও গ্যাস্ট্রিক আলসারের স্থায়ী সমাধান",
    pointsBn: [
      {
        title: "১ম ধাপ: খাদ্যাভ্যাস ও জীবনযাত্রার তাৎক্ষণিক সংশোধন",
        desc: "খাওয়ার অন্তত ২ ঘণ্টা পর বিছানায় যান, ঘুমানোর সময় মাথার দিক ৬ ইঞ্চি উঁচুতে রাখুন এবং অতিরিক্ত তৈলাক্ত খাবার বর্জন করুন।",
      },
      {
        title: "২য় ধাপ: গ্যাস্ট্রোএন্টারোলজিস্টের মাধ্যমে ক্লিনিক্যাল পরীক্ষা",
        desc: "স্বনির্ধারিত ওমিপ্রাজল বন্ধ করে বিএমডিসি নিবন্ধিত মেডিসিন বা গ্যাস্ট্রো বিশেষজ্ঞের পরামর্শে মূল উপসর্গ পর্যালোচনা করুন।",
      },
      {
        title: "৩য় ধাপ: ভিডিও এন্ডোস্কপি ও এইচ পাইলোরি টেস্ট",
        desc: "প্রয়োজনবোধে ভিডিও এন্ডোস্কপি ও বায়োপসি র‍্যাপিড ইউরিয়েজ টেস্ট (RUT) করে আলসার বা ব্যাকটেরিয়ার উপস্থিতি নিশ্চিত করুন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বার সুবিধায় সাশ্রয়ী ডায়াগনোসিস",
        desc: "ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বার কার্ড দেখিয়ে এন্ডোস্কপি ও টেস্টে ১০-৩০% আর্থিক ছাড় গ্রহণ করুন।",
      },
    ],
  },
  clinicalSources: [
    {
      titleBn: "ওয়ার্ল্ড গ্যাস্ট্রোএন্টারোলজি অর্গানাইজেশন (WGO) গ্লোবাল গাইডলাইন - জিইআরডি",
      titleEn: "World Gastroenterology Organisation Global Guidelines: GERD",
      organization: "World Gastroenterology Organisation (WGO)",
      url: "https://www.worldgastroenterology.org/guidelines/gerd",
      yearOrEdition: "2024",
      type: "guideline",
      descriptionBn: "গ্যাস্ট্রোইসোফেজিয়াল রিফ্লাক্স ও পেপটিক আলসার ব্যবস্থাপনার আন্তর্জাতিক নির্দেশিকা।",
    },
    {
      titleBn: "আমেরিকান কলেজ অফ গ্যাস্ট্রোএন্টারোলজি (ACG) ক্লিনিক্যাল প্র্যাকটিস গাইডলাইন",
      titleEn: "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease",
      organization: "American College of Gastroenterology (ACG)",
      url: "https://gi.org/clinical-guidelines/",
      yearOrEdition: "2023",
      type: "protocol",
      descriptionBn: "এন্ডোস্কপিক ডায়াগনোসিস, পিপিআই সেবনের সঠিক মাত্রা ও অ্যালার্মিং সিম্পটম প্রোটোকল।",
    },
    {
      titleBn: "বাংলাদেশ গ্যাস্ট্রোএন্টারোলজি সোসাইটি ক্লিনিক্যাল গাইডলাইন",
      titleEn: "Bangladesh Gastroenterology Society Clinical Practice Guidelines",
      organization: "Bangladesh Gastroenterology Society & BMDC",
      url: "https://bmdc.org.bd/",
      yearOrEdition: "2025",
      type: "regulatory",
      descriptionBn: "বাংলাদেশে পেপটিক আলসার, এইচ পাইলোরি নির্মূল ও নিরাপদ এন্ডোস্কপি গাইডলাইন।",
    },
  ],
  faqs: [
    {
      questionBn: "ক্রনিক এসিডিটি বা গ্যাস্ট্রিকের সমস্যা কি ওষুধ ছাড়াই স্থায়ীভাবে দূর করা সম্ভব?",
      questionEn: "Can chronic acidity or GERD be cured permanently without pills?",
      answerBn:
        "হ্যাঁ, অধিকাংশ ক্ষেত্রে জীবনযাত্রার সুনির্দিষ্ট পরিবর্তন ও মূল কারণ নিরাময়ের মাধ্যমে এটি স্থায়ীভাবে নিয়ন্ত্রণে আনা সম্ভব। রাতের খাবার ঘুমানোর অন্তত দুই থেকে তিন ঘণ্টা পূর্বে গ্রহণ করা, ঘুমানোর সময় মাথার দিক সামান্য উঁচু রাখা, অতিরিক্ত ভাজাপোড়া ও কার্বনেটেড পানীয় বর্জন এবং ওজন নিয়ন্ত্রণে রাখলে খাদ্যনালীর ভাল্ব স্বাভাবিক কার্যক্ষমতা ফিরে পায়। তবে হেলিকোব্যাক্টার পাইলোরি ইনফেকশন থাকলে সুনির্দিষ্ট অ্যান্টিবায়োটিক চিকিৎসা সম্পন্ন করা বাধ্যতামূলক।",
      answerEn:
        "Yes, chronic acidity and GERD can be permanently controlled through lifestyle modifications and treating root causes. Dining 2-3 hours before bed, elevating the bed head by 6 inches, avoiding greasy triggers, and weight management restore LES tone. If H. pylori is present, a complete eradication regimen is essential.",
    },
    {
      questionBn: "একটানা প্রতিদিন গ্যাস্ট্রিকের ওষুধ (PPI/Omeprazole) খেলে কী মারাত্মক ক্ষতি হয়?",
      questionEn: "What are the health risks of daily long-term PPI use?",
      answerBn:
        "চিকিৎসকের পরামর্শ ছাড়া বছরের পর বছর ওমিপ্রাজল বা ইসোমিপ্রাজল খেলে পাকস্থলীর স্বাভাবিক অ্যাসিড কমে গিয়ে হাইড্রোক্লোরহাইড্রিয়া তৈরি হয়। এর ফলে খাদ্য থেকে ক্যালসিয়াম, আয়রন ও ভিটামিন বি১২ শোষণ ব্যাহত হয়ে হাড়ের ক্ষয় (অস্টিওপোরোসিস) ও রক্তশূন্যতা দেখা দেয়। এছাড়াও দীর্ঘমেয়াদে ক্রনিক কিডনি ডিজিজ এবং পরিপাকতন্ত্রে ক্ষতিকর ব্যাকটেরিয়ার সংক্রমণের ঝুঁকি উল্লেখযোগ্য হারে বৃদ্ধি পায়।",
      answerEn:
        "Indefinite daily PPI usage reduces gastric acid, impairing absorption of calcium, iron, and vitamin B12. This increases risks of osteoporosis fractures, chronic kidney disease (CKD), and opportunistic intestinal infections like C. difficile.",
    },
    {
      questionBn: "পেপটিক আলসার ও গ্যাস্ট্রোইসোফেজিয়াল রিফ্লাক্সের (GERD) মূল পার্থক্য কী?",
      questionEn: "What is the primary difference between peptic ulcer and GERD?",
      answerBn:
        "জিইআরডি (GERD)-তে পাকস্থলীর অ্যাসিড খাদ্যনালীতে উঠে এসে বুকে জ্বালাপোড়া ও মুখে টক তরল অনুভূতি তৈরি করে, যা সাধারণত শোবার পর বৃদ্ধি পায়। অন্যদিকে পেপটিক আলসারে পাকস্থলী বা ডিওডেনামের ভেতরের দেয়াল সরাসরি ক্ষতবিক্ষত হয়। এতে পেটের উপরিভাগে তীব্র কামড় বা ব্যথা অনুভূত হয়, যা খালি পেটে অথবা খাবার গ্রহণের নির্দিষ্ট সময়ে বিশেষভাবে তীব্র রূপ নেয়।",
      answerEn:
        "GERD involves stomach acid flowing upward into the esophagus, causing retrosternal heartburn and regurgitation exacerbated by lying flat. Peptic ulcer disease involves direct mucosal ulceration in the stomach or duodenum, causing sharp epigastric pain correlated with fasting or post-meal timings.",
    },
    {
      questionBn: "কোন কোন বিপজ্জনক লক্ষণ দেখা দিলে অবিলম্বে এন্ডোস্কপি পরীক্ষা করানো উচিত?",
      questionEn: "What red-flag symptoms necessitate an immediate Upper GI Endoscopy?",
      answerBn:
        "যদি খাবার গিলতে কষ্ট হওয়া বা গলায় আটকে যাওয়া (Dysphagia), বমি বা কাশির সাথে রক্ত আসা, আলকাতরার মতো দুর্গন্ধযুক্ত কালো পায়খানা হওয়া (Melena), অল্প বয়সেই ব্যাখ্যাতীত ওজন হ্রাস এবং তীব্র রক্তশূন্যতা দেখা দেয়, তবে এগুলো মারাত্মক 'অ্যালার্ম সাইন'। এক্ষেত্রে কালক্ষেপণ না করে দ্রুত ভিডিও এন্ডোস্কপি করিয়ে আলসার, রক্তক্ষরণ বা মাংসপিণ্ড আছে কিনা নিশ্চিত হতে হবে।",
      answerEn:
        "Red-flag alarm symptoms requiring prompt endoscopy include difficulty swallowing (dysphagia), hematemesis (vomiting blood), melena (black tarry stools), unexplained rapid weight loss, and progressive iron-deficiency anemia.",
    },
    {
      questionBn: "গ্যাস্ট্রোএন্টারোলজি টেস্ট ও এন্ডোস্কপিতে হেলথ ক্লাবের মেম্বার ছাড় কীভাবে পাওয়া যায়?",
      questionEn: "How to receive Health Club member discounts on endoscopy and gastro consultations?",
      answerBn:
        "হেলথ ক্লাবের হটলাইনে (০১৮৮৬-৭৬৩৮৪৯) কল করে অভিজ্ঞ গ্যাস্ট্রোএন্টারোলজিস্টদের চেম্বার সিরিয়াল বুক করা যায়। এছাড়া হেলথ ক্লাব মেম্বার কার্ডধারী রোগীরা ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে ভিডিও আপার জিআই এন্ডোস্কপি, এইচ পাইলোরি টেস্ট ও পেটের আল্ট্রাসনোগ্রাফি পরীক্ষায় সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় উপভোগ করতে পারেন।",
      answerEn:
        "Call Health Club hotline (01886-763849) for gastroenterology chamber serials. Members receive 10% to 30% direct discounts on Upper GI Video Endoscopy, H. pylori tests, and abdominal ultrasonography at verified partner centers in Feni Sadar.",
    },
  ],
  relatedSlugs: [
    "feni-endoscopy-colonoscopy-test-cost-guide",
    "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
    "best-medicine-doctor-in-feni",
    "feni-health-club-membership-discount-guide",
  ],
};

