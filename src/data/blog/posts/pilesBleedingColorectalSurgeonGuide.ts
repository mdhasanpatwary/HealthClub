import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const PILES_BLEEDING_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "colorectal-laser-surgeons",
    departmentNameBn: "কলোরেক্টাল ও পাইলস লেজার সার্জন (মলদ্বারের আধুনিক চিকিৎসা)",
    departmentNameEn: "Colorectal & Laser Proctology Surgeons",
    iconName: "ShieldCheck",
    descriptionBn:
      "ব্যথাহীন পাইলস লেজার সার্জারি (LHP), ফিশার চিকিৎসা ও ফিস্টুলা লেজার সিলিংয়ে (FiLaC) অভিজ্ঞ ফেলোশিপপ্রাপ্ত কলোরেক্টাল বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_piles_01",
        nameBn: "সহকারী অধ্যাপক ডাঃ মোঃ হারুন অর-রশিদ",
        nameEn: "Asst. Prof. Dr. Md. Harun Or-Rashid",
        specialtyBn: "জেনারেল, কলোরেক্টাল, ল্যাপারোস্কোপিক ও পাইলস লেজার সার্জন",
        specialtyEn: "General, Colorectal & Laser Piles Surgeon",
        department: "colorectal-laser-surgeons",
        degreesBn:
          "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (সার্জারি), এমআরসিএস (ইউকে), ফেলোশিপ ইন কলোরেক্টাল সার্জারি (সিঙ্গাপুর), এফএসিএস (আমেরিকা), BMDC Reg: A-42318",
        designationBn: "সহকারী অধ্যাপক (সার্জারি বিভাগ), ঢাকা মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "নিরাময় ডায়াগনস্টিক এন্ড কনসালটেশন সেন্টার",
        chamberAddressBn: "জিরো পয়েন্ট, গ্র্যান্ড ট্রাঙ্ক রোড, ফেনী",
        visitingDaysBn: "প্রতি শুক্রবার",
        visitingHoursBn: "বিকাল ৩:৩০ - রাত ৮:০০",
        serialPhone: "01815583960, 01869865543",
        consultationFeeBn: "৳৮০০ - ৳১,০০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-md-harun-or-rshid",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও সিঙ্গাপুর ফেলো সার্জন",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_piles_02",
        nameBn: "ডাঃ তানভীর আহমেদ (সনেট)",
        nameEn: "Dr. Tanveer Ahmed Sonet",
        specialtyBn: "কলোরেক্টাল, পাইলস লেজার ও জেনারেল সার্জন",
        specialtyEn: "Colorectal & Laser Proctology Surgeon",
        department: "colorectal-laser-surgeons",
        degreesBn:
          "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (সার্জারি), ফেলো ল্যাপারোস্কপিক সার্জারি (ভারত), এমএস (কলোরেক্টাল সার্জারি - বিএসএমএমইউ), BMDC Reg: A-51377",
        designationBn: "কলোরেক্টাল সার্জন, বিএসএমএমইউ (পিজি হাসপাতাল)",
        chamberNameBn: "ইউনাইটেড মেডিকেল সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের বিপরীতে, এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতি বৃহস্পতিবার",
        visitingHoursBn: "সন্ধ্যা ৬:০০ - রাত ৮:৩০",
        serialPhone: "01824917777",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-tanbhir-ahmed-snet",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও বিএসএমএমইউ সার্জন",
        partnerStatus: true,
      },
    ],
  },
  {
    department: "endo-colorectal-surgeons",
    departmentNameBn: "এন্ডোস্কপিক ও জেনারেল প্রোক্টোলজি সার্জন",
    departmentNameEn: "Endoscopic & General Proctology Surgeons",
    iconName: "Stethoscope",
    descriptionBn:
      "ভিডিও প্রোক্টোস্কপি, সিগময়েডোস্কপি ও মলদ্বারের জটিল ফিস্টুলা নিরাময়ে অভিজ্ঞ সার্জনবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_piles_03",
        nameBn: "ডাঃ রাজীব গুহ",
        nameEn: "Dr. Rajib Guha",
        specialtyBn: "জেনারেল, এন্ডোল্যাপারোস্কপিক ও কলোরেক্টাল সার্জন",
        specialtyEn: "General & Colorectal Specialist Surgeon",
        department: "endo-colorectal-surgeons",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (সার্জারি), এন্ডোস্কপিক ইন্টারভেনশনে প্রশিক্ষিত (GLELC), BMDC Reg: A-54128",
        designationBn: "কলোরেক্টাল সার্জন, কুমিল্লা জেনারেল হাসপাতাল",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতি রবিবার",
        visitingHoursBn: "বিকাল ৩:০০ - বিকাল ৫:৩০",
        serialPhone: "01898221111, 01898445555",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-rajib-guha",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও এন্ডো-কলোরেক্টাল সার্জন",
        partnerStatus: true,
      },
    ],
  },
];

