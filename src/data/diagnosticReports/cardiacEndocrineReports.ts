import { DiagnosticTestReport } from "./types";

export const CARDIAC_ENDOCRINE_REPORTS: DiagnosticTestReport[] = [
  // 11. High-Sensitivity Cardiac Troponin-I
  {
    slug: "troponin-i-cardiac-marker-stat",
    testId: "troponin-i-stat",
    nameBn: "ট্রপোনিন-আই হার্ট অ্যাটাক টেস্ট (Cardiac Troponin-I)",
    nameEn: "High-Sensitivity Cardiac Troponin-I (STAT Blood Test)",
    aliases: ["Troponin I", "hs-cTnI", "Heart attack blood test", "ট্রপোনিন-আই"],
    category: "cardiac",
    categoryNameBn: "হৃদরোগ ও কার্ডিয়াক প্যানেল",
    blufBn:
      "কার্ডিয়াক ট্রপোনিন-আই (Troponin-I) হলো হার্ট অ্যাটাক বা মায়োকার্ডিয়াল ইনফার্কশন শনাক্ত করার সবচেয়ে নিখুঁত জরুরি রক্ত পরীক্ষা। সুস্থ প্রাপ্তবয়স্কের স্বাভাবিক মাত্রা সাধারণত ০.০৪ ng/mL (অথবা hs-cTnI ক্ষেত্রে < ১৯-৩৪ ng/L)-এর নিচে থাকে। বুকে তীব্র ব্যথা, ঘাম বা শ্বাসকষ্টের সাথে মাত্রা বাড়লে অবিলম্বে কার্ডিয়াক ইমার্জেন্সিতে ভর্তি হতে হবে।",
    blufEn:
      "Cardiac Troponin-I (cTnI) is the gold-standard STAT biomarker for detecting acute heart muscle injury and myocardial infarction. Normal levels remain below 0.04 ng/mL (or <19-34 ng/L on high-sensitivity assays); any serial rise with chest pain requires urgent emergency cardiology care.",
    indicationOverviewBn:
      "বুকে চাপ ধরা ব্যথা, বাম বাহু বা চোয়ালে ব্যথা ছড়িয়ে পড়া, হঠাৎ ঘাম ও শ্বাসকষ্ট হলে হৃদপেশির কোনো ক্ষতি বা হার্ট অ্যাটাক হয়েছে কি না তা নিশ্চিত করতে তাৎক্ষণিকভাবে ট্রপোনিন-আই পরীক্ষা করা হয়।",
    parameters: [
      {
        id: "troponin-i",
        nameBn: "কার্ডিয়াক ট্রপোনিন-আই (Troponin-I / cTnI)",
        nameEn: "Cardiac Troponin-I (Conventional / Standard Cut-off)",
        specimen: "Serum / Heparinized Plasma",
        maleRange: "< ০.০৪ ng/mL",
        femaleRange: "< ০.০৪ ng/mL",
        unit: "ng/mL",
        normalMin: 0,
        normalMax: 0.04,
        criticalHigh: 0.4,
        lowMeaningBn: "হৃদপেশিতে সদ্য কোনো ক্ষতির প্রমাণ নেই (স্বাভাবিক)।",
        highMeaningBn: "তীব্র মায়োকার্ডিয়াল ইনফার্কশন (হার্ট অ্যাটাক), মায়োকার্ডাইটিস বা তীব্র হার্ট ফেইলিউর।",
        presets: [
          { labelBn: "০.০১ (স্বাভাবিক)", value: 0.01, status: "normal" },
          { labelBn: "০.২৫ (সতর্কতামূলক বৃদ্ধি)", value: 0.25, status: "high" },
          { labelBn: "২.৫০ (জরুরি হার্ট অ্যাটাক ঝুঁকি)", value: 2.5, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (STAT Serum / Plasma)",
      deliveryTimeBn: "৩০ – ৬০ মিনিট (জরুরি রিপোর্ট)",
      patientInstructionsBn:
        "কোনো খালি পেটের প্রয়োজন নেই। বুকে ব্যথা শুরু হওয়ার সাথে সাথে এবং প্রয়োজনে ৩-৬ ঘণ্টা পর দ্বিতীয় সিরিয়াল টেস্ট করা হতে পারে।",
    },
    causesOfAbnormal: {
      highTitleBn: "ট্রপোনিন-আই বেড়ে যাওয়ার প্রধান কারণসমূহ",
      highPointsBn: [
        "তীব্র মায়োকার্ডিয়াল ইনফার্কশন (Acute Heart Attack / NSTEMI / STEMI)।",
        "মায়োকার্ডাইটিস (হৃদপেশির প্রদাহ) বা তীব্র হার্ট ফেইলিউর।",
        "পালমোনারি এম্বোলিজম, সেপসিস বা গুরুতর কিডনি বিকল হওয়া।",
      ],
      lowTitleBn: "স্বাভাবিক (< ০.০৪ ng/mL) থাকলে কী বোঝায়?",
      lowPointsBn: [
        "সাধারণত তাৎক্ষণিক হার্ট অ্যাটাক নেই, তবে গ্যাস্ট্রিক বা অ্যাঞ্জাইনা বাদ দিতে ইসিজি ও চিকিৎসকের মূল্যায়ন অপরিহার্য।",
      ],
    },
    redFlags: {
      warningTitleBn: "বুকে ব্যথা ও ট্রপোনিন-আই বাড়লে করণীয়",
      symptoms: [
        "১৫ মিনিটের বেশি বুকের মাঝখানে ভারী চাপ ও জ্বালাপোড়া ব্যথা",
        "ঠান্ডা ঘাম, মাথা ঘোরা, বমি ভাব এবং বাম হাত বা পিঠে ব্যথা ছড়ানো",
      ],
      emergencyAdviceBn:
        "রোগীকে নিজে হাঁটাবেন না; অবিলম্বে ৯৯৯ বা অ্যাম্বুলেন্সে সিসিইউ (CCU) সুবিধাযুক্ত হাসপাতালে নিন।",
    },
    lifestyleAndDietTips: [
      "হৃদরোগের ঝুঁকি থাকলে লবণ, ট্রান্স-ফ্যাট ও ধূমপান সম্পূর্ণ পরিহার করুন।",
      "ডায়াবেটিস ও উচ্চ রক্তচাপ নিয়ন্ত্রণে রাখুন এবং নিয়মিত প্রেসক্রাইবড ওষুধ সেবন করুন।",
    ],
    regularPriceRangeBn: "৳১,২০০ - ৳১,৮০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "cardiology",
    relevantDepartmentNameBn: "হৃদরোগ ও কার্ডিওলজি বিভাগ",
    targetKeywords: ["Troponin I normal range", "Heart attack blood test price Feni", "ট্রপোনিন-আই কত হলে বিপদ"],
    faqs: [
      {
        qBn: "ট্রপোনিন-আই কত হলে হার্ট অ্যাটাক নিশ্চিত ধরা হয়?",
        aBn: "কনভেনশনাল কিটে ০.০৪ ng/mL-এর বেশি (বিশেষত ৩-৬ ঘণ্টায় দ্বিগুণ বা ০.৪ ng/mL ছাড়ালে) এবং ইসিজি পরিবর্তন থাকলে হার্ট অ্যাটাক নিশ্চিত ধরা হয়।",
        qEn: "What Troponin-I level indicates a heart attack?",
        aEn: "Levels exceeding the 99th percentile (>0.04 ng/mL) with a characteristic rise/fall pattern and chest pain or ECG changes confirm acute myocardial injury.",
      },
      {
        qBn: "ফেনী সদরে জরুরি ট্রপোনিন-আই টেস্ট কত সময়ে পাওয়া যায়?",
        aBn: "ফেনী সদরের চুক্তিবদ্ধ আধুনিক কার্ডিয়াক ও ডায়াগনস্টিক ল্যাবে ৩০ থেকে ৬০ মিনিটে STAT রিপোর্ট পাওয়া যায় এবং হেলথ ক্লাব মেম্বাররা ১০-৩০% ছাড় পান।",
        qEn: "How quickly is STAT Troponin-I available in Feni?",
        aEn: "Contracted diagnostic centers in Feni Sadar deliver STAT Troponin-I results within 30 to 60 minutes, with 10-30% member savings.",
      },
    ],
  },

  // 12. CK-MB Cardiac Marker
  {
    slug: "serum-ck-mb-cardiac-test",
    testId: "serum-ck-mb-cardiac",
    nameBn: "সিকে-এমবি (CK-MB Heart Enzyme Test)",
    nameEn: "Creatine Kinase-MB Isoenzyme (CK-MB)",
    aliases: ["CK-MB", "Creatine Kinase MB", "সিকে এমবি টেস্ট"],
    category: "cardiac",
    categoryNameBn: "হৃদরোগ ও কার্ডিয়াক প্যানেল",
    blufBn:
      "সিকে-এমবি (CK-MB) হলো হৃদপেশিতে উপস্থিত একটি এনজাইম যা হার্ট অ্যাটাকের ৪-৬ ঘণ্টার মধ্যে রক্তে বেড়ে যায় এবং ২৪ ঘণ্টার মধ্যে সর্বোচ্চ পর্যায়ে পৌঁছায়। এর স্বাভাবিক মাত্রা সাধারণত ০ থেকে ২৫ U/L (অথবা মাংস ইউনিটে < ৫.০ ng/mL)।",
    blufEn:
      "Creatine Kinase-MB (CK-MB) is a heart muscle enzyme that rises 4-6 hours after acute cardiac injury and normalizes within 48-72 hours, making it useful for detecting reinfarction. Normal adult levels stay below 25 U/L (or <5.0 ng/mL).",
    indicationOverviewBn:
      "বুকে ব্যথার কারণে হৃদপেশির ক্ষতি, প্রাথমিক হার্ট অ্যাটাক বা বাইপাস/স্টেন্ট-পরবর্তী পুনরায় হার্ট অ্যাটাক (Reinfarction) শনাক্তকরণে ট্রপোনিনের পাশাপাশি সিকে-এমবি পরীক্ষা করা হয়।",
    parameters: [
      {
        id: "ck-mb",
        nameBn: "সিকে-এমবি এনজাইম (CK-MB)",
        nameEn: "Serum CK-MB Activity",
        specimen: "Serum",
        maleRange: "০ – ২৫ U/L (< ৫.০ ng/mL)",
        femaleRange: "০ – ২৫ U/L (< ৫.০ ng/mL)",
        unit: "U/L",
        normalMin: 0,
        normalMax: 25,
        criticalHigh: 60,
        lowMeaningBn: "স্বাভাবিক সীমা (হার্ট এনজাইম স্বাভাবিক)।",
        highMeaningBn: "তীব্র হার্ট অ্যাটাক, মায়োকার্ডাইটিস বা তীব্র পেশির আঘাত।",
        presets: [
          { labelBn: "১৪ (স্বাভাবিক)", value: 14, status: "normal" },
          { labelBn: "৪৮ (বর্ধিত)", value: 48, status: "high" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "১ – ২ ঘণ্টা",
      patientInstructionsBn:
        "কোনো ফাস্টিংয়ের প্রয়োজন নেই। সম্প্রতি ভারী ব্যায়াম বা ইন্ট্রামাস্কুলার ইনজেকশন নেওয়া হয়ে থাকলে চিকিৎসককে জানান।",
    },
    causesOfAbnormal: {
      highTitleBn: "CK-MB বেড়ে যাওয়ার প্রধান কারণসমূহ",
      highPointsBn: [
        "তীব্র মায়োকার্ডিয়াল ইনফার্কশন বা পুনঃ-ইনফার্কশন (Reinfarction)।",
        "ওপেন হার্ট সার্জারি বা কার্ডিয়াক কনটিউশন পরবর্তী অবস্থা।",
      ],
      lowTitleBn: "স্বাভাবিক মাত্রার তাৎপর্য",
      lowPointsBn: ["হৃদপেশির সাম্প্রতিক তীব্র এনজাইম ক্ষরণের প্রমাণ নেই।"],
    },
    redFlags: {
      warningTitleBn: "জরুরি হৃদরোগ সতর্কতা",
      symptoms: ["অবিরাম বুকে ব্যথা ও শ্বাসকষ্ট", "হঠাৎ অজ্ঞান হয়ে যাওয়া বা রক্তচাপ নেমে যাওয়া"],
      emergencyAdviceBn: "দ্রুত নিকটস্থ সিসিইউ (CCU)-সমৃদ্ধ হাসপাতালে হৃদরোগ বিশেষজ্ঞের তত্ত্বাবধানে চিকিৎসা নিন।",
    },
    lifestyleAndDietTips: [
      "চর্বিযুক্ত মাংস ও অতিরিক্ত ভাজাপোড়া কমিয়ে ওমেগা-৩ সমৃদ্ধ মাছ ও সবজি খান।",
    ],
    regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "cardiology",
    relevantDepartmentNameBn: "হৃদরোগ ও কার্ডিওলজি বিভাগ",
    targetKeywords: ["CK MB normal range", "Cardiac enzyme test Feni", "সিকে এমবি পরীক্ষা"],
    faqs: [
      {
        qBn: "ট্রপোনিন-আই থাকতে কেন CK-MB করানো হয়?",
        aBn: "ট্রপোনিন-আই ১০-১৪ দিন পর্যন্ত রক্তে উঁচু থাকতে পারে, কিন্তু CK-MB ২-৩ দিনের মধ্যে নেমে যায়। তাই প্রথম হার্ট অ্যাটাকের কয়েক দিন পর পুনরায় হার্ট অ্যাটাক হলো কি না তা বুঝতে CK-MB অত্যন্ত কার্যকর।",
        qEn: "Why order CK-MB when Troponin-I is available?",
        aEn: "Because CK-MB returns to baseline within 48-72 hours whereas Troponin remains elevated for up to 10-14 days, making CK-MB valuable for detecting reinfarction.",
      },
    ],
  },

  // 13. 12-Lead Electrocardiogram (ECG)
  {
    slug: "ecg-12-lead-electrocardiogram",
    testId: "ecg-12-lead-cardiac",
    nameBn: "১২-লিড ডিজিটাল ইসিজি (12-Lead ECG / EKG)",
    nameEn: "12-Lead Resting Electrocardiogram (ECG / EKG)",
    aliases: ["ECG", "EKG", "Heart ECG test", "ইসিজি পরীক্ষা"],
    category: "cardiac",
    categoryNameBn: "হৃদরোগ ও কার্ডিয়াক প্যানেল",
    blufBn:
      "১২-লিড ইসিজি (ECG) হলো হৃদপিণ্ডের বৈদ্যুতিক সংকেত ও স্পন্দনের ছন্দ পর্যবেক্ষণের দ্রুততম ও ব্যথাহীন প্রাথমিক পরীক্ষা। স্বাভাবিক বিশ্রামকালীন হার্ট রেট প্রতি মিনিটে ৬০ থেকে ১০০ বিট (BPM) থাকে এবং সাইনাস রিদম ও ST-সেগমেন্ট স্বাভাবিক থাকে। বুকে ব্যথা বা বুক ধড়ফড়ের প্রথম ধাপেই ইসিজি জরুরি।",
    blufEn:
      "A 12-Lead Resting Electrocardiogram (ECG) records the heart's electrical conduction and rhythm within minutes. Normal resting heart rate ranges between 60-100 bpm in regular sinus rhythm with normal PR (120-200 ms) and QTc intervals.",
    indicationOverviewBn:
      "বুক ধড়ফড় (Palpitation), বুকে ব্যথা, মাথা ঘোরা, উচ্চ রক্তচাপজনিত হার্টের পরিবর্তন, অ্যারিথমিয়া এবং যেকোনো অপারেশনের পূর্বে ফিটনেস যাচাইয়ের জন্য ইসিজি করা হয়।",
    parameters: [
      {
        id: "heart-rate",
        nameBn: "হার্ট রেট (Resting Heart Rate)",
        nameEn: "Heart Rate (Sinus Rhythm)",
        specimen: "Surface ECG Tracing",
        maleRange: "৬০ – ১০০ bpm",
        femaleRange: "৬০ – ১০০ bpm",
        childRange: "৮০ – ১৩০ bpm",
        unit: "bpm",
        normalMin: 60,
        normalMax: 100,
        criticalLow: 40,
        criticalHigh: 150,
        lowMeaningBn: "ব্র্যাডিকার্ডিয়া (ধীর হৃদস্পন্দন); হার্ট ব্লক বা থাইরয়েড ঘাটতি হতে পারে।",
        highMeaningBn: "টাকিকার্ডিয়া (দ্রুত স্পন্দন); জ্বর, অ্যানিমিয়া, উদ্বেগ বা অ্যারিথমিয়া।",
        presets: [
          { labelBn: "৫২ bpm (ব্র্যাডিকার্ডিয়া)", value: 52, status: "low" },
          { labelBn: "৭৬ bpm (স্বাভাবিক)", value: 76, status: "normal" },
          { labelBn: "১১৮ bpm (দ্রুত স্পন্দন)", value: 118, status: "high" },
        ],
      },
      {
        id: "pr-interval",
        nameBn: "পিআর ইন্টারভাল (PR Interval)",
        nameEn: "PR Interval",
        specimen: "Surface ECG Tracing",
        maleRange: "১২০ – ২০০ ms",
        femaleRange: "১২০ – ২০০ ms",
        unit: "ms",
        normalMin: 120,
        normalMax: 200,
        lowMeaningBn: "প্রি-এক্সাইটেশন সিনড্রোম (WPW) থাকতে পারে।",
        highMeaningBn: "প্রথম ডিগ্রি বা উচ্চতর এভি (AV) হার্ট ব্লক।",
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "বুক, হাত ও পায়ের গোড়ালিতে ইলেক্ট্রোড লিড (রক্ত নেওয়ার প্রয়োজন নেই)",
      deliveryTimeBn: "১০ – ১৫ মিনিট (তাৎক্ষণিক গ্রাফ)",
      patientInstructionsBn:
        "পরীক্ষার অন্তত ১০ মিনিট আগে শান্ত হয়ে বসুন। ধাতব গয়না, বেল্ট ও ঘড়ি খুলে রাখুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "ইসিজি রিপোর্টে অস্বাভাবিক পরিবর্তনের কারণ",
      highPointsBn: [
        "হার্ট অ্যাটাক বা হার্ট অ্যাটাকের পূর্ববর্তী ইস্কেমিয়া (ST-elevation / T-inversion)।",
        "অ্যাট্রিয়াল ফাইব্রিলেশন বা ভেন্ট্রিকুলার অ্যারিথমিয়া।",
        "দীর্ঘস্থায়ী উচ্চ রক্তচাপের ফলে বাম ভেন্ট্রিকল মোটা হয়ে যাওয়া (LVH)।",
      ],
      lowTitleBn: "স্বাভাবিক সাইনাস রিদম থাকলে",
      lowPointsBn: [
        "তাৎক্ষণিক বৈদ্যুতিক ব্লক বা ছন্দপতন নেই, তবে উপসর্গ থাকলে চিকিৎসকের পরামর্শে ইকো বা ট্রপোনিন প্রয়োজন হতে পারে।",
      ],
    },
    redFlags: {
      warningTitleBn: "জরুরি ইসিজি বিপদচিহ্ন",
      symptoms: [
        "ইসিজিতে ST-এলিভেশন বা গুরুতর টি-ওয়েভ ইনভার্শন",
        "হার্ট রেট ৪০-এর নিচে বা ১৫০-এর বেশি সাথে মাথা ঘুরে অজ্ঞান হওয়া",
      ],
      emergencyAdviceBn: "তাৎক্ষণিক কার্ডিওলজিস্টের পরামর্শ নিয়ে জরুরি সিসিইউ বিভাগে চিকিৎসা নিন।",
    },
    lifestyleAndDietTips: [
      "অতিরিক্ত ক্যাফেইন ও এনার্জি ড্রিংক এড়িয়ে চলুন এবং প্রতিদিন পর্যাপ্ত ঘুম নিশ্চিত করুন।",
    ],
    regularPriceRangeBn: "৳৩৫০ - ৳৫০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "cardiology",
    relevantDepartmentNameBn: "হৃদরোগ ও কার্ডিওলজি বিভাগ",
    targetKeywords: ["ECG test price Feni", "Normal ECG values", "ইসিজি রিপোর্ট বোঝার নিয়ম"],
    faqs: [
      {
        qBn: "ইসিজি করার সময় কি খালি পেটে থাকতে হয়?",
        aBn: "না, ইসিজি পরীক্ষার জন্য খালি পেটে থাকার কোনো প্রয়োজন নেই; দিনের যেকোনো সময় এটি করা যায়।",
        qEn: "Is fasting required before a 12-lead ECG?",
        aEn: "No, an ECG does not require fasting and can be performed safely at any time of day.",
      },
    ],
  },

  // 14. 2D Color Doppler Echocardiography
  {
    slug: "2d-echocardiography-color-doppler",
    testId: "echocardiogram-2d-color-doppler",
    nameBn: "২ডি কালার ডপলার ইকোকার্ডিওগ্রাফি (2D Echo)",
    nameEn: "2D Color Doppler Echocardiography (Echocardiogram)",
    aliases: ["2D Echo", "Echocardiogram", "Heart ultrasound", "ইকো টেস্ট"],
    category: "cardiac",
    categoryNameBn: "হৃদরোগ ও কার্ডিয়াক প্যানেল",
    blufBn:
      "২ডি কালার ডপলার ইকোকার্ডিওগ্রাফি হলো আল্ট্রাসাউন্ডের মাধ্যমে হৃদপিণ্ডের পাম্পিং সক্ষমতা (LVEF), প্রকোষ্ঠের আকার ও চারটি ভাল্বের কার্যকারিতা দেখার পরীক্ষা। সুস্থ হৃদপিণ্ডের স্বাভাবিক ইজেকশন ফ্র্যাকশন (EF%) সাধারণত ৫৫% থেকে ৭০% হয়ে থাকে।",
    blufEn:
      "2D Color Doppler Echocardiography uses non-invasive ultrasound to image heart chambers, valves, and pumping efficiency. A normal Left Ventricular Ejection Fraction (LVEF) ranges from 55% to 70%, while <40% indicates reduced systolic heart failure.",
    indicationOverviewBn:
      "হার্ট ফেইলিউর, হার্টের ভাল্বের সমস্যা (MR, AR, MS), জন্মগত হার্টের ছিদ্র, শ্বাসকষ্ট ও পূর্বের হার্ট অ্যাটাক-পরবর্তী হৃদপেশির শক্তি পরিমাপে ইকো অপরিহার্য।",
    parameters: [
      {
        id: "lvef",
        nameBn: "ইজেকশন ফ্র্যাকশন (LVEF %)",
        nameEn: "Left Ventricular Ejection Fraction (LVEF)",
        specimen: "Transthoracic Ultrasound",
        maleRange: "৫৫% – ৭০%",
        femaleRange: "৫৫% – ৭০%",
        unit: "%",
        normalMin: 55,
        normalMax: 70,
        criticalLow: 35,
        lowMeaningBn: "সিস্টোলিক হার্ট ফেইলিউর (হার্টের পাম্পিং ক্ষমতা হ্রাস পেয়েছে)।",
        highMeaningBn: "হাইপারডাইনামিক সার্কুলেশন (জ্বর, অ্যানিমিয়া বা হাইপারথাইরয়েডিজমে হতে পারে)।",
        presets: [
          { labelBn: "৩০% (গুরুতর হার্ট দুর্বলতা)", value: 30, status: "critical" },
          { labelBn: "৪৫% (সামান্য দুর্বলতা)", value: 45, status: "low" },
          { labelBn: "৬২% (স্বাভাবিক পাম্পিং)", value: 62, status: "normal" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "বুকে জেল লাগিয়ে কালার ডপলার প্রোব স্ক্যান",
      deliveryTimeBn: "৩০ – ৬০ মিনিট",
      patientInstructionsBn:
        "কোনো খালি পেটের দরকার নেই। পূর্বের ইসিজি ও চিকিৎসা কাগজপত্র সাথে নিয়ে আসুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "ইকো রিপোর্টে সাধারণ অস্বাভাবিকতা",
      highPointsBn: [
        "LVEF ৪০%-এর নিচে নেমে যাওয়া (HFrEF / দুর্বল হার্ট পাম্পিং)।",
        "ভাল্বের রিগার্জিটেশন বা স্টেনোসিস ও পালমোনারি হাইপারটেনশন (PASP বৃদ্ধি)।",
      ],
      lowTitleBn: "স্বাভাবিক LVEF (৫৫-৭০%)",
      lowPointsBn: ["হৃদপিণ্ডের মূল পাম্পিং শক্তি শক্তিশালী ও স্বাভাবিক রয়েছে।"],
    },
    redFlags: {
      warningTitleBn: "হার্ট ফেইলিউর সতর্কতা সংকেত",
      symptoms: ["চিৎ হয়ে শুলে তীব্র শ্বাসকষ্ট হওয়া", "পা ও গোড়ালি ফুলে যাওয়া এবং অল্প হাঁটাতেই হাঁপ ধরা"],
      emergencyAdviceBn: "দ্রুত কার্ডিওলজিস্টের তত্ত্বাবধানে চিকিৎসা ও সঠিক ডোজ সমন্বয় করুন।",
    },
    lifestyleAndDietTips: [
      "পাম্পিং ক্ষমতা (EF) কম থাকলে চিকিৎসকের নির্দেশমতো দৈনিক তরল ও লবণের পরিমাণ সীমিত রাখুন।",
    ],
    regularPriceRangeBn: "৳১,৮০০ - ৳২,৮০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "cardiology",
    relevantDepartmentNameBn: "হৃদরোগ ও কার্ডিওলজি বিভাগ",
    targetKeywords: ["2D Echo price in Feni", "Normal EF percent", "ইকো টেস্ট খরচ"],
    faqs: [
      {
        qBn: "হার্টের ইকো রিপোর্টে EF (ইজেকশন ফ্র্যাকশন) কত হলে স্বাভাবিক?",
        aBn: "সাধারণত ৫৫% থেকে ৭০% পর্যন্ত LVEF সম্পূর্ণ স্বাভাবিক ধরা হয়। ৪১-৪৯% হলে মাঝারি দুর্বলতা এবং ৪০%-এর নিচে হলে হার্টের পাম্পিং ক্ষমতা উল্লেখযোগ্যভাবে কমেছে বলে গণ্য হয়।",
        qEn: "What is a normal Ejection Fraction (LVEF) on a 2D Echo?",
        aEn: "A normal LVEF ranges from 55% to 70%. Values between 41-49% are mildly reduced, while <40% indicates systolic heart failure.",
      },
    ],
  },

  // 15. TSH Quantitative
  {
    slug: "tsh-thyroid-stimulating-hormone-test",
    testId: "tsh-thyroid-stimulating-hormone",
    nameBn: "টিএসএইচ হরমোন টেস্ট (TSH Quantitative)",
    nameEn: "Thyroid Stimulating Hormone (TSH Quantitative)",
    aliases: ["TSH Test", "Thyroid TSH", "টিএসএইচ টেস্ট"],
    category: "hormones",
    categoryNameBn: "হরমোন ও এন্ডোক্রাইনোলজি",
    blufBn:
      "টিএসএইচ (TSH) হলো থাইরয়েড গ্রন্থির কার্যকারিতা যাচাইয়ের সবচেয়ে সংবেদনশীল প্রথম ধাপের রক্ত পরীক্ষা। প্রাপ্তবয়স্কদের স্বাভাবিক মাত্রা সাধারণত ০.৪ থেকে ৪.৫ mIU/L। TSH বাড়লে হাইপোথাইরয়েডিজম এবং কমে গেলে হাইপারথাইরয়েডিজম নির্দেশ করে।",
    blufEn:
      "Thyroid Stimulating Hormone (TSH) is the most sensitive first-line screening biomarker for thyroid function. Normal adult serum TSH typically falls between 0.4 and 4.5 mIU/L; elevated TSH signals hypothyroidism while suppressed TSH (<0.4 mIU/L) indicates hyperthyroidism.",
    indicationOverviewBn:
      "হঠাৎ ওজন বৃদ্ধি বা হ্রাস, অনিয়মিত মাসিক, চুল পড়া, অতিরিক্ত ক্লান্তি, গলার সামনে ফোলা (গলগণ্ড) এবং গর্ভধারণের পরিকল্পনায় থাইরয়েড স্ক্রিনিং হিসেবে TSH করানো হয়।",
    parameters: [
      {
        id: "tsh-adult",
        nameBn: "সিরাম টিএসএইচ (Adult TSH)",
        nameEn: "Serum TSH (Adult Non-Pregnant)",
        specimen: "Serum",
        maleRange: "০.৪ – ৪.৫ mIU/L",
        femaleRange: "০.৪ – ৪.৫ mIU/L",
        unit: "mIU/L",
        normalMin: 0.4,
        normalMax: 4.5,
        criticalLow: 0.05,
        criticalHigh: 20,
        lowMeaningBn: "হাইপারথাইরয়েডিজম (থাইরয়েড হরমোন অতিরিক্ত তৈরি হচ্ছে)।",
        highMeaningBn: "হাইপোথাইরয়েডিজম (শরীরে থাইরয়েড হরমোনের ঘাটতি)।",
        presets: [
          { labelBn: "০.১০ (হাইপারথাইরয়েড)", value: 0.1, status: "low" },
          { labelBn: "২.২০ (স্বাভাবিক)", value: 2.2, status: "normal" },
          { labelBn: "৯.৮০ (হাইপোথাইরয়েড)", value: 9.8, status: "high" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "৩ – ৫ ঘণ্টা",
      patientInstructionsBn:
        "সকালবেলা রক্ত দেওয়া উত্তম। লেভোথাইরক্সিন ওষুধ নিয়মিত খেলে ডোজ নেওয়ার আগে রক্ত দিতে হবে কি না চিকিৎসকের থেকে জেনে নিন।",
    },
    causesOfAbnormal: {
      highTitleBn: "TSH বেড়ে যাওয়ার প্রধান কারণ (হাইপোথাইরয়েডিজম)",
      highPointsBn: [
        "হাশিমোটোস থাইরয়েডাইটিস বা থাইরয়েড হরমোনের ঘাটতি।",
        "গর্ভাবস্থায় হরমোন চাহিদা বৃদ্ধি অথবা ওষুধের অপর্যাপ্ত ডোজ।",
      ],
      lowTitleBn: "TSH কমে যাওয়ার প্রধান কারণ (হাইপারথাইরয়েডিজম)",
      lowPointsBn: [
        "গ্রেভস ডিজিজ, টক্সিক নডিউল বা থাইরক্সিন ওষুধের অতিরিক্ত ডোজ।",
      ],
    },
    redFlags: {
      warningTitleBn: "থাইরয়েড সংকট বা জরুরি অবস্থা",
      symptoms: ["অতিরিক্ত হৃৎস্পন্দন (১৩০+ bpm), প্রবল ঘাম ও ওজন কমে যাওয়া", "গর্ভাবস্থায় TSH ২.৫-৪.০ ছাড়িয়ে যাওয়া"],
      emergencyAdviceBn: "দ্রুত এন্ডোক্রাইনোলজি/ডায়াবেটোলজি বা মেডিসিন বিশেষজ্ঞের পরামর্শ নিয়ে ডোজ সমন্বয় করুন।",
    },
    lifestyleAndDietTips: [
      "আয়োডিনযুক্ত লবণ ব্যবহার করুন এবং লেভোথাইরক্সিন প্রতিদিন সকালে খালি পেটে শুধু পানি দিয়ে খান (কফি/ক্যালসিয়াম ট্যাবলেট অন্তত ৪ ঘণ্টা পর নিন)।",
    ],
    regularPriceRangeBn: "৳৫০০ - ৳৮০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "diabetes",
    relevantDepartmentNameBn: "হরমোন ও মেডিসিন বিভাগ",
    targetKeywords: ["TSH normal range", "Thyroid test cost Feni", "টিএসএইচ কত হলে স্বাভাবিক"],
    faqs: [
      {
        qBn: "গর্ভবতী মায়েদের জন্য TSH স্বাভাবিক মাত্রা কত হওয়া উচিত?",
        aBn: "প্রথম ট্রাইমেস্টারে সাধারণত TSH ২.৫ mIU/L-এর নিচে এবং দ্বিতীয় ও তৃতীয় ট্রাইমেস্টারে ৩.০ mIU/L-এর নিচে রাখা ভ্রূণের মস্তিষ্কের বিকাশের জন্য নিরাপদ।",
        qEn: "What is the target TSH level during pregnancy?",
        aEn: "Trimester-specific guidelines generally target TSH below 2.5 mIU/L in the first trimester and below 3.0 mIU/L in the second and third trimesters.",
      },
    ],
  },

  // 16. 25-Hydroxy Vitamin D
  {
    slug: "vitamin-d-25-hydroxy-test",
    testId: "vitamin-d-25-hydroxy",
    nameBn: "ভিটামিন ডি টেস্ট (25-Hydroxy Vitamin D Total)",
    nameEn: "25-Hydroxy Vitamin D Total (CLIA Quantitative)",
    aliases: ["Vitamin D", "25-OH Vitamin D", "ভিটামিন ডি পরীক্ষা"],
    category: "hormones",
    categoryNameBn: "হরমোন ও ভিটামিন প্রোফাইল",
    blufBn:
      "২৫-হাইড্রক্সি ভিটামিন ডি রক্ত পরীক্ষায় শরীরের ক্যালসিয়াম শোষণ ও হাড়ের সুস্থতা নির্ধারক ভিটামিন ডি-এর সঞ্চয় পরিমাপ করা হয়। আদর্শ মাত্রা ৩০ থেকে ১০০ ng/mL; ২০-এর নিচে নামলে ঘাটতি (Deficiency) এবং ২০-২৯.৯ ng/mL অপর্যাপ্ততা নির্দেশ করে।",
    blufEn:
      "The 25-Hydroxy Vitamin D blood test measures total body Vitamin D stores critical for bone mineralization and immunity. Optimal levels range from 30 to 100 ng/mL; values below 20 ng/mL signify clinical deficiency requiring targeted supplementation.",
    indicationOverviewBn:
      "কোমর ও হাঁটুর ব্যথা, পেশির দুর্বলতা, অতিরিক্ত চুল পড়া, ঘন ঘন সর্দি-সংক্রমণ এবং অস্টিওপোরোসিস বা অস্টিওম্যালাসিয়া মূল্যায়নে ভিটামিন ডি পরীক্ষা করা হয়।",
    parameters: [
      {
        id: "vit-d-total",
        nameBn: "২৫-হাইড্রক্সি ভিটামিন ডি (25-OH Vitamin D)",
        nameEn: "25-Hydroxy Vitamin D Total",
        specimen: "Serum",
        maleRange: "৩০ – ১০০ ng/mL",
        femaleRange: "৩০ – ১০০ ng/mL",
        childRange: "৩০ – ১০০ ng/mL",
        unit: "ng/mL",
        normalMin: 30,
        normalMax: 100,
        criticalLow: 10,
        criticalHigh: 150,
        lowMeaningBn: "ভিটামিন ডি-এর ঘাটতি (<২০ ng/mL); হাড় ক্ষয়, রিকেটস ও পেশি ব্যথার ঝুঁকি।",
        highMeaningBn: "ভিটামিন ডি টক্সিসিটি (>১৫০ ng/mL); রক্তে অতিরিক্ত ক্যালসিয়াম জমার ঝুঁকি।",
        presets: [
          { labelBn: "১২ ng/mL (গুরুতর ঘাটতি)", value: 12, status: "low" },
          { labelBn: "৪২ ng/mL (আদর্শ মাত্রা)", value: 42, status: "normal" },
          { labelBn: "১৬০ ng/mL (অতিরিক্ত ডোজ)", value: 160, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "২৪ ঘণ্টা",
      patientInstructionsBn:
        "খালি পেটের দরকার নেই। দীর্ঘমেয়াদী উচ্চমাত্রার ভিটামিন ডি সাপ্লিমেন্ট খাওয়ার আগে ও পরে মাত্রা যাচাই করুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "ভিটামিন ডি কমে যাওয়ার প্রধান কারণসমূহ",
      highPointsBn: [
        "সকালের রোদে পর্যাপ্ত সময় না থাকা ও ঘরের ভেতর কাজ করা।",
        "অতিরিক্ত স্থূলতা, ম্যালঅ্যাবসর্পশন বা দীর্ঘমেয়াদী কিডনি-লিভারের রোগ।",
      ],
      lowTitleBn: "অতিরিক্ত ভিটামিন ডি (>১০০ ng/mL)",
      lowPointsBn: ["প্রেসক্রিপশন ছাড়া অতিরিক্ত সাপ্লিমেন্ট বা ইনজেকশন গ্রহণের কারণে হাইপারক্যালসেমিয়া হতে পারে।"],
    },
    redFlags: {
      warningTitleBn: "ক্যালসিয়াম বা টক্সিসিটি সতর্কতা",
      symptoms: ["অতিরিক্ত বমি ভাব, কোষ্ঠকাঠিন্য ও তীব্র পিপাসা (হাই ডোজ ভিটামিন ডি সেবনের পর)", "শিশুদের পা বাঁকা হওয়া বা দাঁত দেরিতে ওঠা"],
      emergencyAdviceBn: "চিকিৎসকের পরামর্শ ছাড়া উচ্চ ডোজ (যেমন ৬০,০০০ IU) ঘন ঘন গ্রহণ করবেন না।",
    },
    lifestyleAndDietTips: [
      "সপ্তাহে অন্তত ৩-৪ দিন সকাল ১০টা থেকে দুপুর ২টার মধ্যে ১৫-২০ মিনিট হালকা রোদ লাগান এবং সামুদ্রিক মাছ ও ডিমের কুসুম খান।",
    ],
    regularPriceRangeBn: "৳২,২০০ - ৳৩,০০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "orthopedics",
    relevantDepartmentNameBn: "অর্থোপেডিক ও মেডিসিন বিভাগ",
    targetKeywords: ["Vitamin D normal level", "Vitamin D test cost Feni", "ভিটামিন ডি অভাবের লক্ষণ"],
    faqs: [
      {
        qBn: "ভিটামিন ডি কত থাকলে সাপ্লিমেন্ট নিতে হয়?",
        aBn: "রক্তে ২০ ng/mL-এর নিচে থাকলে ঘাটতি পূরণের জন্য চিকিৎসকের পরামর্শ অনুযায়ী সাপ্তাহিক বা দৈনিক ক্যালসিফেরল ডোজ প্রয়োজন হয়।",
        qEn: "At what level is Vitamin D supplementation recommended?",
        aEn: "Levels below 20 ng/mL represent clinical deficiency, while 20-29 ng/mL indicate insufficiency typically corrected with physician-guided cholecalciferol dosing.",
      },
    ],
  },
];
