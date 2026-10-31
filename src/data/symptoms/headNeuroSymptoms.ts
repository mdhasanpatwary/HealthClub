import { SymptomItem } from "./types";

export const headNeuroSymptoms: SymptomItem[] = [
  {
    id: "migraine-severe-headache",
    slug: "migraine-severe-headache",
    titleBn: "মাইগ্রেন ও একপাশে তীব্র দপদপ করা মাথাব্যথা (Migraine Headache)",
    titleEn: "Migraine & Severe Headache",
    popularQueryBn: "একপাশে তীব্র মাথাব্যথা",
    queryAliases: ["মাইগ্রেন", "আধকপালি ব্যথা", "মাথা দপদপ করা", "migraine headache", "তীব্র মাথাব্যথা"],
    bodyPartBn: "মাথা ও মস্তিষ্ক",
    bodyPartCategory: "head",
    blufAnswerBn:
      "মাথার একপাশে দপদপ করা তীব্র ব্যথা, আলো বা শব্দ সহ্য করতে না পারা এবং বমি বমি ভাব মাইগ্রেনের প্রধান বৈশিষ্ট্য। অতিরিক্ত মানসিক চাপ, অনিদ্রা বা রোদে থাকলে এটি ট্রিগার হয়। নিউরোলজিস্টের পরামর্শে প্রতিরোধক চিকিৎসা নেওয়া আবশ্যক।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোমেডিসিন বিশেষজ্ঞ (নিউরোলজিস্ট)",
    specialtyNameEn: "Neurologist",
    possibleCausesBn: [
      "মস্তিষ্কের রক্তনালীর নিউরোভাস্কুলার মাইগ্রেন ডিসঅর্ডার",
      "ক্রনিক সাইনোসাইটিস ও নাকের হাড় বাঁকা",
      "অতিরিক্ত মানসিক চাপ, অনিদ্রা ও স্ক্রিন টাইম",
    ],
    initialActionsBn: [
      "অন্ধকার ও শব্দহীন শান্ত রুমে বিশ্রাম নিন",
      "কপালে ও ঘাড়ে ঠান্ডা কাপড়ের সেঁক দিন",
      "পর্যাপ্ত পানি পান করুন এবং চা-কফি পরিহার করুন",
    ],
    redFlagsBn: [
      "হঠাৎ বজ্রপাতের মতো তীব্র অসহ্য নতুন ধরনের মাথাব্যথা (Thunderclap Headache)",
      "মাথাব্যথার সাথে ঘাড় শক্ত হয়ে যাওয়া ও উচ্চ জ্বর",
      "চোখের দৃষ্টি চলে যাওয়া বা শরীরের একপাশ অবশ লাগা",
    ],
    emergencyActionTextBn:
      "বজ্রপাতের মতো হঠাৎ তীব্র মাথাব্যথা ব্রেন হেমোরেজের লক্ষণ হতে পারে; তাৎক্ষণিক হাসপাতালে যান।",
    relatedTests: [
      {
        testNameBn: "ব্রেইনের সিটি স্ক্যান (CT Scan of Brain)",
        testNameEn: "CT Scan of Brain",
        purposeBn: "মস্তিষ্কে রক্তক্ষরণ বা টিউমার বাদ দেওয়ার পরীক্ষা",
        regularPriceRangeBn: "৳৩,০০০ - ৳৪,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "মাইগ্রেন কি পুরোপুরি নিরাময়যোগ্য?",
        aBn: "মাইগ্রেন পুরোপুরি নিরাময়যোগ্য না হলেও সঠিক প্রতিরোধক ওষুধ এবং লাইফস্টাইল পরিবর্তনের মাধ্যমে এর তীব্রতা ও সংখ্যা ৮০-৯০% কমিয়ে রাখা যায়।",
        qEn: "Can migraine be cured completely?",
        aEn: "While not permanently curable, prophylactic medications and trigger avoidance reduce frequency and severity by 80-90%.",
      },
    ],
  },
  {
    id: "dizziness-vertigo",
    slug: "dizziness-vertigo",
    titleBn: "মাথা ঘোরা ও চারপাশ চক্কর দেওয়া (Vertigo & Dizziness)",
    titleEn: "Vertigo & Balance Disorder",
    popularQueryBn: "মাথা ঘোরা ও ভারসাম্যহীনতা",
    queryAliases: ["মাথা ঘোরা", "চারপাশ ঘোরা", "ভার্টিগো", "vertigo", "dizziness"],
    bodyPartBn: "কান, মাথা ও মস্তিষ্ক",
    bodyPartCategory: "head",
    blufAnswerBn:
      "মাথা সামান্য নাড়ালে চারপাশের সবকিছু বনবন করে ঘুরছে মনে হওয়া এবং ভারসাম্য হারিয়ে ফেলাকে ভার্টিগো (BPPV) বলা হয়। এটি সাধারণত ভেতরের কানের ব্যালেন্স নালীর সমস্যার কারণে ঘটে। ইএনটি বা নিউরোমেডিসিন বিশেষজ্ঞ দেখাবেন।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোমেডিসিন ও স্নায়ুরোগ বিশেষজ্ঞ",
    specialtyNameEn: "Neurologist",
    alternativeSpecialtySlug: "ent",
    alternativeSpecialtyNameBn: "নাক, কান ও গলা বিশেষজ্ঞ",
    possibleCausesBn: [
      "বেনাইন প্যারোক্সিজমাল পজিশনাল ভার্টিগো (BPPV)",
      "ভেতরের কানের সংক্রমণ বা ভেস্টিবুলার নিউরাইটিস",
      "সার্ভাইক্যাল স্পন্ডাইলোসিস বা ঘাড়ে হাড়ের চাপ",
      "মস্তিষ্কের পেছনের অংশে রক্ত সঞ্চালনের ঘাটতি",
    ],
    initialActionsBn: [
      "মাথা ঘোরার সাথে সাথে শক্ত কিছু ধরে সাবধানে বসে বা শুয়ে পড়ুন",
      "হঠাৎ ঘাড় বা মাথা ঝাঁকিয়ে অবস্থান পরিবর্তন করবেন না",
      "উজ্জ্বল আলোর দিকে তাকানো এড়িয়ে চলুন",
    ],
    redFlagsBn: [
      "মাথা ঘোরার সাথে কথা জড়িয়ে যাওয়া বা মুখের একপাশ ঝুলে পড়া",
      "ডাবল ভিশন বা চোখে একটা জিনিস দুটো দেখা",
      "হাত বা পায়ের জোর হঠাৎ কমে গিয়ে পড়ে যাওয়া",
    ],
    emergencyActionTextBn:
      "মাথা ঘোরার সাথে কথা জড়ানো বা অবশভাব থাকলে এটি স্ট্রোকের লক্ষণ; দ্রুত স্ট্রোক কেয়ারে যান।",
    relatedTests: [
      {
        testNameBn: "ব্রেইনের এমআরআই ও এমআরএ (MRI with MRA of Brain)",
        testNameEn: "Brain MRI with MRA",
        purposeBn: "মস্তিষ্কের পেছনের রক্তনালী ও ব্রেনস্টেম মূল্যায়ন",
        regularPriceRangeBn: "৳৫,৫০০ - ৳৮,০০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "ভার্টিগো হলে কি কোনো ব্যায়ামে উপকার পাওয়া যায়?",
        aBn: "হ্যাঁ, বিএমডিসি চিকিৎসকের নির্দেশনায় অ্যাপলি ম্যানুভার (Epley Maneuver) নামক সহজ হেড পজিশনিং ব্যায়ামে কানের ক্যালসিয়াম ক্রিস্টাল নিজ স্থানে ফিরে আসে এবং রোগ দ্রুত সারে।",
        qEn: "Can exercises help cure vertigo?",
        aEn: "Yes, the Epley Maneuver repositions displaced canaliths in the inner ear, offering rapid relief from BPPV.",
      },
    ],
  },
  {
    id: "facial-paralysis-bells-palsy",
    slug: "facial-paralysis-bells-palsy",
    titleBn: "মুখের একপাশ বেঁকে যাওয়া (Bell's Palsy / Facial Nerve Weakness)",
    titleEn: "Bell's Palsy & Facial Droop",
    popularQueryBn: "মুখ বেঁকে যাওয়া",
    queryAliases: ["মুখ বাঁকা হওয়া", "চোখ বন্ধ না হওয়া", "বেলস পালসি", "facial droop", "মুখে বাতাস আটকে না থাকা"],
    bodyPartBn: "মুখ ও ফেসিয়াল স্নায়ু",
    bodyPartCategory: "head",
    blufAnswerBn:
      "হঠাৎ মুখের একপাশ ঝুলে পড়া, কুলি করতে গেলে মুখ দিয়ে পানি পড়ে যাওয়া বা এক চোখের পাতা পুরোপুরি বন্ধ না হওয়া ৭ম ক্রেনিয়াল নার্ভের প্রদাহ বা বেলস পালসি। প্রথম ৭২ ঘণ্টার মধ্যে নিউরোলজিস্টের চিকিৎসা ও স্টেরয়েড থেরাপি নিলে শতভাগ আরোগ্য সম্ভব।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোমেডিসিন বিশেষজ্ঞ",
    specialtyNameEn: "Neurologist",
    possibleCausesBn: [
      "ফেসিয়াল নার্ভের প্রদাহ বা ভাইরাল ইনফেকশন (Bell's Palsy)",
      "ব্রেন স্ট্রোক বা সেরিব্রোভাসকুলার অ্যাকসিডেন্ট",
      "কানের পেছনের তীব্র ইনফেকশন",
    ],
    initialActionsBn: [
      "যে চোখের পাতা বন্ধ হচ্ছে না তাতে চিকিৎসকের পরামর্শে কৃত্রিম চোখের ড্রপ ব্যবহার করুন",
      "বাতাস ও ধুলোবালি থেকে চোখ বাঁচাতে চশমা পরুন",
      "প্রথম ৭২ ঘণ্টার মধ্যে অবিলম্বে নিউরোলজিস্টের শরণাপন্ন হোন",
    ],
    redFlagsBn: [
      "মুখের সাথে হাত ও পায়ের একই পাশের জোর কমে যাওয়া (স্ট্রোক নির্দেশক)",
      "কানের ভেতরে প্রচণ্ড ফোস্কা ও তীব্র ব্যথা (রামসে হান্ট সিন্ড্রোম)",
    ],
    emergencyActionTextBn:
      "মুখ বাঁকার সাথে হাত বা পা অবশ লাগলে সরাসরি স্ট্রোক জরুরি সেন্টারে যোগাযোগ করুন।",
    relatedTests: [
      {
        testNameBn: "ফেসিয়াল নার্ভ কনডাকশন স্টাডি (Facial NCS)",
        testNameEn: "Facial Nerve Conduction Study",
        purposeBn: "স্নায়ুর ক্ষতির মাত্রা ও পুনরুদ্ধারের সম্ভাবনা নির্ধারণ",
        regularPriceRangeBn: "৳১,৫০০ - ৳২,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "বেলস পালসি কি বাতাসের কারণে মুখ বাঁকা হওয়া?",
        aBn: "গ্রামে একে বাতাসের আছর ভাবা হলেও এটি সম্পূর্ণ স্নায়বিক প্রদাহ। প্রথম ৩ দিনের মধ্যে ওষুধ শুরু করলে রোগী পুরোপুরি সুস্থ হয়ে ওঠেন।",
        qEn: "Is Bell's palsy caused by cold air or evil spirits?",
        aEn: "No, it is caused by inflammation of the 7th cranial nerve. Timely antiviral/steroid treatment within 72 hours ensures complete recovery.",
      },
    ],
  },
  {
    id: "one-sided-numbness-stroke",
    slug: "one-sided-numbness-stroke",
    titleBn: "শরীরের একপাশ অবশ বা দুর্বল হওয়া (Hemiparesis / Acute Stroke)",
    titleEn: "One-Sided Numbness & Stroke",
    popularQueryBn: "একপাশ অবশ লাগা",
    queryAliases: ["একপাশ অবশ", "হাত পা অবশ", "প্যারালাইসিস", "stroke weakness", "হাতে শক্তি না পাওয়া"],
    bodyPartBn: "মস্তিষ্ক ও পুরো শরীর",
    bodyPartCategory: "head",
    blufAnswerBn:
      "হঠাৎ শরীরের ডান বা বাম হাত ও পায়ের শক্তি কমে যাওয়া বা অবশ লাগা অ্যাকিউট ব্রেন স্ট্রোকের প্রধান লক্ষণ। স্ট্রোকের প্রথম ৪.৫ ঘণ্টা হলো গোল্ডেন পিরিয়ড। প্রাথমিক ফার্মেসির অপেক্ষায় না থেকে তাৎক্ষণিক সিটি স্ক্যান সুবিধাযুক্ত জরুরি হাসপাতালে যেতে হবে।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোলজিস্ট ও স্ট্রোক বিশেষজ্ঞ",
    specialtyNameEn: "Stroke Neurologist",
    possibleCausesBn: [
      "ইস্কেমিক স্ট্রোক (মস্তিষ্কের রক্তনালীতে রক্ত জমাট বাঁধা)",
      "হেমোরেজিক স্ট্রোক (মস্তিষ্কের রক্তনালী ফেটে রক্তক্ষরণ)",
      "ট্রানজিয়েন্ট ইস্কেমিক অ্যাটাক (মিনি স্ট্রোক / TIA)",
    ],
    initialActionsBn: [
      "রোগীকে একপাশে কাত করে শুইয়ে রাখুন, মুখে কোনো খাবার বা পানি দেবেন না",
      "FAST নিয়ম পরীক্ষা করুন: Face (মুখ বাঁকা), Arm (হাত ঝুলে পড়া), Speech (কথা জড়ানো), Time (দ্রুত হাসপাতালে নেওয়া)",
      "অবিলম্বে ৯৯৯ বা জরুরি অ্যাম্বুলেন্সে যোগাযোগ করুন",
    ],
    redFlagsBn: [
      "রোগী অজ্ঞান বা নিস্তেজ হয়ে যাওয়া",
      "ঘন ঘন বমি করা ও শ্বাসকষ্ট শুরু হওয়া",
    ],
    emergencyActionTextBn:
      "১ মিনিটও নষ্ট না করে সরাসরি ফেনী সদর হাসপাতাল ট্রমা ও স্ট্রোক ইউনিটে স্থানান্তরিত করুন।",
    relatedTests: [
      {
        testNameBn: "জরুরি সিটি স্ক্যান ব্রেইন (Emergency Brain CT Scan)",
        testNameEn: "Non-Contrast Brain CT",
        purposeBn: "রক্তক্ষরণ নাকি রক্তনালী ব্লকেজ তা দ্রুত পার্থক্যকরণ",
        regularPriceRangeBn: "৳৩,০০০ - ৳৪,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "স্ট্রোকের রোগীর মুখে পানি দেওয়া কি ঠিক?",
        aBn: "কখনোই না! স্ট্রোকের রোগীর গলার পেশি অবশ থাকে, পানি খাওয়ালে তা ফুসফুসে ঢুকে তাৎক্ষণিক দম আটকে মৃত্যু হতে পারে।",
        qEn: "Can we give water to a stroke patient?",
        aEn: "Never. Swallowing reflexes are impaired, and fluids can aspirate into the lungs causing fatal asphyxiation.",
      },
    ],
  },
  {
    id: "seizure-convulsion-epilepsy",
    slug: "seizure-convulsion-epilepsy",
    titleBn: "মৃগীরোগ ও অজ্ঞান হয়ে খিঁচুনি (Seizures & Epilepsy)",
    titleEn: "Seizures & Convulsions",
    popularQueryBn: "অজ্ঞান হয়ে খিঁচুনি হওয়া",
    queryAliases: ["খিঁচুনি", "মৃগীরোগ", "চোখ উল্টে যাওয়া", "seizure", "epilepsy", "মুখে ফেনা ওঠা"],
    bodyPartBn: "মস্তিষ্ক ও কেন্দ্রীয় স্নায়ুতন্ত্র",
    bodyPartCategory: "head",
    blufAnswerBn:
      "হঠাৎ মাটিতে পড়ে গিয়ে শরীর শক্ত হওয়া, দাঁত কামড়ে ধরা, হাত-পা ছোঁড়া ও মুখ দিয়ে ফেনা বের হওয়া এপিলেপ্সি বা খিঁচুনির লক্ষণ। খিঁচুনির সময় রোগীকে জুতো শোঁকানো বা মুখে চামচ দেওয়া নিষিদ্ধ। নিউরোলজিস্টের নিয়মিত চিকিৎসায় খিঁচুনি পুরোপুরি নিয়ন্ত্রণে থাকে।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোমেডিসিন বিশেষজ্ঞ",
    specialtyNameEn: "Neurologist",
    possibleCausesBn: [
      "ইডিওপ্যাথিক এপিলেপ্সি ও ব্রেনের অতিরিক্ত ইলেকট্রিক্যাল ডিসচার্জ",
      "মস্তিষ্কের পুরনো ইনজুরি, স্ট্রোক বা ইনফেকশন",
      "রক্তে সোডিয়াম বা ক্যালসিয়াম কমে যাওয়া",
    ],
    initialActionsBn: [
      "রোগীকে একপাশে কাত করে শুইয়ে দিন যাতে মুখের লালা শ্বাসনালীতে না যায়",
      "চারপাশের ধারালো বা বিপজ্জনক জিনিসপত্র সরিয়ে দিন",
      "মুখে জোর করে চামচ, আঙুল বা জুতো শোঁকাবেন না",
    ],
    redFlagsBn: [
      "খিঁচুনি ৫ মিনিটের বেশি স্থায়ী হওয়া (Status Epilepticus)",
      "একবার শেষ হওয়ার পর জ্ঞান না ফিরেই আবার খিঁচুনি শুরু হওয়া",
      "খিঁচুনির পর দীর্ঘক্ষণ জ্ঞান না ফেরা বা শ্বাসকষ্ট হওয়া",
    ],
    emergencyActionTextBn:
      "খিঁচুনি ৫ মিনিটের বেশি স্থায়ী হলে তাৎক্ষণিক জরুরি হাসপাতালে ইনজেকশন দেওয়ার ব্যবস্থা করুন।",
    relatedTests: [
      {
        testNameBn: "ডিজিটাল ভিডিও ইইজি (Digital Video EEG)",
        testNameEn: "Electroencephalogram (EEG)",
        purposeBn: "মস্তিষ্কের ইলেকট্রিক্যাল তরঙ্গ ও এপিলেপ্সির ধরন নির্ণয়",
        regularPriceRangeBn: "৳১,৮০০ - ৳৩,০০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "খিঁচুনি উঠলে জুতো শোঁকালে কি খিঁচুনি বন্ধ হয়?",
        aBn: "এটি একটি ক্ষতিকর কুসংস্কার। জুতো শোঁকানোর সাথে খিঁচুনির কোনো বৈজ্ঞানিক সম্পর্ক নেই; উল্টো রোগীর শ্বাসনালীতে সংক্রমণ হতে পারে। রোগীকে শুধু কাত করে রাখুন।",
        qEn: "Does smelling shoes stop a seizure?",
        aEn: "No, this is a dangerous myth. Simply turn the patient to their side (recovery position) and protect their head.",
      },
    ],
  },
  {
    id: "tremor-shaking-hands",
    slug: "tremor-shaking-hands",
    titleBn: "হাত কাঁপা ও শরীর শক্ত হওয়া (Hand Tremors & Parkinson's)",
    titleEn: "Hand Tremors & Rigidity",
    popularQueryBn: "হাত কাঁপা সমস্যা",
    queryAliases: ["হাত কাঁপা", "tremor", "পারকিনসন্স", "শরীর কাঁপা"],
    bodyPartBn: "হাত ও মোটর স্নায়ু",
    bodyPartCategory: "head",
    blufAnswerBn:
      "বিশ্রামে থাকা অবস্থায় হাত বা আঙুল কাঁপা এবং হাঁটাচলায় ধীরগতি পারকিনসন্স রোগের প্রধান লক্ষণ। গ্লাস ধরতে গেলে হাত কাঁপলে তাকে এসেনশিয়াল ট্রেমর বলে। থাইরয়েড আধিক্য ও অতিরিক্ত দুশ্চিন্তাতেও এটি ঘটতে পারে। নিউরোলজিস্টের মূল্যায়ন জরুরি।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোমেডিসিন বিশেষজ্ঞ",
    specialtyNameEn: "Movement Disorder Neurologist",
    possibleCausesBn: [
      "পারকিনসন্স ডিজিজ (মস্তিষ্কে ডোপামিন ঘাটতি)",
      "বংশগত এসেনশিয়াল ট্রেমর (Essential Tremor)",
      "হাইপারথাইরয়েডিজম ও থাইরয়েড হরমোন বৃদ্ধি",
      "মানসিক উদ্বেগ বা ওষুধের পার্শ্বপ্রতিক্রিয়া",
    ],
    initialActionsBn: [
      "অতিরিক্ত চা, কফি ও ধূমপান পরিহার করুন",
      "চাপমুক্ত থাকতে নিয়মিত হালকা মেডিটেশন ও হাঁটার অভ্যাস করুন",
      "চিকিৎসকের পরামর্শ ছাড়া কোনো ট্রেমরের ওষুধ খাবেন না",
    ],
    redFlagsBn: [
      "হাঁটার সময় শরীর কুঁজো হয়ে যাওয়া ও ভারসাম্য হারিয়ে ঘন ঘন পড়ে যাওয়া",
      "কথাবার্তা অতিরিক্ত ধীর ও অস্পষ্ট হয়ে যাওয়া",
    ],
    emergencyActionTextBn:
      "হঠাৎ হাত কাঁপা শুরু হয়ে কথা বন্ধ হয়ে গেলে জরুরি নিউরোলজি সেন্টারে যান।",
    relatedTests: [
      {
        testNameBn: "সিরাম টিএসএইচ ও ফ্রি টি৪ (FT4 & TSH)",
        testNameEn: "Thyroid Function Panel",
        purposeBn: "থাইরয়েড হরমোনজনিত কাঁপুনি বাদ দেওয়া",
        regularPriceRangeBn: "৳১,০০০ - ৳১,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "হাত কাঁপলে কি সবসময় পারকিনসন্স রোগ হয়?",
        aBn: "না, বেশিরভাগ ক্ষেত্রে এটি এসেনশিয়াল ট্রেমর বা থাইরয়েডের সমস্যা যা সাধারণ চিকিৎসায় নিয়ন্ত্রণে থাকে।",
        qEn: "Does a hand tremor always mean Parkinson's?",
        aEn: "No, essential tremor and hyperthyroidism are far more common and respond well to targeted medications.",
      },
    ],
  },
  {
    id: "chronic-insomnia-sleeplessness",
    slug: "chronic-insomnia-sleeplessness",
    titleBn: "দীর্ঘমেয়াদী অনিদ্রা ও অতিরিক্ত দুশ্চিন্তা (Chronic Insomnia & Anxiety)",
    titleEn: "Insomnia & Sleep Disorder",
    popularQueryBn: "ঘুম না হওয়া ও অনিদ্রা",
    queryAliases: ["ঘুম না হওয়া", "অনিদ্রা", "insomnia", "মাথা গরম ঘুম না আসা"],
    bodyPartBn: "মন ও মস্তিষ্ক",
    bodyPartCategory: "head",
    blufAnswerBn:
      "রাতে বিছানায় যাওয়ার পর ঘণ্টার পর ঘণ্টা ঘুম না আসা বা শেষ রাতে ঘুম ভেঙে যাওয়া ক্রনিক ইনসোমনিয়ার লক্ষণ। ঘুমের বড়ির অপব্যবহার এড়িয়ে স্লিপ হাইজিন ও সাইকিয়াট্রিস্টের পরামর্শে রিলাক্সেশন থেরাপি নেওয়া নিরাপদ।",
    specialtySlug: "psychiatry",
    specialtyNameBn: "মনোরোগ ও সাইকিয়াট্রি বিশেষজ্ঞ",
    specialtyNameEn: "Psychiatrist",
    possibleCausesBn: [
      "জেনারেল অ্যাংজাইটি ডিসঅর্ডার ও ক্লিনিক্যাল ডিপ্রেশন",
      "অতিরিক্ত মোবাইল/ল্যাপটপ স্ক্রিন টাইম ও ব্লু লাইট",
      "স্লিপ অ্যাপনিয়া ও রাতে দম আটকে যাওয়া",
    ],
    initialActionsBn: [
      "ঘুমানোর অন্তত ১ ঘণ্টা আগে মোবাইল ও টিভি সম্পূর্ণ বন্ধ রাখুন",
      "প্রতিদিন নির্দিষ্ট সময়ে ঘুমানো ও ঘুম থেকে ওঠার রুটিন মানুন",
      "ফার্মেসি থেকে নিজে নিজে ঘুমের বড়ি কিনে খাওয়া বন্ধ করুন",
    ],
    redFlagsBn: [
      "অনিদ্রার সাথে আত্মহত্যার চিন্তা বা জীবনের প্রতি গভীর হতাশা",
      "হ্যালুসিনেশন বা অবাস্তব কিছু দেখা ও শোনা",
    ],
    emergencyActionTextBn:
      "অতিরিক্ত মানসিক অস্থিরতা ও আত্মহননের প্রবণতা দেখা দিলে জরুরি সাইকিয়াট্রি সেন্টারে নিন।",
    relatedTests: [
      {
        testNameBn: "মানসিক স্বাস্থ্য ও স্লিপ স্কোরিং মূল্যায়ন",
        testNameEn: "Psychiatric Clinical Evaluation",
        purposeBn: "উদ্বেগ ও বিষণ্নতার গভীরতা পরিমাপ",
        regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "ঘুমের ওষুধ খেলে কি অভ্যাস হয়ে যায়?",
        aBn: "হ্যাঁ, চিকিৎসকের পরামর্শ ছাড়া দিনের পর দিন ঘুমের ওষুধ খেলে এর ওপর নির্ভরশীলতা তৈরি হয় এবং স্বাভাবিক ঘুম নষ্ট হয়।",
        qEn: "Do sleeping pills cause dependency?",
        aEn: "Yes, unmonitored use of sedative-hypnotics leads to tolerance, dependence, and impaired natural sleep architecture.",
      },
    ],
  },
  {
    id: "memory-loss-forgetfulness",
    slug: "memory-loss-forgetfulness",
    titleBn: "স্মৃতিভ্রম ও ভুলে যাওয়ার প্রবণতা (Memory Loss & Dementia)",
    titleEn: "Memory Loss & Dementia",
    popularQueryBn: "ভুলে যাওয়া সমস্যা",
    queryAliases: ["ভুলে যাওয়া", "স্মৃতিশক্তি লোপ", "memory loss", "ডিমেনশিয়া", "আলঝেইমার"],
    bodyPartBn: "মস্তিষ্ক ও স্মৃতি",
    bodyPartCategory: "head",
    blufAnswerBn:
      "পরিচিত মানুষের নাম ভুলে যাওয়া, পথ হারিয়ে ফেলা বা প্রতিদিনের সাধারণ কাজ করতে ব্যর্থ হওয়া আলঝেইমার বা ভাস্কুলার ডিমেনশিয়ার লক্ষণ হতে পারে। তবে ভিটামিন বি১২ ঘাটতি ও হাইপোথাইরয়েডিজমেও সাময়িক ভুলে যাওয়া দেখা দেয়।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোমেডিসিন বিশেষজ্ঞ",
    specialtyNameEn: "Neurologist",
    possibleCausesBn: [
      "আলঝেইমারস ডিজিজ ও বার্ধক্যজনিত ডিমেনশিয়া",
      "ভিটামিন বি১২ ও ফলিক অ্যাসিডের তীব্র ঘাটতি",
      "মাইক্রো-স্ট্রোক ও ভাস্কুলার মস্তিষ্ক ক্ষতি",
      "সিভিয়ার ডিপ্রেশন বা সিউডো-ডিমেনশিয়া",
    ],
    initialActionsBn: [
      "গুরুত্বপূর্ণ কাজ ডায়েরি বা মোবাইলে নোট করে রাখুন",
      "পুষ্টিকর সুষম খাদ্য ও স্মৃতিশক্তি বাড়ানোর ধাঁধা/পড়ালেখা করুন",
      "ভিটামিন ঘাটতি পরীক্ষার জন্য নিউরোলজিস্টের পরামর্শ নিন",
    ],
    redFlagsBn: [
      "নিজের চেনা বাসার ঠিকানা ভুলে বাইরে হারিয়ে যাওয়া",
      "আচরণে হঠাৎ উগ্রতা ও অস্বাভাবিক পরিবর্তন আসা",
    ],
    emergencyActionTextBn:
      "হঠাৎ ২৪ ঘণ্টার মধ্যে তীব্র স্মৃতিভ্রম হলে ব্রেন ইনফেকশনের আশঙ্কায় জরুরি হাসপাতালে নিন।",
    relatedTests: [
      {
        testNameBn: "সিরাম ভিটামিন বি১২ টেস্ট (Serum Vitamin B12)",
        testNameEn: "Vitamin B12 Assay",
        purposeBn: "রিভার্সিবল স্মৃতিভ্রংশের কারণ বাদ দেওয়া",
        regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "সব ভুলে যাওয়ার সমস্যাই কি আলঝেইমার?",
        aBn: "না, ভিটামিন বি১২ ঘাটতি, থাইরয়েড সমস্যা ও অতিরিক্ত দুশ্চিন্তায় স্মৃতিশক্তি দুর্বল হতে পারে যা চিকিৎসা দিলে পুরোপুরি সেরে যায়।",
        qEn: "Is all forgetfulness Alzheimer's disease?",
        aEn: "No, reversible causes like vitamin B12 deficiency, hypothyroidism, and depression are very common.",
      },
    ],
  },
  {
    id: "speech-difficulty-slurred",
    slug: "speech-difficulty-slurred",
    titleBn: "কথা জড়িয়ে যাওয়া ও অস্পষ্ট উচ্চারণ (Slurred Speech & Dysarthria)",
    titleEn: "Slurred Speech & Aphasia",
    popularQueryBn: "কথা জড়িয়ে যাওয়া",
    queryAliases: ["কথা জড়ানো", "কথা অস্পষ্ট হওয়া", "slurred speech", "কথা বলতে না পারা"],
    bodyPartBn: "মস্তিষ্ক ও বাকযন্ত্র",
    bodyPartCategory: "head",
    blufAnswerBn:
      "কথা বলতে গিয়ে শব্দ আটকে যাওয়া, জড়িয়ে যাওয়া বা সঠিক শব্দ খুঁজে না পাওয়া একটি অত্যন্ত জরুরি স্নায়বিক অ্যালার্ট। এটি মস্তিষ্কের ব্রোকা এরিয়াতে রক্ত সঞ্চালন কমে যাওয়ার (স্ট্রোক) লক্ষণ। ১ মিনিটও দেরি না করে হাসপাতালে যাওয়া আবশ্যক।",
    specialtySlug: "neurology",
    specialtyNameBn: "নিউরোলজিস্ট ও ব্রেইন স্পেশালিস্ট",
    specialtyNameEn: "Stroke Neurologist",
    possibleCausesBn: [
      "মস্তিষ্কের অ্যাকিউট স্ট্রোক বা রক্তক্ষরণ",
      "ট্রানজিয়েন্ট ইস্কেমিক অ্যাটাক (TIA)",
      "ব্রেন টিউমার বা সেন্ট্রাল নার্ভাস সিস্টেম ইনফেকশন",
    ],
    initialActionsBn: [
      "রোগীকে শান্ত রাখুন এবং অবিলম্বে সময় নোট করুন (কখন জড়ানো শুরু হয়েছে)",
      "রোগীকে কোনো খাবার, পানি বা ট্যাবলেট খাওয়াবেন না",
      "তাৎক্ষণিক অ্যাম্বুলেন্স ডেকে হাসপাতালে নেওয়ার ব্যবস্থা করুন",
    ],
    redFlagsBn: [
      "মুখের একপাশ বাঁকা হওয়া ও হাত অবশ হয়ে যাওয়া",
      "অন্যের কথা একেবারেই বুঝতে না পারা",
    ],
    emergencyActionTextBn:
      "হঠাৎ কথা জড়িয়ে যাওয়া ব্রেন স্ট্রোকের নিশ্চিত সংকেত; দ্রুত জরুরি সিটি স্ক্যান করান।",
    relatedTests: [
      {
        testNameBn: "জরুরি ব্রেইন সিটি স্ক্যান (Emergency Brain CT)",
        testNameEn: "CT Scan of Brain",
        purposeBn: "স্ট্রোক তাৎক্ষণিক নির্ণয়",
        regularPriceRangeBn: "৳৩,০০০ - ৳৪,৫০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "কথা জড়ানো কিছুক্ষণ পর নিজে নিজে ভালো হয়ে গেলে কি ডাক্তার দেখানো দরকার?",
        aBn: "অবশ্যই। সাময়িক ভালো হওয়াকে মিনি স্ট্রোক (TIA) বলে, যার ৪৮ ঘণ্টার মধ্যে বড় ধরনের স্থায়ী স্ট্রোক হওয়ার মারাত্মক ঝুঁকি থাকে।",
        qEn: "Should I see a doctor if slurred speech resolves spontaneously?",
        aEn: "Yes. Transient symptoms (TIA) carry a very high risk of full disabling stroke within 48 hours.",
      },
    ],
  },
  {
    id: "tension-headache-neck-stiffness",
    slug: "tension-headache-neck-stiffness",
    titleBn: "মাথা ভারী লাগা ও ঘাড়ে টান (Tension Headache & Muscle Strain)",
    titleEn: "Tension Headache",
    popularQueryBn: "মাথায় টান লাগা",
    queryAliases: ["মাথা ভারী লাগা", "ঘাড়ে টান", "টেনশন হেডেক", "মাথা চেপে ধরা"],
    bodyPartBn: "মাথা ও ঘাড়",
    bodyPartCategory: "head",
    blufAnswerBn:
      "মাথার চারদিকে শক্ত ব্যান্ড বা ফিতা দিয়ে চেপে ধরার মতো ভারী অনুভূতি ও ঘাড়ের পেশি শক্ত হয়ে থাকাকে টেনশন হেডেক বলে। দীর্ঘক্ষণ কম্পিউটারে বসে কাজ, অতিরিক্ত মানসিক চাপ ও চোখ পরীক্ষা না করা এর প্রধান কারণ।",
    specialtySlug: "medicine",
    specialtyNameBn: "মেডিসিন ও নিউরো বিশেষজ্ঞ",
    specialtyNameEn: "Medicine Specialist",
    possibleCausesBn: [
      "দীর্ঘস্থায়ী পেশির সংকোচন ও মানসিক স্ট্রেস",
      "চোখের পাওয়ারের সমস্যা ও চশমার ত্রুটি",
      "ভুল ভঙ্গিমায় শুয়ে মোবাইল ব্যবহার",
    ],
    initialActionsBn: [
      "কাজের মাঝে প্রতি ২০ মিনিট পরপর স্ক্রিন থেকে চোখ সরিয়ে বিশ্রাম নিন",
      "ঘাড়ের হালকা স্ট্রেচিং ব্যায়াম করুন",
      "চোখের পাওয়ার ঠিক আছে কি না চক্ষু বিশেষজ্ঞের মাধ্যমে চেক করুন",
    ],
    redFlagsBn: [
      "মাথাব্যথার সাথে চোখের তীব্র ব্যথা ও লাল হয়ে যাওয়া (গ্লুকোমা)",
      "ঘাড় এত শক্ত হয়ে যাওয়া যে চিবুক বুকে ছোঁয়ানো যায় না এবং সাথে তীব্র জ্বর (মেনিনজাইটিস)",
    ],
    emergencyActionTextBn:
      "ঘাড় শক্ত হওয়া ও উচ্চ জ্বর মেনিনজাইটিসের লক্ষণ; অবিলম্বে সরকারি হাসপাতালে যান।",
    relatedTests: [
      {
        testNameBn: "সার্ভাইক্যাল স্পাইন এক্স-রে (X-Ray Cervical Spine)",
        testNameEn: "Cervical Spine X-Ray",
        purposeBn: "ঘাড়ের হাড়ের স্পন্ডাইলোসিস বা ক্ষয় যাচাই",
        regularPriceRangeBn: "৳৫০০ - ৳৮০০",
        memberDiscountBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    faqs: [
      {
        qBn: "টেনশন হেডেকের সাথে মাইগ্রেনের পার্থক্য কী?",
        aBn: "মাইগ্রেন সাধারণত মাথার একপাশে দপদপ করে এবং বমি ভাব থাকে। টেনশন হেডেকে পুরো মাথা ব্যান্ড দিয়ে চেপে ধরার মতো ভারী লাগে এবং বমি থাকে না।",
        qEn: "How does tension headache differ from migraine?",
        aEn: "Migraine is typically unilateral and throbbing with nausea, whereas tension headache is dull, bilateral band-like squeezing without nausea.",
      },
    ],
  },
];

