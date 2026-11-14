import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const STOMACH_PAIN_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "gastro-laparoscopic-surgeons",
    departmentNameBn: "জেনারেল ও ল্যাপারোস্কোপিক সার্জন (অপারেশন ও জরুরি সার্জারি)",
    departmentNameEn: "General & Laparoscopic Surgeons",
    iconName: "ShieldAlert",
    descriptionBn:
      "তীব্র অ্যাপেন্ডিসাইটিস, পিত্তথলির পাথর (Gallstones), হার্নিয়া ও পেটের জরুরি সার্জিক্যাল জটিলতায় অভিজ্ঞ সার্জনবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_surg_01",
        nameBn: "সহযোগী অধ্যাপক ডাঃ এ.কে.এম মুশফিকার হায়দার (সায়েম)",
        nameEn: "Assoc. Prof. Dr. A.K.M. Mushfiqar Haider Sayem",
        specialtyBn: "জেনারেল ও ল্যাপারোস্কপিক সার্জারি বিশেষজ্ঞ ও সার্জন",
        specialtyEn: "General & Laparoscopic Surgeon",
        department: "gastro-laparoscopic-surgeons",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (সার্জারি), এফএমএস (ইন্ডিয়া), ডিপ্লোমা ইন মিনিমাল এক্সেস সার্জারি, BMDC Reg: A-29992",
        designationBn: "সহযোগী অধ্যাপক (সার্জারি বিভাগ), আবদুল মালেক উকিল মেডিকেল কলেজ হাসপাতাল",
        chamberNameBn: "ইস্কয়ার ল্যাব ডায়াগনস্টিক সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের পশ্চিম পাশে, এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতি মঙ্গলবার ও বৃহস্পতিবার",
        visitingHoursBn: "সন্ধ্যা ৬:০০ - রাত ৮:৩০",
        serialPhone: "01829542754",
        consultationFeeBn: "৳৮০০",
        consultantProfileUrl: "/consultants/assoc-prof-dr-e-ke-em-mushfikar-haydar-sayem",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও ল্যাপারোস্কোপিক ফেলো",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_surg_02",
        nameBn: "ডাঃ রাজীব গুহ",
        nameEn: "Dr. Rajib Guha",
        specialtyBn: "জেনারেল, এন্ডোল্যাপারোস্কপিক ও কলোরেক্টাল সার্জন",
        specialtyEn: "General, Endo-Laparoscopic & Colorectal Surgeon",
        department: "gastro-laparoscopic-surgeons",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (সার্জারি), ল্যাপারোস্কপিক ফেলো (SELSB), এন্ডোস্কপি ফেলো (GLELC), BMDC Reg: A-54128",
        designationBn: "জেনারেল ও এন্ডোল্যাপারোস্কপিক সার্জন, কুমিল্লা জেনারেল হাসপাতাল",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতি রবিবার",
        visitingHoursBn: "বিকাল ৩:০০ - বিকাল ৫:৩০",
        serialPhone: "01898221111, 01898445555",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-rajib-guha",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও এন্ডো-ল্যাপারোস্কপিক সার্জন",
        partnerStatus: true,
      },
    ],
  },
  {
    department: "gastro-medicine-specialists",
    departmentNameBn: "গ্যাস্ট্রোএন্টারোলজি ও মেডিসিন বিশেষজ্ঞ (মেডিকেল ব্যবস্থাপনা ও এন্ডোস্কপি)",
    departmentNameEn: "Gastroenterology & Medicine Specialists",
    iconName: "Stethoscope",
    descriptionBn:
      "পেপটিক আলসার, দীর্ঘমেয়াদী বদহজম, অ্যাসিড রিফ্লাক্স, ফ্যাটি লিভার, হেপাটাইটিস ও পেটের অম্বল ব্যবস্থাপনায় বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_gastro_01",
        nameBn: "ডাঃ মোঃ জাবের আবেদীন",
        nameEn: "Dr. Md. Jaber Abedin",
        specialtyBn: "মেডিসিন, গ্যাস্ট্রো ও লিভার রোগ বিশেষজ্ঞ",
        specialtyEn: "Medicine & Gastroenterology Specialist",
        department: "gastro-medicine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (মেডিসিন), সিসিডি (বারডেম), BMDC Reg: A-49812",
        designationBn: "কনসালটেন্ট (মেডিসিন), ফেনী ডায়াবেটিক ও জেনারেল হাসপাতাল",
        chamberNameBn: "ইউনাইটেড মেডিকেল সেন্টার",
        chamberAddressBn: "জহিরিয়া মসজিদের বিপরীতে, এস.এস.কে রোড, ফেনী",
        visitingDaysBn: "প্রতিদিন (শুক্রবার ব্যতীত)",
        visitingHoursBn: "সন্ধ্যা ৬:০০ - রাত ৯:০০",
        serialPhone: "01824917777",
        consultationFeeBn: "৳৭০০",
        consultantProfileUrl: "/consultants/dr-md-jaber-abedin",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও মেডিসিন বিশেষজ্ঞ",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_gastro_02",
        nameBn: "ডাঃ মোঃ কামরুজ্জামান",
        nameEn: "Dr. Md. Kamruzzaman",
        specialtyBn: "জেনারেল, কলোরেক্টাল ও গ্যাস্ট্রো সার্জারি বিশেষজ্ঞ",
        specialtyEn: "General, Colorectal & Gastro Surgeon",
        department: "gastro-medicine-specialists",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমসিপিএস (সার্জারি), BMDC Reg: A-27542",
        designationBn: "সিনিয়র কনসালটেন্ট (সার্জারি), ২৫০ শয্যা আধুনিক জেলা সদর হাসপাতাল, ফেনী",
        chamberNameBn: "ফেনী ক্লিনিক",
        chamberAddressBn: "গ্র্যান্ড ট্রাঙ্ক রোড (বড় মসজিদ মোড়), ফেনী",
        visitingDaysBn: "প্রতিদিন বিকাল চেম্বার",
        visitingHoursBn: "বিকাল ৫:০০ - রাত ৮:০০",
        serialPhone: "01711142512",
        consultationFeeBn: "৳৭০০",
        consultantProfileUrl: "/consultants/dr-md-kamruzzaman",
        featuredBadgeBn: "ফেনী সদর হাসপাতাল সিনিয়র কনসালটেন্ট",
      },
    ],
  },
];