export const PILES_BLEEDING_COLORECTAL_SURGEON_GUIDE: BlogPost = {
  slug: "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  titleBn:
    "পাইলস, ফিশার ও পায়ুপথে রক্তক্ষরণ: কলোরেকটাল সার্জন গাইড ও লেজার চিকিৎসা ২০২৬ | হেলথ ক্লাব",
  titleEn:
    "Piles, Fissure & Rectal Bleeding in Feni: Colorectal Surgeon & Laser Treatment Guide 2026",
  excerptBn:
    "মলদ্বারে রক্তপাত, পাইলস বা ফিশারের তীব্র জ্বালা-যন্ত্রণায় কবিরাজি ক্ষার/এসিড বর্জন করে বিএমডিসি নিবন্ধিত কলোরেক্টাল সার্জন দেখান। ব্যথাহীন লেজার পাইলস সার্জারি (LHP), ফেনী সদরের বিশেষজ্ঞ ডাক্তার, ভিডিও প্রোক্টোস্কপিতে ১০-৩০% মেম্বার ছাড়: 01886-763849।",
  excerptEn:
    "Clinical guide to rectal bleeding, piles hemorrhoids, anal fissure and fistula: why to avoid dangerous quack caustic acids, painless diode laser proctology in Feni Sadar, and 10-30% Health Club member discounts.",
  category: "surgery-guide",
  categoryNameBn: "জেনারেল ও ল্যাপারোস্কোপিক সার্জারি গাইড",
  categoryNameEn: "General & Laparoscopic Surgery",
  publishedDate: "2026-10-31",
  modifiedDate: "2026-10-31",
  readTimeBn: "১১ মিনিট পাঠ",
  readTimeEn: "11 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "কলোরেক্টাল ও প্রোক্টোলজি রিসার্চ উইং",
    roleEn: "Colorectal & Proctology Research Wing",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৩১ অক্টোবর, ২০২৬",
  },
  coverImage: "/images/blog/laser-piles-fissure-fistula-feni.webp",
  coverImageAlt:
    "Piles Fissure and Rectal Bleeding Colorectal Surgeon Laser Treatment Guide Feni 2026",
  tags: [
    "পাইলসের ডাক্তার ফেনী",
    "পায়ুপথে রক্ত পড়ার কারণ",
    "পাইলস লেজার অপারেশন খরচ",
    "এনাল ফিশার ও ফিস্টুলা চিকিৎসা",
    "কলোরেক্টাল সার্জন ফেনী",
    "piles bleeding doctor feni",
    "laser piles surgery feni",
    "fistula treatment in feni",
  ],
  metaKeywords: [
    "পাইলসের ডাক্তার ফেনী",
    "পায়ুপথে রক্ত পড়ার কারণ ও প্রতিকার",
    "পাইলস লেজার অপারেশন খরচ ফেনী",
    "এনাল ফিশার ব্যথা কমানোর উপায়",
    "ফেনী কলোরেক্টাল সার্জন তালিকা",
    "piles colorectal surgeon in feni",
    "laser proctology clinic feni",
    "fistula surgery cost in feni",
    "video proctoscopy price feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "রক্তপাতের ধরন দেখে রোগ নির্ণয়: পাইলসে কোনো ব্যথা ছাড়াই তাজা লাল রক্ত ফোঁটায় ফোঁটায় পড়ে ও মাংসপিণ্ড বের হয়। ফিশারে মলত্যাগের সময় ও পরে ব্লেড কাটার মতো তীব্র জ্বালাপোড়া ও সামান্য রক্ত থাকে। ফিস্টুলায় মলদ্বারের পাশে ফোড়া হয়ে অনবরত পুঁজ ও দুর্গন্ধযুক্ত পানি নিঃসরণ হয়।",
    "হাতুড়ে চিকিৎসার ভয়াবহতা: কবিরাজি ক্ষার বা এসিড দিয়ে পোড়ালে মলদ্বারের স্ফিংকটার পেশি স্থায়ীভাবে নষ্ট হয়ে আজীবনের জন্য মল ধরে রাখার ক্ষমতা হারিয়ে যায় (Permanent Fecal Incontinence)।",
    "আধুনিক লেজার চিকিৎসার সুবিধা: কোনো প্রকার কাটাছেঁড়া ও রক্তপাত ছাড়া ১৪৭০ ন্যানোমিটার ডায়োড লেজারের সাহায্যে পাইলস (LHP) ও ফিস্টুলা (FiLaC) সিল করা যায়। রোগী ২৪ ঘণ্টার মধ্যে স্বাভাবিক জীবনে ফেরেন।",
    "কোলন ক্যান্সারের রেড-ফ্ল্যাগ: বয়স্ক ব্যক্তিদের মলত্যাগের অভ্যাসে হঠাৎ পরিবর্তন, কালচে রক্ত এবং ওজন হ্রাস পেলে দ্রুত কোলোনোস্কপি করিয়ে ক্যান্সার স্ক্রিনিং করা জরুরি।",
    "ফেনী সদর পার্টনার সুবিধা: হেলথ ক্লাব মেম্বারদের জন্য পার্টনার হাসপাতাল ও ল্যাবে ভিডিও প্রোক্টোস্কপি, কোলনোর টেস্ট ও ওটি প্যাকেজে ১০-৩০% সরাসরি ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "মলত্যাগের সময় তাজা লাল রক্তপাত, মাংসপিণ্ড বের হওয়া বা তীব্র জ্বালাপোড়ায় কোনো কবিরাজি ক্ষার বা মলম ব্যবহার না করে বিএমডিসি নিবন্ধিত কলোরেক্টাল সার্জন বা জেনারেল সার্জন দেখানো বাধ্যতামূলক। আধুনিক চিকিৎসায় কোনো কাটাছেঁড়া ছাড়া ব্যথাহীন ডে-কেয়ার লেজার সার্জারির (LHP / FiLaC) মাধ্যমে মাত্র ১৫-২০ মিনিটে পাইলস ও ফিস্টুলার স্থায়ী সমাধান সম্ভব। ফেনী সদরে অনুমোদিত পার্টনার হাসপাতাল ও ল্যাবে হেলথ ক্লাব মেম্বার কার্ডে পরীক্ষা ও ওটি প্যাকেজে ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Painless rectal bleeding or tearing defecation pain demands immediate evaluation by a BMDC-registered Colorectal Surgeon, avoiding hazardous quack acids. Modern minimally invasive diode laser proctology (LHP/FiLaC) cures piles and fistulas without open incisions. In Feni Sadar, verified Health Club members receive 10-30% direct discounts on proctoscopy, colonoscopy, and surgical packages.",
    quickTakeawaysBn: [
      "পাইলস (হেমোরয়েড): ব্যথাহীন তাজা লাল রক্তপাত ও মাংসপিণ্ড বের হওয়া।",
      "এনাল ফিশার: মলত্যাগে কাঁচ কাটার মতো তীব্র জ্বালা ও যন্ত্রণাদায়ক ব্যথা।",
      "এনাল ফিস্টুলা: মলদ্বারের পাশে ফোড়া ও নিয়মিত পুঁজ-রক্ত নিঃসরণ।",
      "ফেনী সদর পার্টনার ল্যাবে মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ভিডিও প্রোক্টোস্কপি পরীক্ষা (Video Proctoscopy)",
        regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ভিডিও কোলনোস্কপি পরীক্ষা (Full Colonoscopy)",
        regularPriceRangeBn: "৳৪,৫০০ - ৳৭,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "পাইলস লেজার সার্জারি রেফারেন্স প্যাকেজ (LHP Package)",
        regularPriceRangeBn: "৳২৫,০০০ - ৳৪০,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "এনাল ফিশার লেজার বা ওটি প্যাকেজ (Fissure Package)",
        regularPriceRangeBn: "৳২০,০০০ - ৳৩৫,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার হাসপাতাল ও ক্লিনিকে মেম্বারদের জন্য নির্ধারিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "মলদ্বারের বিভিন্ন সমস্যা নিয়ে সামাজিক সংকোচ ও গোপনীয়তার কারণে রোগীরা চিকিৎসকের কাছে যেতে অনীহা প্রকাশ করেন। এই সুযোগটি নেয় তথাকথিত হাতুড়ে কবিরাজরা। চটকদার বিজ্ঞাপন দেখে 'বিনা অপারেশনে ইনজেকশন বা গাছড়া ক্ষার দিয়ে পোড়ানো'র ফাঁদে পা দিয়ে অসংখ্য মানুষ আজীবনের জন্য মল ধরে রাখার ক্ষমতা হারিয়ে পঙ্গু জীবনযাপন করছেন। চিকিৎসাবিজ্ঞানে পাইলস ও ফিশার অত্যন্ত কার্যকর ও নিরাপদে নিরাময়যোগ্য।",
    "## পাইলস, ফিশার ও ফিস্টুলার রক্তপাতের প্রধান পার্থক্য কী?\n\nলক্ষণ পর্যালোচনা করে আপনার রোগের ধরন সহজে চিহ্নিত করুন:\n\n| ক্লিনিক্যাল লক্ষণ | পাইলস বা হেমোরয়েড | এনাল ফিশার | এনাল ফিস্টুলা বা ভগন্দর |\n| :--- | :--- | :--- | :--- |\n| **রক্তপাতের ধরন** | ব্যথাহীন তাজা লাল রক্ত ফোঁটায় ফোঁটায় বা পিচকারির মতো পড়ে | মলের গায়ে সামান্য রক্তের দাগ লেগে থাকে | পুঁজ ও পানির সাথে মিশ্রিত রক্ত বের হয় |\n| **ব্যথার তীব্রতা** | প্রাথমিক পর্যায়ে কোনো ব্যথা থাকে না | মলত্যাগের সময় ও পরে কাচ কাটার মতো তীব্র অসহ্য ব্যথা | মলদ্বারের পাশে টনটন ব্যথা ও ফোলা ভাব থাকে |\n| **শারীরিক পরিবর্তন** | মলদ্বারে নরম মাংসপিণ্ড বাইরে বের হয়ে আসে | মলদ্বারের মুখে সূক্ষ্ম চির বা চামড়া ফেটে যায় | মলদ্বারের বাইরে ছোট ফুটো থাকে যা দিয়ে পুঁজ বের হয় |\n| **প্রাথমিক চিকিৎসা** | আঁশযুক্ত খাবার, সিটজ বাথ ও লেজার সার্জারি | মল নরম রাখা, অয়েন্টমেন্ট ও স্প্যাজম হ্রাস | এমআরআই ফিস্টুলোগ্রাম ও লেজার সিলিং (FiLaC) |",
    "## আধুনিক ডে-কেয়ার লেজার সার্জারি (LHP & FiLaC) কীভাবে কাজ করে?\n\nঐতিহ্যবাহী পুরোনো পদ্ধতিতে মলদ্বারের মাংস কেটে বাদ দেওয়া হতো, যার ফলে প্রচণ্ড ড্রেসিংয়ের ব্যথা ও হাসপাতালে কয়েকদিন শুয়ে থাকতে হতো। কিন্তু আধুনিক **১৪৭০ ন্যানোমিটার ডায়োড লেজার** পদ্ধতিতে কোনো কাটাছেঁড়া বা ব্যান্ডেজের প্রয়োজন নেই।\n\n- **পাইলস লেজার হেমোরয়েডোপ্লাস্টি (LHP):** মলদ্বারের সুস্থ স্ফিংকটার পেশি সম্পূর্ণ অক্ষত রেখে লেজার ফাইবারের তাপ দিয়ে ফোলা রক্তনালী ভেতর থেকে চুপসে দেওয়া হয়।\n- **ফিস্টুলা লেজার সিলিং (FiLaC):** ফিস্টুলার ভেতরের অস্বাভাবিক সুড়ঙ্গ পথটি লেজার এনার্জি দিয়ে ভেতর থেকে বন্ধ করে দেওয়া হয়। এতে রোগী মাত্র ২৪ থেকে ৪৮ ঘণ্টার মধ্যে স্বাভাবিক কর্মজীবনে ফিরে যান।",
    "## ফেনী সদর হাসপাতালে সরকারি প্রোক্টোলজি ও সার্জারি সেবা\n\nফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সরকারিভাবে মাত্র ৳১০ ওপিডি টিকেটে অভিজ্ঞ সার্জারি কনসালটেন্ট দেখানো যায়। আধুনিক ইনডোর ওটিতে নামমাত্র খরচে প্রোক্টোলজি সার্জারি সম্পন্ন করা সম্ভব। বিস্তারিত তথ্যের জন্য [ফেনী লেজার পাইলস গাইড](/blog/laser-piles-fissure-fistula-treatment-cost-in-feni) এবং [সদর হাসপাতাল নির্দেশিকা](/blog/feni-sadar-hospital-guide) দেখুন।",
  ],
  doctorGroups: PILES_BLEEDING_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে পায়ুপথে রক্তপাতের সঠিক চিকিৎসা নির্বাচন",
    pointsBn: [
      {
        title: "১ম ধাপ: কবিরাজি এসিড বা ক্ষার সম্পূর্ণ বর্জন করুন",
        desc: "মলদ্বারে ক্ষার বা এসিড লাগালে স্থায়ীভাবে স্ফিংকটার পেশি ক্ষতিগ্রস্ত হয়। সর্বদা বিএমডিসি নিবন্ধিত কলোরেক্টাল সার্জন দেখান।",
      },
      {
        title: "২য় ধাপ: ব্যথাহীন ভিডিও প্রোক্টোস্কপি পরীক্ষা",
        desc: "চেম্বারে ব্যথাহীন প্রোক্টোস্কপির মাধ্যমে পাইলসের সঠিক গ্রেড (১ম-৪র্থ) বা ফিশারের গভীরতা নিশ্চিত হোন।",
      },
      {
        title: "৩য় ধাপ: ওষুধ বনাম আধুনিক লেজার চিকিৎসা",
        desc: "প্রাথমিক পাইলস খাদ্যাভ্যাস ও সিটজ বাথে সারে; ৩য়/৪র্থ গ্রেডের পাইলসে কাটাছেঁড়াহীন ডে-কেয়ার লেজার নির্বাচন করুন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বার ছাড় গ্রহণ",
        desc: "ফেনী সদরের পার্টনার ক্লিনিকে মেম্বার কার্ড প্রদর্শন করে প্রোক্টোস্কপি টেস্ট ও ওটি প্যাকেজে ১০-৩০% নিশ্চিত ছাড় নিন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "পাইলস হলে কি সবসময় অপারেশন করতে হয়?",
      questionEn: "Does piles always require surgery?",
      answerBn:
        "না, প্রথম ও দ্বিতীয় গ্রেডের পাইলস উচ্চ আঁশযুক্ত খাবার গ্রহণ, প্রচুর পানি পান, কুসুম গরম পানিতে সিটজ বাথ এবং কোষ্ঠকাঠিন্য দূর করার মাধ্যমে সম্পূর্ণ নিরাময় সম্ভব। কেবল ৩য় ও ৪র্থ গ্রেডের পাইলসে আধুনিক লেজার প্রসিডিউর প্রয়োজন হয়।",
      answerEn:
        "No, grade 1 and 2 hemorrhoids can be managed conservatively with high-fiber diets, adequate hydration, sitz baths, and stool softeners. Only advanced prolapsed piles require minimally invasive laser intervention.",
    },
    {
      questionBn: "পাইলসের কবিরাজি এসিড চিকিৎসায় কী ধরনের স্থায়ী ক্ষতি হয়?",
      questionEn: "What permanent damage is caused by quack acid treatment for piles?",
      answerBn:
        "হাতুড়ে কবিরাজরা মলদ্বারে অ্যাসিড বা ক্ষারীয় পেস্ট লাগালে মলদ্বারের স্ফিংকটার পেশি পুড়ে নষ্ট হয়ে যায়, যার ফলে আজীবনের জন্য মল ধরে রাখার নিয়ন্ত্রণ চিরতরে নষ্ট হয়ে যায় (Fecal Incontinence) এবং মলদ্বার সংকুচিত হয়ে যায়।",
      answerEn:
        "Corrosive acids used by unqualified practitioners destroy the anal sphincter muscles, resulting in irreversible fecal incontinence, anal stricture, and severe pelvic infections.",
    },
    {
      questionBn: "লেজার পাইলস চিকিৎসা (LHP) কি ব্যথাহীন এবং কত দ্রুত সুস্থ হওয়া যায়?",
      questionEn: "Is laser piles surgery painless and how fast is the recovery?",
      answerBn:
        "হ্যাঁ, লেজার সার্জারিতে কোনো ব্লেড বা কাটাছেঁড়া করা হয় না বলে তীব্র ব্যথা ও রক্তপাত থাকে না। রোগী অপারেশনের কয়েক ঘণ্টার মধ্যেই বাসায় ফিরতে পারেন এবং ২৪-৪৮ ঘণ্টার মধ্যে স্বাভাবিক কাজকর্মে যোগ দিতে পারেন।",
      answerEn:
        "Yes, Laser Hemorrhoidoplasty (LHP) avoids surgical incisions and open wounds, minimizing postoperative pain. Patients are discharged the same day and resume normal activities within 24-48 hours.",
    },
    {
      questionBn: "ফেনী সদর হাসপাতালে পাইলস চিকিৎসার ব্যবস্থা কেমন?",
      questionEn: "How is the piles treatment facility at Feni Sadar Hospital?",
      answerBn:
        "ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে বিশেষজ্ঞ সার্জারি কনসালটেন্টগণ নিয়মিত বহির্বিভাগ ও ইনডোরে পাইলস, ফিশার ও ফিস্টুলার চিকিৎসা দেন। সরকারি টিকেটের ফি মাত্র ১০ টাকা।",
      answerEn:
        "Feni 250-Bed General Hospital provides dedicated proctology and general surgery consultations at a ৳10 OPD ticket with subsidized surgical packages.",
    },
  ],
  relatedSlugs: [
    "laser-piles-fissure-fistula-treatment-cost-in-feni",
    "best-surgeons-in-feni",
    "feni-endoscopy-colonoscopy-test-cost-guide",
    "feni-sadar-hospital-guide",
  ],
};

