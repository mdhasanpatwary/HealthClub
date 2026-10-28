export type AlertSeason = "monsoon" | "transition" | "winter" | "all-season";
export type AlertSeverity = "high" | "critical" | "trending";

export interface SeasonalHealthAlert {
  id: string;
  badgeBn: string;
  badgeEn: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  season: AlertSeason;
  severity: AlertSeverity;
  activeMonthsBn: string;
  activeMonthsEn: string;
  heroImage: string;
  heroImageAlt: string;
  keyActionsBn: string[];
  keyActionsEn: string[];
  dangerSignsBn: string[];
  dangerSignsEn: string[];
  targetUrl: string;
  secondaryUrl?: string;
  ctaTextBn: string;
  memberBenefitBn: string;
  doctorSpecialtyBn: string;
  emergencyHelplineTextBn: string;
}

export const SEASONAL_HEALTH_ALERTS: SeasonalHealthAlert[] = [
  {
    id: "dengue-prevention-platelet",
    badgeBn: "মৌসুমি জরুরি সতর্কতা",
    badgeEn: "Seasonal Critical Alert",
    titleBn: "ডেঙ্গু প্রতিরোধ ও প্লাটিলেট বৃদ্ধি: লক্ষণ ও জরুরি করণীয়",
    titleEn: "Dengue Prevention, Warning Signs & Natural Platelet Care",
    subtitleBn:
      "বর্ষা ও শরৎ মৌসুমে এডিস মশার বিস্তার রোধ, প্লাটিলেট মনিটরিং ও পানিশূন্যতা রোধের জরুরি ক্লিনিক্যাল নির্দেশনা।",
    subtitleEn:
      "Critical monsoon guidelines: early warning signs, hydration protocols, platelet monitoring, and avoiding dangerous painkillers.",
    season: "monsoon",
    severity: "critical",
    activeMonthsBn: "আগস্ট - নভেম্বর",
    activeMonthsEn: "August - November",
    heroImage: "/images/blog/dengue-prevention-platelet-care.webp",
    heroImageAlt: "ডেঙ্গু প্রতিরোধ ও প্লাটিলেট বৃদ্ধি স্বাস্থ্য গাইড ২০২৬ - হেলথ ক্লাব",
    keyActionsBn: [
      "জ্বর হলে প্যারাসিটামল ছাড়া কোনো ব্যথানাশক (আইবুপ্রোফেন/ডাইক্লোফেনাক/অ্যাসপিরিন) সম্পূর্ণ নিষেধ。",
      "দৈনিক ৩-৪ লিটার তরল (খাবার স্যালাইন, ডাবের পানি, তাজা ফলের জুস, পাতলা স্যুপ) পান করে পানিশূন্যতা রোধ করুন।",
      "প্লাটিলেট দ্রুত স্বাভাবিক রাখতে পেঁপে পাতার নির্যাস, ডালিম, কিউই ও ভিটামিন সি যুক্ত তাজা ফলমূল অত্যন্ত সহায়ক।",
    ],
    keyActionsEn: [
      "Zero NSAIDs (Ibuprofen/Aspirin) to prevent catastrophic internal bleeding.",
      "Strict 3-4 liters oral fluid intake daily with WHO ORS and fresh juices.",
      "Platelet-friendly nutrition: papaya leaf extract, pomegranate, and Vitamin C.",
    ],
    dangerSignsBn: [
      "তীব্র পেটে ব্যথা এবং খাবার বা পানি কিছুই পেটে না থাকা",
      "নাক, মাড়ি বা কালো রঙের পায়খানা (অভ্যন্তরীণ রক্তক্ষরণ)",
      "চরম অস্থিরতা, ঝিমুনি বা রক্তচাপ অতিরিক্ত কমে যাওয়া",
    ],
    dangerSignsEn: [
      "Severe persistent abdominal pain and unyielding vomiting",
      "Mucosal bleeding (gums, nose) or tarry black stools",
      "Extreme restlessness, postural drop in blood pressure",
    ],
    targetUrl: "/blog/dengue-and-typhoid-test-cost-management-guide-feni",
    secondaryUrl: "/health-tips/dengue-fever-prevention-treatment",
    ctaTextBn: "পূর্ণাঙ্গ ডেঙ্গু ও টেস্ট গাইড পড়ুন",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    doctorSpecialtyBn: "মেডিসিন বিশেষজ্ঞ",
    emergencyHelplineTextBn: "ফেনী সদর হাসপাতাল ডেঙ্গু কর্নার ও ২৪/৭ জরুরি হটলাইন",
  },
  {
    id: "seasonal-cold-flu-care",
    badgeBn: "চলতি ট্রেন্ডিং গাইড",
    badgeEn: "Trending Health Guide",
    titleBn: "ঋতু পরিবর্তনের সর্দি-কাশি ও ভাইরাল ফ্লু: অ্যান্টিবায়োটিক ছাড়া সুস্থতার উপায়",
    titleEn: "Seasonal Cold, Cough & Viral Flu Management: Fast Recovery Without Antibiotics",
    subtitleBn:
      "আবহাওয়া পরিবর্তনের সময় সর্দি, কাশি, গলাব্যথা ও ভাইরাল ফ্লুর নিরাপদ ঘরোয়া প্রতিকার ও ড্রাগ রেজিস্ট্যান্স প্রতিরোধ।",
    subtitleEn:
      "Evidence-based home recovery protocols for seasonal upper respiratory viral infections, steam inhalation, and avoiding unnecessary antibiotics.",
    season: "transition",
    severity: "trending",
    activeMonthsBn: "অক্টোবর - ডিসেম্বর",
    activeMonthsEn: "October - December",
    heroImage: "/images/blog/seasonal-cold-flu-care.webp",
    heroImageAlt: "ঋতু পরিবর্তনের সর্দি-কাশি ও ফ্লু যত্ন গাইড ২০২৬ - হেলথ ক্লাব",
    keyActionsBn: [
      "দিনে ২-৩ বার কুসুম গরম পানির ভাপ (Steam Inhalation) নিলে নাকের বন্ধ ভাব খোলে ও শ্বাসনালী পরিষ্কার হয়।",
      "কুসুম গরম পানিতে আধা চা-চামচ লবণ দিয়ে দিনে ৩ বার গড়গড়া করলে গলার ভেতরের প্রদাহ দ্রুত কমে।",
      "সাধারণ ভাইরাল সর্দি-কাশিতে ফার্মেসি থেকে নিজের ইচ্ছামতো অ্যান্টিবায়োটিক কেনা সম্পূর্ণ বর্জন করুন।",
    ],
    keyActionsEn: [
      "Steam inhalation 2-3 times daily for immediate airway decongestion.",
      "Warm saline gargle three times daily for soothing pharyngeal mucosa.",
      "Strict avoidance of unprescribed antibiotics for self-limiting viral colds.",
    ],
    dangerSignsBn: [
      "শ্বাস নিতে কষ্ট বা বুকে অস্বাভাবিক সাঁই-সাঁই শব্দ হওয়া",
      "টানা ৩ দিনের বেশি ১০২° ফারেনহাইটের ওপর উচ্চ জ্বর",
      "কাশি ২ সপ্তাহের বেশি স্থায়ী হওয়া বা কফের সাথে রক্ত যাওয়া",
    ],
    dangerSignsEn: [
      "Audible wheezing, chest tightness, or respiratory distress",
      "Continuous high fever exceeding 102°F for more than 72 hours",
      "Persistent cough lasting > 2 weeks or hemoptysis",
    ],
    targetUrl: "/health-tips/seasonal-cold-cough-flu-care",
    ctaTextBn: "সর্দি-কাশি কেয়ার গাইড পড়ুন",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    doctorSpecialtyBn: "ইএনটি ও বক্ষব্যাধি বিশেষজ্ঞ",
    emergencyHelplineTextBn: "ফেনী সদর হাসপাতাল ও পার্টনার ল্যাব টেস্ট সিরিয়াল",
  },
  {
    id: "winter-elderly-health-care",
    badgeBn: "শীতকালীন বিশেষ সতর্কতা",
    badgeEn: "Winter Senior Alert",
    titleBn: "তীব্র শীতে প্রবীণদের স্বাস্থ্য সুরক্ষা: স্ট্রোক ও হার্ট অ্যাটাক প্রতিরোধ",
    titleEn: "Severe Winter Healthcare for the Elderly: Preventing Stroke & Heart Attacks",
    subtitleBn:
      "শীতের সকালে রক্তচাপের হঠাৎ বৃদ্ধি, হাইপোথার্মিয়া, হাঁড়ের ব্যথা ও ফুসফুসের সংক্রমণ রোধে পরিবারের করণীয়।",
    subtitleEn:
      "Critical winter geriatric care: cold-induced vasoconstriction spikes, stroke alerts, hypothermia, arthritis pain, and pneumonia prevention.",
    season: "winter",
    severity: "high",
    activeMonthsBn: "ডিসেম্বর - ফেব্রুয়ারি",
    activeMonthsEn: "December - February",
    heroImage: "/images/blog/winter-elderly-care.webp",
    heroImageAlt: "তীব্র শীতে প্রবীণদের যত্ন ও স্বাস্থ্য সতর্কতা ২০২৬ - হেলথ ক্লাব",
    keyActionsBn: [
      "ভোরের কনকনে কুয়াশায় বের না হয়ে রোদ ওঠার পর ঘরের ভেতর বা বারান্দায় হালকা শরীরচর্চা সম্পন্ন করুন।",
      "প্রতিদিন সকালে ও সন্ধ্যায় নিয়মিত রক্তচাপ মেপে ডায়েরিতে রিডিং লিখে রাখুন।",
      "প্রবীণদের শরীর উষ্ণ রাখতে স্তরে স্তরে (Layered) নরম গরম কাপড়, কানটুপি ও উলের মোজা পরিয়ে রাখুন।",
    ],
    keyActionsEn: [
      "Avoid freezing morning dawn walks; exercise indoors or in warm afternoon sunlight.",
      "Log blood pressure twice daily to detect early hypertensive crises.",
      "Wear layered thermal wool, caps, and socks to prevent silent hypothermia.",
    ],
    dangerSignsBn: [
      "মুখের একপাশ বেঁকে যাওয়া, কথা জড়িয়ে যাওয়া বা হাতের শক্তি হারানো (FAST ফর্মুলা)",
      "বুকের মাঝে তীব্র ভারী চাপ, পাথর চেপে বসার অনুভূতি বা বাম বাহুতে ব্যথা",
      "অতিরিক্ত শ্বাসকষ্ট, কাশি ও চরম বিভ্রান্তিকর আচরণ",
    ],
    dangerSignsEn: [
      "Facial drooping, arm weakness, slurred speech (FAST Stroke Warning)",
      "Crushing substernal chest pressure radiating to left arm/jaw",
      "Severe acute dyspnea, high fever, or sudden geriatric confusion",
    ],
    targetUrl: "/health-tips/winter-elderly-health-care",
    ctaTextBn: "শীতকালীন প্রবীণ কেয়ার গাইড পড়ুন",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    doctorSpecialtyBn: "কার্ডিওলজিস্ট ও নিউরোমেডিসিন",
    emergencyHelplineTextBn: "২৪/৭ জরুরি কার্ডিয়াক অ্যাম্বুলেন্স ও সিসিইউ সাপোর্ট",
  },
];

