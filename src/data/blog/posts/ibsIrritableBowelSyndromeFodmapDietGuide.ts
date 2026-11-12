import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const IBS_GUT_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "gastroenterology",
    departmentNameBn: "গ্যাস্ট্রোএন্টারোলজি ও মেডিসিন বিশেষজ্ঞ (Gastroenterology & Medicine)",
    departmentNameEn: "Gastroenterologists & Medicine Specialists",
    iconName: "Stethoscope",
    descriptionBn:
      "ক্রনিক আইবিএস, দীর্ঘমেয়াদী পেট ফাঁপা, অল্টার্ড বাওয়েল হ্যাবিট, অন্ত্রের ব্যাকটেরিয়াল ডিসবায়োসিস ও গ্যাস্ট্রোইন্টেস্টাইনাল ব্যবস্থাপনায় অভিজ্ঞ বিএমডিসি নিবন্ধিত বিশেষজ্ঞ চিকিৎসকবৃন্দ।",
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
  {
    department: "colorectal-surgery",
    departmentNameBn: "কলোরেক্টাল ও গ্যাস্ট্রোইন্টেস্টাইনাল সার্জন (Colorectal & GI Care)",
    departmentNameEn: "Colorectal & GI Specialists",
    iconName: "ShieldAlert",
    descriptionBn:
      "আইবিএস বনাম আইবিডি (আলসারেটিভ কোলাইটিস/ক্রনস ডিজিজ) ডিফারেনশিয়েশন, ভিডিও কোলোনোস্কপি ও বাওয়েল বায়োপসি মূল্যায়নে বিশেষজ্ঞ সার্জনবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_surg_02",
        nameBn: "ডাঃ রাজীব গুহ",
        nameEn: "Dr. Rajib Guha",
        specialtyBn: "জেনারেল, এন্ডোল্যাপারোস্কপিক ও কলোরেক্টাল সার্জন",
        specialtyEn: "General, Endo-Laparoscopic & Colorectal Surgeon",
        department: "colorectal-surgery",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (সার্জারি), ল্যাপারোস্কপিক ফেলো (SELSB), এন্ডোস্কপি ফেলো (GLELC), BMDC Reg: A-54128",
        designationBn: "জেনারেল ও এন্ডোল্যাপারোস্কপিক সার্জন, কুমিল্লা জেনারেল হাসপাতাল",
        chamberNameBn: "ডিডি ল্যাব কনসালটেশন সেন্টার",
        chamberAddressBn: "মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), এস.এস.কে রোড, ফেনী সদর",
        visitingDaysBn: "প্রতি রবিবার",
        visitingHoursBn: "বিকাল ৩:০০ - বিকাল ৫:৩০",
        serialPhone: "01898221111, 01898445555",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/dr-rajib-guha",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও কলোরেক্টাল সার্জন",
        partnerStatus: true,
      },
    ],
  },
];

