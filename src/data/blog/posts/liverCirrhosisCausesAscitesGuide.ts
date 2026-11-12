import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const LIVER_CIRRHOSIS_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "hepatology",
    departmentNameBn: "হেপাটোলজি ও লিভার বিশেষজ্ঞ (Hepatology & Gastro)",
    departmentNameEn: "Hepatologists & Gastroenterologists",
    iconName: "Stethoscope",
    descriptionBn:
      "লিভার সিরোসিস, পেটে পানি আসা (Ascites), ক্রনিক হেপাটাইটিস বি ও সি, ফ্যাটি লিভার ও পোর্টাল হাইপারটেনশনে অভিজ্ঞ বিএমডিসি নিবন্ধিত বিশেষজ্ঞ চিকিৎসকবৃন্দ।",
    doctors: [
      {
        id: "doc_ddlab_17",
        nameBn: "ডাঃ মো: কামরুল হাসান",
        nameEn: "Dr. Md. Kamrul Hasan",
        specialtyBn: "লিভার ও গ্যাস্ট্রোএন্টারোলজি বিশেষজ্ঞ",
        specialtyEn: "Liver & Gastroenterology Specialist",
        department: "hepatology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমডি (হেপাটোলজি - বিএসএমএমইউ/পিজি হাসপাতাল)",
        designationBn: "কনসালটেন্ট (হেপাটোলজি), বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয়",
        chamberNameBn: "ডিডি ল্যাব",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী সদর",
        visitingDaysBn: "প্রতি সপ্তাহে নির্ধারিত দিনে (যোগাযোগ সাপেক্ষে)",
        visitingHoursBn: "বিকাল ৩:০০ - সন্ধ্যা ৭:০০",
        serialPhone: "01898221111",
        consultationFeeBn: "৳৮০০",
        consultantProfileUrl: "/consultants/dr-md-kamrul-hasan",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও লিভার কনসালটেন্ট",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_555",
        nameBn: "সহকারী অধ্যাপক ডা. এ কে এম শাহরিয়ার কবির",
        nameEn: "Asst. Prof. Dr. A.K.M. Shahriar Kabir",
        specialtyBn: "গ্যাস্ট্রোলিভার ও মেডিসিন বিশেষজ্ঞ",
        specialtyEn: "Gastroenterology, Liver & Medicine Specialist",
        department: "hepatology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (মেডিসিন), এমডি (গ্যাস্ট্রোএন্টারোলজী), BMDC Reg: A-57444",
        designationBn: "সহকারী অধ্যাপক, ঢাকা মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "ফেনী মেডিকেল সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের পশ্চিম পাশে, এস.এস.কে রোড, ফেনী সদর",
        visitingDaysBn: "প্রতি শুক্রবার ও মঙ্গলবার",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৯:০০",
        serialPhone: "01841925695",
        consultationFeeBn: "৳৭০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-akm-shahriar-kabir",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও গ্যাস্ট্রোলিভার বিশেষজ্ঞ",
        partnerStatus: true,
      },
    ],
  },
];

