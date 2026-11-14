import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const HAIR_FALL_SKIN_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "dermatology-trichology",
    departmentNameBn: "চর্ম, যৌন, হেয়ার ফল ও স্ক্যাল্প বিশেষজ্ঞ (ডার্মাটোলজি)",
    departmentNameEn: "Dermatology, Hair & Scalp Specialists",
    iconName: "Sparkles",
    descriptionBn:
      "অতিরিক্ত চুল পড়া (Telogen Effluvium / Alopecia), মাথার ক্রনিক খুশকি, ত্বকের অ্যালার্জি, একজিমা ও ছত্রাক সংক্রমণে ফেনীর শীর্ষ চর্মরোগ বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_skin_01",
        nameBn: "ডাঃ শেখ আরিফুর রহমান (বিপুল)",
        nameEn: "Dr. Sheikh Arifur Rahman (Bipul)",
        specialtyBn: "চর্ম, এলার্জি ও যৌনরোগ বিশেষজ্ঞ",
        specialtyEn: "Skin, Allergy & Sexual Health Specialist",
        department: "dermatology-trichology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), ডিডিভি (চর্ম ও যৌন - বিএসএমএমইউ), এমডি (থিসিস), BMDC Reg: A-43912",
        designationBn: "সাবেক কনসালটেন্ট, শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী",
        visitingDaysBn: "সপ্তাহে নির্ধারিত দিনে (যোগাযোগ সাপেক্ষে)",
        visitingHoursBn: "বিকাল ৪:০০ - রাত ৮:০০",
        serialPhone: "01898221111",
        consultationFeeBn: "৳৮০০ - ৳১,০০০",
        consultantProfileUrl: "/consultants/dr-shekh-arifur-rahman-bipul",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও বিএসএমএমইউ ডিডিভি",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_skin_02",
        nameBn: "ডাঃ সিফাত সায়মা",
        nameEn: "Dr. Sifat Sayma",
        specialtyBn: "চর্ম, যৌন, এলার্জি বিশেষজ্ঞ ও ডার্মাটো সার্জন",
        specialtyEn: "Skin, VD, Allergy Specialist & Dermatosurgeon",
        department: "dermatology-trichology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমডি (চর্ম ও যৌনরোগ), BMDC Reg: A-61204",
        designationBn: "কনসালটেন্ট (চর্ম ও যৌন), চট্টগ্রাম মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী",
        visitingDaysBn: "প্রতি বৃহস্পতিবার",
        visitingHoursBn: "বিকাল ৩:০০ - রাত ৮:০০",
        serialPhone: "01898221111",
        consultationFeeBn: "৳৮০০",
        consultantProfileUrl: "/consultants/dr-sifat-sayma",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও চমেক কনসালটেন্ট",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_skin_03",
        nameBn: "ডাঃ নয়ন চন্দ্র দেবনাথ",
        nameEn: "Dr. Noyon Chandra Debnath",
        specialtyBn: "চর্ম, যৌন ও এলার্জি রোগ বিশেষজ্ঞ",
        specialtyEn: "Skin, Allergy & Venereology Specialist",
        department: "dermatology-trichology",
        degreesBn: "এমবিবিএস (সিওমেক), বিসিএস (স্বাস্থ্য), সিসিডি (বারডেম), ডিডিভি (বিএসএমএমইউ), BMDC Reg: A-55219",
        designationBn: "কনসালটেন্ট (চর্ম ও যৌন), ২৫০ শয্যা আধুনিক জেলা সদর হাসপাতাল, ফেনী",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (বিকাল চেম্বার)",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৮:৩০",
        serialPhone: "01898221111",
        consultationFeeBn: "৳৬০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-noyon-chandra-debnath",
        featuredBadgeBn: "ফেনী সদর হাসপাতাল কনসালটেন্ট",
        partnerStatus: true,
      },
    ],
  },
];

