import { DiagnosticTestReport } from "./types";

export const METABOLIC_HEMATOLOGY_REPORTS: DiagnosticTestReport[] = [
  // 17. Fasting Blood Sugar (FBS)
  {
    slug: "fasting-blood-sugar-fbs",
    testId: "fasting-blood-sugar-fbs",
    nameBn: "ফাস্টিং ব্লাড সুগার (FBS - খালি পেটে ডায়াবেটিস পরীক্ষা)",
    nameEn: "Fasting Blood Sugar (FBS / Glucose Fasting)",
    aliases: ["FBS", "Fasting Glucose", "খালি পেটে সুগার টেস্ট", "Sugar test"],
    category: "pathology",
    categoryNameBn: "ক্লিনিক্যাল প্যাথলজি ও বায়োকেমিস্ট্রি",
    blufBn:
      "ফাস্টিং ব্লাড সুগার (FBS) হলো রাতভর ৮-১২ ঘণ্টা না খেয়ে সকালে খালি পেটে রক্তের গ্লুকোজ মাপার প্রমিত পরীক্ষা। স্বাভাবিক মাত্রা ৫.৬ mmol/L (১০০ mg/dL)-এর নিচে; ৫.৬–৬.৯ mmol/L প্রি-ডায়াবেটিস এবং ৭.০ mmol/L (১২৬ mg/dL) বা বেশি হলে ডায়াবেটিস নির্দেশ করে।",
    blufEn:
      "Fasting Blood Sugar (FBS) measures plasma glucose after an 8-12 hour overnight fast. Normal fasting glucose is below 5.6 mmol/L (<100 mg/dL), 5.6-6.9 mmol/L indicates prediabetes (Impaired Fasting Glucose), and >=7.0 mmol/L (>=126 mg/dL) supports diabetes diagnosis.",
    indicationOverviewBn:
      "অতিরিক্ত তৃষ্ণা, ঘন ঘন প্রস্রাব, হঠাৎ ওজন হ্রাস, প্রি-ডায়াবেটিস স্ক্রিনিং, গর্ভকালীন ডায়াবেটিস (GDM) এবং ডায়াবেটিস রোগীদের ওষুধের কার্যকারিতা পর্যবেক্ষণে FBS করানো হয়।",
    parameters: [
      {
        id: "fbs-mmol",
        nameBn: "খালি পেটে প্লাজমা গ্লুকোজ (FBS - mmol/L)",
        nameEn: "Fasting Plasma Glucose (mmol/L)",
        specimen: "Fluoride Plasma (Gray Top)",
        maleRange: "৩.৯ – ৫.৫ mmol/L (৭০ – ৯৯ mg/dL)",
        femaleRange: "৩.৯ – ৫.৫ mmol/L (৭০ – ৯৯ mg/dL)",
        unit: "mmol/L",
        normalMin: 3.9,
        normalMax: 5.5,
        criticalLow: 3.0,
        criticalHigh: 15.0,
        lowMeaningBn: "হাইপোগ্লাইসেমিয়া (<৩.৯ mmol/L); মাথা ঘোরা, ঘাম ও অজ্ঞান হওয়ার ঝুঁকি।",
        highMeaningBn: "৫.৬-৬.৯ প্রি-ডায়াবেটিস; ≥৭.০ mmol/L ডায়াবেটিস মেলিটাস।",
        presets: [
          { labelBn: "৩.২ (হাইপোগ্লাইসেমিয়া)", value: 3.2, status: "low" },
          { labelBn: "৪.৮ (স্বাভাবিক)", value: 4.8, status: "normal" },
          { labelBn: "৬.৩ (প্রি-ডায়াবেটিস)", value: 6.3, status: "high" },
          { labelBn: "৯.৫ (ডায়াবেটিস)", value: 9.5, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: true,
      fastingDurationBn: "৮ থেকে ১২ ঘণ্টা শুধু সাধারণ পানি পান করা যাবে",
      sampleTypeBn: "শিরাস্থ রক্ত (NaF / Fluoride Plasma)",
      deliveryTimeBn: "১ – ২ ঘণ্টা",
      patientInstructionsBn:
        "রাতের খাবারের পর থেকে সকাল পর্যন্ত চা, কফি, দুধ, বিস্কুট বা কোনো পানীয় খাবেন না। শুধু সাদা পানি পান করা যাবে।",
    },
    causesOfAbnormal: {
      highTitleBn: "খালি পেটে ব্লাড সুগার বাড়ার কারণসমূহ",
      highPointsBn: [
        "টাইপ-১ বা টাইপ-২ ডায়াবেটিস মেলিটাস ও প্রি-ডায়াবেটিস।",
        "ভোরবেলা কর্টিসল/গ্রোথ হরমোনের প্রভাবে 'ডন ফেনোমেনন' (Dawn Phenomenon)।",
      ],
      lowTitleBn: "সুগার বিপজ্জনকভাবে কমে গেলে (<৩.৯ mmol/L)",
      lowPointsBn: ["অতিরিক্ত ইনসুলিন বা ডায়াবেটিসের ওষুধ সেবন, অথবা দীর্ঘ সময় না খেয়ে থাকা।"],
    },
    redFlags: {
      warningTitleBn: "হাইপো বা হাইপারগ্লাইসেমিক জরুরি সংকেত",
      symptoms: ["ব্লাড সুগার ৩.৯ mmol/L-এর নিচে নেমে শরীর কাঁপা ও ঘাম হওয়া", "সুগার ১৫+ mmol/L-এর সাথে বমি ও তীব্র শ্বাসকষ্ট"],
      emergencyAdviceBn: "হাইপোগ্লাইসেমিয়ায় রোগী জ্ঞান থাকলে দ্রুত চিনি-পানি/গ্লুকোজ দিন; অজ্ঞান হলে জরুরি হাসপাতালে নিন।",
    },
    lifestyleAndDietTips: [
      "রাতে অতিরিক্ত মিষ্টি ও রিফাইন্ড কার্বোহাইড্রেট পরিহার করে পর্যাপ্ত আঁশযুক্ত সবজি ও প্রোটিন খান।",
    ],
    regularPriceRangeBn: "৳১৫০ - ৳২৫০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "diabetes",
    relevantDepartmentNameBn: "ডায়াবেটিস ও এন্ডোক্রাইনোলজি বিভাগ",
    targetKeywords: ["Fasting blood sugar normal mmol", "FBS test cost Feni", "খালি পেটে সুগার কত হলে স্বাভাবিক"],
    faqs: [
      {
        qBn: "ফাস্টিং ব্লাড সুগার কত হলে ডায়াবেটিস ধরা হয়?",
        aBn: "খালি পেটে রক্তের সুগার ৭.০ mmol/L (১২৬ mg/dL) বা তার বেশি দুবার নিশ্চিত হলে ডায়াবেটিস নির্ণয় করা হয়। ৫.৬-৬.৯ mmol/L হলো প্রি-ডায়াবেটিস।",
        qEn: "What Fasting Blood Sugar level confirms diabetes?",
        aEn: "Fasting plasma glucose of >=7.0 mmol/L (>=126 mg/dL) on two separate occasions confirms diabetes, while 5.6-6.9 mmol/L defines prediabetes.",
      },
    ],
  },

  // 18. 2HABF Postprandial Glucose
  {
    slug: "blood-glucose-2-hours-after-breakfast",
    testId: "blood-glucose-2habf",
    nameBn: "নাস্তার ২ ঘণ্টা পর ব্লাড সুগার (2HABF / Postprandial)",
    nameEn: "Blood Glucose 2 Hours After Breakfast (2HABF / Postprandial)",
    aliases: ["2HABF", "PPBS", "Post meal sugar", "ভরা পেটে সুগার টেস্ট"],
    category: "pathology",
    categoryNameBn: "ক্লিনিক্যাল প্যাথলজি ও বায়োকেমিস্ট্রি",
    blufBn:
      "নাস্তার ২ ঘণ্টা পরের ব্লাড সুগার (2HABF) খাবার হজমের পর শরীরের ইনসুলিন কতটা কার্যকরভাবে গ্লুকোজ নিয়ন্ত্রণ করছে তা দেখায়। স্বাভাবিক মাত্রা ৭.৮ mmol/L (১৪০ mg/dL)-এর নিচে থাকে; ৭.৮–১১.০ mmol/L বর্ডারলাইন ও ১১.১+ mmol/L ডায়াবেটিস সূচিত করে।",
    blufEn:
      "Postprandial Blood Glucose (2HABF) evaluates insulin response exactly 2 hours after starting breakfast or a 75g glucose load. Normal 2-hour glucose remains below 7.8 mmol/L (<140 mg/dL), 7.8-11.0 mmol/L shows impaired glucose tolerance, and >=11.1 mmol/L indicates diabetes.",
    indicationOverviewBn:
      "অনেক সময় খালি পেটের সুগার স্বাভাবিক থাকলেও খাবারের পর সুগার হঠাৎ অনেক বেড়ে যায় (Impaired Glucose Tolerance); এটি ধরতে ও ওষুধের ডোজ ঠিক করতে 2HABF জরুরি।",
    parameters: [
      {
        id: "ppbs-mmol",
        nameBn: "খাবার ২ ঘণ্টা পরের গ্লুকোজ (2HABF)",
        nameEn: "2-Hour Postprandial Plasma Glucose",
        specimen: "Fluoride Plasma",
        maleRange: "< ৭.৮ mmol/L (< ১৪০ mg/dL)",
        femaleRange: "< ৭.৮ mmol/L (< ১৪০ mg/dL)",
        unit: "mmol/L",
        normalMin: 3.9,
        normalMax: 7.7,
        criticalHigh: 16.0,
        lowMeaningBn: "রিঅ্যাক্টিভ হাইপোগ্লাইসেমিয়া বা অতিরিক্ত ওষুধের প্রভাব।",
        highMeaningBn: "৭.৮-১১.০ প্রি-ডায়াবেটিস (IGT); ≥১১.১ mmol/L ডায়াবেটিস।",
        presets: [
          { labelBn: "৬.৪ (স্বাভাবিক)", value: 6.4, status: "normal" },
          { labelBn: "৯.২ (প্রি-ডায়াবেটিস / IGT)", value: 9.2, status: "high" },
          { labelBn: "১৩.৫ (উচ্চ ডায়াবেটিস)", value: 13.5, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত",
      deliveryTimeBn: "১ – ২ ঘণ্টা",
      patientInstructionsBn:
        "সকালের নাস্তা শুরু করার প্রথম কামড়ের সময় ঘড়িতে দেখে রাখুন এবং ঠিক ২ ঘণ্টা পূর্ণ হওয়ার সময় ল্যাবে রক্ত দিন।",
    },
    causesOfAbnormal: {
      highTitleBn: "ভরা পেটে ব্লাড সুগার বেশি হওয়ার কারণ",
      highPointsBn: [
        "ইনসুলিন রেজিস্ট্যান্স বা খাবারের সাথে সামঞ্জস্যহীন শর্করা গ্রহণ।",
        "গর্ভকালীন ডায়াবেটিস বা টাইপ-২ ডায়াবেটিস।",
      ],
      lowTitleBn: "স্বাভাবিক সীমা (<৭.৮ mmol/L)",
      lowPointsBn: ["খাবার পরবর্তী ইনসুলিন নিঃসরণ সঠিকভাবে কাজ করছে।"],
    },
    redFlags: {
      warningTitleBn: "ডায়াবেটিস জটিলতা সতর্কতা",
      symptoms: ["নিয়মিত খাবার ২ ঘণ্টা পর সুগার ১১.১-এর বেশি থাকা", "পা অবশ হওয়া বা চোখ ঝাপসা লাগা"],
      emergencyAdviceBn: "ডায়াবেটোলজি বিশেষজ্ঞের পরামর্শে খাদ্যতালিকা ও ওষুধ সমন্বয় করুন।",
    },
    lifestyleAndDietTips: [
      "খাবার খাওয়ার ১৫-২০ মিনিট পর অন্তত ১০-১৫ মিনিট হালকা হাঁটাহাঁটি পোস্ট-মিল সুগার কমাতে অত্যন্ত কার্যকর।",
    ],
    regularPriceRangeBn: "৳১৫০ - ৳২৫০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "diabetes",
    relevantDepartmentNameBn: "ডায়াবেটিস ও এন্ডোক্রাইনোলজি বিভাগ",
    targetKeywords: ["2HABF normal range", "Postprandial blood sugar Bangladesh", "নাস্তার ২ ঘন্টা পর সুগার কত স্বাভাবিক"],
    faqs: [
      {
        qBn: "নাস্তার ২ ঘণ্টা পরের সময় কি খাওয়া শুরু থেকে হিসাব করতে হয়?",
        aBn: "হ্যাঁ, নাস্তা শুরু করার প্রথম মুহূর্ত থেকেই ২ ঘণ্টা গণনা করতে হয়, খাওয়া শেষ হওয়ার পর থেকে নয়।",
        qEn: "Does the 2-hour timer start from the first bite or after finishing breakfast?",
        aEn: "Always count the 2 hours from the exact start (first bite) of your meal.",
      },
    ],
  },

  // 19. Random Blood Sugar (RBS)
  {
    slug: "random-blood-sugar-rbs",
    testId: "random-blood-sugar-rbs",
    nameBn: "র‍্যান্ডম ব্লাড সুগার (RBS - যেকোনো সময়ের সুগার)",
    nameEn: "Random Blood Sugar (RBS)",
    aliases: ["RBS", "Random Glucose", "তাৎক্ষণিক সুগার পরীক্ষা"],
    category: "pathology",
    categoryNameBn: "ক্লিনিক্যাল প্যাথলজি ও বায়োকেমিস্ট্রি",
    blufBn:
      "র‍্যান্ডম ব্লাড সুগার (RBS) খাবারের সময়ের কোনো নিয়ম ছাড়াই দিনের যেকোনো মুহূর্তে পরিমাপ করা হয়। সাধারণ সুস্থ মানুষের মাত্রা সাধারণত ৭.৮ mmol/L-এর নিচে থাকে; ক্লাসিক ডায়াবেটিসের লক্ষণসহ RBS ১১.১ mmol/L বা বেশি হলে ডায়াবেটিস নির্দেশ করে।",
    blufEn:
      "Random Blood Sugar (RBS) evaluates plasma glucose at any time of day regardless of recent food intake. Combined with classic symptoms (excess thirst, frequent urination), an RBS of >=11.1 mmol/L (>=200 mg/dL) indicates diabetes.",
    indicationOverviewBn:
      "জরুরি বিভাগে রোগীর চেতনা হ্রাস, হঠাৎ দুর্বলতা বা অজ্ঞান হওয়া (হাইপোগ্লাইসেমিয়া না হাইপারগ্লাইসেমিয়া তা বুঝতে) এবং দ্রুত প্রাথমিক স্ক্রিনিংয়ে RBS ব্যবহৃত হয়।",
    parameters: [
      {
        id: "rbs-mmol",
        nameBn: "র‍্যান্ডম প্লাজমা গ্লুকোজ (RBS)",
        nameEn: "Random Plasma Glucose",
        specimen: "Plasma / Capillary Whole Blood",
        maleRange: "< ৭.৮ – ১১.০ mmol/L (< ২০০ mg/dL)",
        femaleRange: "< ৭.৮ – ১১.০ mmol/L (< ২০০ mg/dL)",
        unit: "mmol/L",
        normalMin: 3.9,
        normalMax: 11.0,
        criticalLow: 3.0,
        criticalHigh: 16.5,
        lowMeaningBn: "হাইপোগ্লাইসেমিয়া; জরুরি গ্লুকোজ প্রয়োজন।",
        highMeaningBn: "লক্ষণসহ ১১.১+ mmol/L ডায়াবেটিসের স্পষ্ট সংকেত।",
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "রক্ত (Plasma / Fingerstick)",
      deliveryTimeBn: "১৫ – ৩০ মিনিট",
      patientInstructionsBn: "খালি পেটের দরকার নেই; পরীক্ষা করার সময় শেষ কখন কী খেয়েছেন তা মনে রাখুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "RBS বেশি হওয়ার কারণ",
      highPointsBn: ["অনিয়ন্ত্রিত ডায়াবেটিস বা ডায়াবেটিক কিটোঅ্যাসিডোসিস (DKA)।", "তীব্র স্ট্রেস, ইনফেকশন বা স্টেরয়েড ওষুধের প্রভাব।"],
      lowTitleBn: "RBS ৩.৯-এর নিচে হলে",
      lowPointsBn: ["দ্রুত রক্তে শর্করার ঘাটতি যা মস্তিষ্কের জন্য ঝুঁকিপূর্ণ।"],
    },
    redFlags: {
      warningTitleBn: "অজ্ঞান বা শক সতর্কতা",
      symptoms: ["সুগার ৩.৫-এর নিচে সাথে অসংলগ্ন কথা বা অজ্ঞান হওয়া", "সুগার ২০+ সাথে শ্বাসকষ্ট ও মুখ দিয়ে ফলের মতো গন্ধ"],
      emergencyAdviceBn: "অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে নিন।",
    },
    lifestyleAndDietTips: [
      "চূড়ান্ত ডায়াবেটিস নিশ্চিত করতে শুধুমাত্র RBS-এর বদলে FBS ও HbA1c পরীক্ষা করান।",
    ],
    regularPriceRangeBn: "৳১০০ - ৳২০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "diabetes",
    relevantDepartmentNameBn: "মেডিসিন ও ডায়াবেটিস বিভাগ",
    targetKeywords: ["RBS normal range", "Random blood sugar diabetes", "র‍্যান্ডম সুগার কত হলে স্বাভাবিক"],
    faqs: [
      {
        qBn: "RBS এবং FBS এর মধ্যে পার্থক্য কী?",
        aBn: "FBS ঠিক ৮-১২ ঘণ্টা না খেয়ে সকালে করা হয় (ডায়াগনোসিসে বেশি নিখুঁত), আর RBS দিনের যেকোনো সময় খাওয়া-দাওয়া নির্বিশেষে তাৎক্ষণিক জরুরি অবস্থা দেখার জন্য করা হয়।",
        qEn: "What is the difference between RBS and FBS?",
        aEn: "FBS requires an 8-12 hour overnight fast and is a standard diagnostic benchmark, whereas RBS is taken anytime for rapid screening or emergencies.",
      },
    ],
  },

  // 20. eGFR Kidney Filtration Rate
  {
    slug: "egfr-test-kidney-filtration",
    testId: "egfr-kidney-filtration",
    nameBn: "ইজিএফআর কিডনি ফিল্টারেশন টেস্ট (eGFR Test)",
    nameEn: "eGFR Test (Estimated Glomerular Filtration Rate)",
    aliases: ["eGFR", "Kidney filtration rate", "CKD stage test", "ইজিএফআর পরীক্ষা"],
    category: "pathology",
    categoryNameBn: "কিডনি ও নেফ্রোলজি প্যানেল",
    blufBn:
      "ইজিএফআর (eGFR) পরীক্ষা কিডনি প্রতি মিনিটে কত মিলিলিটার রক্ত ছাঁকতে পারছে তা পরিমাপ করে ক্রনিক কিডনি ডিজিজ (CKD)-এর স্টেজ নির্ণয় করে। প্রাপ্তবয়স্কদের স্বাভাবিক ইজিএফআর ৯০ mL/min/1.73m² বা তার বেশি; ৬০-এর নিচে ৩ মাস থাকলে কিডনি রোগ নিশ্চিত ধরা হয়।",
    blufEn:
      "Estimated Glomerular Filtration Rate (eGFR) calculates how efficiently your kidneys filter waste based on serum creatinine, age, and sex. Normal eGFR is >=90 mL/min/1.73m²; values persistently below 60 for 3+ months indicate Chronic Kidney Disease (CKD).",
    indicationOverviewBn:
      "ডায়াবেটিস, দীর্ঘস্থায়ী উচ্চ রক্তচাপ, পা ফোলা, প্রস্রাবে প্রোটিন (ফেনা হওয়া) এবং নিয়মিত ব্যথানাশক ওষুধ গ্রহণকারীদের কিডনি সুরক্ষা পর্যবেক্ষণে eGFR অত্যন্ত জরুরি।",
    parameters: [
      {
        id: "egfr-val",
        nameBn: "ইজিএফআর (eGFR CKD-EPI)",
        nameEn: "Estimated Glomerular Filtration Rate (eGFR)",
        specimen: "Calculated from Serum Creatinine",
        maleRange: ">= ৯০ mL/min/1.73m²",
        femaleRange: ">= ৯০ mL/min/1.73m²",
        unit: "mL/min/1.73m²",
        normalMin: 90,
        normalMax: 140,
        criticalLow: 15,
        lowMeaningBn: "৬০-৮৯ হালকা হ্রাস; ৩০-৫৯ স্টেজ ৩ CKD; <১৫ কিডনি ফেইলিউর (ডায়ালাইসিস ঝুঁকি)।",
        highMeaningBn: "স্বাভাবিক বা প্রাথমিক গ্লোমেরুলার হাইপারফিল্ট্রেশন (প্রাথমিক ডায়াবেটিসে দেখা যায়)।",
        presets: [
          { labelBn: "১২ (স্টেজ-৫ কিডনি বিকল)", value: 12, status: "critical" },
          { labelBn: "৪৮ (স্টেজ-৩ মাঝারি CKD)", value: 48, status: "low" },
          { labelBn: "১০৫ (স্বাভাবিক কিডনি)", value: 105, status: "normal" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Creatinine ভিত্তিক হিসাব)",
      deliveryTimeBn: "২ – ৪ ঘণ্টা",
      patientInstructionsBn: "আগের ২৪ ঘণ্টা অতিরিক্ত ভারী ব্যায়াম বা অধিক মাংস খাওয়া এড়িয়ে চলুন এবং পর্যাপ্ত পানি পান করুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "eGFR কমে যাওয়ার প্রধান কারণ (CKD / AKI)",
      highPointsBn: [
        "অনিয়ন্ত্রিত ডায়াবেটিস ও দীর্ঘদিনের উচ্চ রক্তচাপ।",
        "চিকিৎসকের পরামর্শ ছাড়া ব্যথানাশক (NSAID) বা ভেষজ ওষুধ সেবন।",
      ],
      lowTitleBn: "স্বাভাবিক (>=৯০)",
      lowPointsBn: ["কিডনির ছাঁকনি ক্ষমতা সম্পূর্ণ সুস্থ ও স্বাভাবিক রয়েছে।"],
    },
    redFlags: {
      warningTitleBn: "জরুরি কিডনি সতর্কতা",
      symptoms: ["eGFR ৩০-এর নিচে নামা, প্রস্রাব কমে যাওয়া", "চোখ-মুখ ফোলা, অরুচি ও বমি ভাব"],
      emergencyAdviceBn: "অবিলম্বে নেফ্রোলজি (কিডনি রোগ) বিশেষজ্ঞের পরামর্শ নিন।",
    },
    lifestyleAndDietTips: [
      "প্রেসক্রিপশন ছাড়া পেইনকিলার খাবেন না এবং লবণ কম খান।",
    ],
    regularPriceRangeBn: "৳৪০০ - ৳৬০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "nephrology",
    relevantDepartmentNameBn: "কিডনি ও নেফ্রোলজি বিভাগ",
    targetKeywords: ["eGFR normal range", "CKD stages Bangladesh", "ইজিএফআর কত হলে কিডনি ভালো"],
    faqs: [
      {
        qBn: "ইজিএফআর (eGFR) কত-এর নিচে নামলে ডায়ালাইসিস লাগে?",
        aBn: "ইজিএফআর ১৫ mL/min/1.73m²-এর নিচে নামলে (Stage 5 Kidney Failure) এবং সাথে শ্বাসকষ্ট, পটাশিয়াম বৃদ্ধি বা ইউরেমিক লক্ষণ থাকলে ডায়ালাইসিস প্রয়োজন হতে পারে।",
        qEn: "At what eGFR level is dialysis typically considered?",
        aEn: "When eGFR drops below 15 mL/min/1.73m² (Stage 5 CKD) alongside uremic symptoms or fluid overload, kidney replacement therapy is evaluated.",
      },
    ],
  },

  // 21. Prothrombin Time & INR
  {
    slug: "prothrombin-time-pt-inr",
    testId: "pt-inr-coagulation",
    nameBn: "পিটি এবং আইএনআর (Prothrombin Time with INR)",
    nameEn: "Prothrombin Time with INR (PT/INR)",
    aliases: ["PT INR", "Coagulation profile", "রক্ত জমাট পরীক্ষা"],
    category: "blood",
    categoryNameBn: "রক্ত ও হেমাটোলজি",
    blufBn:
      "পিটি (Prothrombin Time) ও আইএনআর (INR) রক্তের জমাট বাঁধার গতি এবং লিভারের প্রোটিন তৈরির ক্ষমতা পরিমাপ করে। সুস্থ মানুষের স্বাভাবিক INR হলো ০.৮ থেকে ১.১ এবং PT ১১ থেকে ১৩.৫ সেকেন্ড; ওয়ারফারিন ওষুধ বা মেকানিক্যাল হার্ট ভালভে লক্ষ্যমাত্রা ২.০-৩.০ রাখা হয়।",
    blufEn:
      "Prothrombin Time (PT) and International Normalized Ratio (INR) assess clotting speed, liver synthetic capacity, and warfarin dosing safety. Healthy adults maintain an INR of 0.8-1.1 (PT 11-13.5 seconds), while patients on anticoagulants usually target 2.0-3.0.",
    indicationOverviewBn:
      "অপারেশনের পূর্ব প্রস্তুতি, লিভার সিরোসিস মূল্যায়ন, দাঁত বা নাক-মাড়ি দিয়ে অতিরিক্ত রক্তক্ষরণ এবং রক্ত পাতলাকারী ওষুধ (Warfarin) নিয়মিত সেবনকারীদের ডোজ নির্ধারণে PT/INR জরুরি।",
    parameters: [
      {
        id: "inr",
        nameBn: "আইএনআর (INR - International Normalized Ratio)",
        nameEn: "INR",
        specimen: "Citrated Plasma (Blue Top)",
        maleRange: "০.৮ – ১.১ (অ্যান্টিকোয়াগুল্যান্ট থেরাপিতে ২.০ – ৩.০)",
        femaleRange: "০.৮ – ১.১ (অ্যান্টিকোয়াগুল্যান্ট থেরাপিতে ২.০ – ৩.০)",
        unit: "Ratio",
        normalMin: 0.8,
        normalMax: 1.1,
        criticalHigh: 4.5,
        lowMeaningBn: "রক্ত দ্রুত জমাট বাঁধার প্রবণতা (ওয়ারফারিন রোগীর জন্য স্ট্রোক/ক্লট ঝুঁকি)।",
        highMeaningBn: "লিভার ফেইলিউর, ভিটামিন-কে ঘাটতি বা অতিরিক্ত ওয়ারফারিন (রক্তক্ষরণের ঝুঁকি)।",
        presets: [
          { labelBn: "০.৯৫ (স্বাভাবিক)", value: 0.95, status: "normal" },
          { labelBn: "২.৫০ (হার্ট ভালভ থেরাপিউটিক)", value: 2.5, status: "normal" },
          { labelBn: "৫.২০ (রক্তক্ষরণের ঝুঁকি)", value: 5.2, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Sodium Citrate Blue Tube)",
      deliveryTimeBn: "৩ – ৫ ঘণ্টা",
      patientInstructionsBn: "ওয়ারফারিন বা অ্যাসপিরিন সেবন করলে ল্যাবকে অবশ্যই ওষুধ ও ডোজের নাম জানান।",
    },
    causesOfAbnormal: {
      highTitleBn: "INR বেড়ে যাওয়ার প্রধান কারণ",
      highPointsBn: [
        "ওয়ারফারিনের ডোজ বেশি হয়ে যাওয়া বা কিছু অ্যান্টিবায়োটিকের সাথে মিথস্ক্রিয়া।",
        "ক্রনিক লিভার সিরোসিস বা ভিটামিন-কে অভাব।",
      ],
      lowTitleBn: "স্বাভাবিক সীমা",
      lowPointsBn: ["রক্ত জমাট বাঁধার সময় স্বাভাবিক এবং লিভার সুস্থ রয়েছে।"],
    },
    redFlags: {
      warningTitleBn: "অতিরিক্ত রক্তক্ষরণের সতর্কতা",
      symptoms: ["INR ৪.৫-এর উপরে উঠে যাওয়া", "কালো পায়খানা, প্রস্রাবে রক্ত বা দাঁতের মাড়ি দিয়ে রক্ত পড়া"],
      emergencyAdviceBn: "অবিলম্বে পরবর্তী ডোজ স্থগিত রেখে চিকিৎসকের সাথে যোগাযোগ করুন।",
    },
    lifestyleAndDietTips: [
      "ওয়ারফারিন গ্রহণকারীরা প্রতিদিন সবুজ শাকসবজি (ভিটামিন-কে) একই পরিমাণে খাওয়ার চেষ্টা করুন।",
    ],
    regularPriceRangeBn: "৳৭০০ - ৳১,০০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "cardiology",
    relevantDepartmentNameBn: "কার্ডিওলজি ও হেপাটোলজি বিভাগ",
    targetKeywords: ["PT INR normal range", "Warfarin INR monitoring Feni", "আইএনআর কত থাকা নিরাপদ"],
    faqs: [
      {
        qBn: "INR বেড়ে ৪.৫-এর বেশি হলে কী ঝুঁকি থাকে?",
        aBn: "রক্ত অতিমাত্রায় পাতলা হয়ে মস্তিষ্কে বা পাকস্থলীতে অভ্যন্তরীণ রক্তক্ষরণের ঝুঁকি তৈরি হয়, যা দ্রুত চিকিৎসকের পরামর্শে নিয়ন্ত্রণ করা প্রয়োজন।",
        qEn: "What is the risk when INR exceeds 4.5?",
        aEn: "An INR above 4.5 significantly increases the risk of spontaneous internal or gastrointestinal bleeding and requires prompt physician review.",
      },
    ],
  },

  // 22. Platelet Count STAT
  {
    slug: "platelet-count-stat",
    testId: "platelet-count-stat",
    nameBn: "প্লাটিলেট কাউন্ট (Platelet Count - ডেঙ্গু ও রক্তক্ষরণ পর্যবেক্ষণ)",
    nameEn: "Platelet Count (STAT Automated & Chamber)",
    aliases: ["Platelet Count", "Thrombocytes", "প্লাটিলেট পরীক্ষা", "ডেঙ্গু প্লাটিলেট"],
    category: "blood",
    categoryNameBn: "রক্ত ও হেমাটোলজি",
    blufBn:
      "প্লাটিলেট হলো রক্তের অণুচক্রিকা যা ক্ষতস্থান থেকে রক্তপাত বন্ধ করে। স্বাভাবিক প্লাটিলেট কাউন্ট ১,৫০,০০০ থেকে ৪,৫০,০০০ প্রতি মাইক্রোলিটার। ডেঙ্গু জ্বরে ১,০০,০০০-এর নিচে নামলে নিয়মিত মনিটরিং এবং ২০,০০০-৫০,০০০-এর নিচে নামলে জরুরি হাসপাতালে ভর্তি জরুরি।",
    blufEn:
      "Platelets prevent spontaneous bleeding by forming vascular clots. Normal levels stay between 150,000 and 450,000 /mcL; falling below 100,000 in dengue demands close monitoring, while <50,000 with warning signs requires inpatient care.",
    indicationOverviewBn:
      "ডেঙ্গু জ্বর, ভাইরাল জ্বর, শরীরে লাল বা কালচে ছোপ (Purpura), নাক-মাড়ি দিয়ে রক্ত পড়া ও কেমোথেরাপি-পরবর্তী ফলোআপে তাৎক্ষণিক প্লাটিলেট গণনা জরুরি।",
    parameters: [
      {
        id: "plt-stat",
        nameBn: "প্লাটিলেট কাউন্ট (Platelet Count)",
        nameEn: "Total Platelets",
        specimen: "EDTA Whole Blood",
        maleRange: "১,৫০,০০০ – ৪,৫০,০০০ /mcL",
        femaleRange: "১,৫০,০০০ – ৪,৫০,০০০ /mcL",
        unit: "/mcL",
        normalMin: 150000,
        normalMax: 450000,
        criticalLow: 30000,
        lowMeaningBn: "থ্রম্বোসাইটোপেনিয়া (ডেঙ্গু, আইটিপি বা ভাইরাল সাপ্রেশন)।",
        highMeaningBn: "আয়রন ঘাটতি বা প্রদাহজনিত থ্রম্বোসাইটোসিস।",
        presets: [
          { labelBn: "২৫,০০০ (অত্যন্ত ঝুঁকিপূর্ণ)", value: 25000, status: "critical" },
          { labelBn: "৮৫,০০০ (সতর্কতা ধাপ)", value: 85000, status: "low" },
          { labelBn: "২,৪০,০০০ (স্বাভাবিক)", value: 240000, status: "normal" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (EDTA Whole Blood)",
      deliveryTimeBn: "৩০ – ৬০ মিনিট",
      patientInstructionsBn: "খালি পেটের দরকার নেই। ডেঙ্গু জ্বরের ক্ষেত্রে প্রতিদিন একই সময় (সকাল) ল্যাবে পরীক্ষা করানো ভালো।",
    },
    causesOfAbnormal: {
      highTitleBn: "প্লাটিলেট দ্রুত কমে যাওয়ার কারণসমূহ",
      highPointsBn: [
        "ডেঙ্গু হেমোরেজিক জ্বর (Dengue Fever) ও চিকুনগুনিয়া।",
        "অস্থিমজ্জার রোগ বা ইমিউন থ্রম্বোসাইটোপেনিয়া (ITP)।",
      ],
      lowTitleBn: "স্বাভাবিক কাউন্ট",
      lowPointsBn: ["রক্ত জমাট বাঁধার অণুচক্রিকা পর্যাপ্ত ও নিরাপদ মাত্রায় আছে।"],
    },
    redFlags: {
      warningTitleBn: "ডেঙ্গু প্লাটিলেট জরুরি সতর্কতা",
      symptoms: ["প্লাটিলেট ৫০,০০০-এর নিচে সাথে তীব্র পেটব্যথা ও বমি", "দাঁতের মাড়ি বা নাক থেকে রক্ত পড়া"],
      emergencyAdviceBn: "তাৎক্ষণিক হাসপাতালে ভর্তি হয়ে শিরায় ফ্লুইড ও বিশেষজ্ঞ পর্যবেক্ষণ নিন।",
    },
    lifestyleAndDietTips: [
      "জ্বরের সময় ডাবের পানি, স্যালাইন ও প্রচুর তরল পান করুন এবং ব্যথার জন্য কেবল প্যারাসিটামল ব্যবহার করুন (কখনোই অ্যাসপিরিন/আইবুপ্রোফেন নয়)।",
    ],
    regularPriceRangeBn: "৳২০০ - ৳৩৫০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "medicine",
    relevantDepartmentNameBn: "মেডিসিন ও হেমাটোলজি বিভাগ",
    targetKeywords: ["Platelet normal count", "Dengue platelet drop Bangladesh", "প্লাটিলেট কত নিচে নামলে বিপদ"],
    faqs: [
      {
        qBn: "প্লাটিলেট কত হলে রক্ত বা প্লাটিলেট ট্রান্সফিউশন লাগে?",
        aBn: "রক্তপাত না থাকলে সাধারণত ১০,০০০-এর নিচে না নামা পর্যন্ত প্রোফিল্যাক্টিক প্লাটিলেট দেওয়া হয় না; তবে সক্রিয় রক্তপাত থাকলে চিকিৎসক আগে ট্রান্সফিউশনের সিদ্ধান্ত নেন।",
        qEn: "When is platelet transfusion indicated?",
        aEn: "Prophylactic platelet transfusion is generally reserved for counts <10,000 /mcL without bleeding, or <50,000 /mcL if active bleeding occurs.",
      },
    ],
  },

  // 23. Hemoglobin Electrophoresis (Thalassemia)
  {
    slug: "hemoglobin-electrophoresis-thalassemia",
    testId: "hemoglobin-electrophoresis",
    nameBn: "হিমোগ্লোবিন ইলেক্ট্রোফোরেসিস (থ্যালাসেমিয়া স্ক্রিনিং)",
    nameEn: "Hemoglobin Electrophoresis (Thalassemia Screening)",
    aliases: ["Hb Electrophoresis", "Thalassemia Test", "থ্যালাসেমিয়া পরীক্ষা"],
    category: "blood",
    categoryNameBn: "রক্ত ও হেমাটোলজি",
    blufBn:
      "হিমোগ্লোবিন ইলেক্ট্রোফোরেসিস হলো বিটা-থ্যালাসেমিয়া বাহক (Trait), মেজর থ্যালাসেমিয়া ও ই-বিটা থ্যালাসেমিয়া শনাক্তকরণের নির্ভরযোগ্য পরীক্ষা। স্বাভাবিক প্রাপ্তবয়স্কে HbA ৯৫-৯৮%, HbA2 ২.২-৩.৫% ও HbF <২% থাকে; HbA2 >৩.৫% হলে বিটা-থ্যালাসেমিয়া বাহক প্রমাণিত হয়।",
    blufEn:
      "Hemoglobin Electrophoresis/HPLC quantifies HbA (95-98%), HbA2 (2.2-3.5%), and HbF (<2%) fractions to diagnose Beta-Thalassemia trait, HbE trait, and major hemoglobinopathies. HbA2 >3.5% confirms beta-thalassemia minor.",
    indicationOverviewBn:
      "বিয়ের পূর্বে জেনেটিক স্ক্রিনিং, দীর্ঘস্থায়ী অ্যানিমিয়া যেখানে আয়রন ট্যাবলেটে কাজ হচ্ছে না এবং রক্তে MCV <৮০ fL পাওয়া গেলে থ্যালাসেমিয়া নির্ণয়ে এই পরীক্ষা করা হয়।",
    parameters: [
      {
        id: "hba2",
        nameBn: "হিমোগ্লোবিন এ-২ (HbA2 Fraction)",
        nameEn: "Hemoglobin A2 (HbA2)",
        specimen: "EDTA Whole Blood (HPLC)",
        maleRange: "২.২ – ৩.৫ %",
        femaleRange: "২.২ – ৩.৫ %",
        unit: "%",
        normalMin: 2.2,
        normalMax: 3.5,
        highMeaningBn: "বিটা-থ্যালাসেমিয়া ট্রেইট (বাহক) বা HbE ট্রেইট (প্রায় ২৫-৩০% হলে)।",
        lowMeaningBn: "আলফা-থ্যালাসেমিয়া বা আয়রন ঘাটতির সাথে থাকতে পারে।",
        presets: [
          { labelBn: "২.৭% (স্বাভাবিক)", value: 2.7, status: "normal" },
          { labelBn: "৫.৪% (বিটা-থ্যালাসেমিয়া বাহক)", value: 5.4, status: "high" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (EDTA Tube)",
      deliveryTimeBn: "২৪ – ৪৮ ঘণ্টা",
      patientInstructionsBn: "বিগত ৩ মাসের মধ্যে রক্ত সঞ্চালন (Blood Transfusion) নেওয়া থাকলে পরীক্ষা স্থগিত বা চিকিৎসককে অবহিত করুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "অস্বাভাবিক হিমোগ্লোবিন ফ্র্যাকশনের অর্থ",
      highPointsBn: [
        "HbA2 ৩.৫%–৭% হলে বিটা-থ্যালাসেমিয়া ট্রেইট (সুস্থ বাহক)।",
        "HbF অতিরিক্ত থাকলে মেজর বা ইন্টারমিডিয়া থ্যালাসেমিয়া।",
      ],
      lowTitleBn: "স্বাভাবিক প্রোফাইল",
      lowPointsBn: ["বিটা-থ্যালাসেমিয়া বা HbE রোগের জিন বহন করছেন না।"],
    },
    redFlags: {
      warningTitleBn: "পারিবারিক পরিকল্পনা সতর্কতা",
      symptoms: ["বর ও কনে উভয়েরই থ্যালাসেমিয়া বাহক হওয়া", "শিশুর পেট ফোলা (স্প্লিন বৃদ্ধি) ও তীব্র রক্তস্বল্পতা"],
      emergencyAdviceBn: "উভয় সঙ্গী বাহক হলে বিয়ের আগে জেনেটিক কাউন্সেলিং ও হেমাটোলজিস্টের পরামর্শ নিন।",
    },
    lifestyleAndDietTips: [
      "থ্যালাসেমিয়া বাহকদের চিকিৎসকের পরামর্শ ছাড়া অহেতুক আয়রন সাপ্লিমেন্ট খাওয়া উচিত নয়।",
    ],
    regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "pediatrics",
    relevantDepartmentNameBn: "হেমাটোলজি ও শিশু বিভাগ",
    targetKeywords: ["Hb electrophoresis normal HbA2", "Thalassemia test cost Bangladesh", "থ্যালাসেমিয়া বাহক শনাক্তকরণ"],
    faqs: [
      {
        qBn: "বিয়ের আগে থ্যালাসেমিয়া বাহক (Trait) ধরা পড়লে কী করণীয়?",
        aBn: "একজন বাহক অন্য একজন সম্পূর্ণ সুস্থ মানুষকে বিয়ে করলে সন্তানের মেজর থ্যালাসেমিয়া হয় না; কেবল দুই বাহকের মধ্যে বিয়ে হলে ২৫% ঝুঁকি থাকে।",
        qEn: "Can two thalassemia carriers safely have children?",
        aEn: "When only one partner is a carrier, children will not inherit major thalassemia. Risk occurs only when both parents carry the trait (25% chance per pregnancy).",
      },
    ],
  },
];