export const LIVER_CIRRHOSIS_CAUSES_ASCITES_GUIDE: BlogPost = {
  slug: "liver-cirrhosis-causes-ascites-prevention-guide",
  titleBn:
    "লিভার সিরোসিস এর কারণ, লক্ষণ ও পেটে পানি আসা প্রতিরোধ ২০২৬ | Liver Cirrhosis & Ascites in Bangladesh [চিকিৎসা ও বিশেষজ্ঞ পরামর্শ]",
  titleEn:
    "Liver Cirrhosis Causes, Early Symptoms & Ascites Prevention Guide in Bangladesh 2026",
  excerptBn:
    "লিভার সিরোসিস ও পেটে পানি আসা (Liver Cirrhosis in Bangladesh) প্রতিরোধ ও চিকিৎসা। এলএফটি ও ইউএসজিতে ১০-৩০% মেম্বার ডিসকাউন্ট: ০১৮৮৬৭৬৩৮৪৯।",
  excerptEn:
    "Clinical guide to liver cirrhosis causes, ascites, and portal hypertension in Bangladesh: early symptoms, FibroScan, LFT, and 10-30% diagnostic discounts.",
  category: "medicine-guide",
  categoryNameBn: "মেডিসিন ও ইন্টারনাল কেয়ার গাইড",
  categoryNameEn: "Medicine & Internal Care",
  publishedDate: "2026-11-10",
  modifiedDate: "2026-11-10",
  readTimeBn: "১২ মিনিট পাঠ",
  readTimeEn: "12 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "ক্লিনিক্যাল হেপাটোলজি ও ইন্টারনাল মেডিসিন ডেস্ক",
    roleEn: "Clinical Hepatology & Internal Medicine Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "১০ নভেম্বর, ২০২৬",
  },
  coverImage:
    "/images/blog/liver-cirrhosis-causes-ascites-prevention-guide.webp",
  coverImageAlt:
    "Liver Cirrhosis Causes Early Symptoms and Ascites Prevention Guide Bangladesh 2026",
  tags: [
    "লিভার সিরোসিস লক্ষণ",
    "পেটে পানি আসা চিকিৎসা",
    "লিভার ফেইলিওর প্রতিরোধ",
    "ফ্যাটি লিভার থেকে সিরোসিস",
    "হেপাটাইটিস বি ও সি চিকিৎসা",
    "Liver cirrhosis symptoms Bangladesh",
    "ascites treatment and care",
    "fibroscan liver cost bangladesh",
    "Health Club Liver Care",
  ],
  metaKeywords: [
    "লিভার সিরোসিস লক্ষণ",
    "পেটে পানি আসা চিকিৎসা",
    "লিভার ফেইলিওর প্রতিরোধ",
    "ফ্যাটি লিভার থেকে সিরোসিস",
    "হেপাটাইটিস বি ও সি চিকিৎসা",
    "পোর্টাল হাইপারটেনশন রক্তবমি",
    "Liver cirrhosis symptoms Bangladesh",
    "ascites treatment and care",
    "fibroscan cost bangladesh",
    "liver function test price feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "ক্রনিক হেপাটাইটিস ও ফ্যাটি লিভার থেকে সিরোসিস: দীর্ঘমেয়াদী হেপাটাইটিস বি/সি ভাইরাস এবং নন-অ্যালকোহলিক ফ্যাটি লিভার ডিজিজ (NASH) অবহেলা করলে লিভারের স্বাভাবিক কোষগুলো ধ্বংস হয়ে সেখানে স্থায়ী ক্ষত বা ফাইব্রোসিস তৈরি হয়।",
    "পেটে পানি আসা (Ascites) ও পোর্টাল হাইপারটেনশন: লিভার সংকুচিত হয়ে শক্ত হয়ে গেলে পোর্টাল শিরায় রক্তচাপ বৃদ্ধি পায় এবং রক্তরস চুইয়ে পেটের পেরিটোনিয়াল গহ্বরে জমা হয়ে পেট অস্বাভাবিক ফুলে ওঠে।",
    "রক্তবমি ও কালো পায়খানার চরম ঝুঁকি: খাদ্যনালীর শিরা ফুলে ফেটে গিয়ে (ইসোফেজিয়াল ভ্যারিসেস) হঠাৎ তীব্র রক্তবমি বা আলকাতরার মতো দুর্গন্ধযুক্ত কালো পায়খানা হওয়া লিভার সিরোসিসের মারাত্মক প্রাণঘাতী জটিলতা।",
    "হেপাটিক এনসেফালোপ্যাথি ও ব্রেন ফগ: লিভার শরীর থেকে বিষাক্ত অ্যামোনিয়া পরিশোধন করতে ব্যর্থ হলে মস্তিষ্কে প্রভাব পড়ে; রোগী বিভ্রান্তি, অসংলগ্ন আচরণ, ঘুমের বিপর্যয় ও চরম পর্যায়ে কোমায় চলে যেতে পারে।",
    "হেলথ ক্লাব সদস্য সুবিধা: ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে লিভার ফাংশন টেস্ট (LFT), পেটের আল্ট্রাসনোগ্রাফি ও রক্ত পরীক্ষায় সরাসরি ১০-৩০% মেম্বার ছাড় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "লিভার সিরোসিস হলো লিভারের দীর্ঘমেয়াদী প্রদাহজনিত একটি মারাত্মক অবস্থা, যেখানে লিভারের স্বাভাবিক কার্যক্ষম কোষ স্থায়ীভাবে ধ্বংস হয়ে ফাইব্রোসিস বা স্কার টিস্যুতে রূপান্তরিত হয়। বাংলাদেশে এর প্রধান কারণ হেপাটাইটিস বি ও সি সংক্রমণ এবং দীর্ঘমেয়াদী গ্রেড-২ বা গ্রেড-৩ ফ্যাটি লিভার। প্রাথমিক পর্যায়ে ক্লান্তি ও ক্ষুধা মন্দা দেখা দিলেও পরবর্তী ধাপে জন্ডিস, পেটে ও পায়ে পানি আসা (Ascites), রক্তবমি ও বিভ্রান্তি শুরু হয়। দ্রুত ফাইব্রোস্ক্যান, আল্ট্রাসাউন্ড ও এলএফটি পরীক্ষার মাধ্যমে রোগ শনাক্ত করে বিশেষজ্ঞ হেপাটোলজিস্টের তত্ত্বাবধানে চিকিৎসা নিলে পেটে পানি আসা ও মারাত্মক রক্তক্ষরণ প্রতিরোধ করা সম্ভব। হেলথ ক্লাবের মাধ্যমে বিশেষজ্ঞ হেপাটোলজিস্টের সিরিয়াল বুকিং এবং ফেনী সদরের পার্টনার ল্যাবে লিভারের যাবতীয় পরীক্ষায় সরাসরি ১০-৩০% মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Liver cirrhosis is an advanced stage of progressive hepatic fibrosis caused primarily by chronic Hepatitis B/C infections and non-alcoholic fatty liver disease (NASH) in Bangladesh. Early detection via FibroScan, LFT, and Doppler ultrasound prevents life-threatening complications like ascites, esophageal variceal bleeding, and hepatic encephalopathy. Health Club members receive specialist hepatologist referrals and 10-30% discounts on liver diagnostic tests at verified partner centers in Feni Sadar (Hotline: 01886-763849).",
    quickTakeawaysBn: [
      "প্রধান কারণ: হেপাটাইটিস বি ও সি ভাইরাস সংক্রমণ, দীর্ঘমেয়াদী অবহেলিত ফ্যাটি লিভার (NASH) ও টক্সিন।",
      "বিপদ সংকেত: পেটে পানি আসা (Ascites), চোখ-প্রস্রাব গাঢ় হলুদ হওয়া, রক্তবমি ও কালো পায়খানা।",
      "জরুরি পরীক্ষা: লিভার ফাংশন টেস্ট (LFT), পেটের কালার ডপলার ইউএসজি, ফাইব্রোস্ক্যান ও আলফা-ফিটোপ্রোটিন (AFP)।",
      "মেম্বার ছাড়: ফেনী সদরের পার্টনার সেন্টারে লিভারের সব টেস্ট ও ইউএসজিতে ১০-৩০% মেম্বার ছাড় (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "লিভার ফাংশন টেস্ট প্রোফাইল (LFT - Bilirubin, SGPT, SGOT, Alk Phos)",
        serviceNameEn: "Liver Function Test Profile (Complete LFT)",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "পেটের সম্পূর্ণ আল্ট্রাসনোগ্রাফি ও পোর্টাল ভেইন ডপলার (Whole Abdomen USG with Doppler)",
        serviceNameEn: "Whole Abdomen 4D USG with Portal Doppler",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "লিভার ফাইব্রোস্ক্যান টেস্ট (FibroScan / Liver Elastography)",
        serviceNameEn: "FibroScan Transient Elastography",
        regularPriceRangeBn: "৳৩,৫০০ - ৳৫,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "হেপাটাইটিস বি ও সি ভাইরাস স্ক্রিনিং (HBsAg & Anti-HCV Elisa)",
        serviceNameEn: "Viral Hepatitis Serology (HBsAg & Anti-HCV)",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সেরাম অ্যালবুমিন ও প্রোথ্রম্বিন টাইম পিটি/আইএনআর (Albumin & PT/INR)",
        serviceNameEn: "Serum Albumin & Prothrombin Time (PT/INR)",
        regularPriceRangeBn: "৳১,২০০ - ৳২,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবে হেলথ ক্লাব কার্ড প্রদর্শন করে উল্লেখিত ছাড় ও ডিজিটাল রিপোর্ট সংরক্ষণ সুবিধা উপভোগ করুন।",
  },
  introParagraphsBn: [
    "লিভার মানুষের শরীরের সর্ববৃহৎ অভ্যন্তরীণ অঙ্গ এবং এটি শরীরের প্রধান ফিল্টারিং ল্যাবরেটরি হিসেবে কাজ করে। খাবার হজম, প্রোটিন তৈরি, পিত্তরস উৎপাদন, রক্ত জমাট বাঁধার ফ্যাক্টর নিয়ন্ত্রণ এবং বিষাক্ত উপাদান দূর করার মতো পাঁচ শতাধিক অপরিহার্য কাজের দায়িত্বে থাকে লিভার। কিন্তু যখন কোনো ব্যক্তি দীর্ঘ বছর ধরে লিভারের ক্ষতিকর প্রভাব বা সংক্রমণে ভোগেন, তখন লিভার কোষগুলো ধীরে ধীরে নষ্ট হতে শুরু করে। লিভার সিরোসিস (Liver Cirrhosis) হলো লিভারের দীর্ঘমেয়াদী মারাত্মক ক্ষতবিক্ষত অবস্থা, যেখানে লিভারের স্বাস্থ্যকর কোষের স্থানে শক্ত স্কার টিস্যু বা ফাইব্রোসিস তৈরি হয় এবং লিভার ধীরে ধীরে সংকুচিত হয়ে তার স্বাভাবিক কার্যক্ষমতা হারিয়ে ফেলে।",
    "বাংলাদেশে লিভার সিরোসিসের প্রধান দুটি কারণ হলো ক্রনিক ভাইরাল হেপাটাইটিস (বিশেষ করে হেপাটাইটিস বি ও সি ভাইরাস) এবং দীর্ঘমেয়াদী নন-অ্যালকোহলিক ফ্যাটি লিভার ডিজিজ (NASH/MASH)। অনেকেই জানেন না যে রক্তে হেপাটাইটিস বি বা সি ভাইরাস কোনো লক্ষণ প্রকাশ না করে ১০ থেকে ২০ বছর লিভারের ভেতর সুপ্ত থাকতে পারে। এছাড়া অনিয়ন্ত্রিত ডায়াবেটিস, উচ্চ কোলেস্টেরল ও অতিরিক্ত মেদভুড়ির কারণে ফ্যাটি লিভার গ্রেড-১ থেকে গ্রেড-২ এবং পরবর্তীতে স্টেটো-হেপাটাইটিস (NASH) হয়ে সিরোসিসে রূপ নেয়। গ্রামীণ পর্যায়ে কবিরাজি বা অপচিকিৎসার ফলে অতিরিক্ত হেপাটোটক্সিক ভেষজ সেবনও লিভারের অপরিবর্তনীয় ক্ষতি ডেকে আনছে।",
    "সিরোসিসের প্রাথমিক স্তরকে বলা হয় 'কমপেনসেটেড সিরোসিস' (Compensated Cirrhosis), যেখানে লিভারের অবশিষ্ট সুস্থ কোষগুলো শরীরের কাজ কোনোমতে চালিয়ে নেয়। এ সময় রোগী কেবল অবসাদ, ক্লান্তি, হজমে সমস্যা বা পেটের ওপরের ডানদিকে সামান্য অস্বস্তি বোধ করেন। কিন্তু রোগটি যখন 'ডিকম্পেনসেটেড' (Decompensated Cirrhosis) পর্যায়ে পৌঁছায়, তখন স্পষ্ট ও মারাত্মক লক্ষণগুলো দেখা দেয়। চোখ ও ত্বক গাঢ় হলুদ হওয়া (জন্ডিস), হাত-পা শুকিয়ে গিয়ে পেট অস্বাভাবিক বড় হয়ে পানি জমা (Ascites), পায়ে শোথ (Edema), ত্বকে রক্তবিন্দু ফুটে ওঠা (Spider Naevi) এবং সামান্য আঘাতেই শরীরের বিভিন্ন স্থানে রক্ত জমাট বাঁধার মতো লক্ষণ প্রকাশ পায়।",
    "পেটে পানি আসা বা অ্যাসাইটিস (Ascites) হলো লিভার সিরোসিসের সবচেয়ে প্রচলিত ও দৃশ্যমান জটিলতা। লিভার শক্ত হয়ে সংকুচিত হয়ে গেলে পোর্টাল শিরাতন্ত্রে রক্তের চাপ অনেক বেড়ে যায়, চিকিৎসাবিজ্ঞানের ভাষায় যাকে পোর্টাল হাইপারটেনশন (Portal Hypertension) বলা হয়। একই সাথে লিভার ক্ষতিগ্রস্ত হওয়ায় রক্তে প্রোটিন বা অ্যালবুমিনের মাত্রা আশঙ্কাজনকভাবে কমে যায়। রক্তে পর্যাপ্ত অ্যালবুমিন না থাকায় রক্তের জলীয় অংশ শিরার বাইরে চুইয়ে পেটের পেরিটোনিয়াল ক্যাভিটিতে জমতে শুরু করে। পেটে অতিরিক্ত পানি জমলে রোগীর শ্বাসকষ্ট হয়, ক্ষুধামন্দা তৈরি হয় এবং এই তরলে মারাত্মক ব্যাকটেরিয়াল সংক্রমণ (Spontaneous Bacterial Peritonitis - SBP) হওয়ার উচ্চ ঝুঁকি থাকে।",
    "লিভার সিরোসিসের সবচেয়ে ঝুঁকিপূর্ণ ও জরুরি পরিস্থিতি হলো খাদ্যনালীর শিরা ফেটে হঠাৎ ফিনকি দিয়ে রক্তবমি হওয়া বা আলকাতরার মতো দুর্গন্ধযুক্ত কালো পায়খানা (Melena) হওয়া। পোর্টাল হাইপারটেনশনের কারণে খাদ্যনালী ও পাকস্থলীর নরম শিরাগুলো (Esophageal Varices) অতিরিক্ত চাপে ফুলে বেলুনের মতো হয়ে যায় এবং সামান্য চাপেই ফেটে গিয়ে প্রাণঘাতী অভ্যন্তরীণ রক্তক্ষরণ ঘটায়। এছাড়া লিভার যখন খাবার ও প্রোটিনের বিপাকীয় বিষাক্ত অ্যামোনিয়া পরিশোধন করতে পারে না, তখন সেই অ্যামোনিয়া রক্তপ্রবাহের মাধ্যমে মস্তিষ্কে প্রবেশ করে 'হেপাটিক এনসেফালোপ্যাথি' (Hepatic Encephalopathy) তৈরি করে। এর ফলে রোগী স্মৃতিভ্রম, রাতের বেলা জেগে দিনে ঘুমানো, হাত কাঁপা (Asterixis), প্রলাপ বকা এবং চরম পর্যায়ে গভীর কোমায় চলে যান।",
    "সারা দেশের রোগীরা হেলথ ক্লাবের মাধ্যমে ডিজিটাল স্বাস্থ্য সেবা, অনলাইন প্রেসক্রিপশন সংরক্ষণ ও বিশেষজ্ঞ চিকিৎসকের পরামর্শ পেয়ে থাকেন। লিভার সুস্থ রাখার খাদ্যতালিকায় [ফ্যাটি লিভার ডায়েট চার্ট](/blog/fatty-liver-grade-1-2-diet-guide), লিভার টেস্টের জন্য [লিভার ফাংশন টেস্ট গাইড](/blog/feni-liver-function-sgpt-test-guide), ভাইরাল স্ক্রিনিংয়ের জন্য [হেপাটাইটিস বি ও সি ভাইরাস টেস্ট গাইড](/blog/feni-hepatitis-b-c-virus-jaundice-liver-test-guide), পেটের আল্ট্রাসাউন্ডের জন্য [আল্ট্রাসনোগ্রাফি টেস্ট গাইড](/blog/pregnancy-ultrasonography-4d-anomaly-scan-in-feni), এবং সার্বিক চিকিৎসা ব্যয়ে [হেলথ ক্লাব মেম্বারশিপ গাইড](/blog/feni-health-club-membership-discount-guide) দেখতে পারেন। হেলথ ক্লাবের মেম্বার কার্ড থাকলে ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে লিভার প্রোফাইল, হেপাটাইটিস স্ক্রিনিং ও কালার ডপলার ইউএসজিতে সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  doctorGroups: LIVER_CIRRHOSIS_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে লিভার সিরোসিস শনাক্তকরণ ও পেটে পানি আসা প্রতিরোধ",
    pointsBn: [
      {
        title: "১ম ধাপ: হেপাটাইটিস স্ক্রিনিং ও লিভার এনজাইম টেস্ট",
        desc: "HBsAg, Anti-HCV এবং সম্পূর্ণ LFT প্রোফাইল (Bilirubin, SGPT, SGOT, Alk Phos) করিয়ে প্রাথমিক প্রদাহের মাত্রা শনাক্ত করুন।",
      },
      {
        title: "২য় ধাপ: পোর্টাল ডপলার আল্ট্রাসাউন্ড ও ফাইব্রোস্ক্যান",
        desc: "পেটের ৪ডি ইউএসজি ও ফাইব্রোস্ক্যান করিয়ে লিভারের ফাইব্রোসিস স্টেজ (F0-F4) এবং পোর্টাল ভেইনের রক্তপ্রবাহ ও ফ্লুইড পরীক্ষা করুন।",
      },
      {
        title: "৩য় ধাপ: হেপাটোলজিস্টের তত্ত্বাবধানে খাদ্য ও ওষুধ ব্যবস্থাপনা",
        desc: "খাবারে লবণ নিয়ন্ত্রণ, সুনির্দিষ্ট মূত্রবর্ধক ওষুধ (Spironolactone/Furosemide) এবং এন্ডোস্কপিক ব্যান্ড লাইগেশনের মাধ্যমে রক্তক্ষরণ রোধ করুন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বার সুবিধায় সাশ্রয়ী ডায়াগনোসিস",
        desc: "ফেনী সদরের অনুমোদিত পার্টনার সেন্টারে মেম্বার কার্ড দেখিয়ে লিভার টেস্ট ও ইউএসজিতে সরাসরি ১০-৩০% মেম্বার ছাড় ও ডিজিটাল সংরক্ষণ গ্রহণ করুন।",
      },
    ],
  },
  clinicalSources: [
    {
      titleBn: "ইউরোপিয়ান অ্যাসোসিয়েশন ফর দ্য স্টাডি অফ দ্য লিভার (EASL) ক্লিনিক্যাল গাইডলাইন",
      titleEn: "EASL Clinical Practice Guidelines for the Management of Patients with Decompensated Cirrhosis",
      organization: "European Association for the Study of the Liver (EASL)",
      url: "https://easl.eu/publications/clinical-practice-guidelines/",
      yearOrEdition: "2024",
      type: "guideline",
      descriptionBn: "লিভার সিরোসিস, পেটে পানি আসা (অ্যাসাইটিস) ও পোর্টাল হাইপারটেনশন ব্যবস্থাপনার আন্তর্জাতিক নির্দেশিকা।",
    },
    {
      titleBn: "আমেরিকান অ্যাসোসিয়েশন ফর দ্য স্টাডি অফ লিভার ডিজিজেস (AASLD) প্র্যাকটিস গাইডলাইন",
      titleEn: "AASLD Practice Guideline: Diagnosis, Evaluation and Management of Ascites",
      organization: "American Association for the Study of Liver Diseases (AASLD)",
      url: "https://www.aasld.org/practice-guidelines",
      yearOrEdition: "2023",
      type: "protocol",
      descriptionBn: "ডিকম্পেনসেটেড সিরোসিস, ইসোফেজিয়াল ভ্যারিসেস স্ক্রিনিং ও অ্যালবুমিন থেরাপি প্রোটোকল।",
    },
    {
      titleBn: "অ্যাসোসিয়েশন ফর দ্য স্টাডি অফ লিভার ডিজিজেস বাংলাদেশ (ASLDB) গাইডলাইন",
      titleEn: "Association for the Study of Liver Diseases Bangladesh Clinical Recommendations",
      organization: "ASLDB & BMDC",
      url: "https://bmdc.org.bd/",
      yearOrEdition: "2025",
      type: "regulatory",
      descriptionBn: "বাংলাদেশে হেপাটাইটিস বি/সি নিয়ন্ত্রণ, ফ্যাটি লিভার ব্যবস্থাপনা ও ফাইব্রোস্ক্যান নির্দেশিকা।",
    },
  ],
  faqs: [
    {
      questionBn: "লিভার সিরোসিস কি সম্পূর্ণ নিরাময়যোগ্য, নাকি কেবল নিয়ন্ত্রণ করা সম্ভব?",
      questionEn: "Can liver cirrhosis be cured completely or only managed?",
      answerBn:
        "লিভার সিরোসিসে একবার লিভারের কোষগুলো শক্ত স্কার টিস্যু বা ফাইব্রোসিসে পরিণত হলে সেই ক্ষতিগ্রস্ত অংশকে আগের স্বাভাবিক অবস্থায় ফিরিয়ে আনা চিকিৎসাবিজ্ঞানে সম্ভব নয়। তবে প্রাথমিক অবস্থায় কমপেনসেটেড পর্যায়ে রোগটি শনাক্ত হলে হেপাটাইটিস ভাইরাসের অ্যান্টিভাইরাল ওষুধ এবং ফ্যাটি লিভার নিয়ন্ত্রণের মাধ্যমে রোগের অগ্রগতি পুরোপুরি থামিয়ে দেওয়া যায়। ডিকম্পেনসেটেড বা শেষ ধাপে লিভার প্রতিস্থাপন (Liver Transplantation) একমাত্র স্থায়ী নিরাময়, তবে সঠিক চিকিৎসা পেলে রোগী বহু বছর স্বাভাবিক জীবনযাপন করতে পারেন।",
      answerEn:
        "Once irreversible fibrous scar tissue replaces hepatic parenchyma, cirrhosis cannot be completely reversed. However, diagnosing at the compensated stage allows antiviral or metabolic therapies to halt disease progression. Decompensated cirrhosis requires symptom management or liver transplantation, though dedicated medical care ensures prolonged stable survival.",
    },
    {
      questionBn: "লিভার সিরোসিসের কারণে পেটে পানি (Ascites) জমলে খাদ্যাভ্যাসে কী পরিবর্তন আনা জরুরি?",
      questionEn: "What dietary changes are crucial when ascites develops?",
      answerBn:
        "পেটে পানি আসার প্রধান নিয়ামক হলো শরীরে অতিরিক্ত সোডিয়াম বা লবণ ধরে রাখা। তাই অ্যাসাইটিসের রোগীর খাবারে কাঁচা লবণ পুরোপুরি নিষিদ্ধ এবং রান্না করা লবণের পরিমাণ দৈনিক ২ গ্রাম বা আধা চা-চামচে নামিয়ে আনতে হবে। তরল বা পানি পানের পরিমাণ চিকিৎসকের পরামর্শ অনুযায়ী দিনে ১ থেকে ১.৫ লিটারের মধ্যে সীমাবদ্ধ রাখতে হয়। একই সাথে পেশির ক্ষয় রোধে উচ্চমানের সহজপাচ্য প্রোটিন (ডিমের সাদা অংশ, মুরগির মাংস) এবং আঁশযুক্ত খাবার গ্রহণ করতে হবে।",
      answerEn:
        "The primary dietary intervention for ascites is strict dietary sodium restriction (under 2 grams per day or under half a teaspoon) and eliminating added raw salt. Daily fluid intake is typically restricted to 1.0-1.5 liters based on serum sodium. Patients need adequate lean digestible proteins like egg whites to prevent muscle wasting.",
    },
    {
      questionBn: "ফ্যাটি লিভার অবহেলা করলে কতদিনের মধ্যে লিভার সিরোসিস হতে পারে?",
      questionEn: "How fast can untreated fatty liver progress to cirrhosis?",
      answerBn:
        "সাধারণ ফ্যাটি লিভার (Grade 1) বিপজ্জনক নয়, কিন্তু খাদ্যাভ্যাস ও ওজনের অনিয়ম অব্যাহত থাকলে ১০ থেকে ১৫ বছরের মধ্যে এটি প্রদাহযুক্ত নন-অ্যালকোহলিক স্টেটো-হেপাটাইটিস (NASH/MASH)-এ রূপ নেয়। ন্যাশ আক্রান্ত রোগীদের মধ্যে প্রায় ২০% রোগী পরবর্তী ৫ থেকে ১০ বছরের মধ্যে লিভার সিরোসিস এবং এমনকি লিভার ক্যান্সারে (HCC) আক্রান্ত হতে পারেন। তাই প্রাথমিক পর্যায়েই ওজন কমানো ও নিয়মিত লিভার এনজাইম পরীক্ষা করা আবশ্যক।",
      answerEn:
        "Simple steatosis (Grade 1 fatty liver) progresses slowly, but untreated inflammation over 10-15 years leads to NASH/MASH. Approximately 20% of NASH patients develop cirrhosis within 5-10 years. Early weight loss and hepatic profiling prevent this irreversible progression.",
    },
    {
      questionBn: "হঠাৎ রক্তবমি বা কালো পায়খানা হলে জরুরি ফার্স্ট এইড ও চিকিৎসা কী?",
      questionEn: "What is the emergency medical response for esophageal variceal bleeding?",
      answerBn:
        "লিভার সিরোসিসের রোগীর মুখে রক্তবমি হওয়া বা আলকাতরার মতো কালো পায়খানা হওয়া একটি অতি-জরুরি প্রাণঘাতী অবস্থা। এটি নির্দেশ করে খাদ্যনালীর শিরা (Esophageal Varices) ফেটে তীব্র রক্তক্ষরণ হচ্ছে। তাৎক্ষণিকভাবে রোগীকে শুইয়ে রেখে দ্রুত আইসিইউ সুবিধা সম্বলিত হাসপাতালে নিতে হবে। হাসপাতালে অবিলম্বে রক্ত পরিসঞ্চালন (Blood Transfusion), রক্তনালীর চাপ কমানোর ইনজেকশন (Octreotide/Terlipressin) এবং জরুরি ভিডিও এন্ডোস্কপির মাধ্যমে ভ্যারিসিয়াল ব্যান্ড লাইগেশন (EVBL) সম্পন্ন করতে হয়।",
      answerEn:
        "Hematemesis or melena in cirrhosis represents acute esophageal variceal hemorrhage—a medical emergency. The patient must be transferred immediately to an ICU-equipped facility for intravenous resuscitation, vasoactive somatostatin analogues (Octreotide/Terlipressin), and urgent emergency endoscopic variceal band ligation (EVBL).",
    },
    {
      questionBn: "ফেনীতে লিভার টেস্ট ও বিশেষজ্ঞ ডাক্তার পেতে হেলথ ক্লাবের মেম্বার সুবিধা কী?",
      questionEn: "How to receive Health Club member discounts on liver tests and specialist doctors in Feni?",
      answerBn:
        "হেলথ ক্লাবের হটলাইনে (০১৮৮৬-৭৬৩৮৪৯) কল করে ফেনী সদরের অভিজ্ঞ হেপাটোলজি ও গ্যাস্ট্রোলিভার বিশেষজ্ঞদের চেম্বার সিরিয়াল অগ্রিম নিশ্চিত করা যায়। এছাড়া হেলথ ক্লাব মেম্বার কার্ডধারী রোগীরা ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবে লিভার ফাংশন টেস্ট (LFT), পেটের সম্পূর্ণ আল্ট্রাসনোগ্রাফি, ভাইরাল স্ক্রিনিং ও রক্ত পরীক্ষায় সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় উপভোগ করতে পারেন।",
      answerEn:
        "Call Health Club hotline (01886-763849) for advance hepatologist chamber serials. Members receive 10% to 30% direct discounts on Liver Function Tests (LFT), Abdominal Doppler Ultrasonography, Hepatitis screening, and lab tests at verified partner centers in Feni Sadar.",
    },
  ],
  relatedSlugs: [
    "fatty-liver-grade-1-2-diet-guide",
    "feni-liver-function-sgpt-test-guide",
    "feni-hepatitis-b-c-virus-jaundice-liver-test-guide",
    "gerd-acidity-gastric-ulcer-permanent-relief-guide",
    "feni-health-club-membership-discount-guide",
  ],
};