export const HAIR_FALL_SKIN_DERMATOLOGIST_GUIDE: BlogPost = {
  slug: "hair-fall-dandruff-skin-dermatologist-guide",
  titleBn:
    "চুল পড়া, খুশকি ও ত্বকের চুলকানি: ডার্মাটোলজিস্ট ও চর্ম-যৌন রোগ বিশেষজ্ঞ গাইড ২০২৬ | হেলথ ক্লাব",
  titleEn:
    "Hair Fall, Dandruff & Skin Itching in Feni: Dermatologist & Skin Care Guide 2026",
  excerptBn:
    "অতিরিক্ত চুল পড়া, মাথার তীব্র খুশকি বা ত্বকের চুলকানি ও অ্যালার্জিতে কোন চর্মরোগ বিশেষজ্ঞ দেখাবেন? স্টেরয়েড ক্রিমের অপব্যবহার রোধ, ফেনী সদরের শীর্ষ ডার্মাটোলজিস্ট, রক্ত ও হরমোন টেস্টে ১০-৩০% মেম্বার ছাড়: 01886-763849।",
  excerptEn:
    "Clinical guide to excessive hair fall, stubborn dandruff, fungal infections and skin allergies: avoiding toxic OTC steroid creams, top dermatologists in Feni Sadar, with 10-30% Health Club member lab discounts.",
  category: "dermatology-guide",
  categoryNameBn: "চর্ম ও এলার্জি সেবা গাইড",
  categoryNameEn: "Dermatology & Skin Care",
  publishedDate: "2026-10-31",
  modifiedDate: "2026-10-31",
  readTimeBn: "১১ মিনিট পাঠ",
  readTimeEn: "11 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "ডার্মাটোলজি ও ট্রাইকোলজি রিসার্চ ডেস্ক",
    roleEn: "Dermatology & Trichology Research Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৩১ অক্টোবর, ২০২৬",
  },
  coverImage: "/images/blog/best-skin-specialists-in-feni.webp",
  coverImageAlt:
    "Hair Fall Dandruff and Skin Itching Dermatologist Guide Feni 2026",
  tags: [
    "চুল পড়ার ডাক্তার ফেনী",
    "চর্ম বিশেষজ্ঞ ডাক্তার ফেনী",
    "মাথার খুশকি দূর করার উপায়",
    "ত্বকের চুলকানি ও এলার্জি চিকিৎসা",
    "স্টেরয়েড ক্রিমের ক্ষতিকর প্রভাব",
    "hair fall dermatologist feni",
    "dandruff skin specialist feni",
    "skin allergy doctor in feni",
  ],
  metaKeywords: [
    "চুল পড়ার ডাক্তার ফেনী",
    "চর্ম ও যৌন রোগ বিশেষজ্ঞ ফেনী",
    "মাথার তীব্র খুশকি দূর করার উপায়",
    "ত্বকের চুলকানি ও এলার্জির ওষুধ",
    "চুল পড়া বন্ধ করার ঘরোয়া উপায়",
    "hair fall doctor in feni",
    "dermatologist in feni sadar",
    "skin doctor consultation feni",
    "serum ferritin tsh test cost feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "চুল পড়ার মূল কারণ: হঠাৎ অতিরিক্ত চুল পড়ার (Telogen Effluvium) পেছনে রক্তে আয়রন ও ফেরিটিনের ঘাটতি, থাইরয়েড হরমোনের ভারসাম্যহীনতা (TSH) বা ডেঙ্গু/টাইফয়েড পরবর্তী শারীরিক দুর্বলতা অন্যতম প্রধান কারণ।",
    "খুশকি বনাম সোরিয়াসিস: সাধারণ খুশকি হলো সেবোরিক ডার্মাটাইটিস (ম্যালাসেসিয়া ছত্রাকজনিত)। কিন্তু মাথার চামড়ায় মোটা রূপালি আঁশের মতো স্তর পড়লে ও রক্তপাত হলে তা স্ক্যাল্প সোরিয়াসিস হতে পারে।",
    "ফার্মেসির স্টেরয়েড ক্রিমের মারাত্মক ক্ষতি: চিকিৎসকের পরামর্শ ছাড়া ক্লোবেটাসল বা বেটামিথাসনযুক্ত ক্রিম দীর্ঘদিন মুখে বা গায়ে লাগালে চামড়া পাতলা হয়ে যায়, রক্তনালী দৃশ্যমান হয় এবং মুখে অস্বাভাবিক রোম জন্মায়।",
    "দাদ (Ringworm) ও স্ক্যাবিসের সতর্কতা: দাদ হলে গরম পানি দিয়ে ধোয়া এবং পুরো পরিবার একসাথে স্ক্যাবিসের চিকিৎসা না নিলে চুলকানি বারবার ফিরে আসে।",
    "ফেনী সদর পার্টনার সুবিধা: হেলথ ক্লাব কার্ডধারীদের জন্য ফেনী সদরের পার্টনার ল্যাবে সিরাম ফেরিটিন, টিএসএইচ, ভিটামিন ডি ও ফাঙ্গাল টেস্টে ১০-৩০% সরাসরি ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "প্রতিদিন ১০০টির বেশি চুল পড়া, সিঁথি চওড়া হয়ে যাওয়া বা মাথার চামড়ায় তীব্র খুশকি ও চুলকানি দেখা দিলে বিএমডিসি নিবন্ধিত ডার্মাটোলজিস্ট (চর্ম ও যৌনরোগ বিশেষজ্ঞ) দেখানো জরুরি। রক্তস্বল্পতা, থাইরয়েড ও পুষ্টি ঘাটতি নির্ণয়ে রক্ত পরীক্ষা ছাড়া কোনো অ্যান্টি-হেয়ারফল শ্যাম্পু ফলপ্রসূ হয় না। এছাড়া গায়ে চুলকানি হলে ফার্মেসি থেকে স্টেরয়েড ক্রিম মাখা সম্পূর্ণ বর্জনীয়। ফেনী সদরে অনুমোদিত পার্টনার ল্যাবে হেলথ ক্লাব মেম্বার কার্ডে চর্মরোগ-সংক্রান্ত রক্ত ও হরমোন টেস্টে ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Losing more than 100 hair strands daily, scalp scaling, or chronic itching requires consultation with a BMDC-registered Dermatologist rather than commercial anti-hair fall shampoos. Testing for Ferritin, TSH, and Vitamin D is essential. Never use OTC steroid creams for fungal infections. In Feni Sadar, Health Club members receive 10-30% direct discounts on dermatology lab panels.",
    quickTakeawaysBn: [
      "ডার্মাটোলজিস্ট দেখাবেন: অতিরিক্ত চুল পড়া, গোল গোল টাক (Alopecia), দাদ ও সোরিয়াসিসে।",
      "পরীক্ষা: সিরাম ফেরিটিন (আয়রন রিজার্ভ), সিরাম টিএসএইচ ও ভিটামিন ডি৩ পরীক্ষা।",
      "বর্জনীয়: চর্মরোগে ফার্মেসি থেকে স্টেরয়েডযুক্ত মিশ্রিত ক্রিম কিনে মাখা সম্পূর্ণ নিষিদ্ধ।",
      "ফেনী সদর পার্টনার ল্যাবে মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "সিরাম ফেরিটিন টেস্ট (Serum Ferritin - Iron Reserve)",
        regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সিরাম টিএসএইচ থাইরয়েড টেস্ট (Serum TSH)",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ফাঙ্গাল স্ক্র্যাপিং কেওএইচ মাউন্ট (Skin Scraping KOH)",
        regularPriceRangeBn: "৳৩০০ - ৳৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সিরাম ভিটামিন ডি৩ টেস্ট (Serum 25-OH Vitamin D)",
        regularPriceRangeBn: "৳২,০০০ - ৳৩,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বারদের জন্য উল্লেখিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "চুল পড়া বা ত্বকের চুলকানিকে অধিকাংশ মানুষ সাধারণ সমস্যা মনে করে অবহেলা করেন এবং চটকদার তেল, শ্যাম্পু বা ফার্মেসি থেকে ক্ষতিকর স্টেরয়েড ক্রিম কিনে মাখেন। ফলে রোগের উপশম না হয়ে উল্টো স্কিন অ্যাট্রোফি বা মাথার ফলিকল নষ্ট হয়ে স্থায়ী টাক দেখা দেয়। চর্মরোগবিদ্যা (Dermatology) আধুনিক চিকিৎসাবিজ্ঞানের একটি বিশেষায়িত শাখা যা সুনির্দিষ্ট রোগ নির্ণয়ের ওপর প্রতিষ্ঠিত।",
    "## অতিরিক্ত চুল পড়া ও খুশকির মূল কারণ কী এবং কখন ডাক্তার দেখাবেন?\n\nপ্রতিদিন ৫০ থেকে ১০০টি চুল স্বাভাবিক নিয়মে পড়তে পারে। কিন্তু চুল যদি অস্বাভাবিক হারে পড়তে থাকে, তবে নিচের কারণগুলো খতিয়ে দেখা জরুরি:\n\n| ক্লিনিক্যাল কারণ | উপসর্গের প্রকৃতি | প্রয়োজনীয় ডায়াগনস্টিক পরীক্ষা |\n| :--- | :--- | :--- |\n| **টেলোজেন এফ্লুভিয়াম** | জ্বর, ডেঙ্গু, অপারেশন বা সন্তান প্রসবের ২-৩ মাস পর হঠাৎ প্রচুর চুল পড়া | রক্তের সিবিসি ও সিরাম ফেরিটিন (আয়রন ঘাটতি) |\n| **অ্যান্ড্রোজেনেটিক অ্যালোপেসিয়া** | পুরুষদের কপাল চওড়া হওয়া ও নারীদের সিঁথি ফাঁকা হয়ে পাতলা হয়ে যাওয়া | ডিএইচটি ও হরমোন লেভেল মূল্যায়ন |\n| **অ্যালোপেসিয়া এরিয়াটা** | মাথার নির্দিষ্ট জায়গায় এক টাকার কয়েনের মতো গোল হয়ে সম্পূর্ণ চুল উঠে যাওয়া | অটোইমিউন স্ক্রিনিং ও ডার্মাটোস্কপি |\n| **সেবোরিক ডার্মাটাইটিস (খুশকি)** | মাথায় হলুদ তেলতেলে আঁশ, তীব্র চুলকানি ও ভ্রু বা নাকের পাশে লালচে ভাব | ক্লিনিক্যাল স্ক্যাল্প এক্সামিনেশন |\n| **থাইরয়েড হরমোন সমস্যা** | চুল অতিরিক্ত শুষ্ক ও রুক্ষ হয়ে পাতলা হওয়া, সাথে ওজন বৃদ্ধি বা ক্লান্তি | সিরাম টিএসএইচ (TSH) টেস্ট |",
    "## ফার্মেসি থেকে কেনা স্টেরয়েড ক্রিমের মারাত্মক অপব্যবহার\n\nআমাদের দেশে দাদ (Ringworm) বা যেকোনো চুলকানিতে ফার্মেসি থেকে ডার্মোমিক্স বা ট্রায়ালোন জাতীয় ক্লোবেটাসলযুক্ত স্টেরয়েড ক্রিম ব্যবহার করার মারাত্মক প্রবণতা রয়েছে।\n\nস্টেরয়েড ক্রিম সাময়িকভাবে চুলকানি কমালেও এটি ছত্রাকের খাদ্য হিসেবে কাজ করে। এর ফলে ছত্রাক ত্বকের গভীরে ছড়িয়ে যায় (Tinea Incognito), চামড়া কাগজের মতো পাতলা হয়ে ফেটে যায় এবং মুখে ব্যবহার করলে স্থায়ী ব্রন ও কালচে দাগ তৈরি হয়। ত্বকের যেকোনো সমস্যায় বিএমডিসি নিবন্ধিত চর্ম বিশেষজ্ঞের পরামর্শ ছাড়া কোনো ওষুধ ব্যবহার করা আত্মঘাতী।",
    "## ফেনী সদর হাসপাতালে চর্ম ও যৌনরোগ চিকিৎসা সেবা\n\nফেনী ২৫০ শয্যা জেনারেল হাসপাতালের স্কিন ও ভিডি বহির্বিভাগে মাত্র ৳১০ সরকারি টিকেটে অভিজ্ঞ কনসালটেন্ট চিকিৎসকদের পরামর্শ পাওয়া যায়। বিস্তারিত চেম্বার ও ক্লিনিক তথ্যের জন্য [ফেনীর সেরা চর্ম বিশেষজ্ঞ ডাক্তার তালিকা](/blog/best-skin-specialists-in-feni) এবং [ল্যাব টেস্ট মূল্য তালিকা](/blog/feni-medical-test-price-list) অনুসরণ করুন।",
  ],
  doctorGroups: HAIR_FALL_SKIN_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে চুল পড়া ও ত্বকের অ্যালার্জির সঠিক চিকিৎসা গ্রহণ",
    pointsBn: [
      {
        title: "১ম ধাপ: ওভার-দ্য-কাউন্টার স্টেরয়েড ক্রিম বন্ধ করুন",
        desc: "ফার্মেসি থেকে নিজে নিজে স্টেরয়েড বা কম্বিনেশন ক্রিম লাগানো বন্ধ করুন। এটি ত্বকের স্থায়ী ক্ষতি করে।",
      },
      {
        title: "২য় ধাপ: রক্তে পুষ্টি ও হরমোন ঘাটতি নির্ণয়",
        desc: "চুল পড়ার অন্তর্নিহিত কারণ জানতে সিরাম ফেরিটিন, টিএসএইচ ও ভিটামিন ডি৩ পরীক্ষা করান।",
      },
      {
        title: "৩য় ধাপ: ডার্মাটোলজিস্টের পরামর্শ ও চিকিৎসা শুরু",
        desc: "রিপোর্ট অনুযায়ী নির্দিষ্ট অ্যান্টি-ফাঙ্গাল, মিনোক্সিডিল বা পিআরপি থেরাপির বিষয়ে চর্ম বিশেষজ্ঞের সিদ্ধান্ত নিন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বারশিপ ছাড় উপভোগ",
        desc: "ফেনী সদরের অনুমোদিত পার্টনার ল্যাবে রক্ত ও হরমোন টেস্টে মেম্বার কার্ড দেখিয়ে ১০-৩০% সাশ্রয় নিশ্চিত করুন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "অতিরিক্ত চুল পড়া ও খুশকির মূল কারণ কী এবং কখন ডাক্তার দেখাবেন?",
      questionEn: "What causes excessive hair fall and dandruff, and when to see a doctor?",
      answerBn:
        "রক্তস্বল্পতা, আয়রন/ফেরিটিনের ঘাটতি, থাইরয়েডের সমস্যা এবং মাথার ম্যালাসেসিয়া ছত্রাকজনিত খুশকি চুল পড়ার প্রধান কারণ। চুল দ্রুত পাতলা হতে থাকলে বা দিনে ১০০টির বেশি চুল পড়লে কালবিলম্ব না করে চর্ম বিশেষজ্ঞ দেখানো উচিত।",
      answerEn:
        "Iron deficiency anemia, thyroid dysregulation, and fungal seborrheic dermatitis are primary triggers of hair loss. Consult a dermatologist if shedding exceeds 100 strands daily or progressive thinning occurs.",
    },
    {
      questionBn: "ত্বকের চুলকানিতে ফার্মেসি থেকে স্টেরয়েড ক্রিম মাখার মারাত্মক ক্ষতি কী?",
      questionEn: "What are the hazards of using OTC steroid creams for skin itching?",
      answerBn:
        "স্টেরয়েড ক্রিম ছত্রাককে ধ্বংস করার বদলে ছড়িয়ে দেয়, ত্বকের স্বাভাবিক রোগপ্রতিরোধ ক্ষমতা নষ্ট করে, চামড়া পাতলা করে ফেলে এবং মুখে ব্যবহারে অস্বাভাবিক রোম ও স্থায়ী লালচে ভাব সৃষ্টি করে।",
      answerEn:
        "Steroid creams exacerbate fungal infections (Tinea Incognito), cause epidermal atrophy, cutaneous striae, telangiectasia, and topical steroid addiction.",
    },
    {
      questionBn: "দাদ (Fungal Ringworm) কীভাবে স্থায়ীভাবে নিরাময় করা সম্ভব?",
      questionEn: "How to cure ringworm fungal infections permanently?",
      answerBn:
        "চর্ম বিশেষজ্ঞের নির্দেশমতো টানা ৪ থেকে ৬ সপ্তাহ পূর্ণ মেয়াদে খাওয়ার ও মাখার অ্যান্টিফাঙ্গাল ওষুধ ব্যবহার করতে হবে। কাপড় গরম পানিতে ধুয়ে রোদে শুকানো এবং আক্রান্ত স্থান শুকনো রাখা স্থায়ী নিরাময়ের মূল শর্ত।",
      answerEn:
        "Completing a full 4-6 week course of prescribed oral and topical antifungals, washing clothes in hot water, and keeping skin folds dry are mandatory for permanent fungal eradication.",
    },
    {
      questionBn: "ফেনী সদর হাসপাতালে চর্ম ও যৌনরোগ চিকিৎসা সেবা কীভাবে পাওয়া যায়?",
      questionEn: "How to access dermatology care at Feni Sadar Hospital?",
      answerBn:
        "ফেনী ২৫০ শয্যা জেলা সদর হাসপাতালের চর্ম ও যৌনরোগ বহির্বিভাগে মাত্র ১০ টাকার সরকারি টিকেটে বিশেষজ্ঞ চিকিৎসকের পরামর্শ ও প্রয়োজনীয় সরকারি ওষুধ পাওয়া যায়।",
      answerEn:
        "Feni 250-Bed General Hospital provides specialist dermatology consultations at the Skin & VD OPD for a nominal ৳10 government ticket.",
    },
  ],
  relatedSlugs: [
    "best-skin-specialists-in-feni",
    "feni-all-medical-test-price-list",
    "feni-sadar-hospital-guide",
    "feni-allergy-asthma-test-guide",
  ],
};