export const STOMACH_PAIN_GASTRO_OR_SURGEON_GUIDE: BlogPost = {
  slug: "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
  titleBn:
    "পেট ব্যথা, বদহজম ও বুকজ্বালা: গ্যাস্ট্রোএন্টারোলজিস্ট নাকি জেনারেল সার্জন? পিত্তপাথরি, আলসার ও অ্যাপেন্ডিসাইটিস গাইড ২০২৬ | হেলথ ক্লাব",
  titleEn:
    "Stomach Pain & Acidity in Feni: Gastroenterologist or General Surgeon? Gallstones, Ulcer & Appendix Guide 2026",
  excerptBn:
    "পেটের উপরিভাগে জ্বালাপোড়া, নাভির চারপাশে মোচড়ানো ব্যথা বা পেটের ডানপাশে তীব্র ব্যথায় গ্যাস্ট্রোএন্টারোলজিস্ট নাকি সার্জন দেখাবেন? আলসার, পিত্তথলির পাথর ও অ্যাপেন্ডিসাইটিস ডিফারেনশিয়েশন, ফেনী সদরের বিশেষজ্ঞ ডাক্তার ও টেস্টে ১০-৩০% মেম্বার ছাড়: 01886-763849।",
  excerptEn:
    "Clinical triage guide for abdominal pain: differentiating peptic ulcer vs gallstones vs acute appendicitis, choosing between gastroenterologist and general surgeon in Feni Sadar, with 10-30% Health Club member lab discounts.",
  category: "surgery-guide",
  categoryNameBn: "জেনারেল ও ল্যাপারোস্কোপিক সার্জারি গাইড",
  categoryNameEn: "General & Laparoscopic Surgery",
  publishedDate: "2026-10-31",
  modifiedDate: "2026-10-31",
  readTimeBn: "১২ মিনিট পাঠ",
  readTimeEn: "12 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "অ্যাবডোমিনাল ও গ্যাস্ট্রোইন্টেস্টাইনাল রিসার্চ ডেস্ক",
    roleEn: "Abdominal & Gastrointestinal Research Desk",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "৩১ অক্টোবর, ২০২৬",
  },
  coverImage: "/images/blog/best-surgeons-in-feni.webp",
  coverImageAlt:
    "Stomach Pain Acidity Gastroenterologist or General Surgeon Guide Feni 2026",
  tags: [
    "পেট ব্যথা কোন ডাক্তার দেখাবো",
    "পিত্তথলিতে পাথর লক্ষণ",
    "অ্যাপেন্ডিসাইটিস ব্যথা চেনার উপায়",
    "গ্যাস্ট্রিক আলসার বনাম পিত্তপাথরি",
    "ফেনী সার্জন ডাক্তার তালিকা",
    "stomach pain doctor feni",
    "gallbladder stone vs appendicitis",
    "usg endoscopy cost in feni",
  ],
  metaKeywords: [
    "পেট ব্যথা কোন ডাক্তার দেখাবো",
    "পেটের ডানপাশে ব্যথা কিসের লক্ষণ",
    "পিত্তপাথরি বনাম গ্যাস্ট্রিক পেইন",
    "তীব্র অ্যাপেন্ডিসাইটিস লক্ষণ ও অপারেশন",
    "ফেনী গ্যাস্ট্রো ও জেনারেল সার্জন",
    "stomach pain gastroenterologist or surgeon",
    "gallstone cholecystectomy feni",
    "appendix surgery cost in feni",
    "usg abdomen test cost feni",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "ব্যথার অবস্থান দিয়ে রোগ নির্ণয়: নাভির চারপাশে শুরু হয়ে তলপেটের ডানপাশে তীব্র ব্যথা যাওয়া তীব্র অ্যাপেন্ডিসাইটিসের প্রধান লক্ষণ। পেটের ডানদিকের পাঁজরের নিচে তীব্র ব্যথা যা ডান কাঁধের পেছনে ছড়ায়, তা পিত্তথলির পাথরের নির্দেশক।",
    "গ্যাস্ট্রোএন্টারোলজিস্ট / মেডিসিন বিশেষজ্ঞ দেখাবেন কখন: বুকজ্বালা, টক ঢেকুর, পেট ফাঁপা, দীর্ঘমেয়াদী বদহজম, ডায়রিয়া বা কোষ্ঠকাঠিন্য এবং খালি পেটে বা খাওয়ার সাথে আলসার ব্যথার ক্ষেত্রে।",
    "জেনারেল সার্জন দেখাবেন কখন: হঠাৎ পেটে তীব্র অসহ্য ব্যথা, পেট শক্ত কাঠের মতো হওয়া (Rigid Abdomen), অনবরত বমি হওয়া এবং পেটের ডানপাশে চাপ দিলে তীব্র ব্যথা হওয়া (সার্জিক্যাল ইমার্জেন্সি)।",
    "আল্ট্রাসনোগ্রাফির গুরুত্ব: পিত্তথলির পাথর বা অ্যাপেন্ডিক্স ফোলা তাৎক্ষণিক শনাক্ত করতে হোল অ্যাবডোমেন ইউএসজি (USG Whole Abdomen) ও রক্তের সিবিসি পরীক্ষা সবচেয়ে কার্যকর।",
    "ফেনী সদর পার্টনার সুবিধা: হেলথ ক্লাব মেম্বারদের জন্য পার্টনার ডায়াগনস্টিক সেন্টারে ইউএসজি, এন্ডোস্কপি ও রক্ত পরীক্ষায় ১০-৩০% সরাসরি মেম্বার ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "পেটের উপরিভাগে জ্বালাপোড়া, টক ঢেকুর, খাওয়ার পর অস্বস্তি বা দীর্ঘস্থায়ী বদহজমের সমস্যায় গ্যাস্ট্রোএন্টারোলজিস্ট বা মেডিসিন বিশেষজ্ঞ দেখাবেন। তবে পেটের ডানপাশের পাঁজরের নিচে তীব্র ব্যথা যা পিঠে ছড়ায় (পিত্তপাথরি) অথবা নাভির চারপাশ থেকে শুরু হয়ে তলপেটের ডানপাশে অসহ্য তীব্র ব্যথা ও বমি হলে (অ্যাপেন্ডিসাইটিস) অনতিবিলম্বে জেনারেল সার্জন দেখানো জরুরি। ফেনী সদরে অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব কার্ডে পেটের ইউএসজি ও এন্ডোস্কপিতে ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Burning epigastric pain, acid regurgitation, and dyspepsia require a Gastroenterologist or Medicine specialist. However, acute severe pain under the right rib cage radiating to the back (Gallstones) or severe lower right abdominal pain with vomiting (Appendicitis) requires an immediate General Surgeon. Health Club members receive 10-30% direct discounts on Abdominal Ultrasound and Endoscopy in Feni Sadar.",
    quickTakeawaysBn: [
      "গ্যাস্ট্রোএন্টারোলজিস্ট: গ্যাস্ট্রিক আলসার, রিফ্লাক্স, বুকজ্বালা, আইবিএস ও ফ্যাটি লিভার।",
      "জেনারেল সার্জন: অ্যাপেন্ডিসাইটিস, পিত্তথলির পাথর, হার্নিয়া ও পেটের জরুরি সার্জারি।",
      "জরুরি সতর্কতা: তীব্র পেট ব্যথায় চিকিৎসকের পরামর্শ ছাড়া কোনো পেইনকিলার খাবেন না (অ্যাপেন্ডিক্স ফেটে যাওয়ার ঝুঁকি থাকে)।",
      "ফেনী সদর পার্টনার ল্যাবে মেম্বারদের জন্য ১০-৩০% সরাসরি ছাড় প্রযোজ্য (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "হোল অ্যাবডোমেন আল্ট্রাসনোগ্রাফি (USG Whole Abdomen)",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৬০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ভিডিও আপার জিআই এন্ডোস্কপি (Upper GI Endoscopy)",
        regularPriceRangeBn: "৳২,৫০০ - ৳৪,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "কমপ্লিট ব্লাড কাউন্ট ও ইএসআর (CBC with ESR)",
        regularPriceRangeBn: "৳৩০০ - ৳৪৫০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সিরাম অ্যামাইলেজ ও লাইপেজ (Serum Amylase & Lipase)",
        regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বারদের জন্য উল্লেখিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "পেট ব্যথায় আক্রান্ত হলে প্রায় সবাই একে সাধারণ 'গ্যাসের ব্যথা' মনে করে অ্যান্টাসিড বা ব্যথানাশক বড়ি খেয়ে ফেলেন। কিন্তু পিত্তথলির পাথরজনিত প্রদাহ (Cholecystitis) বা অ্যাপেন্ডিসাইটিসের তীব্র ব্যথায় নিজে নিজে ব্যথানাশক খাওয়া মারাত্মক বিপজ্জনক; এটি আসল রোগ লুকিয়ে রেখে অ্যাপেন্ডিক্স ফেটে যাওয়া বা পেরিটোনাইটিসের মতো প্রাণঘাতী ঝুঁকি তৈরি করে।",
    "## পেট ব্যথার কোন লক্ষণে গ্যাস্ট্রোএন্টারোলজিস্ট আর কোন লক্ষণে জেনারেল সার্জন দেখাবেন?\n\nলক্ষণ দেখে সঠিক বিশেষজ্ঞ ডাক্তার বেছে নিতে নিচের তুলনামূলক সারণিটি লক্ষ্য করুন:\n\n| ক্লিনিক্যাল উপসর্গ | গ্যাস্ট্রোএন্টারোলজিস্ট বা মেডিসিন বিশেষজ্ঞ | জেনারেল বা ল্যাপারোস্কোপিক সার্জন |\n| :--- | :--- | :--- |\n| **ব্যথার প্রধান কারণ** | পেপটিক আলসার, জিইআরডি, গ্যাস্ট্রাইটিস বা আইবিএস | অ্যাপেন্ডিসাইটিস, পিত্তথলির পাথর বা হার্নিয়া |\n| **ব্যথার স্থান** | পেটের ঠিক মাঝখানে উপরিভাগে (বুকের নিচে) | তলপেটের ডানপাশে (অ্যাপেন্ডিক্স) বা ডান পাঁজরের নিচে (পিত্তপাথরি) |\n| **ব্যথার চরিত্র** | জ্বালাপোড়া, খালি পেটে কামড়ে ধরা বা চিনচিন অস্বস্তি | তীব্র মোচড়ানো বা ছুরিকাঘাতের মতো অসহ্য শূলব্যথা |\n| **সহযোগী লক্ষণ** | টক ঢেকুর, পেট ফাঁপা, গ্যাস ও মুখে তিতকুটে ভাব | তীব্র বমি, উচ্চ জ্বর, পেট শক্ত হওয়া ও কাঁপুনি |\n| **জরুরি ডায়াগনস্টিক** | ভিডিও এন্ডোস্কপি ও এইচ. পাইলোরি স্টুল টেস্ট | হোল অ্যাবডোমেন আল্ট্রাসনোগ্রাফি ও রক্তে ডব্লিউবিসি বৃদ্ধি |",
    "## পিত্তথলির পাথর বনাম তীব্র অ্যাপেন্ডিসাইটিস: জরুরি করণীয়\n\n১. **পিত্তথলির পাথর (Gallstones):** পেটের ডানপাশের উপরিভাগে প্রচণ্ড ব্যথা শুরু হয়ে ডান কাঁধ বা পিঠের ডানপাশে ছড়িয়ে যায়। বিশেষ করে পোলাও, বিরিয়ানি বা তৈলাক্ত খাবার খাওয়ার ১-২ ঘণ্টা পর এই ব্যথা বাড়ে। আধুনিক মিনিম্যালি ইনভেসিভ ল্যাপারোস্কোপিক কলিসিস্টেক্টমির মাধ্যমে পেট না কেটে মাত্র ৩-৪টি ছোট ছিদ্র করে পাথরসহ পিত্তথলি নিরাপদভাবে অপসারণ করা যায়।\n\n২. **তীব্র অ্যাপেন্ডিসাইটিস (Acute Appendicitis):** প্রথমে নাভির চারদিকে ব্যথা শুরু হয়, কয়েক ঘণ্টা পর তা তলপেটের ডানপাশে (McBurney's Point) স্থায়ী হয়। হাঁচি, কাশি বা হাঁটার সময় ব্যথা বাড়ে এবং রোগী কুঁজো হয়ে থাকেন। এটি নিশ্চিত হলে দ্রুত অ্যাপেন্ডিসেক্টমি সার্জারি করা জীবনরক্ষাকারী।",
    "## ফেনী সদর হাসপাতালে ল্যাপারোস্কোপিক ও জরুরি সার্জারি সেবা\n\nফেনী ২৫০ শয্যা জেলা সদর হাসপাতালে দক্ষ সার্জারি কনসালটেন্টবৃন্দ নিয়মিত সাধারণ ও জরুরি সার্জারি পরিচালনা করেন। সরকারি সাবসিডি মূল্যে নামমাত্র খরচে রক্ত পরীক্ষা, ইউএসজি ও ওটি সেবা পাওয়া যায়। বিস্তারিত তথ্যের জন্য [ফেনীর সেরা সার্জন তালিকা](/blog/best-surgeons-in-feni) এবং [পিত্তপাথরি ও হার্নিয়া সার্জারি গাইড](/blog/laparoscopic-gallstone-and-hernia-surgery-guide-feni) দেখুন।",
  ],
  doctorGroups: STOMACH_PAIN_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে পেটের ব্যথা ও বদহজমের সঠিক বিশেষজ্ঞ নির্বাচন",
    pointsBn: [
      {
        title: "১ম ধাপ: কোনো ব্যথানাশক ট্যাবলেট খাবেন না",
        desc: "তীব্র পেট ব্যথায় চিকিৎসকের পরামর্শ ছাড়া পেইনকিলার খেলে অ্যাপেন্ডিসাইটিসের প্রদাহ লুকায়িত থাকে এবং ফেটে যাওয়ার ঝুঁকি তৈরি হয়।",
      },
      {
        title: "২য় ধাপ: জরুরি আল্ট্রাসনোগ্রাফি ও রক্তের সিবিসি টেস্ট",
        desc: "পিত্তথলিতে পাথর বা অ্যাপেন্ডিক্স ফুলে যাওয়া তাৎক্ষণিক নিশ্চিত হতে পেটের ইউএসজি পরীক্ষা করান।",
      },
      {
        title: "৩য় ধাপ: সার্জন বনাম গ্যাস্ট্রো বিশেষজ্ঞ কনসালটেশন",
        desc: "ইউএসজিতে পিত্তপাথরি বা অ্যাপেন্ডিক্স সমস্যা ধরা পড়লে সার্জন দেখাবেন; অন্যথায় এন্ডোস্কপি করিয়ে মেডিসিন বিশেষজ্ঞের পরামর্শ নিন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বারশিপে সাশ্রয়",
        desc: "ফেনী সদরের পার্টনার ল্যাব ও ক্লিনিকে মেম্বার কার্ড প্রদর্শন করে ইউএসজি ও টেস্টে ১০-৩০% ছাড় নিশ্চিত করুন।",
      },
    ],
  },
  faqs: [
    {
      questionBn: "পেট ব্যথার কোন লক্ষণে গ্যাস্ট্রোএন্টারোলজিস্ট আর কোন লক্ষণে জেনারেল সার্জন দেখাবেন?",
      questionEn: "When to see a gastroenterologist vs general surgeon for stomach pain?",
      answerBn:
        "পেটের উপরিভাগে জ্বালাপোড়া, টক ঢেকুর ও বদহজমের মতো গ্যাস্ট্রিক আলসারজনিত সমস্যায় গ্যাস্ট্রোএন্টারোলজিস্ট দেখাবেন। পেটের ডানপাশে তীব্র ব্যথা, পিত্তপাথরি বা অ্যাপেন্ডিসাইটিসের সার্জিক্যাল জটিলতায় জেনারেল সার্জন দেখানো বাধ্যতামূলক।",
      answerEn:
        "Consult a gastroenterologist for burning acid reflux, peptic ulcers, and functional dyspepsia. See a general surgeon for severe localized pain from gallstones, acute appendicitis, or abdominal hernias.",
    },
    {
      questionBn: "পিত্তথলির পাথর ও গ্যাস্ট্রিক আলসারের ব্যথার প্রধান পার্থক্য কী?",
      questionEn: "What is the key difference between gallstone and ulcer pain?",
      answerBn:
        "পিত্তথলির পাথরের ব্যথা পেটের ডানদিকের পাঁজরের নিচে তীব্র শূলব্যথা হয়ে ডান কাঁধে ছড়ায় এবং তৈলাক্ত খাবারের পর বাড়ে। আলসারের ব্যথা বুকের নিচে পেটের মাঝখানে জ্বালাপোড়ার মতো থাকে যা অ্যান্টাসিড খেলে কিছুটা কমে।",
      answerEn:
        "Gallstone pain presents as severe cramping in the right upper abdomen radiating to the right shoulder after fatty meals. Peptic ulcer pain is a burning sensation in the central upper abdomen relieved by antacids.",
    },
    {
      questionBn: "অ্যাপেন্ডিসাইটিসের ব্যথা বুঝবেন কীভাবে এবং কখন জরুরি হাসপাতালে যেতে হবে?",
      questionEn: "How to identify appendicitis pain and when to rush to the hospital?",
      answerBn:
        "নাভির চারপাশে শুরু হয়ে ব্যথা কয়েক ঘণ্টার মধ্যে তলপেটের ডানপাশে স্থায়ী হওয়া, মৃদু জ্বর এবং বমি বমি ভাব অ্যাপেন্ডিসাইটিসের লক্ষণ। এ অবস্থায় কোনো ব্যথানাশক না খেয়ে দ্রুত জরুরি হাসপাতালে যাওয়া উচিত।",
      answerEn:
        "Pain starting around the belly button and shifting to the lower right abdomen with mild fever and vomiting indicates acute appendicitis. Avoid painkillers and seek emergency surgical care immediately.",
    },
    {
      questionBn: "ফেনী সদর হাসপাতালে পিত্তথলির পাথর ও অ্যাপেন্ডিক্স অপারেশনের খরচ কেমন?",
      questionEn: "What is the cost of gallbladder and appendix surgery in Feni Sadar Hospital?",
      answerBn:
        "ফেনী ২৫০ শয্যা আধুনিক জেনারেল হাসপাতালে নামমাত্র সরকারি ফি-তে (৳১০-৳১৫ সরকারি টিকেট ও সরকারি ওটি চার্জ) অ্যাপেন্ডিক্স ও পিত্তপাথরি অপারেশন সেবা পাওয়া যায়।",
      answerEn:
        "Feni 250-Bed Sadar Hospital provides gallbladder and appendectomy surgical care at minimal government subsidized charges with a ৳10 ticket.",
    },
  ],
  relatedSlugs: [
    "best-surgeons-in-feni",
    "feni-laparoscopic-gallstone-hernia-guide",
    "feni-appendix-surgery-guide",
    "feni-endoscopy-colonoscopy-test-cost-guide",
  ],
};

