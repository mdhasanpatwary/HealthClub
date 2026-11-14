import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const CHILD_RESPIRATORY_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "pediatric-respiratory-specialists",
    departmentNameBn: "শিশু স্বাস্থ্য ও রেসপিরেটরি বিশেষজ্ঞ (নিউমোনিয়া ও শ্বাসকষ্ট)",
    departmentNameEn: "Pediatric Respiratory Specialists",
    iconName: "Baby",
    descriptionBn:
      "শিশুর নিউমোনিয়া, ব্রঙ্কিওলাইটিস, দীর্ঘমেয়াদী অ্যালার্জিক কাশি ও হাঁপানি ব্যবস্থাপনায় ফেনীর শীর্ষ শিশু বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_pedia_01",
        nameBn: "ডাঃ আনিসুর রহমান রাসেল",
        nameEn: "Dr. Anisur Rahman Russel",
        specialtyBn: "নবজাতক, শিশু ও কিশোর রোগ বিশেষজ্ঞ",
        specialtyEn: "Neonatal & Child Health Specialist",
        department: "pediatric-respiratory-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমসিপিএস (শিশুরোগ), এফসিপিএস (শিশু), পিজিপিএন (আমেরিকা)",
        designationBn: "কনসালটেন্ট (শিশু বিভাগ), কুমিল্লা মেডিকেল কলেজ হাসপাতাল",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (বিকাল চেম্বার)",
        visitingHoursBn: "বিকাল ৩:০০ - রাত ৮:০০",
        serialPhone: "01898221111",
        consultationFeeBn: "৳৬০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-anisur-rahman-russel",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও শিশু পুষ্টি ফেলো",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_pedia_02",
        nameBn: "ডাঃ মোঃ আসিফুল আমিন",
        nameEn: "Dr. Md. Asiful Amin",
        specialtyBn: "নবজাতক ও শিশু রোগ বিশেষজ্ঞ",
        specialtyEn: "Pediatrician & Child Health Specialist",
        department: "pediatric-respiratory-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), ডিসিএইচ (বিএসএমএমইউ), এফসিপিএস (শিশুরোগ - ফাইনাল পর্ব)",
        designationBn: "মেডিকেল অফিসার, ২৫০ শয্যা আধুনিক জেলা সদর হাসপাতাল, ফেনী",
        chamberNameBn: "ফেনী মেডিকেল সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের পশ্চিম পাশে, এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (বিকাল ও সন্ধ্যা)",
        visitingHoursBn: "বিকাল ৪:৩০ - রাত ৮:৩০",
        serialPhone: "01819612345",
        consultationFeeBn: "৳৬০০",
        consultantProfileUrl: "/consultants/dr-md-asiful-amin",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও সদর হাসপাতাল চিকিৎসক",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_pedia_03",
        nameBn: "অধ্যাপক ডা: বিমল চন্দ্র দাস",
        nameEn: "Prof. Dr. Bimal Chandra Das",
        specialtyBn: "নবজাতক ও প্রবীণ শিশু রোগ বিশেষজ্ঞ",
        specialtyEn: "Senior Pediatrician & Child Health Specialist",
        department: "pediatric-respiratory-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), ডিসিএইচ, এমডি (শিশু)",
        designationBn: "অধ্যাপক ও প্রাক্তন বিভাগীয় প্রধান, আব্দুল মালেক উকিল মেডিকেল কলেজ হাসপাতাল",
        chamberNameBn: "উপশম জেনারেল হাসপাতাল",
        chamberAddressBn: "মহিপাল হাইওয়ে জংশন, ফেনী",
        visitingDaysBn: "প্রতি বুধবার ও শুক্রবার",
        visitingHoursBn: "বিকাল ৪:০০ - রাত ৮:০০",
        serialPhone: "01864846888",
        consultationFeeBn: "৳৭০০",
        consultantProfileUrl: "/consultants/prof-dr-biml-chandra-das",
        featuredBadgeBn: "অধ্যাপক ও সিনিয়র শিশু বিশেষজ্ঞ",
      },
    ],
  },
];

