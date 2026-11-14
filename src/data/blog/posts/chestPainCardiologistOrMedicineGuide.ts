import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const CHEST_PAIN_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "cardiology-specialists",
    departmentNameBn: "হৃদরোগ ও কার্ডিওলজি বিশেষজ্ঞ (হার্ট ও রক্তনালী)",
    departmentNameEn: "Cardiologists & Heart Specialists",
    iconName: "HeartPulse",
    descriptionBn:
      "বুকে ভারী চাপ, শ্বাসকষ্টসহ ব্যথা বাম হাত বা চোয়ালে ছড়ানো, বুক ধড়ফড় এবং উচ্চ রক্তচাপজনিত জটিলতায় ফেনীর অভিজ্ঞ কার্ডিওলজিস্টবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_card_01",
        nameBn: "ডাঃ আরমান বিন আবদুল্লাহ",
        nameEn: "Dr. Arman Bin Abdullah",
        specialtyBn: "কার্ডিওলজিস্ট ও হৃদরোগ বিশেষজ্ঞ",
        specialtyEn: "Cardiologist & Heart Specialist",
        department: "cardiology-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমডি (কার্ডিওলজি), সিসিডি (বারডেম), BMDC Reg: A-52119",
        designationBn: "কনসালটেন্ট (কার্ডিওলজি), ২৫০ শয্যা জেনারেল হাসপাতাল, ফেনী",
        chamberNameBn: "ভাইটাল রিসার্চ ডায়াগনস্টিক সেন্টার",
        chamberAddressBn: "শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (বিকাল চেম্বার)",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৯:০০",
        serialPhone: "01819389274",
        consultationFeeBn: "৳৮০০",
        consultantProfileUrl: "/consultants/dr-arman-bin-abdullah",
        featuredBadgeBn: "সদর হাসপাতাল কনসালটেন্ট ও কার্ডিওলজিস্ট",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_card_02",
        nameBn: "সহকারী অধ্যাপক ডা. গোলাম সদরুদ্দীন শামীম",
        nameEn: "Asst. Prof. Dr. Golam Sadruddin Shamim",
        specialtyBn: "হৃদরোগ, উচ্চ রক্তচাপ ও মেডিসিন বিশেষজ্ঞ",
        specialtyEn: "Cardiology, Hypertension & Internal Medicine",
        department: "cardiology-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), ডি-কার্ড (এনআইসিভিডি), এমসিপিএস (মেডিসিন), BMDC Reg: A-32890",
        designationBn: "সহকারী অধ্যাপক (কার্ডিওলজি বিভাগ), চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল",
        chamberNameBn: "ফেনী ক্লিনিক",
        chamberAddressBn: "গ্র্যান্ড ট্রাঙ্ক রোড (বড় মসজিদ সংলগ্ন), ফেনী",
        visitingDaysBn: "প্রতি বৃহস্পতি ও শুক্রবার",
        visitingHoursBn: "বিকাল ৪:০০ - রাত ৮:০০",
        serialPhone: "01711142512",
        consultationFeeBn: "৳৮০০ - ৳১,০০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-golam-sadruddin-shamim",
        featuredBadgeBn: "চমেক সহকারী অধ্যাপক ও এনআইসিভিডি ফেলো",
      },
    ],
  },
  {
    department: "internal-medicine-specialists",
    departmentNameBn: "মেডিসিন ও ইন্টারনাল কেয়ার বিশেষজ্ঞ (গ্যাস্ট্রিক ও সিস্টেমিক রোগ)",
    departmentNameEn: "Internal Medicine Specialists",
    iconName: "Stethoscope",
    descriptionBn:
      "বুকজ্বালা, অম্বল, দীর্ঘমেয়াদী বদহজম, মাংসপেশির টান ও সাধারণ শারীরিক অসুস্থতায় ফেনীর শীর্ষ মেডিসিন বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_med_01",
        nameBn: "ডাঃ মোঃ জাবের আবেদীন",
        nameEn: "Dr. Md. Jaber Abedin",
        specialtyBn: "মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞ",
        specialtyEn: "Internal Medicine & Diabetes Specialist",
        department: "internal-medicine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (মেডিসিন), সিসিডি (বারডেম), BMDC Reg: A-49812",
        designationBn: "কনসালটেন্ট (মেডিসিন বিভাগ), ফেনী ডায়াবেটিক ও জেনারেল হাসপাতাল",
        chamberNameBn: "ইউনাইটেড মেডিকেল সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের বিপরীতে, এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (শুক্রবার ব্যতীত)",
        visitingHoursBn: "সন্ধ্যা ৬:০০ - রাত ৯:০০",
        serialPhone: "01824917777",
        consultationFeeBn: "৳৭০০",
        consultantProfileUrl: "/consultants/dr-md-jaber-abedin",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও মেডিসিন কনসালটেন্ট",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_med_02",
        nameBn: "ডাঃ কাওসার উদ্দিন শোয়েব",
        nameEn: "Dr. Kawsar Uddin Shoaib",
        specialtyBn: "মেডিসিন, ডায়াবেটিস ও অ্যাজমা বিশেষজ্ঞ",
        specialtyEn: "Internal Medicine & Chest Disease",
        department: "internal-medicine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (মেডিসিন), এমডি (ইন্টারনাল মেডিসিন), BMDC Reg: A-58432",
        designationBn: "কনসালটেন্ট (মেডিসিন), ২৫০ শয্যা জেনারেল হাসপাতাল, ফেনী",
        chamberNameBn: "লাইফ কেয়ার ডায়াগনস্টিক সেন্টার",
        chamberAddressBn: "বড় জামে মসজিদের পূর্ব পাশে, ট্রাঙ্ক রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন বিকাল ও সন্ধ্যা",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৮:৩০",
        serialPhone: "01882462650",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-kawsar-uddin-shoaib",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও এফসিপিএস কনসালটেন্ট",
        partnerStatus: true,
      },
    ],
  },
];