export const IBS_IRRITABLE_BOWEL_SYNDROME_FODMAP_DIET_GUIDE: BlogPost = {
  slug: "ibs-irritable-bowel-syndrome-fodmap-diet-guide",
  titleBn:
    "আইবিএস (IBS) রোগের লক্ষণ ও লো-ফডম্যাপ খাদ্যতালিকা ২০২৬ | IBS Symptoms & FODMAP Diet in Bangladesh [পেট ফাঁপা ও পাতলা পায়খানা নিয়ন্ত্রণ]",
  titleEn:
    "IBS Symptoms, Low-FODMAP Diet Chart & Gut Health Guide in Bangladesh 2026",
  excerptBn:
    "আইবিএস রোগের লক্ষণ ও লো-ফডম্যাপ খাদ্যতালিকা (IBS in Bangladesh)। স্টুল টেস্ট ও কোলোনোস্কপিতে ১০-৩০% মেম্বার ছাড় পেতে কল: ০১৮৮৬৭৬৩৮৪৯।",
  excerptEn:
    "Clinical guide to IBS symptoms, IBS-D vs IBS-C, gut microbiome, low-FODMAP diet chart in Bangladesh, colonoscopy, and 10-30% Health Club member discounts.",
  category: "medicine-guide",
  categoryNameBn: "মেডিসিন ও ইন্টারনাল কেয়ার গাইড",
  categoryNameEn: "Medicine & Internal Care",
  publishedDate: "2026-11-10",
  modifiedDate: "2026-11-10",
  readTimeBn: "১১ মিনিট পাঠ",
  readTimeEn: "11 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "ক্লিনিক্যাল গ্যাস্ট্রোএন্টারোলজি ও ডায়েট কেয়ার ডেস্ক",
    roleEn: "Clinical Gastroenterology & Diet Care Desk",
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
    "/images/blog/ibs-irritable-bowel-syndrome-fodmap-diet-guide.webp",
  coverImageAlt:
    "IBS Symptoms and Low FODMAP Diet Chart Gut Health Guide Bangladesh 2026",
  tags: [
    "আইবিএস রোগের লক্ষণ",
    "আইবিএস এর খাবার তালিকা",
    "পেটে গ্যাস ও পেট ফাঁপা",
    "আইবিএস ডায়রিয়া ও কোষ্ঠকাঠিন্য",
    "লো ফডম্যাপ খাবার তালিকা",
    "অন্ত্রের ব্যাকটেরিয়াল ভারসাম্য",
    "IBS symptoms in Bangladesh",
    "low FODMAP diet chart Bangla",
    "IBS treatment Bangladesh",
    "Health Club gut care",
  ],
  metaKeywords: [
    "আইবিএস রোগের লক্ষণ",
    "আইবিএস এর খাবার তালিকা",
    "পেটে গ্যাস ও পেট ফাঁপা",
    "লো ফডম্যাপ ডায়েট চার্ট বাংলা",
    "IBS symptoms in Bangladesh",
    "low FODMAP diet chart Bangla",
    "IBS treatment medicine Bangladesh",
    "colonoscopy test price feni",
    "stool calprotectin cost bangladesh",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "আইবিএস সাব-টাইপস ও রোম IV মানদণ্ড: আইবিএস মূলত তিন প্রকার — IBS-D (ঘন ঘন পাতলা পায়খানা ও পেট মোচড়ানো), IBS-C (তীব্র কোষ্ঠকাঠিন্য ও মলত্যাগে অতৃপ্তি) এবং IBS-M (মিশ্র রূপ); যা গত ৬ মাসের মধ্যে টানা ৩ মাস পেটে ব্যথা ও মলত্যাগের অস্বাভাবিক অভ্যাসের মাধ্যমে ক্লিনিক্যালি শনাক্ত হয়।",
    "ব্রেন-গাট এক্সিস ও স্ট্রেস কানেকশন: মানবদেহের মস্তিষ্ক ও অন্ত্র ভেগাস নার্ভ ও নিউরোট্রান্সমিটারের মাধ্যমে সার্বক্ষণিক যুক্ত। অতিরিক্ত মানসিক চাপ, অনিদ্রা ও পারিবারিক উৎকণ্ঠা অন্ত্রের সংবেদনশীলতা (Visceral Hypersensitivity) বাড়িয়ে পেটের মারাত্মক অস্থিরতা তৈরি করে।",
    "লো-ফডম্যাপ (Low-FODMAP) খাদ্যতালিকা: অন্ত্রে সহজে গেঁজে ওঠা কার্বোহাইড্রেট যেমন পেঁয়াজ, রসুন, দুধের ল্যাকটোজ, ডাল ও ফুলকপি বাদ দিয়ে ভাত, চিঁড়া, কাঁচকলা, পেঁপে, ডিম ও মুরগির মাংস গ্রহণ করলে ৮০% রোগীর পেট ফাঁপা ও পেট গুড়গুড় দ্রুত নিরাময় হয়।",
    "রেড-ফ্ল্যাগ অ্যালার্ম লক্ষণ: পায়খানার সাথে রক্ত যাওয়া (Melena/Hematochezia), রক্তশূন্যতা বা হিমোগ্লোবিন কমে যাওয়া, অকারণ দ্রুত ওজন হ্রাস, রাতে ঘুমানোর সময় ডায়রিয়া এবং ৫০ বছর বয়সের পর হঠাৎ লক্ষণ দেখা দিলে কোলোরেক্টাল ক্যান্সার ও আইবিডি রোধে জরুরি কোলোনোস্কপি আবশ্যক।",
    "হেলথ ক্লাব মেম্বার সুবিধা: ফেনী সদরের অনুমোদিত পার্টনার হাসপাতালে স্টুল ক্যালপ্রোটেক্টিন, স্টুল কালচার, ভিডিও কোলোনোস্কপি ও গ্যাস্ট্রো কনসালটেশনে সরাসরি ১০-৩০% মেম্বার ছাড় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "ইরিটেবল বাওয়েল সিন্ড্রোম বা আইবিএস (Irritable Bowel Syndrome - IBS) হলো অন্ত্র ও মস্তিষ্কের সমন্বয়হীনতাজনিত একটি দীর্ঘমেয়াদী কার্যকরী পরিপাক ব্যাধি (Disorder of Gut-Brain Interaction)। এতে অন্ত্রের গঠনগত কোনো ক্ষত বা ঘা তৈরি হয় না, কিন্তু অন্ত্রের অতিসংবেদনশীলতার কারণে রোগীরা নিয়মিত পেটে গ্যাস, পেট ফাঁপা, মোচড় দিয়ে তলপেটে ব্যথা এবং মলত্যাগের অভ্যাসে হঠাৎ পরিবর্তন (কখনো তীব্র পাতলা পায়খানা IBS-D, আবার কখনো দীর্ঘমেয়াদী কোষ্ঠকাঠিন্য IBS-C) অনুভব করেন। আইবিএস নিয়ন্ত্রণে আন্তর্জাতিকভাবে স্বীকৃত সবচেয়ে কার্যকর সমাধান হলো ৩-ধাপের 'লো-ফডম্যাপ' (Low-FODMAP) ডায়েট অনুসরণ করা, প্রোবায়োটিকের মাধ্যমে অন্ত্রের ব্যাকটেরিয়াল ভারসাম্য ঠিক রাখা এবং মানসিক স্ট্রেস নিয়ন্ত্রণ করা। তবে মলের সাথে রক্ত যাওয়া, দ্রুত ওজন হ্রাস বা রাতে ঘুম ভেঙে ডায়রিয়া হওয়ার মতো রেড-ফ্ল্যাগ লক্ষণ থাকলে স্টুল ক্যালপ্রোটেক্টিন ও ভিডিও কোলোনোস্কপি করে আইবিডি বা ক্যান্সার বাদ দেওয়া জরুরি। হেলথ ক্লাবের মাধ্যমে বিশেষজ্ঞ গ্যাস্ট্রোএন্টারোলজিস্টের সিরিয়াল নিশ্চিত করা যায় এবং ফেনী সদরের পার্টনার সেন্টারে কোলোনোস্কপি ও স্টুল পরীক্ষায় সরাসরি ১০-৩০% মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Irritable Bowel Syndrome (IBS) in Bangladesh is a chronic functional gut-brain disorder characterized by abdominal cramping, severe bloating, and alternating bowel habits (IBS-D diarrhea or IBS-C constipation) without organic mucosal ulceration. Clinical management relies on the 3-phase Low-FODMAP diet (restricting fermentable oligosaccharides, disaccharides, monosaccharides, and polyols), gut microbiome rebalancing, and stress modulation. Red-flag symptoms like rectal bleeding, involuntary weight loss, or nocturnal diarrhea warrant urgent Stool Calprotectin and Video Colonoscopy to rule out Inflammatory Bowel Disease (IBD) or colorectal malignancy. Health Club provides 10-30% member discounts on colonoscopy and pathology testing at verified partner centers in Feni Sadar (Hotline: 01886-763849).",
    quickTakeawaysBn: [
      "আইবিএস রূপভেদ: IBS-D (ডায়রিয়া প্রধান), IBS-C (কোষ্ঠকাঠিন্য প্রধান) এবং IBS-M (মিশ্র রূপ); মলত্যাগের পর পেটের ব্যথা কিছুটা কমে।",
      "লো-ফডম্যাপ খাদ্যাভ্যাস: পেঁয়াজ, রসুন, ডাল, দুধ ও ময়দা সীমিত করে কাঁচকলা, পেঁপে, শসা, ভাত ও মুরগির মাংস গ্রহণে ৮০% গ্যাস কমে।",
      "ডিফারেনশিয়াল স্ক্রিনিং: স্টুল ক্যালপ্রোটেক্টিন (Stool Calprotectin) ও ভিডিও কোলোনোস্কপি পরীক্ষার মাধ্যমে সাধারণ আইবিএস থেকে ক্ষতিকর আইবিডি পৃথক করা যায়।",
      "মেম্বার ছাড়: ফেনী সদরের পার্টনার ডায়াগনস্টিক সেন্টারে কোলোনোস্কপি ও স্টুল ল্যাব টেস্টে ১০-৩০% মেম্বার ডিসকাউন্ট (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ভিডিও কোলোনোস্কপি সাধারণ ও সিডেশন (Video Colonoscopy)",
        serviceNameEn: "Video Colonoscopy (Plain & Sedation)",
        regularPriceRangeBn: "৳৪,০০০ - ৳৭,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "স্টুল ক্যালপ্রোটেক্টিন টেস্ট (Stool Calprotectin - IBD vs IBS)",
        serviceNameEn: "Stool Calprotectin Quantitative Test",
        regularPriceRangeBn: "৳২,৫০০ - ৳৪,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "স্টুল রুটিন ও মাইক্রোস্কোপিক পরীক্ষা (Stool R/E & Occult Blood)",
        serviceNameEn: "Stool Routine Examination & FOBT",
        regularPriceRangeBn: "৳৩০০ - ৳৬০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "স্টুল কালচার ও সেনসিটিভিটি টেস্ট (Stool Culture & Sensitivity)",
        serviceNameEn: "Stool C/S Microbial Pathogen Test",
        regularPriceRangeBn: "৳৮০০ - ৳১,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "হোল অ্যাবডোমেন আল্ট্রাসনোগ্রাম (Whole Abdomen USG 4D)",
        serviceNameEn: "Whole Abdomen Ultrasonography",
        regularPriceRangeBn: "৳১,২০০ - ৳২,২০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবে হেলথ ক্লাব কার্ড প্রদর্শন করে উল্লেখিত ছাড় ও ডিজিটাল রিপোর্ট সংরক্ষণ সুবিধা উপভোগ করুন।",
  },
  introParagraphsBn: [
    "বাংলাদেশে পেটের দীর্ঘমেয়াদী সমস্যায় ভোগা রোগীদের মধ্যে সবচেয়ে বেশি দেখা যায় ইরিটেবল বাওয়েল সিন্ড্রোম বা সংক্ষেপে 'আইবিএস' (IBS)। এটি এমন একটি রোগ যেখানে রোগীর পেটে প্রায় সবসময় অস্বস্তি, গ্যাস জমে থাকা, পেট ফেঁপে ঢোল হয়ে থাকা এবং দিনের মধ্যে কয়েকবার পাতলা পায়খানা হওয়া কিংবা তীব্র কোষ্ঠকাঠিন্যের সমস্যা চলতে থাকে। বহু রোগী মাসের পর মাস বিভিন্ন ধরনের অ্যান্টাসিড, অ্যান্টিবায়োটিক কিংবা ঘুমের ওষুধ খেয়েও কোনো স্থায়ী উপশম পান না। এন্ডোস্কপি বা আল্ট্রাসনোগ্রাম করালে রিপোর্ট সম্পূর্ণ 'নরমাল' আসে, যার ফলে রোগীর মনে মারাত্মক হতাশা ও মানসিক উদ্বেগ তৈরি হয়। চিকিৎসাবিজ্ঞানে আইবিএস কোনো প্রাণঘাতী রোগ নয়, বরং এটি একটি অন্ত্রের স্নায়বিক সংবেদনশীলতা ও গতিশীলতার ব্যাধি (Disorder of Gut-Brain Interaction)।",
    "আন্তর্জাতিক রোম IV (Rome IV) ডায়াগনস্টিক ক্রাইটেরিয়া অনুযায়ী, গত ৬ মাসের মধ্যে যদি কোনো ব্যক্তি প্রতি সপ্তাহে অন্তত একদিন তলপেটে ব্যথা বা অস্বস্তি অনুভব করেন এবং সেই ব্যথা যদি মলত্যাগের সাথে কমে যায়, মলত্যাগের ঘনত্বের পরিবর্তন ঘটে (যেমন পাতলা বা অত্যন্ত শক্ত হওয়া), তবে তাকে আইবিএস হিসেবে চিহ্নিত করা হয়। প্রধান লক্ষণের ওপর ভিত্তি করে আইবিএস মূলত তিন ভাগে বিভক্ত: ১. **IBS-D (Diarrhea Predominant)** — যাতে খাওয়ার পরপরই তীব্র বেগে পেট মোচড় দিয়ে পায়খানার বেগ হয় এবং দিনে ৩ থেকে ৫ বার পাতলা মলত্যাগ হয়; ২. **IBS-C (Constipation Predominant)** — যাতে সপ্তাহে ৩ দিনের কম পায়খানা হয়, মল অত্যন্ত শক্ত বা ছাগলের মলের মতো গুটি গুটি হয় এবং মলত্যাগের পরও পেট পরিষ্কার না হওয়ার অতৃপ্তি থাকে; এবং ৩. **IBS-M (Mixed/Alternating)** — যেখানে রোগী কখনো ডায়রিয়া আবার কখনো কোষ্ঠকাঠিন্যের শিকার হন।",
    "মানবদেহের অন্ত্র ও মস্তিষ্কের মধ্যে সরাসরি স্নায়বিক সংযোগ রয়েছে যাকে চিকিৎসাবিজ্ঞানে 'ব্রেন-গাট এক্সিস' (Brain-Gut Axis) বলা হয়। অন্ত্রের ভেতরে প্রায় ১০০ মিলিয়ন নিউরন বা স্নায়ুকোষ থাকে, যাকে বিজ্ঞানীরা 'দ্বিতীয় মস্তিষ্ক' (Second Brain) বলে থাকেন। এর পাশাপাশি মানুষের বৃহদান্ত্রে বাস করে ট্রিলিয়ন ট্রিলিয়ন উপকারী ব্যাকটেরিয়া (Gut Microbiome)। যখন একজন মানুষ দীর্ঘমেয়াদী মানসিক চাপ, অফিসের কাজের চাপ, অনিদ্রা বা বিষণ্নতায় ভোগেন, তখন মস্তিষ্কের স্ট্রেস হরমোন সরাসরি অন্ত্রের গতিশীলতাকে এলোমেলো করে দেয়। আবার অপ্রয়োজনীয় অ্যান্টিবায়োটিক সেবনের ফলে অন্ত্রের উপকারী ব্যাকটেরিয়া ধ্বংস হয়ে যখন ক্ষতিকর ব্যাকটেরিয়া বংশবৃদ্ধি করে (Dysbiosis), তখন খাবার সহজে হজম হতে পারে না এবং তীব্র গ্যাস ও পেটে তীব্র অস্বস্তি তৈরি হয়।",
    "আইবিএস নিরাময়ে বিশ্বজুড়ে বৈজ্ঞানিকভাবে সবচেয়ে সফল খাদ্যাভ্যাস হলো অস্ট্রেলিয়ার মোনাশ ইউনিভার্সিটির উদ্ভাবিত 'লো-ফডম্যাপ' (Low-FODMAP) খাদ্যতালিকা। FODMAP এর পূর্ণরূপ হলো Fermentable Oligosaccharides, Disaccharides, Monosaccharides, and Polyols — অর্থাৎ ক্ষুদ্রান্ত্রে যেসব শর্করার উপাদান সহজে শোষিত না হয়ে বৃহদান্ত্রে গিয়ে ব্যাকটেরিয়ার গাঁজন প্রক্রিয়ায় দ্রুত হাইড্রোজেন ও মিথেন গ্যাস তৈরি করে। উচ্চ ফডম্যাপযুক্ত খাবার যেমন পেঁয়াজ, রসুন, দুধ ও দুগ্ধজাত খাবার (দই, পনির), বিভিন্ন ধরনের ডাল (মসুর, ছোলা), ফুলকপি, বাঁধাকপি, আপেল এবং গমের আটা সাময়িকভাবে বাদ দিয়ে ভাত, চিঁড়া, ওটস, কাঁচকলা, পেঁপে, পটোল, শসা, গাজর, ডিম, মাছ ও মুরগির মাংস গ্রহণ করলে মাত্র ২ থেকে ৪ সপ্তাহের মধ্যে ৮০ শতাংশ রোগীর পেট ফাঁপা ও ঘন ঘন বাথরুমের বেগ পুরোপুরি নিয়ন্ত্রণে চলে আসে।",
    "তবে আইবিএস নির্ণয়ের ক্ষেত্রে সবচেয়ে গুরুত্বপূর্ণ হলো মারাত্মক কিছু রোগকে নিশ্চিতভাবে বাদ দেওয়া (Differential Diagnosis)। রোগীর মধ্যে যদি 'রেড-ফ্ল্যাগ' বা বিপদজনক সতর্কবার্তা উপস্থিত থাকে — যেমন মলের সাথে তরতাজা রক্ত বা কালো মল যাওয়া, ওজন অপ্রত্যাশিতভাবে অনেক কমে যাওয়া, রাতে ঘুম ভেঙে মলত্যাগের বেগ হওয়া, কিংবা রক্তের হিমোগ্লোবিন কমে রক্তশূন্যতা দেখা দেওয়া — তবে তাকে কোনোভাবেই সাধারণ আইবিএস মনে করা যাবে না। সেক্ষেত্রে বৃহদান্ত্রে ঘা বা আলসার সৃষ্টিকারী ইনফ্ল্যামেটরি বাওয়েল ডিজিজ (IBD - Ulcerative Colitis / Crohn's Disease) অথবা কোলোরেক্টাল টিউমার শনাক্ত করতে অবশ্যই স্টুল ক্যালপ্রোটেক্টিন (Stool Calprotectin) এবং অভিজ্ঞ গ্যাস্ট্রোএন্টারোলজিস্টের অধীনে ব্যথামুক্ত সিডেশন ভিডিও কোলোনোস্কপি (Colonoscopy with Biopsy) করানো জরুরি।",
    "সারাদেশের রোগীরা হেলথ ক্লাবের মাধ্যমে ডিজিটাল স্বাস্থ্য তথ্য, পেটের রোগের সঠিক দিকনির্দেশনা ও বিশেষজ্ঞ পরামর্শ গ্রহণ করছেন। গ্যাস্ট্রিক ও খাদ্যনালীর আলসারে [ক্রনিক এসিডিটি ও আলসার গাইড](/blog/gerd-acidity-gastric-ulcer-permanent-relief-guide), অন্ত্রের আধুনিক পরীক্ষায় [ভিডিও কোলোনোস্কপি ও এন্ডোস্কপি টেস্ট গাইড](/blog/feni-endoscopy-colonoscopy-test-cost-guide), পেট ব্যথার সার্জিক্যাল মূল্যায়নে [পেটে ব্যথা ও গ্যাস্ট্রো গাইড](/blog/stomach-pain-acidity-gastroenterologist-or-surgeon-guide), অভিজ্ঞ চিকিৎসকদের তথ্যে [ফেনীর সেরা মেডিসিন ডাক্তার তালিকা](/blog/best-medicine-doctors-in-feni), এবং চিকিৎসা ব্যয়ের সাশ্রয়ে [হেলথ ক্লাব মেম্বারশিপ গাইড](/blog/feni-health-club-membership-discount-guide) পড়তে পারেন। হেলথ ক্লাব মেম্বার কার্ড থাকলে ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে ভিডিও কোলোনোস্কপি, স্টুল ক্যালপ্রোটেক্টিন, স্টুল কালচার ও ল্যাব পরীক্ষায় সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  doctorGroups: IBS_GUT_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে আইবিএস উপসর্গ নিয়ন্ত্রণ ও স্বাস্থ্যকর অন্ত্র সুরক্ষা নির্দেশিকা",
    pointsBn: [
      {
        title: "১ম ধাপ: উপসর্গ ট্র্যাকিং ও রোম IV ক্রাইটেরিয়া যাচাই",
        desc: "পেটে ব্যথার সাথে আপনার আইবিএসের ধরন (IBS-D পাতলা পায়খানা নাকি IBS-C কোষ্ঠকাঠিন্য) উপসর্গ ডায়রিতে লিখে চিকিৎসকের সাথে শেয়ার করুন।",
      },
      {
        title: "২য় ধাপ: ৩-ধাপের লো-ফডম্যাপ (Low-FODMAP) খাদ্যতালিকা বাস্তবায়ন",
        desc: "প্রথম ৪ সপ্তাহ পেঁয়াজ, রসুন, দুধ ও অতিরিক্ত ডাল বাদ দিয়ে পেটের গ্যাস শান্ত করুন; এরপর ধীরে ধীরে সহনশীল খাবারগুলো পুনরায় যুক্ত করুন।",
      },
      {
        title: "৩য় ধাপ: স্টুল ক্যালপ্রোটেক্টিন ও ভিডিও কোলোনোস্কপি স্ক্রিনিং",
        desc: "মলের সাথে রক্তপাত, ওজন হ্রাস বা রাতের ডায়রিয়া থাকলে কোলোনোস্কপি ও স্টুল টেস্টের মাধ্যমে ক্ষতিকর আইবিডি বা ইনফেকশন বাদ দিন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বার সুবিধায় সাশ্রয়ী গ্যাস্ট্রো পরীক্ষা",
        desc: "ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে মেম্বার কার্ড প্রদর্শন করে কোলোনোস্কপি ও সকল ল্যাব টেস্টে সরাসরি ১০-৩০% মেম্বার ছাড় গ্রহণ করুন।",
      },
    ],
  },
  clinicalSources: [
    {
      titleBn: "আমেরিকান কলেজ অফ গ্যাস্ট্রোএন্টারোলজি (ACG) ক্লিনিক্যাল প্র্যাকটিস গাইডলাইন অন আইবিএস",
      titleEn: "ACG Clinical Guideline: Management of Irritable Bowel Syndrome",
      organization: "American College of Gastroenterology (ACG)",
      url: "https://gi.org/guidelines/",
      yearOrEdition: "2023",
      type: "guideline",
      descriptionBn: "আইবিএস-ডি ও আইবিএস-সি এর ডায়াগনস্টিক ক্রাইটেরিয়া, রোম IV ফ্রেমওয়ার্ক ও আধুনিক মেডিকেল থেরাপি গাইডলাইন।",
    },
    {
      titleBn: "মোনাশ ইউনিভার্সিটি লো-ফডম্যাপ ডায়েট রিসার্চ ও ক্লিনিক্যাল প্রটোকল",
      titleEn: "Monash University Department of Gastroenterology Low FODMAP Diet for IBS",
      organization: "Monash University FODMAP Research Group",
      url: "https://www.monashfodmap.com/",
      yearOrEdition: "2024",
      type: "protocol",
      descriptionBn: "অন্ত্রের গ্যাস, ব্লটিং ও ডায়রিয়া উপশমে বৈজ্ঞানিক লো-ফডম্যাপ খাদ্যাভ্যাসের ৩-ধাপ বিশিষ্ট ক্লিনিক্যাল নির্দেশিকা।",
    },
    {
      titleBn: "বাংলাদেশ গ্যাস্ট্রোএন্টারোলজি সোসাইটি ও বিএমডিসি ক্লিনিক্যাল প্রটোকল",
      titleEn: "Bangladesh Gastroenterology Society Clinical Management of Functional Gastrointestinal Disorders",
      organization: "Bangladesh Gastroenterology Society & BMDC",
      url: "https://bmdc.org.bd/",
      yearOrEdition: "2025",
      type: "regulatory",
      descriptionBn: "বাংলাদেশে দীর্ঘমেয়াদী পেট ফাঁপা, আইবিএস বনাম আইবিডি স্ক্রিনিং ও ডায়াগনস্টিক রেফারেল নির্দেশিকা।",
    },
  ],
  faqs: [
    {
      questionBn: "আইবিএস (IBS) রোগের মূল কারণ কী এবং এটি কি কখনোই পুরোপুরি নিরাময় হয় না?",
      questionEn: "What is the primary cause of IBS and is it completely curable?",
      answerBn:
        "আইবিএসের কোনো একক কারণ নেই; এটি মূলত মস্তিষ্কের স্নায়ু ও অন্ত্রের স্নায়ুর মধ্যকার ত্রুটিপূর্ণ যোগাযোগ (Brain-Gut Axis Disruption), অন্ত্রের উপকারী ব্যাকটেরিয়ার ভারসাম্যহীনতা (Dysbiosis), মানসিক চাপ এবং অন্ত্রের অতিরিক্ত সংবেদনশীলতার কারণে ঘটে। আইবিএস সম্পূর্ণভাবে নির্মূল করার কোনো অলৌকিক ইনজেকশন বা ট্যাবলেট নেই, তবে সঠিক লো-ফডম্যাপ খাদ্যাভ্যাস, প্রোবায়োটিকস, নিয়মিত ঘুম ও মানসিক চাপ নিয়ন্ত্রণের মাধ্যমে ৯৫% ক্ষেত্রে এর সব লক্ষণ সম্পূর্ণ নিয়ন্ত্রণে রেখে সুস্থ স্বাভাবিক জীবনযাপন করা সম্ভব।",
      answerEn:
        "IBS is not caused by a single organic pathogen but arises from altered gut-brain communication, visceral hypersensitivity, intestinal dysbiosis, and chronic stress. While there is no single cure, up to 95% of patients maintain complete symptom remission through tailored Low-FODMAP dietary changes, probiotics, stress modulation, and healthy lifestyle habits.",
    },
    {
      questionBn: "লো-ফডম্যাপ (Low-FODMAP) খাদ্যতালিকা কী এবং আইবিএস নিয়ন্ত্রণে এটি কীভাবে সাহায্য করে?",
      questionEn: "What is the Low-FODMAP diet and how does it relieve IBS discomfort?",
      answerBn:
        "FODMAP হলো কিছু নির্দিষ্ট ক্ষুদ্র কার্বোহাইড্রেট বা শর্করার সমষ্টি যা ক্ষুদ্রান্ত্রে সঠিকভাবে ভেঙে শোষিত হতে পারে না। ফলে এগুলো বৃহদান্ত্রে গিয়ে জলীয় অংশ টেনে নেয় এবং ব্যাকটেরিয়ার মাধ্যমে দ্রুত পচে তীব্র গ্যাস ও পেটে মোচড় তৈরি করে। লো-ফডম্যাপ খাদ্যতালিকায় প্রথম ৪ সপ্তাহের জন্য পেঁয়াজ, রসুন, গম, দুধের ল্যাকটোজ, ডাল ও ফুলকপির মতো উচ্চ ফডম্যাপ খাবার বন্ধ রেখে কাঁচকলা, পেঁপে, চালের ভাত, চিঁড়া, ডিম ও মাছ খাওয়া হয়; যা পেটের গ্যাস ও পাতলা পায়খানা দ্রুত কমিয়ে স্বাভাবিক করে আনে।",
      answerEn:
        "FODMAPs are poorly absorbed short-chain carbohydrates that draw excess water into the bowel and ferment rapidly via colonic bacteria, producing hydrogen gas and distention. A 3-phase Low-FODMAP diet eliminates high-FODMAP triggers (onion, garlic, dairy, legumes, wheat) for 2 to 6 weeks, providing symptom relief in over 75% of IBS patients before gradual reintroduction.",
    },
    {
      questionBn: "আইবিএস (IBS) এবং আইবিডি (IBD - আলসারেটিভ কোলাইটিস) এর মধ্যে প্রধান পার্থক্য কী?",
      questionEn: "What is the key clinical difference between IBS and IBD (Ulcerative Colitis / Crohn's)?",
      answerBn:
        "আইবিএস (IBS) হলো অন্ত্রের কার্যকরী সমস্যা যেখানে অন্ত্রে কোনো শারীরিক ক্ষত, আলসার বা রক্তপাত হয় না এবং এন্ডোস্কপি/কোলোনোস্কপি রিপোর্ট সম্পূর্ণ স্বাভাবিক দেখায়। অন্যদিকে আইবিডি (IBD) যেমন আলসারেটিভ কোলাইটিস বা ক্রনস ডিজিজ হলো অটোইমিউন প্রকৃতির মারাত্মক প্রদাহজনিত রোগ; যাতে বৃহদান্ত্রের দেওয়ালে গভীর ক্ষত বা আলসার তৈরি হয়, মলের সাথে ক্রমাগত রক্ত ও পুঁজ যায়, শরীরের ওজন কমে যায় এবং কোলোনোস্কপি ও স্টুল ক্যালপ্রোটেক্টিন টেস্টে তীব্র প্রদাহ ধরা পড়ে।",
      answerEn:
        "IBS is a functional disorder where the intestinal lining shows zero organic damage, ulceration, or bleeding upon colonoscopy. IBD (Ulcerative Colitis and Crohn's Disease) is a destructive autoimmune inflammatory condition featuring mucosal ulcerations, persistent rectal bleeding, weight loss, elevated Stool Calprotectin, and progressive tissue inflammation.",
    },
    {
      questionBn: "মানসিক চাপ বা দুশ্চিন্তা কীভাবে পেটের আইবিএস উপসর্গ নাটকীয়ভাবে বাড়িয়ে দেয়?",
      questionEn: "How does mental stress or anxiety dramatically exacerbate IBS symptoms?",
      answerBn:
        "মানুষের পরিপাকতন্ত্রে রয়েছে কোটি কোটি স্নায়ুকোষ, যা ব্রেন-গাট এক্সিসের মাধ্যমে সরাসরি মস্তিষ্কের মানসিক আবেগের সাথে সংযুক্ত। যখন কোনো ব্যক্তি তীব্র কাজের চাপ, পারিবারিক উদ্বেগ বা অনিদ্রায় ভোগেন, তখন মস্তিষ্কে নিঃসৃত কর্টিসল ও অ্যাড্রেনালিন হরমোন অন্ত্রের পেশির সংকোচনকে অস্বাভাবিকভাবে ত্বরান্বিত করে বা মন্থর করে দেয়। একই সাথে এটি অন্ত্রের ব্যথা অনুভূতির মাত্রা বহুগুণ বাড়িয়ে তোলে, যার ফলে সামান্য পেটের গ্যাসও রোগীর কাছে অসহ্য পেট ব্যথা হিসেবে অনুভূত হয়।",
      answerEn:
        "The gut contains an intrinsic nervous network closely wired to the brain via the vagus nerve and neuroendocrine signaling. Emotional distress, anxiety, and sleep deprivation trigger systemic corticotropin and adrenaline release, inducing abnormal gastrointestinal motility, mucosal micro-inflammation, and heightened visceral pain hypersensitivity.",
    },
    {
      questionBn: "ফেনীতে কোলোনোস্কপি, স্টুল টেস্ট ও গ্যাস্ট্রো চিকিৎসায় হেলথ ক্লাব মেম্বার সুবিধা কীভাবে পাবেন?",
      questionEn: "How can patients receive Health Club member discounts on colonoscopy and gastro care in Feni?",
      answerBn:
        "হেলথ ক্লাবের হটলাইনে (০১৮৮৬-৭৬৩৮৪৯) কল করে ফেনী সদরের অভিজ্ঞ গ্যাস্ট্রোএন্টারোলজিস্ট ও মেডিসিন বিশেষজ্ঞদের চেম্বার সিরিয়াল তাৎক্ষণিকভাবে নিশ্চিত করা যায়। এছাড়া হেলথ ক্লাব মেম্বার কার্ডধারী রোগীরা ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে ভিডিও কোলোনোস্কপি, স্টুল ক্যালপ্রোটেক্টিন, স্টুল কালচার ও অন্যান্য প্যাথলজি পরীক্ষায় সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় ও ডিজিটাল রিপোর্ট সংরক্ষণ সুবিধা উপভোগ করতে পারেন।",
      answerEn:
        "Call Health Club hotline (01886-763849) for advance gastro specialist chamber serials in Feni Sadar. Registered Health Club members receive 10% to 30% direct discounts on Video Colonoscopy, Stool Calprotectin, Stool C/S, and pathology investigations at verified partner healthcare centers in Feni Sadar.",
    },
  ],
  relatedSlugs: [
    "gerd-acidity-gastric-ulcer-permanent-relief-guide",
    "feni-endoscopy-colonoscopy-test-cost-guide",
    "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
    "best-medicine-doctors-in-feni",
    "feni-health-club-membership-discount-guide",
  ],
};

