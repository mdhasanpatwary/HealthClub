import { DiagnosticTestReport } from "./types";

export const SPECIAL_REPORTS: DiagnosticTestReport[] = [
  // 7. Thyroid Panel (TSH, Free T4, T3)
  {
    slug: "thyroid-profile-ft3-ft4-tsh",
    testId: "thyroid-profile-ft3-ft4-tsh",
    nameBn: "থাইরয়েড হরমোন টেস্ট (টিএসএইচ, ফ্রি টি৪ ও টি৩)",
    nameEn: "Comprehensive Thyroid Profile (Free T3, Free T4 & TSH)",
    aliases: ["Thyroid Test", "TSH Test", "Thyroid Profile", "থাইরয়েড পরীক্ষা"],
    category: "hormones",
    categoryNameBn: "হরমোন ও ভিটামিন প্রোফাইল",
    blufBn:
      "থাইরয়েড টিএসএইচ (TSH) হরমোনের স্বাভাবিক মাত্রা ০.৪ থেকে ৪.৫ μIU/mL। টিএসএইচ বৃদ্ধি পেলে হাইপোথাইরয়েডিজম বোঝায় যার লক্ষণ অলসতা, দ্রুত ওজন বৃদ্ধি ও শীত লাগা। টিএসএইচ ০.৪-এর নিচে নামলে হাইপারথাইরয়েডিজম নির্দেশ করে যার লক্ষণ বুক ধড়ফড়, ওজন হ্রাস ও অতিরিক্ত ঘাম হওয়া।",
    blufEn:
      "Thyroid Stimulating Hormone (TSH) normal levels range from 0.4 to 4.5 μIU/mL. Elevated TSH indicates hypothyroidism (weight gain, fatigue, cold intolerance), while suppressed TSH signals hyperthyroidism (palpitations, tremors, weight loss).",
    indicationOverviewBn:
      "অকারণ ওজন বৃদ্ধি বা হ্রাস, ক্লান্তি, চুল পড়া, মাসিকের অনিয়ম, বুক ধড়ফড় এবং গর্ভাবস্থার নিরাপদ ভ্রূণ বিকাশের জন্য থাইরয়েড টেস্ট অত্যন্ত গুরুত্বপূর্ণ।",
    parameters: [
      {
        id: "tsh",
        nameBn: "টিএসএইচ (TSH - Thyroid Stimulating Hormone)",
        nameEn: "TSH (3rd Generation CLIA)",
        specimen: "Serum",
        maleRange: "০.৪ – ৪.৫ μIU/mL",
        femaleRange: "০.৪ – ৪.৫ μIU/mL (গর্ভকালীন ১ম ট্রাইমেস্টারে ০.১-২.৫)",
        childRange: "০.৭ – ৫.৫ μIU/mL",
        unit: "μIU/mL",
        normalMin: 0.4,
        normalMax: 4.5,
        criticalLow: 0.1,
        criticalHigh: 10.0,
        lowMeaningBn: "হাইপারথাইরয়েডিজম (থাইরয়েডের অতিসক্রিয়তা)।",
        highMeaningBn: "হাইপোথাইরয়েডিজম (থাইরয়েডের কম সক্রিয়তা)।",
        presets: [
          { labelBn: "০.২ (হাইপারথাইরয়েড)", value: 0.2, status: "low" },
          { labelBn: "২.১ (স্বাভাবিক)", value: 2.1, status: "normal" },
          { labelBn: "৭.৮ (হাইপোথাইরয়েড)", value: 7.8, status: "high" },
        ],
      },
      {
        id: "ft4",
        nameBn: "ফ্রি টি৪ (Free T4)",
        nameEn: "Free Thyroxine (FT4)",
        specimen: "Serum",
        maleRange: "০.৮ – ১.৮ ng/dL",
        femaleRange: "০.৮ – ১.৮ ng/dL",
        unit: "ng/dL",
        normalMin: 0.8,
        normalMax: 1.8,
        criticalHigh: 2.8,
        lowMeaningBn: "হাইপোথাইরয়েডিজম নির্দেশক।",
        highMeaningBn: "হাইপারথাইরয়েডিজম নির্দেশক।",
        presets: [
          { labelBn: "১.২ (স্বাভাবিক)", value: 1.2, status: "normal" },
          { labelBn: "২.৩ (উচ্চ থাইরক্সিন)", value: 2.3, status: "high" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "৩ মিলি ক্লটেড ব্লাড (Serum)",
      deliveryTimeBn: "৪ থেকে ৬ ঘণ্টা",
      patientInstructionsBn: "সকালে খালি পেটে টেস্ট করা উত্তম। আপনি থাইরয়েডের ওষুধ খেলে টেস্টের দিন সকালের ডোজ রক্ত দেওয়ার পর গ্রহণ করুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "টিএসএইচ বাড়ার কারণ (হাইপোথাইরয়েডিজম)",
      highPointsBn: [
        "হাশিমোটো থাইরয়েডাইটিস (অটোইমিউন রোগ)।",
        "শরীরে আয়োডিনের দীর্ঘমেয়াদি ঘাটতি।",
        "থাইরয়েড সার্জারি বা রেডিয়েশন পরবর্তী প্রতিক্রিয়া।",
      ],
      lowTitleBn: "টিএসএইচ কমার কারণ (হাইপারথাইরয়েডিজম)",
      lowPointsBn: ["গ্রেভস ডিজিজ (Graves' disease), টক্সিক গয়টার বা অতিরিক্ত থাইরয়েড হরমোন বড়ি সেবন।"],
    },
    redFlags: {
      warningTitleBn: "কখন দ্রুত হরমোন বিশেষজ্ঞ ডাক্তার দেখাবেন?",
      symptoms: [
        "TSH ১০.০ μIU/mL-এর বেশি হলে বা ০.১-এর নিচে নেমে তীব্র হৃদস্পন্দন (Arrythmia)।",
        "গলায় দৃশ্যমান টিউমার, ঢোক গিলতে কষ্ট বা কণ্ঠস্বর হঠাৎ ভেঙে যাওয়া।",
        "গর্ভবতী মায়ের TSH ২.৫-এর বেশি থাকা (বাচ্চার মস্তিষ্কের বিকাশে ঝুঁকি)।",
      ],
      emergencyAdviceBn: "গর্ভকালীন থাইরয়েড জটিলতায় দ্রুত এন্ডোক্রাইনোলজিস্টের পরামর্শ নিন।",
    },
    lifestyleAndDietTips: [
      "আয়োডিনযুক্ত লবণ ব্যবহার করুন।",
      "কাঁচা বাঁধাকপি ও ফুলকপি অতিরিক্ত খাওয়া পরিহার করুন (রান্না করে খাওয়া নিরাপদ)।",
      "ডাক্তারের পরামর্শ অনুযায়ী নিয়মিত থাইরক্সিন বড়ি ঠিক সময়ে খান।",
    ],
    regularPriceRangeBn: "৳৯০০ - ৳১৬০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "endocrinology",
    relevantDepartmentNameBn: "হরমোন ও থাইরয়েড রোগ",
    targetKeywords: [
      "thyroid tsh test bangla",
      "tsh normal range in pregnancy",
      "thyroid test cost feni",
      "থাইরয়েড টেস্টের নিয়ম",
    ],
    faqs: [
      {
        qBn: "গর্ভকালীন সময়ে TSH কত থাকা উচিত?",
        aBn: "গর্ভকালীন প্রথম ৩ মাসে TSH ২.৫ μIU/mL এবং পরবর্তী মাসগুলোতে ৩.০-এর নিচে রাখা বাচ্চার সুস্থ মানসিক ও শারীরিক বৃদ্ধির জন্য জরুরি।",
        qEn: "What is the recommended TSH level during pregnancy?",
        aEn: "TSH should ideally stay below 2.5 μIU/mL in the first trimester and under 3.0 μIU/mL thereafter to safeguard fetal neurological development.",
      },
    ],
  },

  // 8. Serum Uric Acid
  {
    slug: "serum-uric-acid-test",
    testId: "serum-uric-acid-gout",
    nameBn: "সিরাম ইউরিক এসিড পরীক্ষা (গেঁটেবাত ও জয়েন্ট ব্যথা)",
    nameEn: "Serum Uric Acid (Gout & Arthritis Marker)",
    aliases: ["Uric Acid Test", "Gout Test", "Joint Pain Test", "ইউরিক এসিড"],
    category: "pathology",
    categoryNameBn: "ক্লিনিক্যাল প্যাথলজি ও বায়োকেমিস্ট্রি",
    blufBn:
      "সিরাম ইউরিক এসিডের স্বাভাবিক মাত্রা পুরুষদের ৩.৫-৭.০ mg/dL এবং নারীদের ২.৫-৬.০ mg/dL। রক্তে ইউরিক এসিড ৭.০ mg/dL ছাড়ালে পায়ের বুড়ো আঙুল ও বিভিন্ন জয়েন্টে ক্রিস্টাল জমে তীব্র ব্যথা ও গেঁটেবাত (Gout) হতে পারে। অতিরিক্ত লাল মাংস, ডাল ও কোমল পানীয় ইউরিক এসিড বৃদ্ধির প্রধান কারণ।",
    blufEn:
      "Serum Uric Acid normal references are 3.5-7.0 mg/dL in men and 2.5-6.0 mg/dL in women. Concentrations exceeding 7.0 mg/dL trigger monosodium urate crystallization, driving acute gout flare-ups and kidney stones.",
    indicationOverviewBn:
      "পায়ের বুড়ো আঙুলে হঠাৎ অসহ্য তীব্র ব্যথা ও লাল হয়ে ফুলে যাওয়া, হাঁটুর বাতব্যথা এবং কিডনিতে ইউরিক এসিডের পাথর হয়েছে কিনা তা যাচাই করতে পরীক্ষাটি করা হয়।",
    parameters: [
      {
        id: "uric_acid",
        nameBn: "সিরাম ইউরিক এসিড (Serum Uric Acid)",
        nameEn: "Uric Acid Quantitative",
        specimen: "Serum",
        maleRange: "৩.৫ – ৭.০ mg/dL",
        femaleRange: "২.৫ – ৬.০ mg/dL",
        childRange: "২.০ – ৫.৫ mg/dL",
        unit: "mg/dL",
        normalMin: 2.5,
        normalMax: 7.0,
        criticalHigh: 9.0,
        lowMeaningBn: "সাধারণত ক্লিনিক্যালি ক্ষতিহীন বা লিভারের বিরল সমস্যা।",
        highMeaningBn: "হাইপারইউরিসেমিয়া; গাউট বা গেঁটেবাত এবং কিডনি স্টোনের ঝুঁকি।",
        presets: [
          { labelBn: "৫.২ (স্বাভাবিক)", value: 5.2, status: "normal" },
          { labelBn: "৭.৮ (গেঁটেবাত ঝুঁকি)", value: 7.8, status: "high" },
          { labelBn: "১০.৫ (উদ্বেগজনক / চরম ব্যথা)", value: 10.5, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "২-৩ মিলি রক্ত (Serum)",
      deliveryTimeBn: "২ থেকে ৪ ঘণ্টা",
      patientInstructionsBn: "টেস্টের আগের রাতে গরু বা খাসির মাংস, সামুদ্রিক মাছ বা অতিরিক্ত মসুর ডাল পরিহার করা ভালো।",
    },
    causesOfAbnormal: {
      highTitleBn: "ইউরিক এসিড বাড়ার প্রধান কারণ",
      highPointsBn: [
        "উচ্চ পিউরিনযুক্ত খাবার যেমন গরুর মাংস, মগজ, কলিজা ও সামুদ্রিক মাছ বেশি খাওয়া।",
        "কিডনি দিয়ে ইউরিক এসিড নিঃসরণ কমে যাওয়া।",
        "স্থূলতা, অতিরিক্ত মিষ্টি পানীয় (ফ্রুক্টোজ) ও ডায়াবেটিস।",
      ],
      lowTitleBn: "ইউরিক এসিড কমার কারণ",
      lowPointsBn: ["অতিরিক্ত কম প্রোটিনযুক্ত খাবার বা বিশেষ কিছু ওষুধের পার্শ্বপ্রতিক্রিয়া।"],
    },
    redFlags: {
      warningTitleBn: "কখন দ্রুত বাতব্যথা বিশেষজ্ঞ (Rheumatologist) দেখাবেন?",
      symptoms: [
        "পায়ের বুড়ো আঙুল লাল হয়ে চরম ব্যথায় হাঁটাচলা সম্পূর্ণ বন্ধ হওয়া।",
        "ইউরিক এসিড ৯.০ mg/dL-এর বেশি এবং সাথে কোমরে তীব্র পাথর ব্যথা।",
        "জয়েন্টে চামড়ার নিচে সাদা দানাদার গুটি (Tophi) দেখা দিলে।",
      ],
      emergencyAdviceBn: "তীব্র ব্যথায় বরফের সেক দিন এবং নিকটস্থ অর্থোপেডিক বা রিউমাটোলজিস্ট দেখান।",
    },
    lifestyleAndDietTips: [
      "লাল মাংস ও হাঁসের মাংস পুরোপুরি পরিহার করুন।",
      "প্রতিদিন পর্যাপ্ত পানি পান করে প্রস্রাবের মাধ্যমে ইউরিক এসিড বের হতে সাহায্য করুন।",
      "লেবুর শরবত ও ভিটামিন-সি সমৃদ্ধ ফল ইউরিক এসিড কমাতে সহায়ক।",
    ],
    regularPriceRangeBn: "৳৩০০ - ৳৫৫০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "rheumatology",
    relevantDepartmentNameBn: "বাতব্যথা ও রিউমাটোলজি",
    targetKeywords: [
      "uric acid normal range bangla",
      "uric acid beshi hole ki hoy",
      "gout test price feni",
      "ইউরিক এসিড কমানোর খাবার তালিকা",
    ],
    faqs: [
      {
        qBn: "ইউরিক এসিড বাড়লে কি ডাল খাওয়া সম্পূর্ণ বন্ধ করতে হবে?",
        aBn: "না, পরিমিত পরিমাণে ডাল খাওয়া যায়। তবে গরুর মাংস, কলিজা, চিংড়ি ও মিষ্টি কোমল পানীয় পরিহার করা সবচেয়ে জরুরি।",
        qEn: "Must lentils be completely avoided with high uric acid?",
        aEn: "Not necessarily. Moderate legume consumption is fine; strictly minimizing red meat, organ meats, shrimp, and high-fructose beverages provides the biggest benefit.",
      },
    ],
  },

  // 9. Dengue NS1 Antigen & Dengue Antibody (IgG/IgM)
  {
    slug: "dengue-ns1-antigen-and-antibody-serology",
    testId: "dengue-ns1-igm-igg",
    nameBn: "ডেঙ্গু এনএস১ ও অ্যান্টিবডি টেস্ট (এনএস১, আইজিএম ও আইজিজি)",
    nameEn: "Dengue NS1 Antigen & Dengue IgM/IgG Antibody Duo Test",
    aliases: ["Dengue Test", "Dengue NS1", "Dengue Antibody", "ডেঙ্গু পরীক্ষা"],
    category: "blood",
    categoryNameBn: "রক্ত ও হেমাটোলজি",
    blufBn:
      "ডেঙ্গু জ্বরের ১ম থেকে ৫ম দিনের মধ্যে ডেঙ্গু এনএস১ (NS1) অ্যান্টিজেন পজিটিভ মানে সক্রিয় ডেঙ্গু সংক্রমণ। ৫ম দিন পার হলে ডেঙ্গু আইজিএম ও আইজিজি অ্যান্টিবডি টেস্ট কার্যকর হয়। ডেঙ্গু শনাক্ত হলে নিয়মিত সিবিসি (CBC) পরীক্ষার মাধ্যমে প্লাটিলেট ও হেমাটোক্রিট (PCV) পর্যবেক্ষণ করা অত্যাবশ্যক।",
    blufEn:
      "Dengue NS1 Antigen is positive during days 1 to 5 of acute fever, confirming active dengue viremia. After day 5, IgM/IgG serology becomes reactive. Serial CBC monitoring for platelets and hematocrit (PCV) is vital to avert shock.",
    indicationOverviewBn:
      "তীব্র জ্বর, চোখের পেছনে ব্যথা, শরীরে তীব্র গিঁটে ব্যথা এবং ডেঙ্গুর বর্তমান মৌসুমে সঠিক সময়ে দ্রুত ডেঙ্গু ভাইরাস শনাক্তকরণে পরীক্ষাটি অপরিহার্য।",
    parameters: [
      {
        id: "dengue_ns1",
        nameBn: "ডেঙ্গু এনএস১ অ্যান্টিজেন (Dengue NS1 Ag)",
        nameEn: "Dengue NS1 Antigen",
        specimen: "Serum",
        maleRange: "Negative (নেগেটিভ)",
        femaleRange: "Negative (নেগেটিভ)",
        unit: "Qualitative",
        lowMeaningBn: "নেগেটিভ মানে ১ম-৫ম দিনের মধ্যে ডেঙ্গু ভাইরাস পাওয়া যায়নি (তবে সন্দেহ থাকলে রি-টেস্ট প্রযোজ্য)।",
        highMeaningBn: "পজিটিভ মানে শরীরে সক্রিয় ডেঙ্গু ভাইরাস সংক্রমণ নিশ্চিত।",
      },
      {
        id: "dengue_igm",
        nameBn: "ডেঙ্গু অ্যান্টিবডি আইজিএম (Dengue IgM)",
        nameEn: "Dengue IgM Antibody",
        specimen: "Serum",
        maleRange: "Negative",
        femaleRange: "Negative",
        unit: "Qualitative",
        lowMeaningBn: "নেগেটিভ।",
        highMeaningBn: "পজিটিভ মানে সম্প্রতি ডেঙ্গু সংক্রমণ হয়েছে (৫ম দিনের পর কার্যকর)।",
      },
      {
        id: "dengue_igg",
        nameBn: "ডেঙ্গু অ্যান্টিবডি আইজিজি (Dengue IgG)",
        nameEn: "Dengue IgG Antibody",
        specimen: "Serum",
        maleRange: "Negative",
        femaleRange: "Negative",
        unit: "Qualitative",
        lowMeaningBn: "পূর্বে ডেঙ্গু সংক্রমণের ইতিহাস নেই।",
        highMeaningBn: "পূর্বে ডেঙ্গু হয়েছিল অথবা এটি সেকেন্ডারি ডেঙ্গু সংক্রমণ।",
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "২-৩ মিলি রক্ত (Serum)",
      deliveryTimeBn: "১ থেকে ২ ঘণ্টা (জরুরি ইমার্জেন্সি)",
      patientInstructionsBn: "কোনো ফাস্টিং নেই। জ্বর আসার ২৪ ঘণ্টার মধ্যেই এই টেস্ট করা যায়।",
    },
    causesOfAbnormal: {
      highTitleBn: "ডেঙ্গু পজিটিভ হওয়ার অর্থ",
      highPointsBn: [
        "এডিস মশার কামড়ে ডেঙ্গু ভাইরাস শরীরে প্রবেশ করেছে।",
        "রক্তনালী থেকে প্লাজমা লিকেজ হয়ে প্লাটিলেট দ্রুত নামার ঝুঁকি থাকে।",
      ],
      lowTitleBn: "ডেঙ্গু নেগেটিভ কিন্তু জ্বর থাকার কারণ",
      lowPointsBn: [
        "টাইফয়েড, চিকুনগুনিয়া বা সাধারণ মৌসুমি ফ্লু হতে পারে।",
        "জ্বরের ১ম দিন খুব তাড়াতাড়ি টেস্ট করা হলে ফলস নেগেটিভ হতে পারে।",
      ],
    },
    redFlags: {
      warningTitleBn: "ডেঙ্গুর মারাত্মক বিপদচিহ্ন (Danger Signs)",
      symptoms: [
        "প্লাটিলেট ৫০,০০০-এর নিচে নামা অথবা হেমাটোক্রিট (PCV) ২০% বৃদ্ধি পাওয়া।",
        "পেটে প্রচণ্ড ব্যথা ও অবিরাম বমি।",
        "মাড়ি বা নাক দিয়ে রক্তপাত এবং অতিরিক্ত অস্থিরতা বা চরম নিস্তেজ হয়ে পড়া।",
      ],
      emergencyAdviceBn: "বিপদচিহ্ন দেখা দিলে এক মুহূর্ত দেরি না করে হাসপাতালে ভর্তি হোন।",
    },
    lifestyleAndDietTips: [
      "জ্বরের জন্য শুধু প্যারাসিটামল খান; কোনো অবস্থাতেই ব্যথানাশক (NSAIDs) বা অ্যাসপিরিন খাবেন না।",
      "প্রতিদিন আড়াই থেকে তিন লিটার ওআরএস স্যালাইন, ডাবের পানি ও তরল স্যুপ পান করুন।",
      "মশারি টাঙিয়ে ঘুমান যাতে পরিবারের অন্য সদস্যরা সংক্রমিত না হয়।",
    ],
    regularPriceRangeBn: "৳৫০০ - ৳৮৫০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "medicine",
    relevantDepartmentNameBn: "মেডিসিন ও ইনফেকশাস ডিজিজ",
    targetKeywords: [
      "dengue ns1 positive means in bangla",
      "dengue test cost feni",
      "dengue platelet chart bangla",
      "ডেঙ্গু টেস্ট করার সঠিক সময়",
    ],
    faqs: [
      {
        qBn: "ডেঙ্গু টেস্ট জ্বরের কোন দিনে করতে হয়?",
        aBn: "জ্বর আসার ১ম থেকে ৫ম দিনের মধ্যে ডেঙ্গু NS1 অ্যান্টিজেন টেস্ট সবচেয়ে সঠিক রেজাল্ট দেয়। ৫ম দিন পর ডেঙ্গু IgM অ্যান্টিবডি টেস্ট করতে হয়।",
        qEn: "On which day of fever should a dengue test be done?",
        aEn: "Dengue NS1 Antigen is most accurate between days 1 to 5. After day 5, Dengue IgM antibody testing is recommended.",
      },
    ],
  },

  // 10. Serum Electrolytes (Sodium, Potassium, Chloride)
  {
    slug: "serum-electrolytes-panel",
    testId: "serum-electrolytes-panel",
    nameBn: "সিরাম ইলেক্ট্রোলাইটস টেস্ট (সোডিয়াম, পটাশিয়াম ও ক্লোরাইড)",
    nameEn: "Serum Electrolytes Panel (Sodium, Potassium, Chloride)",
    aliases: ["Electrolytes Test", "Sodium Potassium Test", "ইলেক্ট্রোলাইটস পরীক্ষা"],
    category: "pathology",
    categoryNameBn: "ক্লিনিক্যাল প্যাথলজি ও বায়োকেমিস্ট্রি",
    blufBn:
      "সিরাম ইলেক্ট্রোলাইটস রক্তে শরীরের লবণ ও পানির সঠিক ভারসাম্য পরিমাপ করে। স্বাভাবিক সোডিয়াম ১৩৫-১৪৫ mmol/L এবং পটাশিয়াম ৩.৫-৫.১ mmol/L থাকা প্রয়োজন। ডায়রিয়া, বমি বা অতিরিক্ত ঘামের কারণে সোডিয়াম বা পটাশিয়াম কমে গেলে চরম ক্লান্তি, বুক ধড়ফড় বা খিঁচুনির সৃষ্টি হতে পারে।",
    blufEn:
      "A Serum Electrolytes panel measures body fluid and salt balance, where normal Sodium is 135-145 mmol/L and Potassium is 3.5-5.1 mmol/L. Severe drops caused by diarrhea or dehydration risk cardiac arrhythmias, confusion, and seizures.",
    indicationOverviewBn:
      "তীব্র পানিশূন্যতা, ডায়রিয়া ও বমি, বয়স্কদের অসংলগ্ন আচরণ, কিডনি রোগ ও উচ্চ রক্তচাপের ওষুধ সেবনকারীদের জন্য অপরিহার্য টেস্ট।",
    parameters: [
      {
        id: "sodium",
        nameBn: "সোডিয়াম (Sodium - Na+)",
        nameEn: "Serum Sodium (Na+)",
        specimen: "Serum (Electrolyte Analyzer)",
        maleRange: "১৩৫ – ১৪৫ mmol/L",
        femaleRange: "১৩৫ – ১৪৫ mmol/L",
        childRange: "১৩৫ – ১৪৫ mmol/L",
        unit: "mmol/L",
        normalMin: 135,
        normalMax: 145,
        criticalLow: 120,
        criticalHigh: 155,
        lowMeaningBn: "হাইপোনাট্রেমিয়া; দুর্বলতা, বিভ্রান্তি, বয়স্কদের অসংলগ্ন কথা বলা বা খিঁচুনি।",
        highMeaningBn: "হাইপারনাট্রেমিয়া; তীব্র পানিশূন্যতা বা অতিরিক্ত লবণ গ্রহণ।",
        presets: [
          { labelBn: "১২৪ (বিপজ্জনক হাইপোনাট্রেমিয়া)", value: 124, status: "critical" },
          { labelBn: "১৪০ (আদর্শ সোডিয়াম)", value: 140, status: "normal" },
        ],
      },
      {
        id: "potassium",
        nameBn: "পটাশিয়াম (Potassium - K+)",
        nameEn: "Serum Potassium (K+)",
        specimen: "Serum",
        maleRange: "৩.৫ – ৫.১ mmol/L",
        femaleRange: "৩.৫ – ৫.১ mmol/L",
        childRange: "৩.৫ – ৫.৩ mmol/L",
        unit: "mmol/L",
        normalMin: 3.5,
        normalMax: 5.1,
        criticalLow: 2.8,
        criticalHigh: 6.2,
        lowMeaningBn: "হাইপোক্যালেমিয়া; মাংসপেশির খিঁচুনি, পক্ষাঘাত ও হার্টের মারাত্মক ছন্দপতন।",
        highMeaningBn: "হাইপারকালেমিয়া; কিডনি ফেইলিউর রোগীদের হৃদযন্ত্রের আকস্মিক বন্ধ হওয়ার ঝুঁকি।",
        presets: [
          { labelBn: "৩.১ (কম পটাশিয়াম)", value: 3.1, status: "low" },
          { labelBn: "৪.২ (স্বাভাবিক)", value: 4.2, status: "normal" },
          { labelBn: "৬.৫ (হার্ট অ্যাটাক ঝুঁকি)", value: 6.5, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "২-৩ মিলি হিমোলাইসিসমুক্ত রক্ত (Serum)",
      deliveryTimeBn: "২ থেকে ৩ ঘণ্টা",
      patientInstructionsBn: "বিশেষ কোনো ফাস্টিং নেই। রক্তের নমুনা অবিলম্বে ল্যাব প্রসেস হওয়া জরুরি যাতে হিমোলাইসিস না ঘটে।",
    },
    causesOfAbnormal: {
      highTitleBn: "ইলেক্ট্রোলাইটস বাড়ার কারণ",
      highPointsBn: [
        "কিডনি ফেইলিউরে পটাশিয়াম শরীর থেকে বের হতে না পারা।",
        "তীব্র পানিশূন্যতায় সোডিয়াম বৃদ্ধি।",
      ],
      lowTitleBn: "ইলেক্ট্রোলাইটস কমার কারণ",
      lowPointsBn: [
        "ডায়রিয়া, কলেরা বা ক্রমাগত বমি।",
        "প্রস্রাব বাড়ানোর ওষুধ (Diuretics) নিয়মিত খাওয়া।",
      ],
    },
    redFlags: {
      warningTitleBn: "কখন দ্রুত আইসিইউ বা জরুরি হাসপাতালে নেবেন?",
      symptoms: [
        "পটাশিয়াম ২.৮-এর নিচে নামলে বা ৬.০ ছাড়ালে (তাত্ক্ষণিক ইসিজি ও কার্ডিয়াক মনিটরিং প্রয়োজন)।",
        "সোডিয়াম ১২৫-এর নিচে নেমে অজ্ঞান বা আবল-তাবল বকা।",
        "হাত-পা অবশ হয়ে আসা ও চরম শ্বাসকষ্ট।",
      ],
      emergencyAdviceBn: "অবিলম্বে রোগীকে নিকটস্থ হাসপাতালের জরুরি বিভাগে ভর্তি করুন।",
    },
    lifestyleAndDietTips: [
      "ডায়রিয়া হলে প্রতিবার পাতলা পায়খানার পর এক প্যাকেট ওআরএস স্যালাইন আধালিটার পানিতে গুলিয়ে পান করুন।",
      "পটাশিয়ামের ঘাটতি মেটাতে ডাবের পানি, কলা ও কমলার রস উপকারী।",
      "কিডনি রোগীরা রক্তে পটাশিয়াম স্বাভাবিক না থাকলে ডাবের পানি পান করবেন না।",
    ],
    regularPriceRangeBn: "৳৮০০ - ৳১২০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "medicine",
    relevantDepartmentNameBn: "মেডিসিন ও ক্রিটিক্যাল কেয়ার",
    targetKeywords: [
      "serum electrolytes normal range bangla",
      "potassium beshi hole ki hoy",
      "sodium kome gele ki hoy",
      "ইলেক্ট্রোলাইটস টেস্ট খরচ ফেনী",
    ],
    faqs: [
      {
        qBn: "ডায়রিয়ায় কেন ইলেক্ট্রোলাইটস টেস্ট জরুরি?",
        aBn: "ডায়রিয়া ও বমির সাথে শরীর থেকে দ্রুত সোডিয়াম ও পটাশিয়াম বেরিয়ে যায়। দ্রুত স্যালাইন ও ওষুধের মাধ্যমে এর সঠিক ভারসাম্য রক্ষা না করলে রোগীর জীবনঝুঁকি তৈরি হতে পারে।",
        qEn: "Why is an electrolytes test critical during severe diarrhea?",
        aEn: "Acute diarrhea drains vital sodium and potassium, triggering dangerous cardiac arrhythmias and hypovolemic complications without prompt rehydration.",
      },
    ],
  },
];