export const CHILD_RESPIRATORY_PEDIATRICIAN_GUIDE: BlogPost = {
  slug: "child-frequent-cough-breathing-pediatrician-guide",
  titleBn:
    "বাচ্চার ঘন ঘন সর্দি-কাশি, শ্বাসকষ্ট ও নিউমোনিয়া: শিশু বিশেষজ্ঞ ও পেডিয়াট্রিক পালমোনোলজিস্ট গাইড ২০২৬ | হেলথ ক্লাব",
  titleEn:
    "Child Cough, Breathing Difficulty & Pneumonia in Feni: Pediatrician Care Guide 2026",
  excerptBn:
    "শিশুর বারবার সর্দি-কাশি, বুকের খাঁচা ডেবে যাওয়া শ্বাসকষ্ট বা নিউমোনিয়ায় কোন শিশু বিশেষজ্ঞ দেখাবেন? কাশির সিরাপ ও অ্যান্টিবায়োটিকের ঝুঁকি, ফেনী সদরের শিশু ডাক্তার, চেস্ট এক্স-রেতে ১০-৩০% মেম্বার ছাড়: 01886-763849।",
  excerptEn:
    "Clinical guide to recurrent cough, wheezing, bronchiolitis and childhood pneumonia: WHO danger signs, hazards of self-prescribing adult cough syrups, top pediatricians in Feni Sadar, with 10-30% Health Club member lab discounts.",
  category: "pediatric-guide",
  categoryNameBn: "শিশু ও নবজাতক সেবা গাইড",
  categoryNameEn: "Pediatrics & Neonatal Care",
  publishedDate: "2026-10-31",
  modifiedDate: "2026-10-31",
  readTimeBn: "১২ মিনিট পাঠ",
  readTimeEn: "12 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "পেডিয়াট্রিক কেয়ার ও চাইল্ড হেলথ রিসার্চ ডেস্ক",
    roleEn: "Pediatric Care & Child Health Research Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৩১ অক্টোবর, ২০২৬",
  },
  coverImage: "/images/blog/best-child-specialists-in-feni.webp",
  coverImageAlt:
    "Child Cough Breathing Difficulty and Pneumonia Pediatrician Guide Feni 2026",
  tags: [
    "বাচ্চার কাশির ডাক্তার ফেনী",
    "শিশুর নিউমোনিয়া লক্ষণ",
    "বাচ্চার শ্বাসকষ্ট হলে করণীয়",
    "ফেনী শিশু বিশেষজ্ঞ ডাক্তার",
    "শিশুকে কাশির সিরাপ খাওয়ানোর ক্ষতি",
    "child cough specialist feni",
    "pediatrician in feni",
    "child pneumonia breathing difficulty",
  ],
  metaKeywords: [
    "বাচ্চার কাশির ডাক্তার ফেনী",
    "শিশুর নিউমোনিয়ার লক্ষণ ও চিকিৎসা",
    "বাচ্চার ঘন ঘন সর্দি কাশি কেন হয়",
    "শিশুর শ্বাসকষ্ট হলে প্রাথমিক চিকিৎসা",
    "ফেনী শিশু রোগ বিশেষজ্ঞ ডাক্তার",
    "child cough doctor in feni",
    "pediatrician feni sadar hospital",
    "who imci pneumonia danger signs",
    "child chest x ray cost feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "সাধারণ ঠান্ডা বনাম নিউমোনিয়ার পার্থক্য: সাধারণ সর্দি-কাশিতে শিশু হাসিখুশি থাকে ও স্বাভাবিক খায়। কিন্তু নিউমোনিয়া হলে দ্রুত শ্বাস নেওয়া (Tachypnea), বুকের খাঁচার নিচের অংশ ভেতরে ডেবে যাওয়া (Chest Indrawing) ও বাঁশির মতো সাঁই-সাঁই শব্দ হয়।",
    "ডব্লিউএইচও নির্দেশিত শ্বাস গণনার নিয়ম: ২ থেকে ১১ মাস বয়সী শিশুর প্রতি মিনিটে ৫০ বারের বেশি এবং ১ থেকে ৫ বছর বয়সী শিশুর ৪০ বারের বেশি শ্বাস নেওয়া নিউমোনিয়ার নিশ্চিত সংকেত।",
    "কাশির সিরাপের মারাত্মক ঝুঁকি: বিশ্ব স্বাস্থ্য সংস্থার (WHO) কঠোর নির্দেশনা অনুযায়ী ২ বছরের কম বয়সী শিশুকে কখনো চিকিৎসকের প্রেসক্রিপশন ছাড়া অ্যান্টিহিস্টামিন বা কফ সিরাপ খাওয়ানো যাবে না; এটি শ্বাসনালী বন্ধ করে দিতে পারে।",
    "জরুরি বিপদচিহ্ন (Danger Signs): শিশু মায়ের বুকের দুধ বা পানি গিলতে না পারা, অতিরিক্ত নিস্তেজ হয়ে ঘুমানো, ঠোঁট নীল হওয়া বা খিঁচুনি হলে কালবিলম্ব না করে হাসপাতালে নিতে হবে।",
    "ফেনী সদর পার্টনার সুবিধা: হেলথ ক্লাব মেম্বারদের জন্য পার্টনার ডায়াগনস্টিক সেন্টারে ডিজিটাল পেডিয়াট্রিক চেস্ট এক্স-রে ও রক্ত পরীক্ষায় ১০-৩০% সরাসরি মেম্বার ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "বাচ্চার সর্দি-কাশির সাথে যদি দ্রুত শ্বাস নেওয়া, শ্বাস নেওয়ার সময় বুকের খাঁচা পেটের ভেতরে ডেবে যাওয়া, সাঁই-সাঁই শব্দ বা দুধ খেতে অনীহা দেখা দেয়, তবে এটি নিউমোনিয়ার লক্ষণ এবং তাৎক্ষণিক বিএমডিসি নিবন্ধিত শিশু বিশেষজ্ঞ (পেডিয়াট্রিশিয়ান) দেখানো জরুরি। ফার্মেসি থেকে নিজে নিজে কাশির সিরাপ বা অ্যান্টিবায়োটিক ড্রপ খাওয়ানো মারাত্মক বিপজ্জনক। ফেনী সদরে অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব মেম্বার কার্ডে শিশুদের এক্স-রে ও রক্ত পরীক্ষায় ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Recurrent child cough with fast breathing, subcostal chest indrawing, wheezing, or feeding refusal indicates severe pneumonia requiring an immediate BMDC-registered Pediatrician. Never administer OTC cough syrups to infants. In Feni Sadar, Health Club members receive 10-30% direct discounts on pediatric chest radiography and diagnostic blood panels.",
    quickTakeawaysBn: [
      "শিশু বিশেষজ্ঞ দেখাবেন: দ্রুত শ্বাস নেওয়া, বুকের খাঁচা ডেবে যাওয়া, দীর্ঘমেয়াদী অ্যালার্জিক কাশি ও নিউমোনিয়ায়।",
      "বিপদচিহ্ন: বুকের দুধ পান করতে না পারা, নিস্তেজ হয়ে যাওয়া বা খিঁচুনি হলে সরাসরি জরুরি হাসপাতালে যান।",
      "বর্জনীয়: ২ বছরের কম বয়সী শিশুদের চিকিৎসকের পরামর্শ ছাড়া কাশির সিরাপ খাওয়ানো সম্পূর্ণ নিষিদ্ধ।",
      "ফেনী সদর পার্টনার ল্যাবে মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ডিজিটাল চেস্ট এক্স-রে পেডিয়াট্রিক (Digital Chest X-Ray Pediatric)",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "কমপ্লিট ব্লাড কাউন্ট ও সিআরপি (CBC with CRP)",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "হাসপাতাল ডে-কেয়ার নেবুলাইজেশন সেশন (Nebulization)",
        regularPriceRangeBn: "৳১০০ - ৳২০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সিরাম আইজিই অ্যালার্জি স্ক্রিনিং (Serum Total IgE)",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বারদের জন্য উল্লেখিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "শিশুদের রোগপ্রতিরোধ ক্ষমতা বড়দের চেয়ে অনেক সংবেদনশীল হওয়ায় ঋতু পরিবর্তনের সাথে সাথে প্রায় প্রতিটি পরিবারেই বাচ্চার ঠান্ডা-কাশি লেগে থাকে। তবে অধিকাংশ অভিভাবকের বড় ভুল হলো ফার্মেসি থেকে নিজে নিজে প্রাপ্তবয়স্কদের কাশির সিরাপ বা অ্যান্টিবায়োটিক কিনে শিশুকে খাওয়ানো। এর ফলে ওষুধের পার্শ্বপ্রতিক্রিয়ায় শিশুর ব্রেন ডিপ্রেশন ও অ্যান্টিবায়োটিক রেজিস্ট্যান্সের মতো ভয়ংকর ক্ষতি হতে পারে।",
    "## বাচ্চার সাধারণ সর্দি-কাশি বনাম নিউমোনিয়ার লক্ষণ কীভাবে আলাদা করবেন?\n\nবিশ্ব স্বাস্থ্য সংস্থার সমন্বিত শিশুকালীন রোগ ব্যবস্থাপনা (IMCI) প্রটোকল অনুযায়ী পার্থক্যগুলো চিহ্নিত করুন:\n\n| ক্লিনিক্যাল উপসর্গ | সাধারণ ভাইরাল ঠান্ডা-কাশি | ব্রঙ্কিওলাইটিস বা চাইল্ডহুড অ্যাজমা | ব্যাকটেরিয়াল নিউমোনিয়া |\n| :--- | :--- | :--- | :--- |\n| **জ্বরের মাত্রা** | মৃদু জ্বর (৯৯°-১০০°F) বা জ্বরহীন | মৃদু জ্বর ও বারবার কাশি | তীব্র উচ্চ জ্বর (১০২°-১০৪°F) ও শরীর কাঁপুনি |\n| **শ্বাস নেওয়ার গতি** | স্বাভাবিক গতিতে শ্বাস নেয় | বুকে বাঁশির মতো সাঁই-সাঁই শব্দ (Wheezing) | অস্বাভাবিক দ্রুত শ্বাস নেওয়া (Tachypnea) |\n| **বুকের ওঠানামা** | বুক স্বাভাবিকভাবে ওঠা-নামা করে | পেটের পেশি ব্যবহারে কষ্ট হয় | শ্বাস নেওয়ার সময় বুকের খাঁচা গভীরে ডেবে যায় |\n| **খাদ্যগ্রহণ ও আচরণ** | স্বাভাবিক খেলাধুলা করে ও দুধ পান করে | কাশি ও শ্বাসকষ্টে ঘুম ভেঙে যায় | নিস্তেজ হয়ে পড়ে, দুধ টানতে পারে না বা বমি করে |\n| **চিকিৎসার প্রকৃতি** | কুসুম গরম পানি ও স্বাভাবিক পরিচর্যা | নেবুলাইজেশন ও অ্যালার্জি নিয়ন্ত্রণ | জরুরি অক্সিজেন, হাসপাতালে ভর্তি ও অ্যান্টিবায়োটিক |",
    "## শিশুকে কাশির সিরাপ খাওয়ানোর মারাত্মক স্বাস্থ্যঝুঁকি\n\nআমেরিকান একাডেমি অফ পেডিয়াট্রিক্স (AAP) এবং বাংলাদেশ পেডিয়াট্রিক অ্যাসোসিয়েশনের নির্দেশনা অনুযায়ী, শিশুদের কাশির সিরাপে থাকা সিডেটিভ ও ডেক্সট্রোমিথরফেন শিশুর শ্বাসকেন্দ্রকে অবশ করে দিতে পারে। সাধারণ কাশির জন্য ঘরের স্বাভাবিক বাতাস আর্দ্র রাখা, স্যালাইন ওয়াটার ড্রপ দিয়ে নাক পরিষ্কার করা এবং ১ বছরের বেশি বয়সী শিশুদের কুসুম গরম পানিতে খাঁটি মধু ও লেবুর রস খাওয়ানো অত্যন্ত নিরাপদ।",
    "## ফেনী সদর হাসপাতালে শিশু স্বাস্থ্য ও এনআইসিইউ সেবা\n\nফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সার্বক্ষণিক ডেডিকেটেড শিশু ওয়ার্ড, স্ক্যানু (SCANU) এবং শিশু বিশেষজ্ঞদের জরুরি চিকিৎসা ব্যবস্থা রয়েছে। মাত্র ৳১০ সরকারি টিকেটে বিশেষজ্ঞ পরামর্শ ও নেবুলাইজেশন পাওয়া যায়। বিস্তারিত তথ্যের জন্য [ফেনীর সেরা শিশু বিশেষজ্ঞ তালিকা](/blog/best-child-specialists-in-feni) এবং [ইমার্জেন্সি সেবা ডিরেক্টরি](/blog/feni-emergency-services-guide) অনুসরণ করুন।",
  ],
  doctorGroups: CHILD_RESPIRATORY_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে বাচ্চার সর্দি-কাশি ও শ্বাসকষ্টের সঠিক চিকিৎসা নির্বাচন",
    pointsBn: [
      {
        title: "১ম ধাপ: বাচ্চার প্রতি মিনিটের শ্বাস গণনা করুন",
        desc: "শিশু যখন শান্ত থাকে তখন ১ মিনিট ঘড়ি দেখে তার বুকের ওঠানামা গণনা করুন। শ্বাস দ্রুত হলে সতর্ক হোন।",
      },
      {
        title: "২য় ধাপ: কোনো ওটিসি কাশির সিরাপ খাওয়াবেন না",
        desc: "ফার্মেসির পরামর্শে কাশির সিরাপ বা অ্যান্টিবায়োটিক না দিয়ে স্যালাইন নেজাল ড্রপ দিয়ে শিশুর নাক পরিষ্কার রাখুন।",
      },
      {
        title: "৩য় ধাপ: শিশু বিশেষজ্ঞের পরামর্শ ও নেবুলাইজেশন",
        desc: "বুকে সাঁই-সাঁই শব্দ বা খাঁচা ডেবে গেলে অনতিবিলম্বে শিশু বিশেষজ্ঞের শরণাপন্ন হয়ে সঠিক ডোজের অ্যারোসল বা নেবুলাইজার নিন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বারশিপে সাশ্রয়",
        desc: "ফেনী সদরের পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বার কার্ড প্রদর্শন করে ডিজিটাল চেস্ট এক্স-রে ও ল্যাব টেস্টে ১০-৩০% ছাড় নিন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "বাচ্চার সাধারণ সর্দি-কাশি বনাম নিউমোনিয়ার লক্ষণ কীভাবে আলাদা করবেন?",
      questionEn: "How to differentiate between common cold and pneumonia in children?",
      answerBn:
        "সাধারণ ঠান্ডায় শিশু হাসিখুশি থাকে এবং স্বাভাবিক দুধ খায়। কিন্তু নিউমোনিয়ায় শিশু অস্বাভাবিক দ্রুত শ্বাস নেয়, শ্বাস নেওয়ার সময় বুকের নিচের খাঁচা ভেতরে ডেবে যায়, উচ্চ জ্বর থাকে এবং বুকের দুধ টানতে পারে না।",
      answerEn:
        "A common cold involves mild cough while maintaining playful behavior. Pneumonia presents with fast breathing, subcostal chest indrawing, high fever, and inability to breastfeed or drink fluids.",
    },
    {
      questionBn: "বাচ্চাদের কাশির সিরাপ খাওয়ানো কেন নিষেধ?",
      questionEn: "Why are over-the-counter cough syrups discouraged in young children?",
      answerBn:
        "বিশ্ব স্বাস্থ্য সংস্থার মতে, শিশুদের কাশির সিরাপে থাকা উপাদানের কারণে শ্বাসনালী সংকুচিত হয়ে শ্বাসকষ্ট বাড়তে পারে এবং শিশুর মস্তিষ্কের শ্বাসকেন্দ্র অবশ হওয়ার ঝুঁকি থাকে। তাই চিকিৎসকের পরামর্শ ছাড়া কাশির সিরাপ খাওয়ানো সম্পূর্ণ অনুচিত।",
      answerEn:
        "WHO and pediatric societies advise against OTC cough syrups in young children as they can cause respiratory depression, sedation, and severe adverse drug reactions without clinical benefit.",
    },
    {
      questionBn: "বাচ্চার শ্বাসকষ্ট হলে কখন ১ মিনিটও দেরি না করে হাসপাতালে যেতে হবে?",
      questionEn: "When is pediatric breathing difficulty a medical emergency?",
      answerBn:
        "বাচ্চার বুকের খাঁচা পেটের ভেতরে ঢুকে যাওয়া, ঠোঁট বা জিহ্বা নীল বর্ণ ধারণ করা, অতিরিক্ত নিস্তেজ হয়ে ঘুমানো অথবা খিঁচুনি দেখা দিলে তাৎক্ষণিক অক্সিজেন সুবিধাযুক্ত জরুরি হাসপাতালে যেতে হবে।",
      answerEn:
        "Severe chest indrawing, central cyanosis (blue lips), lethargy, grunting, or convulsions require immediate emergency hospital admission and oxygen therapy.",
    },
    {
      questionBn: "ফেনী সদর হাসপাতালে শিশুদের জরুরি নেবুলাইজেশন ও চিকিৎসা সুবিধা আছে কি?",
      questionEn: "Are pediatric emergency nebulization and care available at Feni Sadar Hospital?",
      answerBn:
        "হ্যাঁ, ফেনী ২৫০ শয্যা জেনারেল হাসপাতালের জরুরি বিভাগ ও শিশু ওয়ার্ডে সার্বক্ষণিক অক্সিজেন, নেবুলাইজেশন এবং স্ক্যানু (SCANU) সুবিধা কার্যকর রয়েছে। বহির্বিভাগের সরকারি টিকেট ফি মাত্র ১০ টাকা।",
      answerEn:
        "Yes, Feni 250-Bed General Hospital maintains 24/7 pediatric emergency triage, nebulization, oxygen therapy, and a Special Care Newborn Unit (SCANU) at subsidized government fees.",
    },
  ],
  relatedSlugs: [
    "best-child-specialists-in-feni",
    "feni-emergency-services-guide",
    "feni-x-ray-digital-dr-cost-guide",
    "feni-all-medical-test-price-list",
  ],
};

