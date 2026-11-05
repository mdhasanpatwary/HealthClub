export interface DiseaseDietGuideItem {
  slug: string;
  conditionBn: string;
  conditionEn: string;
  titleBn: string;
  titleEn: string;
  badgeBn: string;
  targetKeywords: string[];
  keyPillarBn: string;
  blufSummaryBn: string;
  targetAudienceBn: string;
  dailyCalorieTargetBn: string;
  plateMethodBn: string;
  doctorSpecialtyBn: string;
  departmentSlug: string;
  essentialTests: Array<{
    nameBn: string;
    normalRangeBn: string;
    testSlug?: string;
    benefitBadgeBn: string;
  }>;
  quickDietSummaryTable: Array<{
    mealPhaseBn: string;
    recommendedBn: string;
    avoidBn: string;
    tipsBn: string;
  }>;
  prohibitedFoodsBn: string[];
  safeFoodsBn: string[];
}

export const CHRONIC_DISEASE_DIET_CATALOG: DiseaseDietGuideItem[] = [
  {
    slug: "diabetes-diet-chart-bangladesh-guide",
    conditionBn: "টাইপ-২ ডায়াবেটিস ও প্রি-ডায়াবেটিস",
    conditionEn: "Type-2 Diabetes & Prediabetes",
    titleBn: "ডায়াবেটিস রোগীর খাদ্যতালিকা ও সুগার নিয়ন্ত্রণের সহজ উপায়",
    titleEn: "Diabetic Diet Chart in Bangladesh: Meal Schedule & Low GI Foods",
    badgeBn: "ডায়াবেটিস ডায়েট",
    targetKeywords: [
      "diabetes patient diet chart in bangla",
      "diabetic diet chart bangladesh",
      "ডায়াবেটিসের খাদ্য তালিকা সকাল দুপুর রাত",
      "ডায়াবেটিস রোগীর নিষিদ্ধ খাবার তালিকা",
    ],
    keyPillarBn: "৫০-২৫-২৫ প্লেট মেথড ও লো-গ্লাইসেমিক ইনডেক্স (Low GI) খাবার",
    blufSummaryBn:
      "ডায়াবেটিস রোগীর আদর্শ খাদ্যতালিকায় ৫০% শাকসবজি ও সালাদ, ২৫% মাছ/মুরগি/ডিম এবং ২৫% লাল চাল বা লাল আটার পাতলা রুটি রাখা উচিত। চিনি, মিষ্টি পানীয় ও ময়দার খাবার সম্পূর্ণ নিষিদ্ধ। ফেনী সদরে অনুমোদিত পার্টনার ল্যাবে HbA1c ও সুগার টেস্টে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    targetAudienceBn: "রক্তে শর্করা নিয়ন্ত্রণ ও ওজন হ্রাসকারী রোগী",
    dailyCalorieTargetBn: "১৫০০ - ১৮০০ কিলোক্যালোরি",
    plateMethodBn: "খাবারের প্লেটের ৫০% শসাসহ শাকসবজি ও সালাদ, ২৫% প্রোটিন (মাছ/মুরগি/ডিম/ডাল) এবং ২৫% জটিল শর্করা (লাল চাল/লাল আটা/ওটস)।",
    doctorSpecialtyBn: "ডায়াবেটিস ও এন্ডোক্রাইনোলজি বিশেষজ্ঞ",
    departmentSlug: "diabetes",
    essentialTests: [
      {
        nameBn: "HbA1c Test (৩ মাসের গড় সুগার)",
        normalRangeBn: "< ৫.৭% (স্বাভাবিক), < ৭.০% (ডায়াবেটিস নিয়ন্ত্রণ)",
        testSlug: "feni-hba1c-diabetes-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Fasting Blood Sugar (FBS)",
        normalRangeBn: "৩.৯ - ৫.৫ mmol/L (খালি পেটে)",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Lipid Profile Panel",
        normalRangeBn: "কোলেস্টেরল ও ট্রাইগ্লিসারাইড মনিটরিং",
        testSlug: "feni-lipid-profile-cholesterol-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    quickDietSummaryTable: [
      {
        mealPhaseBn: "সকালের নাস্তা (৮:০০ - ৮:৩০)",
        recommendedBn: "লাল আটার ২টি পাতলা রুটি, সবজি ভাজি (আলু ছাড়া), ১টি সেদ্ধ ডিমের সাদা অংশ, শসা।",
        avoidBn: "পরোটা, মিষ্টি বিস্কুট, সাদা পাউরুটি, চিনিযুক্ত চা।",
        tipsBn: "নাস্তার ৩০ মিনিট আগে মেথি ভেজানো পানি পান করতে পারেন।",
      },
      {
        mealPhaseBn: "দুপুরের খাবার (১:৩০ - ২:০০)",
        recommendedBn: "১ কাপ লাল চালের ভাত, ১ বাটি পাতাযুক্ত শাকসবজি, ১ টুকরো তাজা মাছ বা দেশি মুরগি, পাতলা ডাল।",
        avoidBn: "অতিরিক্ত সাদা ভাত, চর্বিযুক্ত গরু বা খাসির মাংস, কোমল পানীয়।",
        tipsBn: "খাবারের শুরুতে সালাদ ও সবজি খেলে আকস্মিক সুগার স্পাইক রোধ হয়।",
      },
      {
        mealPhaseBn: "বিকেলের নাস্তা (৫:০০ - ৫:৩০)",
        recommendedBn: "আধা কাপ সেদ্ধ ছোলা বা অঙ্কুরিত মুগ ডাল, লাল চালের শুকনো মুড়ি, চিনি ছাড়া গ্রিন টি।",
        avoidBn: "সিঙ্গারা, সমুচা, চানাচুর, মিষ্টি চা।",
        tipsBn: "নাস্তার পর ৩০ মিনিট নিয়মিত হাঁটার অভ্যাস করুন।",
      },
      {
        mealPhaseBn: "রাতের খাবার (৮:০০ - ৮:৩০)",
        recommendedBn: "১-২টি লাল আটার রুটি, ১ বাটি সবজি তরকারি, হালকা মাছ বা গ্রিলড চিকেন।",
        avoidBn: "দেরিতে ভারী খাবার, বিরিয়ানি, মিষ্টি।",
        tipsBn: "ঘুমানোর অন্তত ২ ঘণ্টা আগে রাতের খাবার শেষ করুন।",
      },
    ],
    prohibitedFoodsBn: ["চিনি ও মিষ্টি", "কোমল পানীয়", "সাদা পাউরুটি", "ফাস্টফুড", "পাকা আম/কলা অতিরিক্ত"],
    safeFoodsBn: ["সবুজ শাকসবজি", "শসা ও টমেটো", "লাল চালের ভাত", "দেশি পেয়ারা", "মাছ ও ডিমের সাদা অংশ"],
  },
  {
    slug: "fatty-liver-grade-1-2-diet-guide",
    conditionBn: "ফ্যাটি লিভার (গ্রেড ১ ও ২)",
    conditionEn: "Fatty Liver Grade 1 & 2 (NAFLD)",
    titleBn: "ফ্যাটি লিভার গ্রেড ১ ও ২ খাদ্যতালিকা ও লিভার চর্বিমুক্ত করার প্রতিকার",
    titleEn: "Fatty Liver Grade 1 & 2 Diet Chart & SGPT Enzyme Reversal Guide",
    badgeBn: "ফ্যাটি লিভার ডায়েট",
    targetKeywords: [
      "fatty liver food list in bangla",
      "ফ্যাটি লিভার গ্রেড ১ খাদ্যতালিকা",
      "ফ্যাটি লিভারে নিষিদ্ধ খাবার",
      "fatty liver diet chart bangladesh",
    ],
    keyPillarBn: "মেডিটেরেনিয়ান ডায়েট, অ্যান্টিঅক্সিডেন্ট ও ওমেগা-৩ ফ্যাটি এসিড",
    blufSummaryBn:
      "ফ্যাটি লিভার গ্রেড ১ ও ২ সম্পূর্ণ নিরাময়যোগ্য। মিষ্টি কোমল পানীয়, ট্রান্স ফ্যাট, ফাস্টফুড ও প্রক্রিয়াজাত ফ্রুক্টোজ বর্জন করে প্রতিদিন প্রচুর সবুজ শাকসবজি, ওমেগা-৩ মাছ ও চিনি ছাড়া ব্ল্যাক কফি পান করলে লিভারের চর্বি গলে যায়। ফেনী সদরে লিভার ও আল্ট্রাসাউন্ড টেস্টে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    targetAudienceBn: "হেপাটিক স্টেয়াটোসিস ও উচ্চ SGPT আক্রান্ত রোগী",
    dailyCalorieTargetBn: "১৪০০ - ১৬০০ কিলোক্যালোরি",
    plateMethodBn: "থালার ৬০% তাজা শাকসবজি ও সালাদ, ২০% ওমেগা-৩ সমৃদ্ধ মাছ বা লিন প্রোটিন, ২০% হোল গ্রেইন লাল চাল বা ওটস।",
    doctorSpecialtyBn: "গ্যাস্ট্রোএন্টারোলজি ও হেপাটোলজি বিশেষজ্ঞ",
    departmentSlug: "medicine",
    essentialTests: [
      {
        nameBn: "SGPT / ALT Test (লিভার এনজাইম)",
        normalRangeBn: "< ৪৫ U/L (পুরুষ), < ৩৪ U/L (নারী)",
        testSlug: "feni-liver-function-sgpt-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "USG of Whole Abdomen",
        normalRangeBn: "হেপাটোমেগালি ও ফ্যাটি ইনফিল্ট্রেশন মূল্যায়ন",
        testSlug: "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Lipid Profile (Triglycerides)",
        normalRangeBn: "< ১৫০ mg/dL (স্বাভাবিক মাত্রা)",
        testSlug: "feni-lipid-profile-cholesterol-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    quickDietSummaryTable: [
      {
        mealPhaseBn: "সকালের নাস্তা (৮:০০ - ৮:৩০)",
        recommendedBn: "ওটস বা লাল আটার ১-২টি রুটি, সেদ্ধ ডিমের সাদা অংশ, প্রচুর শসা ও পেঁপে সবজি।",
        avoidBn: "পরোটা, মাখন, ডালডা, মিষ্টি চা।",
        tipsBn: "সকালে চিনি ছাড়া ১ কাপ ব্ল্যাক কফি লিভারের এনজাইম কমাতে সহায়ক।",
      },
      {
        mealPhaseBn: "দুপুরের খাবার (১:৩০ - ২:০০)",
        recommendedBn: "১ কাপের কম লাল চালের ভাত, ১ বড় বাটি শাকসবজি, ওমেগা-৩ সমৃদ্ধ রুই/কাতলা/ইলিশ মাছ।",
        avoidBn: "ডুবোতেলে ভাজা পদ, গরুর চর্বিযুক্ত মাংস, বিরিয়ানি।",
        tipsBn: "অলিভ অয়েল বা সরিষার তেল সামান্য পরিমাণে দিয়ে রান্না করুন।",
      },
      {
        mealPhaseBn: "বিকেলের নাস্তা (৫:০০ - ৫:৩০)",
        recommendedBn: "গ্রিন টি, ৫-৬টি কাঁচা কাঠবাদাম, টক দই বা তাজা সবুজ আপেল।",
        avoidBn: "চিপস, সমুচা, কোমল পানীয়, মিষ্টি বেকারি কেক।",
        tipsBn: "প্রতিদিন ৪০ মিনিট দ্রুত হাঁটলে জমে থাকা চর্বি ক্ষয় হয়।",
      },
      {
        mealPhaseBn: "রাতের খাবার (৮:০০ - ৮:৩০)",
        recommendedBn: "হালকা সবজি স্যুপ অথবা ১টি লাল আটার পাতলা রুটি ও ছোট মাছের ঝোল।",
        avoidBn: "রাতে দেরিতে ভাত খাওয়া, ফ্রুক্টোজ মিষ্টি জুস।",
        tipsBn: "রাতে ঘুমানোর ৩ ঘণ্টা আগে ডিনার শেষ করুন।",
      },
    ],
    prohibitedFoodsBn: ["কোমল পানীয় ও সোডা", "ট্রান্স ফ্যাট ও ডালডা", "গরু ও খাসির চর্বি", "প্যাকেটজাত ফলের রস", "অ্যালকোহল"],
    safeFoodsBn: ["ব্রোকলি ও পালং শাক", "চিনি ছাড়া ব্ল্যাক কফি", "ওমেগা-৩ মাছ", "কাঁচা কাঠবাদাম", "টক দই"],
  },
  {
    slug: "uric-acid-symptoms-diet-chart-guide",
    conditionBn: "হাইপারইউরিসেমিয়া, গাউট ও বাতব্যথা",
    conditionEn: "Hyperuricemia, Gout & Arthritis",
    titleBn: "ইউরিক এসিডের লক্ষণ, নিষিদ্ধ খাবার তালিকা ও কমানোর খাদ্যতালিকা",
    titleEn: "High Uric Acid Symptoms, Purine Food Restrictions & Gout Diet Chart",
    badgeBn: "ইউরিক এসিড ডায়েট",
    targetKeywords: [
      "uric acid prohibited foods bangla",
      "ইউরিক এসিড নিষিদ্ধ খাবার তালিকা",
      "ইউরিক এসিড কমানোর খাবার",
      "uric acid diet chart bangladesh",
    ],
    keyPillarBn: "লো-পিউরিন খাবার, পর্যাপ্ত পানি পানের প্রটোকল ও লো-ফ্যাট দুগ্ধজাত পণ্য",
    blufSummaryBn:
      "রক্তে ইউরিক এসিড বাড়লে রেড মিট (গরু/খাসি), কলিজা, চিংড়ি, শুঁটকি, সামুদ্রিক মাছের চামড়া ও ঘন মসুর ডাল কঠোরভাবে বর্জন করতে হবে। প্রতিদিন অন্তত ৩ লিটার পানি, সকালে লেবুর পানি এবং লো-ফ্যাট টক দই খেলে কিডনি দিয়ে ইউরিক এসিড বের হয়ে যায়। ফেনী সদরে ইউরিক এসিড টেস্টে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    targetAudienceBn: "গাউট বাতব্যথা ও ইউরেট কিডনি স্টোন প্রতিরোধক রোগী",
    dailyCalorieTargetBn: "১৫০০ - ১৭০০ কিলোক্যালোরি",
    plateMethodBn: "৫০% ক্ষারীয় ও লো-পিউরিন শাকসবজি (লাউ, পেঁপে, শসা), ৩০% ভাত বা রুটি, ২০% লো-পিউরিন প্রোটিন (ডিমের সাদা অংশ ও হালকা মুরগির মাংস)।",
    doctorSpecialtyBn: "রিউম্যাটোলজি ও মেডিসিন বিশেষজ্ঞ",
    departmentSlug: "orthopedics",
    essentialTests: [
      {
        nameBn: "Serum Uric Acid Test",
        normalRangeBn: "৩.৫ - ৭.২ mg/dL (পুরুষ), ২.৬ - ৬.০ mg/dL (নারী)",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Serum Creatinine Test",
        normalRangeBn: "০.৭ - ১.৩ mg/dL (কিডনি ফাংশন যাচাই)",
        testSlug: "feni-kidney-creatinine-urea-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Joint X-Ray (Foot/Toe/Knee)",
        normalRangeBn: "গাউট তোফি ও অস্টিওআর্থ্রাইটিস স্ক্রিনিং",
        testSlug: "feni-x-ray-digital-dr-cost-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    quickDietSummaryTable: [
      {
        mealPhaseBn: "সকালের নাস্তা (৮:০০ - ৮:৩০)",
        recommendedBn: "১ গ্লাস কুসুম গরম লেবুর পানি (খালি পেটে), লাল আটার ২টি রুটি, পেঁপে ভাজি, ডিমের সাদা অংশ।",
        avoidBn: "পুঁইশাক ভাজি, ফুলকপির তরকারি, মসুর ডালের বড়া।",
        tipsBn: "লেবুতে থাকা সাইট্রিক এসিড রক্তে ইউরিক এসিড ক্ষারীয় করে বের করতে সহায়তা করে।",
      },
      {
        mealPhaseBn: "দুপুরের খাবার (১:৩০ - ২:০০)",
        recommendedBn: "লাল চালের ভাত ১ বাটি, লাউ/ঝিঙে/পটোলের তরকারি, চামড়াহীন মুরগির ১ ছোট টুকরো, পাতলা মুগ ডাল।",
        avoidBn: "গরুর মাংস, খাসি, মগজ, চিংড়ি মাছ, ইলিশের মাথা।",
        tipsBn: "ঘন মসুর ডালের চেয়ে হালকা মুগ ডাল বা পাতলা ডাল কম পিউরিনযুক্ত।",
      },
      {
        mealPhaseBn: "বিকেলের নাস্তা (৫:০০ - ৫:৩০)",
        recommendedBn: "১ কাপ ননিবিহীন টক দই, পেয়ারা বা শসা, ১ কাপ গ্রিন টি।",
        avoidBn: "চানাচুর, মিষ্টি বেকারি, অতিরিক্ত বাদাম।",
        tipsBn: "দুগ্ধজাত প্রোটিন রক্তে ইউরিক এসিড কমাতে বৈজ্ঞানিকভাবে কার্যকর।",
      },
      {
        mealPhaseBn: "রাতের খাবার (৮:০০ - ৮:৩০)",
        recommendedBn: "১-২টি পাতলা রুটি, লাউশাক বা শসার তরকারি, তাজা সালাদ।",
        avoidBn: "দেরিতে রাতের খাবার, রেড মিট, কোমল পানীয়।",
        tipsBn: "সারাদিনে নির্দিষ্ট ব্যবধানে অন্তত ৩ লিটার পানি নিশ্চিত করুন।",
      },
    ],
    prohibitedFoodsBn: ["গরু ও খাসির মাংস", "কলিজা, মগজ ও গুর্দা", "চিংড়ি ও শুঁটকি মাছ", "ঘন মসুর ডাল", "পুঁইশাক ও পালং শাক অতিরিক্ত"],
    safeFoodsBn: ["লাউ, ঝিঙে ও চিচিঙ্গা", "লেবু ও টক ফল", "ননিবিহীন টক দই", "ডিমের সাদা অংশ", "পর্যাপ্ত বিশুদ্ধ পানি"],
  },
  {
    slug: "high-blood-pressure-dash-diet-chart-bangla-guide",
    conditionBn: "উচ্চ রক্তচাপ (Hypertension) ও হৃদরোগ",
    conditionEn: "Hypertension & Cardiovascular Health (DASH Diet)",
    titleBn: "উচ্চ রক্তচাপ কমানোর DASH ডায়েট চার্ট, খাবার তালিকা ও হার্ট কেয়ার গাইড",
    titleEn: "High Blood Pressure DASH Diet Chart in Bangla: Low Sodium Food List",
    badgeBn: "উচ্চ রক্তচাপ DASH ডায়েট",
    targetKeywords: [
      "high blood pressure dash diet chart",
      "high blood pressure diet chart bangla",
      "উচ্চ রক্তচাপ কমানোর খাবার",
      "ব্লাড প্রেশার ডায়েট চার্ট",
    ],
    keyPillarBn: "DASH ডায়েট, লো-সোডিয়াম (<১৫০০ মিগ্রা), পটাশিয়াম ও ম্যাগনেশিয়াম সমৃদ্ধ খাবার",
    blufSummaryBn:
      "উচ্চ রক্তচাপ ও স্ট্রোকের ঝুঁকি কমাতে আন্তর্জাতিকভাবে স্বীকৃত DASH ডায়েট সেরা। রান্নায় অতিরিক্ত কাঁচা লবণ, পাঁপড়, সস ও প্রক্রিয়াজাত খাবার সম্পূর্ণ পরিহার করে কলা, ডাবের পানি, তাজা শাকসবজি, রসুন ও লো-ফ্যাট দই খাওয়া রক্তচাপ দ্রুত স্বাভাবিক করে। ফেনী সদরে হার্ট টেস্টে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    targetAudienceBn: "হাইপারটেনশন, স্টেনোসিস ও কার্ডিয়াক ঝুঁকিতে থাকা রোগী",
    dailyCalorieTargetBn: "১৬০০ - ১৮০০ কিলোক্যালোরি (লবণ সর্বোচ্চ ১ চা চামচ/দিন)",
    plateMethodBn: "৫০% পটাশিয়াম সমৃদ্ধ শাকসবজি ও ফলমূল, ২৫% হোল গ্রেইন জটিল শর্করা (লাল চাল/ওটস), ২৫% লিন হার্ট-ফ্রেন্ডলি প্রোটিন (মাছ/মুরগি/লো-ফ্যাট দই)।",
    doctorSpecialtyBn: "কার্ডিওলজি ও হৃদরোগ বিশেষজ্ঞ",
    departmentSlug: "cardiology",
    essentialTests: [
      {
        nameBn: "ECG (12-Lead Electrocardiogram)",
        normalRangeBn: "নরমাল সাইনাস রিদম, ইস্কেমিয়া বা এলভিএইচ স্ক্রিনিং",
        testSlug: "feni-cardiac-ecg-echo-ett-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Serum Electrolytes (Sodium, Potassium)",
        normalRangeBn: "সোডিয়াম ১৩৫-১৪৫ mmol/L, পটাশিয়াম ৩.৫-৫.১ mmol/L",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "2D Color Doppler Echocardiogram",
        normalRangeBn: "হার্টের ইজেকশন ফ্র্যাকশন (EF >৫৫%) ও ভালভ ফাংশন",
        testSlug: "feni-cardiac-ecg-echo-ett-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    quickDietSummaryTable: [
      {
        mealPhaseBn: "সকালের নাস্তা (৮:০০ - ৮:৩০)",
        recommendedBn: "ওটস বা লাল আটার ২টি লবণ ছাড়া রুটি, পেঁপে/লাউ সবজি, ১টি সেদ্ধ ডিমের সাদা অংশ, কাঁচা রসুন ১ কোয়া।",
        avoidBn: "পরোটা, লবণাক্ত পনির, প্রক্রিয়াজাত সসেজ, নোনতা বিস্কুট।",
        tipsBn: "রসুন রক্তনালী শিথিল করে নাইট্রিক অক্সাইড বাড়িয়ে রক্তচাপ কমাতে সাহায্য করে।",
      },
      {
        mealPhaseBn: "মিড-মর্নিং স্ন্যাকস (১১:০০ - ১১:৩০)",
        recommendedBn: "১টি পাকা কলা অথবা আধা গ্লাস তাজা ডাবের পানি (কিডনি সুস্থ থাকলে) ও ৪টি কাঠবাদাম।",
        avoidBn: "লবণ মাখানো বাদাম, চিপস, কোল্ড ড্রিংকস।",
        tipsBn: "কলা ও ডাবের পানিতে প্রচুর পটাশিয়াম থাকে যা সোডিয়ামের নেতিবাচক প্রভাব দূর করে।",
      },
      {
        mealPhaseBn: "দুপুরের খাবার (১:৩০ - ২:০০)",
        recommendedBn: "১ কাপ লাল চালের ভাত, ১ বাটি পটাশিয়ামযুক্ত শাকসবজি, ছোট মাছের ঝোল বা চামড়াহীন মুরগির মাংস।",
        avoidBn: "কাঁচা টেবিল সল্ট, পাঁপড়, আচার, সয়া সস ও টেস্টিং সল্ট।",
        tipsBn: "খাবারের প্লেটে কখনোই আলাদা লবণ বা কাঁচা লবণ নেবেন না।",
      },
      {
        mealPhaseBn: "বিকেলের নাস্তা (৫:০০ - ৫:৩০)",
        recommendedBn: "১ কাপ ননিবিহীন টক দই বা পেয়ারা, চিনি ছাড়া গ্রিন টি।",
        avoidBn: "সিঙ্গারা, চানাচুর, ফাস্টফুড, প্যাকেটজাত নুডলস স্যুপ।",
        tipsBn: "প্রতিদিন ৩০ মিনিট সান্ধ্যকালীন দ্রুত হাঁটা রক্তচাপ ৫-৮ mmHg কমায়।",
      },
      {
        mealPhaseBn: "রাতের খাবার (৮:০০ - ৮:৩০)",
        recommendedBn: "১-২টি পাতলা রুটি, সবজি স্যুপ, গ্রিলড চিকেন বা তাজা মাছ।",
        avoidBn: "দেরিতে রাতের খাবার, লবণাক্ত মাংসের ঝোল, প্রিজারভেটিভযুক্ত খাবার।",
        tipsBn: "ঘুমানোর অন্তত আড়াই ঘণ্টা আগে রাতের খাবার সম্পন্ন করুন।",
      },
    ],
    prohibitedFoodsBn: ["কাঁচা লবণ (টেবিল সল্ট)", "আচার ও পাঁপড়", "প্যাকেটজাত স্যুপ ও সয়া সস", "প্রসেসড মাংস (সসেজ/নাগেটস)", "এনার্জি ড্রিংকস"],
    safeFoodsBn: ["পটাশিয়াম সমৃদ্ধ কলা", "রসুন ও আদা", "ননিবিহীন টক দই", "ওমেগা-৩ সমৃদ্ধ মাছ", "সবুজ শাকসবজি"],
  },
  {
    slug: "kidney-disease-renal-diet-bangla-guide",
    conditionBn: "ক্রনিক কিডনি ডিজিজ (CKD) ও উচ্চ ক্রিয়েটিনিন",
    conditionEn: "Chronic Kidney Disease & Elevated Creatinine (Renal Diet)",
    titleBn: "কিডনি রোগীর খাদ্যতালিকা: ক্রিয়েটিনিন ও প্রোটিন নিয়ন্ত্রণ রেনাল ডায়েট চার্ট",
    titleEn: "Renal Diet Chart in Bangla: Kidney Disease Food Restrictions & Creatinine Guide",
    badgeBn: "কিডনি রেনাল ডায়েট",
    targetKeywords: [
      "kidney disease restricted foods bangla",
      "কিডনি রোগীর খাদ্যতালিকা",
      "ক্রিয়েটিনিন বেশি হলে কি খাওয়া উচিত",
      "renal diet chart bangladesh",
    ],
    keyPillarBn: "প্রোটিন নিয়ন্ত্রণ (০.৬-০.৮ গ্রাম/কেজি), পটাশিয়াম লিচিং ও তরল সমতা",
    blufSummaryBn:
      "কিডনির কার্যক্ষমতা কমলে বা রক্তে ক্রিয়েটিনিন বাড়লে প্রোটিন, পটাশিয়াম ও ফসফরাস নিয়ন্ত্রণ অপরিহার্য। উচ্চ পটাশিয়াম ফল (কলা, ডাবের পানি, কমলা), ডাল ও কামরাঙা সম্পূর্ণ নিষিদ্ধ। সবজি উষ্ণ পানিতে ভিজিয়ে সেদ্ধ করে পানি ফেলে দিয়ে রান্না করতে হয়। ফেনী সদরে ক্রিয়েটিনিন ও কিডনি টেস্টে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    targetAudienceBn: "CKD স্টেজ ২-৪ ও ডায়াবেটিক নেফ্রোপ্যাথি রোগী",
    dailyCalorieTargetBn: "১৮০০ - ২০০০ কিলোক্যালোরি (লো-প্রোটিন, উচ্চ-ক্যালোরি)",
    plateMethodBn: "৫০% সেদ্ধ করে পানি ফেলে দেওয়া কম-পটাশিয়াম সবজি, ৩৫% লাল চাল বা রুটি, ১৫% ফার্স্ট-ক্লাস পরিমিত প্রোটিন (ডিমের সাদা/ছোট মাছ)।",
    doctorSpecialtyBn: "নেফ্রোলজি ও কিডনি রোগ বিশেষজ্ঞ",
    departmentSlug: "kidney",
    essentialTests: [
      {
        nameBn: "Serum Creatinine with eGFR",
        normalRangeBn: "০.৭ - ১.২ mg/dL (স্বাভাবিক), eGFR >৬০ mL/min",
        testSlug: "feni-kidney-creatinine-urea-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Blood Urea Nitrogen (BUN)",
        normalRangeBn: "৭ - ২০ mg/dL (প্রোটিন মেটাবলিজম বর্জ্য)",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        nameBn: "Urine Routine with Microalbumin",
        normalRangeBn: "Pus Cells ০-৫, প্রোটিন/অ্যালবুমিন লিকেজ নেগেটিভ",
        testSlug: "feni-urine-re-culture-test-guide",
        benefitBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
    quickDietSummaryTable: [
      {
        mealPhaseBn: "সকালের নাস্তা (৮:০০ - ৮:৩০)",
        recommendedBn: "লাল আটার ২টি রুটি, সেদ্ধ করে পানি ঝরানো পেঁপে/ঝিঙে ভাজি, ১টি ডিমের সাদা অংশ।",
        avoidBn: "ডিমের কুসুম, ডাল, লবণাক্ত পনির, উচ্চ পটাসিয়াম দুধ।",
        tipsBn: "ডিমের সাদা অংশ উচ্চমানের অ্যালবুমিন প্রোটিন যা কিডনির ওপর চাপ কম ফেলে।",
      },
      {
        mealPhaseBn: "মিড-মর্নিং স্ন্যাকস (১১:০০ - ১১:৩০)",
        recommendedBn: "১টি ছোট সবুজ আপেল বা আধা কাপ পেঁপে (খোসা ও বিচি ছাড়া)।",
        avoidBn: "কলা, ডাবের পানি, কমলা, আঙুর, শুকনো খেজুর, কিশমিশ।",
        tipsBn: "ফল খাওয়ার আগে অবশ্যই চিকিৎসকের পটাশিয়াম মাত্রা যাচাই করুন।",
      },
      {
        mealPhaseBn: "দুপুরের খাবার (১:৩০ - ২:০০)",
        recommendedBn: "১ কাপ ভাত, লিচিং পদ্ধতিতে রান্না লাউ/চিচিঙ্গা/পটোল তরকারি, রুই বা ছোট মাছের ১ ছোট টুকরো (৫০ গ্রাম)।",
        avoidBn: "ঘন ডাল, গরুর মাংস, খাসি, হাঁসের মাংস, চিংড়ি, কামরাঙা।",
        tipsBn: "সবজি ২০ মিনিট গরম পানিতে ভিজিয়ে রেখে সেদ্ধ করে পানি ফেলে রান্না করুন (Leaching)।",
      },
      {
        mealPhaseBn: "বিকেলের নাস্তা (৫:০০ - ৫:৩০)",
        recommendedBn: "লাল চালের মুড়ি ১ কাপ, মিষ্টি ছাড়া পাতলা লাল চা ১ কাপ।",
        avoidBn: "বাদাম, ডালপুরি, চানাচুর, কোমল পানীয় (উচ্চ ফসফরাস থাকে)।",
        tipsBn: "প্যাকেটজাত খাবার ও কোল্ড ড্রিংকসের অজৈব ফসফরাস কিডনি দ্রুত ধ্বংস করে।",
      },
      {
        mealPhaseBn: "রাতের খাবার (৮:০০ - ৮:৩০)",
        recommendedBn: "১-২টি পাতলা রুটি, চালকুমড়া বা পটোল তরকারি, সালাদ সামান্য।",
        avoidBn: "দেরিতে ভারী ডিনার, টমেটোর কাঁচা সালাদ, বাড়তি কাঁচা লবণ।",
        tipsBn: "দৈনিক পানি পানের হিসাব: পূর্ববর্তী ২৪ ঘণ্টার মোট প্রস্রাব + ৫০০ মিলি।",
      },
    ],
    prohibitedFoodsBn: ["কামরাঙা (মারাত্মক নিউরোটক্সিন)", "কলা ও ডাবের পানি (উচ্চ পটাশিয়াম)", "ডাল ও বেসনের খাবার", "গরু ও খাসির মাংস", "অতিরিক্ত পানি ও কাঁচা লবণ"],
    safeFoodsBn: ["সেদ্ধ করে পানি ফেলা লাউ ও পেঁপে", "ডিমের সাদা অংশ", "সবুজ আপেল ও পেঁপে", "ঝিঙে ও চিচিঙ্গা", "পরিমিত লাল আটার রুটি"],
  },
];

/**
 * Returns disease diet guide by slug
 */
export function getDiseaseDietGuideBySlug(slug: string): DiseaseDietGuideItem | undefined {
  const normalized = slug.toLowerCase().trim();
  return CHRONIC_DISEASE_DIET_CATALOG.find((g) => g.slug === normalized);
}

/**
 * Check if slug is a disease diet guide
 */
export function isDiseaseDietSlug(slug: string): boolean {
  const normalized = slug.toLowerCase().trim();
  return CHRONIC_DISEASE_DIET_CATALOG.some((g) => g.slug === normalized);
}

/**
 * Returns all disease diet slugs
 */
export function getAllDiseaseDietSlugs(): string[] {
  return CHRONIC_DISEASE_DIET_CATALOG.map((g) => g.slug);
}

/**
 * Returns the other 4 chronic disease diet guides for cross-linking cluster
 */
export function getRelatedDiseaseDietGuides(currentSlug: string): DiseaseDietGuideItem[] {
  const normalized = currentSlug.toLowerCase().trim();
  return CHRONIC_DISEASE_DIET_CATALOG.filter((g) => g.slug !== normalized);
}

