import { BlogPost, DoctorSpecialtyGroup } from "@/types/blog";

const MIGRAINE_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  {
    department: "neurology",
    departmentNameBn: "নিউরোমেডিসিন ও মাথাব্যথা বিশেষজ্ঞ (Brain & Nerve)",
    departmentNameEn: "Neurology & Headache Specialists",
    iconName: "Brain",
    descriptionBn:
      "ক্রনিক মাইগ্রেন, ক্লাস্টার হেডেক, ট্রাইজেমিনাল নিউরালজিয়া, সাইনাস বিভ্রান্তি ও তীব্র স্নায়বিক ব্যথায় অভিজ্ঞ বিএমডিসি নিবন্ধিত নিউরোলজি বিশেষজ্ঞবৃন্দ।",
    doctors: [
      {
        id: "doc_fenir_249",
        nameBn: "সহকারী অধ্যাপক ডা. বেলাল হোসেন",
        nameEn: "Asst. Prof. Dr. Belal Hossain",
        specialtyBn: "নিউরোমেডিসিন ও ব্রেইন স্ট্রোক বিশেষজ্ঞ",
        specialtyEn: "Neurology & Brain Stroke Specialist",
        department: "neurology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), এমডি (নিউরোলজি), মেম্বার - আমেরিকান একাডেমি অফ নিউরোলজি, BMDC Reg: A-38491",
        designationBn: "সহকারী অধ্যাপক (নিউরোলজি বিভাগ), চট্টগ্রাম মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "ফেনী মেডিকেল সেন্টার / ডিডি ল্যাব",
        chamberAddressBn: "জহিরিয়া মসজিদের পশ্চিম পাশে, এস.এস.কে রোড, ফেনী সদর",
        visitingDaysBn: "প্রতি মঙ্গলবার, বৃহস্পতিবার ও রবিবার",
        visitingHoursBn: "বিকাল ৪:০০ - রাত ৮:০০",
        serialPhone: "01841925695",
        consultationFeeBn: "৳৭০০ - ৳৮০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-belal-hossain",
        featuredBadgeBn: "চমেক সহকারী অধ্যাপক ও নিউরোলজি কনসালটেন্ট",
        partnerStatus: true,
      },
      {
        id: "doc_fenir_840",
        nameBn: "সহকারী অধ্যাপক ডাঃ দেওয়ান মুশফিকুর রহমান",
        nameEn: "Asst. Prof. Dr. Dewan Mushfiqur Rahman",
        specialtyBn: "মেডিসিন, স্ট্রোক ও নিউরোমেডিসিন বিশেষজ্ঞ",
        specialtyEn: "Medicine, Stroke & Neurology Specialist",
        department: "neurology",
        degreesBn: "এমবিবিএস, বিসিএস (স্বাস্থ্য), সিসিডি (বারডেম), এমসিপিএস (মেডিসিন), এফসিপিএস (মেডিসিন - এফপি), এমডি (নিউরোলজি), এমএসিপি (আমেরিকা), BMDC Reg: A-38691",
        designationBn: "সহকারী অধ্যাপক, নিউরোলজি বিভাগ, ময়মনসিংহ মেডিকেল কলেজ ও হাসপাতাল",
        chamberNameBn: "নিরাময় মেডিকেল সেন্টার",
        chamberAddressBn: "ট্রাঙ্ক রোড (জিরো পয়েন্ট সংলগ্ন), ফেনী সদর",
        visitingDaysBn: "প্রতি শুক্রবার",
        visitingHoursBn: "সকাল ৯:০০ - দুপুর ১:০০",
        serialPhone: "01824908173",
        consultationFeeBn: "৳৮০০ - ৳১,০০০",
        consultantProfileUrl: "/consultants/asst-prof-dr-deoyan-mushfikur-rahman",
        featuredBadgeBn: "মেম্বার পার্টনার চেম্বার ও নিউরোলজিস্ট",
        partnerStatus: true,
      },
    ],
  },
];