export const CHEST_PAIN_CARDIOLOGIST_OR_MEDICINE_GUIDE: BlogPost = {
  slug: "chest-pain-palpitation-cardiologist-or-medicine-guide",
  titleBn:
    "বুকে ব্যথা ও বুক ধড়ফড়: কার্ডিওলজিস্ট নাকি মেডিসিন বিশেষজ্ঞ? হার্ট অ্যাটাক বনাম গ্যাস্ট্রিক পেইন গাইড ২০২৬ | হেলথ ক্লাব",
  titleEn:
    "Chest Pain & Palpitation in Feni: Cardiologist or Medicine Specialist? Heart Attack vs Gastric Pain Guide 2026",
  excerptBn:
    "বুকে চাপ, চিনচিন ব্যথা বা বুক ধড়ফড় করলে কার্ডিওলজিস্ট নাকি মেডিসিন ডাক্তার দেখাবেন? হার্ট অ্যাটাক বনাম গ্যাস্ট্রিক পেইন চেনার ক্লিনিক্যাল উপায়, ফেনী সদরের বিশেষজ্ঞ ডাক্তার, ইসিজি ও ইকো টেস্টে ১০-৩০% মেম্বার ছাড়: 01886-763849।",
  excerptEn:
    "Clinical guide to differentiating chest pain: heart attack vs gastric GERD, choosing between cardiologist and medicine specialist, emergency golden hour triage in Feni Sadar, and 10-30% Health Club member test discounts.",
  category: "cardiology-guide",
  categoryNameBn: "হৃদরোগ ও কার্ডিওলজি গাইড",
  categoryNameEn: "Cardiology & Heart Care",
  publishedDate: "2026-10-31",
  modifiedDate: "2026-10-31",
  readTimeBn: "১১ মিনিট পাঠ",
  readTimeEn: "11 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "ক্লিনিক্যাল ট্রায়াজ ও কার্ডিওভাসকুলার রিসার্চ ডেস্ক",
    roleEn: "Clinical Triage & Cardiovascular Research Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৩১ অক্টোবর, ২০২৬",
  },
  coverImage: "/images/blog/best-cardiologists-in-feni.webp",
  coverImageAlt:
    "Chest Pain and Palpitation Cardiologist or Medicine Specialist Guide Feni 2026",
  tags: [
    "বুকে ব্যথা কোন ডাক্তার দেখাবো",
    "বুক ধড়ফড় করলে করণীয়",
    "হার্ট অ্যাটাক বনাম গ্যাস্ট্রিক ব্যথা",
    "ফেনী হার্ট বিশেষজ্ঞ ডাক্তার",
    "ফেনী মেডিসিন ডাক্তার তালিকা",
    "chest pain doctor feni",
    "cardiologist or medicine doctor",
    "heart attack symptoms bangla",
  ],
  metaKeywords: [
    "বুকে ব্যথা কোন ডাক্তার দেখাবো",
    "বুক ধড়ফড় করলে কোন ডাক্তার দেখাবেন",
    "হার্ট অ্যাটাক বনাম গ্যাস্ট্রিক পেইন",
    "বুকে চিনচিন ব্যথা কিসের লক্ষণ",
    "ফেনী হার্ট ডাক্তার চেম্বার",
    "ফেনী মেডিসিন বিশেষজ্ঞ ডাক্তার",
    "chest pain cardiologist or medicine specialist",
    "palpitation doctor in feni",
    "heart attack vs gerd chest pain",
    "ecg echo test cost in feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "হার্টের ব্যথা বনাম গ্যাস্ট্রিক ব্যথা: হার্টের ব্যথায় বুকের মাঝখানে বা বামপাশে ভারী পাথরের মতো চাপ অনুভূত হয় যা বাম হাত, ঘাড় বা চোয়ালে ছড়ায় এবং ঠাণ্ডা ঘাম দেয়। গ্যাস্ট্রিক ব্যথায় বুকজ্বালা ও টক ঢেকুর থাকে।",
    "কার্ডিওলজিস্ট দেখানোর লক্ষণ: হাঁটার সময় বুকে চাপ লাগা, বুক ধড়ফড় (Palpitation), হঠাৎ দম বন্ধ হয়ে আসা এবং বিশ্রামে থাকলে উপশম বোধ করা।",
    "মেডিসিন ডাক্তার দেখানোর লক্ষণ: খাওয়ার পর বুকজ্বালা, খালি পেটে পেটে জ্বালাপোড়া, কাশির সাথে বুকে চিনচিন ব্যথা বা পেশির ব্যথায় শরীর নাড়ালে তীব্রতা বৃদ্ধি।",
    "জরুরি গোল্ডেন আওয়ার সতর্কতা: বুকের ব্যথার সাথে অজ্ঞান হওয়া, নীল বর্ণ ধারণ বা প্রচণ্ড শ্বাসকষ্ট দেখা দিলে প্রাথমিক চেম্বারে অপেক্ষা না করে সরাসরি ফেনী সদর হাসপাতাল জরুরি বিভাগে যেতে হবে।",
    "ফেনী সদর পার্টনার সুবিধা: হেলথ ক্লাব মেম্বার কার্ড থাকলে অনুমোদিত ল্যাবে ১২-লিড ডিজিটাল ইসিজি, ২ডি ইকো ও ট্রোপোনিন-আই টেস্টে ১০-৩০% সরাসরি মেম্বার ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "বুকে ভারী পাথরের মতো চাপ, বাম হাত বা চোয়ালে ব্যথা ছড়ানো, শ্বাসকষ্ট ও অতিরিক্ত ঠাণ্ডা ঘাম হলে এটি সম্ভাব্য হার্ট অ্যাটাকের লক্ষণ এবং অনতিবিলম্বে কার্ডিওলজিস্ট (হৃদরোগ বিশেষজ্ঞ) দেখানো বা হাসপাতালের সিসিইউতে যাওয়া জরুরি। অপরদিকে, বুকজ্বালা, টক ঢেকুর, খাবার খাওয়ার পর পেটের উপরিভাগে জ্বালাপোড়া বা খালি পেটে অস্বস্তি হলে মেডিসিন বিশেষজ্ঞ দেখাবেন। ফেনী সদরে অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবে হেলথ ক্লাব কার্ডে ইসিজি, ইকো ও রক্ত পরীক্ষায় ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Crushing chest pressure radiating to the left arm or jaw with cold sweats indicates a cardiac emergency requiring an immediate Cardiologist or CCU admission. Conversely, burning sensations with acid regurgitation and food triggers indicate GERD/peptic disease best evaluated by an Internal Medicine specialist. Health Club members receive 10-30% direct discounts on ECG, Echo, and cardiac labs in Feni Sadar.",
    quickTakeawaysBn: [
      "কার্ডিওলজিস্ট: বুকের মাঝখানে ভারী চাপ, শারীরিক পরিশ্রমে ব্যথা বৃদ্ধি, বুক ধড়ফড় ও শ্বাসকষ্ট।",
      "মেডিসিন বিশেষজ্ঞ: খাওয়ার পরে বুকজ্বালা, টক ঢেকুর, বদহজম, গ্যাস ও মাংসপেশির চিনচিন টান।",
      "গোল্ডেন আওয়ার প্রটোকল: তীব্র বুক ব্যথায় অ্যান্টি-আলসারেন্ট (গ্যাস্ট্রিকের ওষুধ) খেয়ে ঘরে সময় নষ্ট করবেন না।",
      "ফেনী সদর পার্টনার ল্যাবে মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ডিজিটাল ১২-লিড ইসিজি (Digital 12-Lead ECG)",
        regularPriceRangeBn: "৳২০০ - ৳৪০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "২ডি কালার ডপলার ইকোকার্ডিওগ্রাফি (2D Echo)",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ট্রোপোনিন-আই কোয়ান্টিটেটিভ টেস্ট (Troponin-I)",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ভিডিও এন্ডোস্কপি আপার জিআই (Upper GI Endoscopy)",
        regularPriceRangeBn: "৳২,৫০০ - ৳৪,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার কার্ডিয়াক ও ডায়াগনস্টিক সেন্টারে মেম্বারদের জন্য নির্ধারিত ডিসকাউন্ট প্রযোজ্য।",
  },
  introParagraphsBn: [
    "বুকে ব্যথা বা বুক ধড়ফড় করা মানবদেহের সবচেয়ে ভীতিকর লক্ষণগুলোর একটি। অধিকাংশ মানুষ বুকে সামান্য চিনচিন ব্যথা অনুভব করলেই একে 'গ্যাসের ব্যথা' বলে ভুল করেন এবং এন্টাসিড বা ওমিপ্রাজল খেয়ে ঘরে বসে থাকেন। এর ফলে সম্ভাব্য হার্ট অ্যাটাকের ক্ষেত্রে জীবনরক্ষাকারী প্রথম ৬০ মিনিট বা 'গোল্ডেন আওয়ার' নষ্ট হয়ে প্রাণঘাতী ঝুঁকি তৈরি হয়। সঠিক সময়ে সঠিক বিশেষজ্ঞ ডাক্তারের কাছে পৌঁছানোই হলো এ ধরনের সংকট মোকাবেলার প্রধান উপায়।",
    "## বুকে ব্যথা হলে বুঝবেন কীভাবে এটি হার্টের ব্যথা নাকি গ্যাস্ট্রিকের পেইন?\n\nবুকে ব্যথার প্রকৃত উৎস চিহ্নিত করতে নিচের পার্থক্যগুলো পর্যবেক্ষণ করুন:\n\n| ক্লিনিক্যাল বৈশিষ্ট্য | হৃদরোগ বা হার্ট অ্যাটাক (কার্ডিওলজিস্ট) | গ্যাস্ট্রিক অ্যাসিড রিফ্লাক্স ও জিইআরডি (মেডিসিন) |\n| :--- | :--- | :--- |\n| **ব্যথার ধরন** | বুকে ভারী পাথরের মতো চাপ, পিষ্ট হওয়ার অনুভূতি | বুকের খাঁচায় জ্বালাপোড়া ও টক স্বাদ |\n| **ব্যথা ছড়ানোর স্থান** | বাম হাত, কাঁধ, ঘাড়, চোয়াল বা পিঠে ছড়িয়ে যায় | সাধারণত পেটের উপরিভাগ থেকে বুক বরাবর উঠে আসে |\n| **কখন তীব্র হয়** | সিঁড়ি দিয়ে উঠলে, দ্রুত হাঁটলে বা ভারী কাজ করলে | তৈলাক্ত খাবার খাওয়ার পর বা শোয়ার ভঙ্গিমায় |\n| **সহযোগী লক্ষণ** | অতিরিক্ত ঠাণ্ডা ঘাম, তীব্র শ্বাসকষ্ট, বমি বমি ভাব | টক ঢেকুর, পেট ফাঁপা, গ্যাস ও মুখে তিতকুটে স্বাদ |\n| **বিশ্রামের প্রভাব** | কিছুক্ষণ বসে বিশ্রাম নিলে ব্যথা কিছুটা কমতে পারে | বিশ্রাম বা অ্যান্টি-আলসারেন্ট সিরাপে সাময়িক উপশম |",
    "## বুক ধড়ফড় ও চিনচিন ব্যথায় কখন কার্ডিওলজিস্ট আর কখন মেডিসিন ডাক্তার দেখাবেন?\n\nহৃদযন্ত্রের প্রধান বিশেষজ্ঞ হলেন **কার্ডিওলজিস্ট**। আপনার যদি উচ্চ রক্তচাপ (High BP), ডায়াবেটিস বা উচ্চ কোলেস্টেরল থাকে এবং হঠাৎ বুকের মাঝখানে চাপ অনুভব করেন বা কারণ ছাড়াই হার্ট দ্রুত বিট করতে থাকে (Palpitation), তবে দ্রুত কার্ডিওলজিস্টের পরামর্শ নিন। কার্ডিওলজিস্ট একটি ১২-লিড ডিজিটাল ইসিজি এবং প্রয়োজনে ২ডি ইকোকার্ডিওগ্রাফির মাধ্যমে হার্টের ছন্দ ও পাম্পিং ফাংশন তাৎক্ষণিক মূল্যায়ন করেন।\n\nঅপরদিকে, যদি বুক ব্যথার সাথে খাবারের সরাসরি সম্পর্ক থাকে, পেট ফুলে যাওয়া, কোষ্ঠকাঠিন্য, দীর্ঘমেয়াদী কাশি বা হালকা পেশির টান থাকে, তবে **ইন্টারনাল মেডিসিন বিশেষজ্ঞ** দেখানো সমীচীন। মেডিসিন চিকিৎসক শারীরিক লক্ষণ বিশদ পর্যালোচনা করে গ্যাস্ট্রিক, খাদ্যনালীর সংক্রমণ, ফুসফুসের নিউমোনিয়া বা অ্যানিমিয়ার মতো সিস্টেমিক কারণ চিহ্নিত করতে পারেন।",
    "## ফেনী সদর হাসপাতালে হার্টের জরুরি চিকিৎসা ও পরীক্ষা সুবিধা\n\nফেনী ২৫০ শয্যা আধুনিক জেলা সদর হাসপাতালের জরুরি বিভাগে সার্বক্ষণিক ইসিজি ও জরুরি ট্রায়াজ ব্যবস্থা কার্যকর। মাত্র ৳১০ সরকারি টিকেটে টিকিট কেটে বহির্বিভাগে বিশেষজ্ঞ কনসালটেন্ট দেখানো যায়। তবে তীব্র বুক ব্যথায় জরুরি বিভাগের সিসিইউ (করোনারি কেয়ার ইউনিট) শয্যা এবং জীবনরক্ষাকারী অক্সিজেন সহায়তা পাওয়া যায়। জরুরি অ্যাম্বুলেন্স বা হটলাইনে যোগাযোগে [ফেনী জরুরি সেবা গাইড](/blog/feni-emergency-services-guide) এবং [কার্ডিয়াক টেস্ট গাইড](/blog/feni-cardiac-test-guide) অনুসরণ করুন।",
  ],
  doctorGroups: CHEST_PAIN_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে বুকে ব্যথা ও বুক ধড়ফড়ের সঠিক বিশেষজ্ঞ নির্বাচন ও পদক্ষেপ",
    pointsBn: [
      {
        title: "১ম ধাপ: ব্যথার তীব্রতা ও রেড-ফ্ল্যাগ যাচাই",
        desc: "বুকে পাথরের মতো ভারী চাপ, শ্বাসকষ্ট ও ঠাণ্ডা ঘাম থাকলে ১ মিনিটও দেরি করবেন না। এটি জরুরি হার্ট অ্যাটাকের সংকেত।",
      },
      {
        title: "২য় ধাপ: ডিজিটাল ইসিজি ও ট্রোপোনিন-আই টেস্ট",
        desc: "প্রাথমিক চেম্বার বা জরুরি ল্যাবে দ্রুত ১২-লিড ইসিজি করান। কার্ডিয়াক এনজাইম রক্তে বাড়লে হার্ট অ্যাটাক নিশ্চিত হওয়া যায়।",
      },
      {
        title: "৩য় ধাপ: কার্ডিওলজিস্ট বনাম মেডিসিন কনসালটেশন",
        desc: "ইসিজি স্বাভাবিক এবং ব্যথা খাবার সংশ্লিষ্ট হলে মেডিসিন বিশেষজ্ঞ দেখান। ইসিজিতে পরিবর্তন থাকলে অনতিবিলম্বে কার্ডিওলজিস্টের পরামর্শ নিন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বার সুবিধা গ্রহণ",
        desc: "ফেনী সদরের পার্টনার ল্যাবে ইকো, ইটিটি, ইসিজি ও লিপিড প্রোফাইল টেস্টে কার্ড দেখিয়ে ১০-৩০% মেম্বার ছাড় নিশ্চিত করুন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "বুকে ব্যথা হলে বুঝবেন কীভাবে এটি হার্টের ব্যথা নাকি গ্যাস্ট্রিকের পেইন?",
      questionEn: "How to tell if chest pain is cardiac or gastric?",
      answerBn:
        "হার্টের ব্যথায় বুকের মাঝখানে ভারী চাপ থাকে যা বাম হাত, পিঠ বা চোয়ালে ছড়ায় এবং ঠাণ্ডা ঘাম ও শ্বাসকষ্ট হয়। হাঁটাচলায় এই ব্যথা বৃদ্ধি পায়। গ্যাস্ট্রিক ব্যথায় সাধারণত জ্বালাপোড়া ও টক ঢেকুর থাকে যা খাওয়ার পর বা শুয়ে থাকলে বাড়ে।",
      answerEn:
        "Cardiac pain feels like a heavy squeezing pressure radiating to the left arm or jaw with cold sweating and breathlessness. Gastric pain feels like a burning sensation behind the breastbone with acid regurgitation.",
    },
    {
      questionBn: "বুক ধড়ফড় (Palpitation) করলে কোন ডাক্তারের কাছে যাবেন?",
      questionEn: "Which doctor to consult for heart palpitation?",
      answerBn:
        "বুক ধড়ফড়ের সাথে মাথা ঘোরা, দুর্বলতা বা শ্বাসকষ্ট থাকলে প্রথমে কার্ডিওলজিস্ট দেখাবেন। রক্তস্বল্পতা, থাইরয়েডের সমস্যা বা দুশ্চিন্তাজনিত কারণে ধড়ফড় হলে মেডিসিন বিশেষজ্ঞের পরামর্শ নেওয়া উপযুক্ত।",
      answerEn:
        "If palpitations occur with dizziness, shortness of breath, or weakness, consult a cardiologist first. If related to anemia, anxiety, or thyroid issues, an internal medicine specialist should be consulted.",
    },
    {
      questionBn: "ফেনী সদর হাসপাতালে হার্টের জরুরি চিকিৎসা ও সিসিইউ সুবিধা আছে কি?",
      questionEn: "Are CCU and emergency heart care available in Feni Sadar Hospital?",
      answerBn:
        "হ্যাঁ, ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে করোনারি কেয়ার ইউনিট (সিসিইউ), জরুরি ইসিজি ও সরকারি সাবসিডি মূল্যে কার্ডিয়াক সেবা ২৪ ঘণ্টা চালু রয়েছে। সরকারি টিকেটের ফি মাত্র ১০ টাকা।",
      answerEn:
        "Yes, Feni 250-Bed General Hospital maintains a functional CCU, 24/7 emergency ECG, and subsidized cardiology care at ৳10 OPD ticket fee.",
    },
    {
      questionBn: "হার্ট অ্যাটাকের লক্ষণ দেখা দিলে প্রথম ৬০ মিনিটে কী করা উচিত?",
      questionEn: "What should be done during the golden hour of a heart attack?",
      answerBn:
        "রোগীকে শান্তভাবে শুইয়ে দিন, আঁটসাঁট পোশাক ঢিলা করুন, কোনো শারীরিক পরিশ্রম করতে দেবেন না এবং অবিলম্বে নিকটস্থ সিসিইউ হাসপাতাল বা ফেনী সদর জরুরি বিভাগে নিয়ে যান (হটলাইন: 0331-74011 বা ৯৯৯)।",
      answerEn:
        "Keep the patient resting calmly, loosen tight clothing, avoid physical exertion, and immediately transport them to the nearest emergency cardiac center or Feni Sadar Hospital (Hotline: 0331-74011 or 999).",
    },
  ],
  relatedSlugs: [
    "best-cardiologists-in-feni",
    "best-medicine-doctors-in-feni",
    "feni-cardiac-ecg-echo-ett-test-guide",
    "feni-emergency-services-guide",
  ],
};