export const MIGRAINE_HEADACHE_RELIEF_GUIDE: BlogPost = {
  slug: "migraine-headache-symptoms-relief-bangladesh-guide",
  titleBn:
    "মাইগ্রেন মাথাব্যথার লক্ষণ ও স্থায়ী প্রতিকার ২০২৬ | Migraine Headache Relief & Symptoms in Bangladesh [ঘরোয়া চিকিৎসা ও প্রেসক্রিপশন গাইড]",
  titleEn:
    "Migraine Headache Symptoms, Triggers & Long-Term Relief Guide in Bangladesh 2026",
  excerptBn:
    "মাইগ্রেন মাথাব্যথার লক্ষণ (Migraine in Bangladesh), সাইনাস ব্যথার পার্থক্য ও প্রতিকার। ব্রেন সিটি ও এমআরআই টেস্টে ১০-৩০% মেম্বার ডিসকাউন্ট: ০১৮৮৬৭৬৩৮৪৯।",
  excerptEn:
    "Clinical guide to migraine headache symptoms, triggers, sinus pain differentiation, acute attack relief, preventive medications, and 10-30% diagnostic discounts in Bangladesh.",
  category: "neurology-guide",
  categoryNameBn: "নিউরোমেডিসিন ও স্ট্রোক কেয়ার গাইড",
  categoryNameEn: "Neurology & Stroke Care",
  publishedDate: "2026-11-09",
  modifiedDate: "2026-11-09",
  readTimeBn: "১২ মিনিট পাঠ",
  readTimeEn: "12 min read",
  author: {
    nameBn: "হেলথ ক্লাব মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Health Club Medical Editorial Team",
    roleBn: "ক্লিনিক্যাল নিউরোলজি ও হেডেক রিসার্চ ডেস্ক",
    roleEn: "Clinical Neurology & Headache Research Desk",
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
    "/images/blog/migraine-headache-symptoms-relief-bangladesh-guide.webp",
  coverImageAlt:
    "Migraine Headache Symptoms Relief and Treatment Guide Bangladesh 2026",
  tags: [
    "মাইগ্রেন মাথাব্যথার লক্ষণ",
    "মাইগ্রেন দূর করার উপায়",
    "মাইগ্রেনের ঘরোয়া চিকিৎসা",
    "মাইগ্রেন বনাম সাইনাস মাথাব্যথা",
    "মাইগ্রেনের ওষুধ বাংলাদেশ",
    "Migraine headache symptoms Bangladesh",
    "migraine treatment medicine bangla",
    "headache neurologist in bangladesh",
    "Health Club Migraine Care",
  ],
  metaKeywords: [
    "মাইগ্রেন মাথাব্যথার লক্ষণ",
    "মাইগ্রেন দূর করার উপায়",
    "মাইগ্রেনের ঘরোয়া চিকিৎসা",
    "মাইগ্রেন বনাম সাইনাস মাথাব্যথা",
    "মাইগ্রেন প্রেসক্রিপশন গাইড",
    "মাথাব্যথা কোন ডাক্তার দেখাবো",
    "Migraine headache symptoms Bangladesh",
    "migraine treatment medicine bangla",
    "headache diary download bangladesh",
    "brain mri test cost in bangladesh",
    "health club feni member discount",
  ],
  keyHighlightsBn: [
    "মাইগ্রেনের প্রধান বৈশিষ্ট্য: মাথার একপাশে তীব্র দপদপ বা স্পন্দনশীল ব্যথা (Throbbing Pain), বমি বমি ভাব এবং আলো ও শব্দে অস্বস্তি বৃদ্ধি পাওয়া।",
    "মাইগ্রেন বনাম সাইনাস বিভ্রান্তি: সাইনাস ব্যথায় সর্দি, নাক বন্ধ ও মুখে ভারি ভাব থাকে; কিন্তু সাধারণ মাথাব্যথার ৯৫% যা রোগীরা সাইনাস ভাবেন তা প্রকৃতপক্ষে মাইগ্রেন বা টেনশন হেডেক।",
    "ট্রিগার ফ্যাক্টর সনাক্তকরণ: কড়া রোদে ঘোরাঘুরি, অপর্যাপ্ত বা অনিয়মিত ঘুম, দীর্ঘক্ষণ খালি পেটে থাকা, অতিরিক্ত চা-কফি বা হঠাৎ ক্যাফেইন বন্ধ করা মাইগ্রেনের প্রধান অনুঘটক।",
    "ওষুধের অপব্যবহার সতর্কতা: মাসে ১০-১৫ দিনের বেশি অতিরিক্ত প্যারাসিটামল বা ব্যথানাশক সেবন করলে রিবাউন্ড হেডেক বা মেডিকেশন ওভারইউজ হেডেক (MOH) তৈরি হয়।",
    "হেলথ ক্লাব সদস্য সুবিধা: হেডেক ডায়রি টুল ও হেলথ ক্লাব কার্ডের মাধ্যমে ফেনী সদরের অনুমোদিত পার্টনার ল্যাবে ব্রেন এমআরআই ও সিটি স্ক্যানে ১০-৩০% মেম্বার ছাড়।",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "মাইগ্রেন হলো একটি ক্রনিক নিউরো-ভাস্কুলার মাথাব্যথা, যা মাথার একপাশে স্পন্দনশীল দপদপ ব্যথা, বমি বমি ভাব এবং আলো ও শব্দের প্রতি চরম সংবেদনশীলতা সৃষ্টি করে। এটি সাইনাস ব্যথার মতো সর্দিযুক্ত নয়। কড়া রোদ, অনিদ্রা, খালি পেটে থাকা এবং মানসিক চাপ এর প্রধান ট্রিগার। মাইগ্রেন নিয়ন্ত্রণে একিউট অ্যাটাক প্রশমন ও প্রতিরোধমূলক ওষুধ এবং একটি নিয়মতান্ত্রিক হেডেক ডায়রি অপরিহার্য। হেলথ ক্লাবের মাধ্যমে বিশেষজ্ঞ নিউরোলজিস্টের সিরিয়াল এবং ফেনী সদরের পার্টনার ল্যাবে ব্রেন এমআরআই ও সিটি স্ক্যানে ১০-৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: 01886-763849)।",
    directAnswerEn:
      "Migraine is a chronic neurovascular disorder causing unilateral throbbing headache, nausea, photophobia, and phonophobia, commonly misdiagnosed as sinus headache. Key triggers include sunlight, irregular sleep, skipping meals, and stress. Treatment involves acute abortive therapy and long-term prophylactic management. Health Club members receive free headache tracking tools and 10-30% discounts on brain MRI/CT scans at verified partner centers (Hotline: 01886-763849).",
    quickTakeawaysBn: [
      "লক্ষণ: মাথার একপাশে দপদপে ব্যথা, চোখের পেছনে চাপ, বমি ভাব এবং আলো-শব্দে ব্যথা তীব্র হওয়া।",
      "পার্থক্য: সর্দি বা জ্বর ছাড়া কপালের ব্যথা সাইনাস নয়, বরং মাইগ্রেন বা টেনশন হেডেক।",
      "চিকিৎসা: ব্যথার শুরুতে দ্রুত অ্যাবর্টিভ ওষুধ গ্রহণ এবং ঘন ঘন অ্যাটাকে দীর্ঘমেয়াদী প্রিভেন্টিভ থেরাপি।",
      "মেম্বার ছাড়: ফেনী সদরের পার্টনার সেন্টারে ব্রেন ইমেজিং ও নিউরো টেস্টে ১০-৩০% মেম্বার ছাড় (হটলাইন: 01886-763849)।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ব্রেন ১.৫ টেসলা এমআরআই (Brain 1.5T MRI)",
        serviceNameEn: "Brain MRI 1.5 Tesla Scan",
        regularPriceRangeBn: "৳৭,৫০০ - ৳১১,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ব্রেন হাই-রেজোলিউশন সিটি স্ক্যান (Brain CT Scan)",
        serviceNameEn: "High-Resolution Brain CT Scan",
        regularPriceRangeBn: "৳৩,৮০০ - ৳৫,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ডিজিটাল ভিডিও ইইজি পরীক্ষা (Digital Video EEG)",
        serviceNameEn: "Digital Video EEG Test",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সার্ভাইকাল স্পাইন এক্স-রে ডিজিটাল (Cervical Spine X-Ray)",
        serviceNameEn: "Digital Cervical Spine X-Ray",
        regularPriceRangeBn: "৳৬০০ - ৳১,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    verifiedNoteBn:
      "ফেনী সদর শহরের অনুমোদিত পার্টনার ডায়াগনস্টিক ও নিউরোলজি সেন্টারে হেলথ ক্লাব কার্ডধারীদের জন্য উল্লেখিত ছাড় প্রযোজ্য।",
  },
  introParagraphsBn: [
    "মাথাব্যথা মানবদেহের অন্যতম পরিচিত ও কষ্টদায়ক শারীরিক উপসর্গ। কিন্তু সাধারণ মাথাব্যথা আর মাইগ্রেন (Migraine) এক বিষয় নয়। বাংলাদেশে কোটি কোটি মানুষ দীর্ঘকাল ধরে তীব্র মাথাব্যথায় ভুগে এটিকে গ্যাস্ট্রিকের মাথা ধরা বা সাইনাসের সর্দি ভেবে ফার্মেসি থেকে ঘন ঘন ব্যথানাশক ট্যাবলেট খেয়ে চলেন। অথচ চিকিৎসাবিজ্ঞানের আলোকে মাইগ্রেন হলো মস্তিষ্কের রক্তনালী ও ট্রাইজেমিনাল স্নায়ুতন্ত্রের একটি বিশেষায়িত নিউরো-ভাস্কুলার সমস্যা। সঠিক সময়ে সঠিক রোগ নির্ণয় এবং ট্রিগার ফ্যাক্টর নিয়ন্ত্রণ ছাড়া মাইগ্রেন স্থায়ীভাবে নিয়ন্ত্রণে আনা অসম্ভব।",
    "মাইগ্রেন এবং সাইনাস মাথাব্যথার ক্লিনিক্যাল পার্থক্যের ক্ষেত্রে প্রধান লক্ষণ হলো ব্যথার অবস্থান ও ধরন। মাইগ্রেনে সাধারণত মাথার যেকোনো একপাশে অথবা চোখের পেছনের অংশে তীব্র স্পন্দনশীল বা দপদপে ব্যথা অনুভূত হয়, যা ৪ ঘণ্টা থেকে একটানা ৭২ ঘণ্টা পর্যন্ত স্থায়ী হতে পারে। সাথে বমি বমি ভাব, আলো ও তীব্র শব্দের প্রতি চরম অস্বস্তি তৈরি হয়। অপরদিকে সাইনাসের মাথাব্যথায় নাক বন্ধ থাকা, ঘন সর্দি, কপাল ও গালের হাড়ে ভারি চাপ থাকে। সর্দি বা ফ্লু ছাড়া কেবল কপালের ব্যথার প্রায় সবক্ষেত্রই প্রকৃতপক্ষে মাইগ্রেন বা টেনশন হেডেক।",
    "মাইগ্রেন আক্রমণের পেছনে সুনির্দিষ্ট কিছু ট্রিগার উপাদান কাজ করে। কড়া রোদে খালি মাথায় চলাচল, হঠাৎ তাপমাত্রা পরিবর্তন, অনিয়মিত বা অপর্যাপ্ত ঘুম, দীর্ঘক্ষণ খালি পেটে থাকা এবং অতিরিক্ত চা-কফি পানের অভ্যাস মাইগ্রেনের প্রধান অনুঘটক। এছাড়া দীর্ঘক্ষণ মোবাইল বা কম্পিউটারের স্ক্রিনের দিকে তাকিয়ে থাকা, কৃত্রিম মিষ্টি ও প্রিজারভেটিভযুক্ত খাবার গ্রহণ এবং মানসিক উদ্বেগ ট্রাইজেমিনাল স্নায়ুকে উদ্দীপ্ত করে তীব্র ব্যথার সূত্রপাত ঘটায়।",
    "মাইগ্রেনের চিকিৎসায় চিকিৎসকরা একিউট অ্যাবর্টিভ থেরাপি এবং দীর্ঘমেয়াদী প্রিভেন্টিভ থেরাপি প্রয়োগ করেন। ব্যথা শুরু হওয়ার সাথে সাথে নেপ্রোক্সেন, ট্রিপটান কিংবা অ্যান্টি-এমেটিক ওষুধ সেবন ব্যথা দ্রুত নিয়ন্ত্রণে আনে। তবে সপ্তাহে তিন দিনের বেশি ব্যথানাশক ট্যাবলেট খেলে মেডিকেশন ওভারইউজ হেডেক সৃষ্টি হয়ে ব্যথার তীব্রতা দ্বিগুণ হতে পারে। মাসে চারটির বেশি অ্যাটাক হলে নিউরোলজিস্টের পরামর্শ অনুযায়ী বেটা-ব্লকার, ফ্লুনারিজিন কিংবা অ্যান্টিডিপ্রেসেন্ট জাতীয় প্রিভেন্টিভ ওষুধ নিয়মিত সেবন করা প্রয়োজন।",
    "ঘরোয়াভাবে অন্ধকার ও শান্ত ঘরে বিশ্রাম নেওয়া, কপালে ঠান্ডা কম্প্রেস ব্যবহার করা এবং আদা চা পান মাইগ্রেনের তীব্রতা উল্লেখযোগ্যভাবে কমায়। প্রতিটি অ্যাটাকের বিবরণ একটি হেডেক ডায়রিতে লিখে রাখা চিকিৎসকের জন্য সঠিক ওষুধ নির্বাচনে অত্যন্ত সহায়ক। তবে মাথায় হঠাৎ বজ্রপাতের মতো তীব্রতম ব্যথা শুরু হওয়া, মাথাব্যথার সাথে তীব্র জ্বর ও ঘাড় শক্ত হয়ে যাওয়া, অথবা শরীরের একপাশ অবশ হয়ে কথা জড়িয়ে গেলে এটিকে সাধারণ মাইগ্রেন না ভেবে দ্রুত হাসপাতালের জরুরি বিভাগে যেতে হবে।",
    "সারা বাংলাদেশের রোগীরা হেলথ ক্লাবের মাধ্যমে ডিজিটাল স্বাস্থ্য সেবা, অনলাইন প্রেসক্রিপশন সংরক্ষণ ও বিশেষজ্ঞ পরামর্শ পেয়ে থাকেন। স্নায়ুরোগ ও মাথাব্যথার সঠিক চিকিৎসায় [ফেনীর সেরা নিউরোলজিস্ট ডাক্তার তালিকা](/blog/best-neurologists-in-feni), ব্রেন ইমেজিংয়ের জন্য [সিটি স্ক্যান ও এমআরআই টেস্ট গাইড](/blog/feni-ct-scan-and-mri-test-price-guide), এবং সার্বিক চিকিৎসা ব্যয়ে [হেলথ ক্লাব মেম্বারশিপ গাইড](/blog/feni-health-club-membership-discount-guide) দেখে নেওয়া অত্যন্ত গুরুত্বপূর্ণ। হেলথ ক্লাব মেম্বার কার্ড থাকলে ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবে ব্রেন এমআরআই, সিটি স্ক্যান ও ইইজি টেস্টে সরাসরি ১০% থেকে ৩০% নিশ্চিত মেম্বার ছাড় পাওয়া যায় (হটলাইন: ০১৮৮৬-৭৬৩৮৪৯)।",
  ],
  doctorGroups: MIGRAINE_DOCTOR_GROUPS,
  selectionGuideBn: {
    titleBn: "৪টি ধাপে মাইগ্রেন মাথাব্যথার সঠিক ডায়াগনোসিস ও চিকিৎসা গ্রহণ",
    pointsBn: [
      {
        title: "১ম ধাপ: ট্রিগার ও হেডেক ডায়রি রেকর্ড",
        desc: "মাথাব্যথা শুরুর সম্ভাব্য কারণ, খাদ্যাভ্যাস ও ব্যথার স্থায়ীত্ব নিয়মিত ডায়েরিতে লিপিবদ্ধ করুন।",
      },
      {
        title: "২য় ধাপ: নিউরোলজি বিশেষজ্ঞের ক্লিনিক্যাল পরীক্ষা",
        desc: "সাইনাস বা চোখের সমস্যা থেকে মাইগ্রেন আলাদা করতে বিএমডিসি নিবন্ধিত নিউরোলজিস্ট দেখান।",
      },
      {
        title: "৩য় ধাপ: ব্রেন ইমেজিং ও সেকেন্ডারি কারণ বর্জন",
        desc: "প্রয়োজনবোধে ব্রেন সিটি স্ক্যান বা এমআরআই করে মস্তিষ্কের অন্যান্য ক্ষতিকর কারণ সম্পূর্ণ নাকচ করুন।",
      },
      {
        title: "৪র্থ ধাপ: হেলথ ক্লাব মেম্বার সুবিধা গ্রহণ",
        desc: "ফেনী সদরের পার্টনার ডায়াগনস্টিক সেন্টারে টেস্টে মেম্বার কার্ড দেখিয়ে ১০-৩০% আর্থিক সাশ্রয় নিশ্চিত করুন।",
      },
    ],
  },
  clinicalSources: [
    {
      titleBn: "বিশ্ব স্বাস্থ্য সংস্থা - মাথাব্যথাজনিত রোগের তথ্য ও নির্দেশনা",
      titleEn: "WHO Headache Disorders Factsheet",
      organization: "World Health Organization (WHO)",
      url: "https://www.who.int/news-room/fact-sheets/detail/headache-disorders",
      yearOrEdition: "2024",
      type: "guideline",
      descriptionBn: "গ্লোবাল হেডেক বার্ডেন ও মাইগ্রেনের আন্তর্জাতিক ক্লিনিক্যাল গাইডলাইন।",
    },
    {
      titleBn: "ইন্টারন্যাশনাল ক্লাসিফিকেশন অফ হেডেক ডিজঅর্ডারস (ICHD-3)",
      titleEn: "The International Classification of Headache Disorders 3rd Edition",
      organization: "International Headache Society (IHS)",
      url: "https://ichd-3.org/",
      yearOrEdition: "3rd Edition",
      type: "protocol",
      descriptionBn: "মাইগ্রেন, টেনশন ও ক্লাস্টার মাথাব্যথার ডায়াগনস্টিক আন্তর্জাতিক মানদণ্ড।",
    },
    {
      titleBn: "বাংলাদেশ সোসাইটি অফ নিউরোলজিস্টস ক্লিনিক্যাল প্র্যাকটিস প্রটোকল",
      titleEn: "Society of Neurologists of Bangladesh Clinical Guidelines",
      organization: "Society of Neurologists of Bangladesh & BMDC",
      url: "https://bmdc.org.bd/",
      yearOrEdition: "2025",
      type: "regulatory",
      descriptionBn: "বাংলাদেশে নিউরো-ভাস্কুলার মাথাব্যথার ডায়াগনস্টিক ও প্রেসক্রিপশন প্রোটোকল।",
    },
  ],
  faqs: [
    {
      questionBn: "মাইগ্রেন মাথাব্যথা কি কোনো ওষুধ ছাড়াই স্থায়ীভাবে নিরাময় সম্ভব?",
      questionEn: "Can migraine headache be cured permanently without medicine?",
      answerBn:
        "মাইগ্রেন সম্পূর্ণ নির্মূল করার কোনো অলৌকিক ওষুধ নেই, তবে জীবনযাত্রার পরিবর্তন ও সঠিক চিকিৎসার মাধ্যমে এটি পুরোপুরি নিয়ন্ত্রণে রাখা যায়। প্রতিদিন নির্দিষ্ট সময়ে ঘুমানো, পর্যাপ্ত পানি পান, কড়া রোদ এড়িয়ে চলা এবং চিকিৎসকের পরামর্শে প্রিভেন্টিভ থেরাপি গ্রহণ করলে মাইগ্রেন অ্যাটাকের তীব্রতা ও পুনরাবৃত্তি ৯০% পর্যন্ত হ্রাস পায়।",
      answerEn:
        "Migraine cannot be cured permanently, but it can be effectively controlled. Regular sleep schedules, proper hydration, avoiding direct sunlight triggers, and prophylactic therapies reduce attack frequency and severity by up to 90%.",
    },
    {
      questionBn: "মাথাব্যথা হলে বুঝবেন কীভাবে এটি মাইগ্রেন নাকি সাইনাসের সমস্যা?",
      questionEn: "How to know if a headache is migraine or sinus pain?",
      answerBn:
        "মাইগ্রেনে সাধারণত মাথার একপাশে দপদপ ব্যথা হয় এবং আলো বা তীব্র শব্দে কষ্ট বাড়ে, সাথে বমি বমি ভাব থাকে। অপরদিকে সাইনাসের মাথাব্যথায় নাক বন্ধ থাকা, ঘন হলুদ বা সবুজ সর্দি, কপাল ও গালের হাড়ে সার্বক্ষণিক ভারী চাপ এবং হালকা জ্বর থাকে। সর্দি ছাড়া কেবল কপালের ব্যথার অধিকাংশ ক্ষেত্রই প্রকৃতপক্ষে মাইগ্রেন।",
      answerEn:
        "Migraine typically involves unilateral throbbing pain aggravated by light and noise, accompanied by nausea. Sinus headaches present with nasal congestion, purulent discharge, facial pressure around the cheeks and forehead, and fever. Isolated forehead pain without nasal symptoms is usually migraine.",
    },
    {
      questionBn: "ঘন ঘন পেইনকিলার খেলে কী ধরনের মারাত্মক ক্ষতি হতে পারে?",
      questionEn: "What are the health risks of frequent painkiller use for headaches?",
      answerBn:
        "সপ্তাহে তিন দিনের বেশি বা মাসে ১০-১৫ দিনের বেশি ব্যথানাশক ওষুধ সেবন করলে 'মেডিকেশন ওভারইউজ হেডেক' (Rebound Headache) তৈরি হয়, যেখানে ওষুধের প্রভাব কাটলেই দ্বিগুণ তীব্রতায় ব্যথা ফিরে আসে। এছাড়া দীর্ঘমেয়াদে কিডনি বিকল (Renal failure) ও গ্যাস্ট্রিক আলসার থেকে পাকস্থলীতে রক্তক্ষরণের ঝুঁকি মারাত্মকভাবে বৃদ্ধি পায়।",
      answerEn:
        "Using painkillers more than 2-3 days a week causes Medication Overuse Headaches (rebound headaches), alongside severe risks of gastric ulceration, internal bleeding, and irreversible renal impairment.",
    },
    {
      questionBn: "মাইগ্রেন প্রতিরোধে কী ধরনের খাবার উপকারী এবং কী কী খাবার এড়িয়ে চলবেন?",
      questionEn: "What foods help prevent migraine and which ones should be avoided?",
      answerBn:
        "ম্যাগনেসিয়াম ও ভিটামিন বি২ সমৃদ্ধ খাবার যেমন কাঠবাদাম, সবুজ শাকসবজি, ডিম, পাকা কলা ও আদা চা মাইগ্রেন প্রতিরোধে সহায়ক। বিপরীতে অতিরিক্ত চিজ, প্রসেসড মাংস, কৃত্রিম মিষ্টি, অতিরিক্ত চকলেট এবং ফাস্টফুডে ব্যবহৃত টেস্টিং সল্ট (MSG) মাইগ্রেনের ব্যথা বাড়িয়ে দিতে পারে।",
      answerEn:
        "Magnesium and Vitamin B2-rich foods such as almonds, leafy greens, eggs, bananas, and ginger tea help prevent attacks. Aged cheese, processed meats, artificial sweeteners, chocolate, and MSG-heavy fast foods trigger migraines and should be restricted.",
    },
    {
      questionBn: "ফেনীতে নিউরোলজিস্ট ডাক্তারের সিরিয়াল ও টেস্টে কীভাবে মেম্বার ছাড় পাওয়া যায়?",
      questionEn: "How to get neurologist serials and member test discounts in Feni?",
      answerBn:
        "হেলথ ক্লাবের হটলাইনে (০১৮৮৬-৭৬৩৮৪৯) কল করে ফেনী সদরের অভিজ্ঞ নিউরোমেডিসিন বিশেষজ্ঞ চিকিৎসকদের চেম্বার সিরিয়াল বুক করা যায়। এছাড়া হেলথ ক্লাব মেম্বার কার্ড থাকলে অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারে ব্রেন এমআরআই, সিটি স্ক্যান ও ইইজি পরীক্ষায় সরাসরি ১০% থেকে ৩০% মেম্বার ডিসকাউন্ট নিশ্চিত করা হয়।",
      answerEn:
        "Call Health Club hotline (01886-763849) for neurologist appointments in Feni Sadar. Members receive 10% to 30% direct discounts on Brain MRI, CT scans, and EEG tests at verified partner diagnostic facilities.",
    },
  ],
  relatedSlugs: [
    "best-neurologists-in-feni",
    "feni-ct-scan-and-mri-test-price-guide",
    "feni-health-club-membership-discount-guide",
    "feni-stroke-cardiac-guide",
  ],
};

