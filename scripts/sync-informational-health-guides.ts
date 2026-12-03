import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";

const EDITORIAL_AUTHOR = {
  nameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
  nameEn: "Health Club Editorial Team",
  roleBn: "মেডিকেল ইনফরমেশন ও এডিটোরিয়াল বোর্ড",
  roleEn: "Medical Information & Editorial Board",
};

const TODAY_ISO = "2026-12-02";

const INFORMATIONAL_PILLAR_POSTS = [
  {
    slug: "blood-pressure-normal-range-high-low-guide-bangla",
    titleBn:
      "রক্তচাপ কত হলে স্বাভাবিক? (বয়স ও অবস্থা অনুযায়ী নরমাল BP চার্ট, লো ও হাই প্রেশার গাইড ২০২৬)",
    titleEn:
      "Normal Blood Pressure Range by Age: BP Chart, High & Low Pressure Symptoms & Guide 2026",
    excerptBn:
      "স্বাভাবিক রক্তচাপ ১২০/৮০ mmHg-এর নিচে; ৯০/৬০-এর নিচে লো প্রেশার ও ১৩০/৮০+ হাই প্রেশার। ফেনী সদরে প্রেশার ও হার্ট চেকআপে ১০-৩০% মেম্বার ছাড় ও করণীয় জানুন।",
    excerptEn:
      "Normal adult blood pressure is below 120/80 mmHg (<90/60 low, >=130/80 hypertension). Complete age-wise BP chart, symptoms, emergency signs & Feni test guide.",
    category: "health-guides",
    categoryNameBn: "সাধারণ স্বাস্থ্য ও রোগ প্রতিরোধ গাইড",
    categoryNameEn: "Preventive Care & Vital Health Guides",
    publishedDate: TODAY_ISO,
    modifiedDate: TODAY_ISO,
    readTimeBn: "৭ মিনিট",
    readTimeEn: "7 min read",
    coverImage: "/images/blog/feni-hypertension-high-blood-pressure-control-guide.webp",
    coverImageAlt: "স্বাভাবিক রক্তচাপ ও ব্লাড প্রেশার মাপার গাইড ২০২৬ - হেলথ ক্লাব ফেনী",
    author: EDITORIAL_AUTHOR,
    hospitalCount: 0,
    facilityCount: 0,
    facilityLabelBn: "হেলথ ক্লাব গাইড",
    facilityLabelEn: "Clinical Guide",
    keyHighlightsBn: [
      "স্বাভাবিক (Normal) রক্তচাপ: সিস্টোলিক < ১২০ mmHg এবং ডায়াস্টোলিক < ৮০ mmHg।",
      "লো প্রেশার (Hypotension): ৯০/৬০ mmHg বা তার নিচে নেমে মাথা ঘোরা বা অজ্ঞান হওয়ার ঝুঁকি তৈরি হলে।",
      "স্টেজ-১ ও স্টেজ-২ হাই প্রেশার: ১৩০-১৩৯/৮০-৮৯ mmHg (স্টেজ-১) এবং >= ১৪০/৯০ mmHg (স্টেজ-২)।",
      "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক সেন্টারে প্রেশারজনিত ECG, লিপিড প্রোফাইল ও ক্রিয়েটিনিন টেস্টে হেলথ ক্লাব মেম্বারদের ১০-৩০% ছাড়।",
    ],
    geoAnswerCapsule: {
      directAnswerBn:
        "একজন সুস্থ প্রাপ্তবয়স্ক মানুষের স্বাভাবিক রক্তচাপ (Normal Blood Pressure) হলো ১২০/৮০ মিলিমিটার পারদ (mmHg)-এর নিচে (আদর্শ ১১০/৭০ থেকে ১১৯/৭৯ mmHg)। রক্তচাপ ৯০/৬০ mmHg-এর নিচে নামলে তাকে লো প্রেশার (Hypotension) বলা হয়। অপরদিকে পরপর ভিন্ন দিনে বিশ্রাম অবস্থায় রক্তচাপ ১৩০-১৩৯/৮০-৮৯ mmHg থাকলে স্টেজ-১ উচ্চ রক্তচাপ এবং ১৪০/৯০ mmHg বা বেশি হলে স্টেজ-২ হাইপারটেনশন ধরা হয়।",
      directAnswerEn:
        "Normal resting adult blood pressure is below 120/80 mmHg (ideal around 110/70 to 119/79 mmHg). Readings under 90/60 mmHg define low blood pressure (hypotension), 120-129/<80 mmHg is elevated, 130-139/80-89 mmHg marks Stage-1 hypertension, and >=140/90 mmHg indicates Stage-2 hypertension.",
      quickTakeawaysBn: [
        "নরমাল ব্লাড প্রেশার: ১২০/৮০ mmHg-এর নিচে; বয়স ৬০+ হলে চিকিৎসকের মতে ১৩০-১৩৯ পর্যন্ত সহনীয় হতে পারে।",
        "বিপজ্জনক হাইপারটেনসিভ ক্রাইসিস: ১৮০/১২০ mmHg ছাড়িয়ে গেলে দ্রুত জরুরি চিকিৎসা প্রয়োজন।",
        "হাই প্রেশারের মূল পরীক্ষা: ECG, Serum Creatinine, Lipid Profile ও Fasting Blood Sugar।",
      ],
      referenceFees: [
        {
          serviceNameBn: "12-Lead Digital ECG",
          regularPriceRangeBn: "৳৩৫০ - ৳৫০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "Lipid Profile (Cholesterol)",
          regularPriceRangeBn: "৳৯০০ - ৳১,৪০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "Serum Creatinine & Electrolytes",
          regularPriceRangeBn: "৳১,১০০ - ৳১,৭০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
      ],
      verifiedNoteBn:
        "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক সেন্টারে কার্ডিয়াক ও কিডনি চেকআপে হেলথ ক্লাব মেম্বাররা ১০-৩০% ছাড় পান।",
    },
    introParagraphsBn: [
      "একজন সুস্থ প্রাপ্তবয়স্ক মানুষের স্বাভাবিক রক্তচাপ (Blood Pressure koto hole normal) হলো ১২০/৮০ mmHg-এর নিচে—অর্থাৎ উপরের সিস্টোলিক প্রেশার ৯০ থেকে ১১৯ mmHg এবং নিচের ডায়াস্টোলিক প্রেশার ৬০ থেকে ৭৯ mmHg-এর মধ্যে থাকা আদর্শ। বিশ্ব স্বাস্থ্য সংস্থা (WHO) ও আমেরিকান হার্ট অ্যাসোসিয়েশন (AHA) অনুযায়ী ১২০-১২৯/<৮০ mmHg হলো Elevated ধাপ, ১৩০-১৩৯/৮০-৮৯ mmHg হলো স্টেজ-১ হাইপারটেনশন এবং ১৪০/৯০ mmHg বা বেশি হলে স্টেজ-২ উচ্চ রক্তচাপ হিসেবে গণ্য হয়।",
      "অন্যদিকে রক্তচাপ ৯০/৬০ mmHg-এর নিচে নেমে গেলে এবং সাথে মাথা ঘোরা, চোখে ঝাপসা দেখা, বমি ভাব বা দাঁড়ালে শরীর দুর্বল লাগলে তাকে লো প্রেশার বা হাইপোটেনশন বলা হয়। তবে কোনো উপসর্গ ছাড়াই অনেক সুস্থ তরুণ-তরুণী বা ক্রীড়াবিদের বিশ্রামকালীন প্রেশার ১০০/৬৫ mmHg বা ৯৫/৬০ mmHg থাকতে পারে, যা রোগ নয়। সঠিক রিডিং পেতে প্রেশার মাপার ৩০ মিনিট আগে চা-কফি ও ধূমপান বন্ধ রেখে ৫ মিনিট শান্ত হয়ে পিঠ ঠেকিয়ে বসে রক্তচাপ মাপা উচিত।",
      "উচ্চ রক্তচাপকে 'নীরব ঘাতক' বলা হয় কারণ বেশিরভাগ সময় ১৮০/১২০ mmHg না ছোঁয়া পর্যন্ত কোনো ব্যথা বা লক্ষণ প্রকাশ পায় না। দীর্ঘমেয়াদে অনিয়ন্ত্রিত প্রেশার স্ট্রোক, হার্ট অ্যাটাক ও কিডনি বিকল হওয়ার ঝুঁকি বহুগুণ বাড়ায়। ফেনী সদরের রোগীরা হেলথ ক্লাবের পার্টনার ডায়াগনস্টিক সেন্টারগুলোতে ইসিজি, লিপিড প্রোফাইল ও সিরাম ক্রিয়েটিনিন পরীক্ষায় ১০-৩০% মেম্বার ছাড় সুবিধা নিয়ে নিয়মিত রুটিন চেকআপ করাতে পারেন।",
    ],
    introParagraphsEn: [
      "Normal resting blood pressure for healthy adults is strictly below 120/80 mmHg, with ideal measurements falling between 90/60 and 119/79 mmHg. Under AHA/ACC clinical standards, 120-129/<80 mmHg represents elevated BP, 130-139/80-89 mmHg defines Stage-1 Hypertension, and readings of 140/90 mmHg or above mark Stage-2 Hypertension.",
      "Low blood pressure (hypotension) is clinically flagged below 90/60 mmHg—especially when accompanied by dizziness, lightheadedness, blurred vision, cold sweats, or fainting. Always sit quietly for 5 minutes with back support and arm resting at heart level before taking a cuff measurement.",
      "Because uncontrolled hypertension rarely causes early warning signs until dangerous organ damage or a hypertensive crisis (>180/120 mmHg) occurs, physicians recommend baseline screening including 12-Lead ECG, Lipid Profile, Fasting Glucose, and Serum Creatinine. Health Club members receive 10-30% discounts on these tests strictly at verified contracted partner labs in Feni Sadar.",
    ],
    diagnosticTestPricingBn: {
      titleBn: "রক্তচাপ ও হৃদরোগ ঝুঁকি মূল্যায়নের প্রয়োজনীয় পরীক্ষা ও ফেনী সদর রেট",
      subtitleBn: "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক ল্যাবে মেম্বারদের জন্য ১০-৩০% ছাড় প্রযোজ্য",
      tests: [
        {
          testNameBn: "১২-লিড ডিজিটাল ইসিজি (12-Lead ECG)",
          regularPriceRangeBn: "৳৩৫০ - ৳৫০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "১৫ মিনিট",
        },
        {
          testNameBn: "লিপিড প্রোফাইল (Cholesterol / TG / HDL / LDL)",
          regularPriceRangeBn: "৳৯০০ - ৳১,৪০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৪-৬ ঘণ্টা",
        },
        {
          testNameBn: "সিরাম ক্রিয়েটিনিন ও ইলেক্ট্রোলাইটস",
          regularPriceRangeBn: "৳১,১০০ - ৳১,৭০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৩-৫ ঘণ্টা",
        },
        {
          testNameBn: "২ডি কালার ডপলার ইকোকার্ডিওগ্রাফি (2D Echo)",
          regularPriceRangeBn: "৳১,৮০০ - ৳২,৮০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৩০-৪৫ মিনিট",
        },
      ],
    },
    selectionGuideBn: {
      titleBn: "বয়স ও শারীরিক অবস্থা ভেদে স্বাভাবিক রক্তচাপের চার্ট",
      steps: [
        "স্বাভাবিক (Normal): উপরের প্রেশার < ১২০ mmHg এবং নিচের প্রেশার < ৮০ mmHg।",
        "এলিভেটেড / বর্ডারলাইন: উপরের প্রেশার ১২০-১২৯ mmHg এবং নিচের < ৮০ mmHg (লবণ কমানো ও ব্যায়াম জরুরি)।",
        "স্টেজ-১ হাইপারটেনশন: ১৩০-১৩৯ / ৮০-৮৯ mmHg। চিকিৎসকের পরামর্শে জীবনযাত্রার পরিবর্তন ও ঝুঁকি অনুযায়ী ওষুধ।",
        "স্টেজ-২ হাইপারটেনশন: >= ১৪০ / ৯০ mmHg। নিয়মিত ওষুধ, হোম বিপি মনিটরিং এবং কার্ডিওলজি বা মেডিসিন ফলোআপ বাধ্যতামূলক।",
        "হাইপারটেনসিভ ক্রাইসিস (> ১৮০/১২০ mmHg): সাথে বুকে ব্যথা, তীব্র মাথাব্যথা, কথা জড়ানো বা শ্বাসকষ্ট হলে অবিলম্বে জরুরি হাসপাতালে যান।",
      ],
    },
    selectionGuideEn: {
      titleBn: "Blood Pressure Classification & Action Guide",
      steps: [
        "Normal: Systolic < 120 mmHg and Diastolic < 80 mmHg — maintain healthy weight, low sodium intake, and annual screening.",
        "Elevated (120-129 / < 80 mmHg): Adopt the DASH diet, limit daily salt under 5g, and walk 30 minutes daily.",
        "Stage 1 Hypertension (130-139 / 80-89 mmHg): Consult an Internal Medicine or Cardiology specialist for cardiovascular risk assessment.",
        "Stage 2 Hypertension (>= 140 / 90 mmHg): Typically requires antihypertensive medication alongside home morning/evening BP logging.",
        "Hypertensive Crisis (> 180 / 120 mmHg) or symptomatic Hypotension (< 90 / 60 mmHg with fainting): Seek immediate emergency hospital care.",
      ],
    },
    bookingGuideBn: {
      titleBn: "সঠিক নিয়মে প্রেশার মাপার ও চিকিৎসক দেখানোর ধাপ",
      steps: [
        "প্রেশার মাপার ৩০ মিনিট আগে চা-কফি, জর্দা-তামাক ও ভারী ব্যায়াম এড়িয়ে চলুন এবং মূত্রথলি খালি করে ৫ মিনিট শান্ত হয়ে বসুন।",
        "পরপর ৭ দিন সকাল ও রাতে ২ বার রিডিং ডায়েরিতে বা মোবাইলে নোট করে রাখুন।",
        "হাই বা লো প্রেশার স্থায়ী হলে ফেনী সদরের মেডিসিন বা কার্ডিওলজি বিশেষজ্ঞের কাছে টেস্ট রিপোর্টসহ দেখান।",
      ],
    },
    bookingGuideEn: {
      titleBn: "How to Measure Blood Pressure Accurately & Prepare for a Doctor Visit",
      steps: [
        "Rest quietly for 5 minutes with feet flat on the floor and arm supported on a table at heart level.",
        "Avoid caffeine, smoking, or brisk walking for 30 minutes prior to cuff inflation.",
        "Log morning and evening readings for 7 days and consult a verified Cardiologist or Medicine Specialist in Feni.",
      ],
    },
    faqs: [
      {
        questionBn: "রক্তচাপ কত হলে স্বাভাবিক (Blood pressure koto hole normal)?",
        answerBn:
          "প্রাপ্তবয়স্ক মানুষের স্বাভাবিক রক্তচাপ ১২০/৮০ mmHg-এর নিচে (আদর্শ ১১০/৭০ থেকে ১১৯/৭৯ mmHg)। বয়স বাড়ার সাথে ধমনির স্থিতিস্থাপকতা কিছুটা কমলেও ৯০/৬০ থেকে ১২০/৮০-এর ভেতর থাকা সবচেয়ে নিরাপদ।",
        questionEn: "What is the normal blood pressure range for adults?",
        answerEn:
          "Normal adult blood pressure is under 120/80 mmHg, typically between 90/60 and 119/79 mmHg when measured calmly after 5 minutes of seated rest.",
      },
      {
        questionBn: "বয়স ৫০ বা ৬০ হলে নরমাল প্রেশার কত থাকা উচিত?",
        answerBn:
          "বয়স ৫০ বা ৬০ পার হলেও আদর্শ রক্তচাপ ১২০/৮০ থেকে ১৩০/৮০ mmHg-এর নিচে রাখা সর্বোত্তম। তবে প্রবীণদের (৬৫+ বছর) ক্ষেত্রে চিকিৎসকরা মাথা ঘোরা এড়াতে অনেক সময় ১৩০-১৩৯/৮০ mmHg লক্ষ্যমাত্রা নির্ধারণ করেন।",
        questionEn: "What is a healthy blood pressure target for adults over 50 or 60?",
        answerEn:
          "While <120/80 mmHg remains optimal, physicians frequently target below 130/80 mmHg for older adults with hypertension while avoiding excessive drops below 110 systolic that cause dizziness.",
      },
      {
        questionBn: "লো প্রেশার (Hypotension) কত হলে বিপজ্জনক ও কী খাবেন?",
        answerBn:
          "রক্তচাপ ৯০/৬০ mmHg-এর নিচে নেমে গেলে এবং সাথে মাথা ঘোরা, ঝাপসা দেখা বা বমি ভাব হলে খাবার স্যালাইন (ORS), ডাবের পানি ও প্রচুর তরল পান করে পা উঁচু করে শুয়ে পড়ুন; উন্নতি না হলে দ্রুত হাসপাতালে যান।",
        questionEn: "When is low blood pressure dangerous and what gives quick relief?",
        answerEn:
          "Readings below 90/60 mmHg accompanied by dizziness, cold skin, or near-fainting require oral hydration such as ORS, lying down with legs elevated, and prompt medical evaluation.",
      },
      {
        questionBn: "গর্ভাবস্থায় রক্তচাপ কত হলে সতর্ক হতে হবে?",
        answerBn:
          "গর্ভবতী মায়েদের রক্তচাপ ১৪০/৯০ mmHg বা তার বেশি হলে প্রি-এক্লাম্পশিয়ার ঝুঁকি তৈরি হয়; সাথে মাথাব্যথা, চোখে ঝাপসা দেখা বা পা ফোলা থাকলে অবিলম্বে গাইনি বিশেষজ্ঞের শরণাপন্ন হওয়া জরুরি।",
        questionEn: "What blood pressure reading is a warning sign during pregnancy?",
        answerEn:
          "Blood pressure of 140/90 mmHg or higher during pregnancy can signal gestational hypertension or preeclampsia, requiring immediate obstetric and urine protein evaluation.",
      },
    ],
    relatedSlugs: [
      "feni-hypertension-high-blood-pressure-control-guide",
      "high-blood-pressure-dash-diet-chart-bangla-guide",
      "best-cardiologists-in-feni",
      "why-blood-test-is-done-types-preparation-guide-bangla",
    ],
    metaKeywords: [
      "blood pressure koto hole normal",
      "রক্তচাপ কত হলে স্বাভাবিক",
      "normal blood pressure chart bangla",
      "low pressure koto",
      "high blood pressure chart",
      "নরমাল বিপি কত",
    ],
    tags: ["রক্তচাপ", "ব্লাড প্রেশার", "কার্ডিওলজি", "হাইপারটেনশন", "লো প্রেশার"],
  },

  {
    slug: "diabetes-early-symptoms-warning-signs-guide-bangla",
    titleBn:
      "ডায়াবেটিসের লক্ষণ কী কী? (প্রাথমিক উপসর্গ, ব্লাড সুগার ও HbA1c পরীক্ষা এবং প্রতিরোধ গাইড ২০২৬)",
    titleEn:
      "Early Symptoms of Diabetes: Warning Signs, FBS/HbA1c Diagnosis & Prevention Guide 2026",
    excerptBn:
      "অতিরিক্ত পিপাসা, ঘন ঘন প্রস্রাব, হঠাৎ ওজন হ্রাস ও ক্ষত না শুকানো ডায়াবেটিসের মূল লক্ষণ। FBS, HbA1c চার্ট, ফেনীতে ডায়াবেটিস টেস্ট ও বিশেষজ্ঞ গাইড।",
    excerptEn:
      "Excessive thirst, frequent urination, unexplained weight loss, fatigue & slow-healing wounds are classic diabetes symptoms. Learn FBS/HbA1c diagnostic cutoffs and Feni test options.",
    category: "health-guides",
    categoryNameBn: "ডায়াবেটিস ও এন্ডোক্রাইনোলজি গাইড",
    categoryNameEn: "Diabetes & Endocrine Health Guides",
    publishedDate: TODAY_ISO,
    modifiedDate: TODAY_ISO,
    readTimeBn: "৮ মিনিট",
    readTimeEn: "8 min read",
    coverImage: "/images/blog/hba1c-diabetes-test-cost-bangladesh-guide.webp",
    coverImageAlt: "ডায়াবেটিসের লক্ষণ ও ব্লাড সুগার HbA1c পরীক্ষা গাইড ২০২৬ - হেলথ ক্লাব ফেনী",
    author: EDITORIAL_AUTHOR,
    hospitalCount: 0,
    facilityCount: 0,
    facilityLabelBn: "হেলথ ক্লাব গাইড",
    facilityLabelEn: "Clinical Guide",
    keyHighlightsBn: [
      "ক্লাসিক ৩টি লক্ষণ (3 Ps): অতিরিক্ত পিপাসা (Polydipsia), ঘন ঘন প্রস্রাব (Polyuria) ও অস্বাভাবিক ক্ষুধা (Polyphagia)।",
      "লুকানো প্রাথমিক সংকেত: ঘাড়/বগলের ত্বকে কালচে দাগ (Acanthosis nigricans), কাটাছেঁড়া দেরিতে শুকানো, পা ঝিনঝিন করা।",
      "নির্ণায়ক পরীক্ষা: খালি পেটে সুগার (FBS) >= ৭.০ mmol/L অথবা তিন মাসের গড় HbA1c >= ৬.৫%।",
      "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ল্যাবসমূহে FBS ও HbA1c টেস্টে হেলথ ক্লাব মেম্বারদের ১০-৩০% ছাড়।",
    ],
    geoAnswerCapsule: {
      directAnswerBn:
        "ডায়াবেটিসের প্রধান প্রাথমিক লক্ষণগুলোর মধ্যে রয়েছে অস্বাভাবিক তৃষ্ণা, বিশেষ করে রাতে ঘন ঘন প্রস্রাব, পর্যাপ্ত খাওয়া সত্ত্বেও হঠাৎ ওজন কমে যাওয়া, সারাক্ষণ ক্লান্তি, চোখ ঝাপসা লাগা, হাত-পা ঝিনঝিন করা এবং ছোট কাটাছেঁড়া শুকাতে দীর্ঘ সময় লাগা। খালি পেটে ব্লাড সুগার (FBS) ৭.০ mmol/L (১২৬ mg/dL) বা HbA1c ৬.৫% ছাড়ালে ডায়াবেটিস নিশ্চিত হয়।",
      directAnswerEn:
        "Classic early warning signs of diabetes include excessive thirst (polydipsia), frequent urination especially at night (nocturia), unexplained weight loss, persistent fatigue, blurred vision, tingling feet, and slow-healing cuts or recurrent fungal infections. Diagnosis is confirmed when Fasting Glucose is >=7.0 mmol/L or HbA1c reaches >=6.5%.",
      quickTakeawaysBn: [
        "ডায়াবেটিস ডায়াগনোসিস মান: FBS >= ৭.০ mmol/L, 2HABF >= ১১.১ mmol/L বা HbA1c >= ৬.৫%।",
        "প্রি-ডায়াবেটিস সতর্কতা: HbA1c ৫.৭%–৬.৪% বা FBS ৫.৬–৬.৯ mmol/L (ডায়েট ও হাঁটাহাঁটিতে প্রতিরোধযোগ্য)।",
        "বিপজ্জনক উপসর্গ: শ্বাসকষ্ট, ফলের মতো শ্বাসের গন্ধ ও বমি হলে দ্রুত DKA পরীক্ষা প্রয়োজন।",
      ],
      referenceFees: [
        {
          serviceNameBn: "Fasting Blood Sugar (FBS)",
          regularPriceRangeBn: "৳১৫০ - ৳২৫০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "HbA1c (3-Month Average)",
          regularPriceRangeBn: "৳৭০০ - ৳১,১০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "OGTT (2HABF Glucose)",
          regularPriceRangeBn: "৳১৫০ - ৳২৫০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
      ],
      verifiedNoteBn:
        "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব কার্ডধারীরা ডায়াবেটিস পরীক্ষায় ১০-৩০% ছাড় পান।",
    },
    introParagraphsBn: [
      "ডায়াবেটিস মেলিটাস এমন একটি মেটাবলিক রোগ যেখানে শরীর পর্যাপ্ত ইনসুলিন তৈরি করতে পারে না অথবা কোষগুলো ইনসুলিন সঠিকভাবে ব্যবহার করতে ব্যর্থ হয় (ইনসুলিন রেজিস্ট্যান্স)। এর ফলে রক্তে গ্লুকোজের মাত্রা বেড়ে গিয়ে প্রাথমিক অবস্থায় ঘন ঘন প্রস্রাব, গলা শুকিয়ে অতিরিক্ত তৃষ্ণা, হঠাৎ ওজন হ্রাস, প্রবল ক্লান্তি এবং খাবারের পরও দুর্বলতা দেখা দেয়।",
      "টাইপ-২ ডায়াবেটিস অনেক সময় বছর পর বছর প্রায় কোনো বড় উপসর্গ ছাড়াই শরীরে বাসা বাঁধে। ত্বকের ভাঁজে (ঘাড় বা বগল) কালো ও মখমলের মতো দাগ (Acanthosis Nigricans), বারবার চর্মরোগ বা ফাঙ্গাল ইনফেকশন, নারীদের ঘন ঘন ইউরিন ইনফেকশন ও সাদা স্রাব, হাত-পায়ের তালু জ্বালাপোড়া এবং ক্ষত দ্রুত না শুকানো হলো প্রথম দিকের নীরব সতর্কবার্তা।",
      "সন্দেহ হলেই দ্রুত খালি পেটে রক্তের সুগার (FBS), নাস্তার ২ ঘণ্টা পর (2HABF) এবং ৩ মাসের গড় ব্লাড সুগার (HbA1c) পরীক্ষা করানো উচিত। প্রি-ডায়াবেটিস ধাপে (HbA1c ৫.৭-৬.৪%) ধরা পড়লে শুধু নিয়ন্ত্রিত সুষম খাদ্য ও দৈনিক ৩০-৪৫ মিনিট দ্রুত হাঁটার মাধ্যমে ওষুধ ছাড়াই ডায়াবেটিস প্রতিরোধ করা সম্ভব। ফেনী সদরের পার্টনার ল্যাবে এই পরীক্ষাগুলোতে হেলথ ক্লাব মেম্বাররা ১০-৩০% ছাড় পান।",
    ],
    introParagraphsEn: [
      "Diabetes mellitus develops when the pancreas fails to produce enough insulin or body cells resist insulin action, leaving excess glucose circulating in the bloodstream. Earliest hallmark signs include polyuria (frequent urination, especially waking up at night), polydipsia (unquenchable thirst), unexplained weight loss, and marked daytime fatigue.",
      "Subtle warning clues in South Asian adults often appear years before diagnosis: velvety dark skin patches around the neck or underarms (acanthosis nigricans), recurrent yeast or skin infections, blurred vision due to lens swelling, tingling sensations in the feet, and minor wounds healing unusually slowly.",
      "Screening takes only one blood draw: Fasting Blood Sugar (FBS), 2-Hour Postprandial Glucose (2HABF), and HbA1c. Catching prediabetes early (FBS 5.6-6.9 mmol/L or HbA1c 5.7-6.4%) allows reversal through weight loss and structured nutrition. Health Club members enjoy 10-30% savings on diagnostic testing strictly at contracted partner facilities in Feni Sadar.",
    ],
    diagnosticTestPricingBn: {
      titleBn: "ডায়াবেটিস নির্ণয় ও ফলোআপ টেস্টের ফেনী সদর রেট",
      subtitleBn: "চুক্তিবদ্ধ ফেনী সদর পার্টনার ল্যাবে হেলথ ক্লাব মেম্বারদের ১০-৩০% ছাড়",
      tests: [
        {
          testNameBn: "ফাস্টিং ও ২ ঘণ্টা পরের সুগার (FBS & 2HABF)",
          regularPriceRangeBn: "৳৩০০ - ৳৫০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "১-২ ঘণ্টা",
        },
        {
          testNameBn: "এইচবিএ১সি ৩ মাসের গড় সুগার (HbA1c HPLC)",
          regularPriceRangeBn: "৳৭০০ - ৳১,১০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "২-৪ ঘণ্টা",
        },
        {
          testNameBn: "কিডনি ফাংশন ও প্রোটিন স্ক্রিনিং (Creatinine + Urine ACR)",
          regularPriceRangeBn: "৳৯০০ - ৳১,৫০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৪-৬ ঘণ্টা",
        },
      ],
    },
    selectionGuideBn: {
      titleBn: "ডায়াবেটিস পরীক্ষার মানদণ্ড: স্বাভাবিক বনাম ডায়াবেটিক চার্ট",
      steps: [
        "স্বাভাবিক (Normal): FBS < ৫.৬ mmol/L, 2HABF < ৭.৮ mmol/L এবং HbA1c < ৫.৭%।",
        "প্রি-ডায়াবেটিস (ঝুঁকিপূর্ণ ধাপ): FBS ৫.৬–৬.৯ mmol/L, 2HABF ৭.৮–১১.০ mmol/L বা HbA1c ৫.৭%–৬.৪%।",
        "ডায়াবেটিস নিশ্চিতকরণ: FBS >= ৭.০ mmol/L, 2HABF >= ১১.১ mmol/L অথবা HbA1c >= ৬.৫%।",
        "চিকিৎসার নিরাপদ লক্ষ্যমাত্রা: অধিকাংশ ডায়াবেটিস রোগীর ক্ষেত্রে HbA1c ৭.০%-এর নিচে রাখা কিডনি ও চোখ সুরক্ষায় সহায়ক।",
      ],
    },
    selectionGuideEn: {
      titleBn: "Diagnostic Blood Sugar & HbA1c Thresholds",
      steps: [
        "Normal: FBS < 5.6 mmol/L (< 100 mg/dL), 2-Hour < 7.8 mmol/L (< 140 mg/dL), HbA1c < 5.7%.",
        "Prediabetes: FBS 5.6-6.9 mmol/L, 2-Hour 7.8-11.0 mmol/L, or HbA1c 5.7%-6.4% — ideal window for lifestyle reversal.",
        "Diabetes: FBS >= 7.0 mmol/L, 2-Hour >= 11.1 mmol/L, or HbA1c >= 6.5% verified with repeat lab testing.",
        "Ongoing Control Target: Keep HbA1c below 7.0% unless individualized otherwise by an endocrinologist.",
      ],
    },
    bookingGuideBn: {
      titleBn: "প্রাথমিক লক্ষণ দেখা দিলে করণীয়",
      steps: [
        "লক্ষণ থাকলে ৮-১২ ঘণ্টা খালি পেটে সকালের FBS এবং ভরা পেটে 2HABF + HbA1c পরীক্ষা করান।",
        "রিপোর্ট নিয়ে ফেনী সদরের ডায়াবেটিস ও হরমোন বিশেষজ্ঞের পরামর্শ নিন এবং নিজে থেকে কারো দেখাদেখি ওষুধ শুরু করবেন না।",
        "প্রতি ৩-৬ মাস পরপর HbA1c এবং বছরে একবার চোখ, কিডনি (Creatinine) ও লিপিড প্রোফাইল পরীক্ষা করুন।",
      ],
    },
    bookingGuideEn: {
      titleBn: "Recommended Next Steps for Screening & Care",
      steps: [
        "Schedule an 8-12 hour overnight fast for morning FBS alongside non-fasting HbA1c testing.",
        "Bring results to a Diabetes or Internal Medicine specialist in Feni Sadar for structured diet and medication guidance.",
        "Repeat HbA1c every 3-6 months and complete annual kidney, retinal, and foot screenings.",
      ],
    },
    faqs: [
      {
        questionBn: "পুরুষ ও নারীদের ডায়াবেটিসের প্রাথমিক লক্ষণগুলোর মধ্যে কোনো পার্থক্য আছে কি?",
        answerBn:
          "মূল লক্ষণ (তৃষ্ণা, ঘন প্রস্রাব, ক্লান্তি) এক হলেও নারীদের ক্ষেত্রে ঘন ঘন ছত্রাক সংক্রমণ (Yeast infection), প্রস্রাবের জ্বালাপোড়া ও পিসিওএস জটিলতা এবং পুরুষদের ক্ষেত্রে পেশি ক্ষয় ও ইরেকটাইল ডিসফাংশন তুলনামূলক বেশি দেখা যায়।",
        questionEn: "Do early diabetes symptoms differ between men and women?",
        answerEn:
          "Core symptoms like thirst and fatigue overlap, though women more frequently develop recurrent vaginal yeast infections and UTIs while men may notice muscle weakness or erectile dysfunction early.",
      },
      {
        questionBn: "খালি পেটে সুগার নরমাল থাকলে কি ডায়াবেটিস থাকতে পারে?",
        answerBn:
          "হ্যাঁ; অনেক রোগীর খালি পেটে সুগার (FBS) স্বাভাবিক থাকলেও খাবার ২ ঘণ্টা পরের সুগার (2HABF) এবং HbA1c বেশি পাওয়া যায়। তাই সঠিক নির্ণয়ের জন্য তিনটি প্যারামিটারই গুরুত্বপূর্ণ।",
        questionEn: "Can someone have diabetes even with a normal Fasting Blood Sugar?",
        answerEn:
          "Yes; early impaired glucose tolerance can spike 2-hour post-meal glucose and raise HbA1c even before fasting levels become abnormal.",
      },
      {
        questionBn: "কত বয়স থেকে নিয়মিত ডায়াবেটিস পরীক্ষা করা উচিত?",
        answerBn:
          "দক্ষিণ এশীয় জনগোষ্ঠীতে অতিরিক্ত ওজন, ভুঁড়ি বা পরিবারে ডায়াবেটিস থাকলে ২৫-৩০ বছর বয়স থেকেই, এবং কোনো ঝুঁকি না থাকলে অন্তত ৩৫ বছর বয়স থেকে বছরে একবার স্ক্রিনিং করা উচিত।",
        questionEn: "At what age should adults start routine diabetes screening?",
        answerEn:
          "South Asian guidelines recommend screening from age 35 or earlier (age 25-30) if overweight, sedentary, or having a family history of diabetes.",
      },
    ],
    relatedSlugs: [
      "feni-hba1c-diabetes-test-guide",
      "diabetes-diet-chart-bangladesh-guide",
      "best-diabetes-doctors-in-feni",
      "blood-pressure-normal-range-high-low-guide-bangla",
    ],
    metaKeywords: [
      "ডায়াবেটিসের লক্ষণ",
      "diabetes er lokkhon bangla",
      "early symptoms of diabetes",
      "diabetes blood sugar normal range",
      "ফেনী ডায়াবেটিস পরীক্ষা",
    ],
    tags: ["ডায়াবেটিস", "HbA1c", "ব্লাড সুগার", "লক্ষণ", "প্রি-ডায়াবেটিস"],
  },

  {
    slug: "why-blood-test-is-done-types-preparation-guide-bangla",
    titleBn:
      "রক্ত পরীক্ষা কেন করা হয়? (CBC, ডায়াবেটিস, লিভার, কিডনি ও থাইরয়েড টেস্টের সহজ গাইড ২০২৬)",
    titleEn:
      "Why Blood Tests Are Done: Common Lab Panels, Fasting Rules & Feni Test Guide 2026",
    excerptBn:
      "রোগ নির্ণয়, স্বাস্থ্য স্ক্রিনিং ও ওষুধের নিরাপত্তা বুঝতে রক্ত পরীক্ষা করা হয়। CBC, FBS, LFT, ক্রিয়েটিনিন, লিপিড ও TSH টেস্টের প্রস্তুতি ও ফেনী সদর রেট জানুন।",
    excerptEn:
      "Understand why doctors order CBC, FBS/HbA1c, LFT, Serum Creatinine, Lipid Profile & TSH blood tests, fasting rules, and verified Feni Sadar diagnostic rates with 10-30% member discounts.",
    category: "diagnostic-guides",
    categoryNameBn: "ডায়াগনস্টিক ও রক্ত পরীক্ষা গাইড",
    categoryNameEn: "Diagnostic & Lab Testing Guides",
    publishedDate: TODAY_ISO,
    modifiedDate: TODAY_ISO,
    readTimeBn: "৮ মিনিট",
    readTimeEn: "8 min read",
    coverImage: "/images/blog/complete-blood-count-cbc-report-parameters-guide.webp",
    coverImageAlt: "রক্ত পরীক্ষা কেন করা হয় ও বিভিন্ন রক্ত টেস্ট গাইড ২০২৬ - হেলথ ক্লাব ফেনী",
    author: EDITORIAL_AUTHOR,
    hospitalCount: 0,
    facilityCount: 0,
    facilityLabelBn: "ল্যাব টেস্ট গাইড",
    facilityLabelEn: "Lab Guide",
    keyHighlightsBn: [
      "রক্ত পরীক্ষার প্রধান ৪টি উদ্দেশ্য: সঠিক রোগ নির্ণয়, গোপন স্বাস্থ্য ঝুঁকি স্ক্রিনিং, অঙ্গের কর্মক্ষমতা যাচাই এবং ওষুধের ডোজ সমন্বয়।",
      "সবচেয়ে প্রচলিত ৬টি রুটিন প্যানেল: CBC (রক্তশূন্যতা/জ্বর), FBS/HbA1c (সুগার), LFT (লিভার), Creatinine (কিডনি), Lipid (কোলেস্টেরল) ও TSH (থাইরয়েড)।",
      "ফাস্টিংয়ের নিয়ম: FBS ও Lipid Profile-এ ৮-১২ ঘণ্টা খালি পেট লাগে; CBC, HbA1c, TSH ও Creatinine-এ খালি পেটের দরকার নেই।",
      "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক সেন্টারে হেলথ ক্লাব মেম্বারদের ১০-৩০% মেম্বার ছাড়।",
    ],
    geoAnswerCapsule: {
      directAnswerBn:
        "রক্ত পরীক্ষা (Blood Test) মূলত চারটি কারণে করা হয়: (১) জ্বর, সংক্রমণ বা রক্তশূন্যতার সুনির্দিষ্ট কারণ নির্ণয়, (২) উপসর্গ দেখা দেওয়ার আগেই ডায়াবেটিস, উচ্চ কোলেস্টেরল ও থাইরয়েড স্ক্রিনিং, (৩) লিভার ও কিডনির কার্যকারিতা পর্যবেক্ষণ এবং (৪) চলমান ওষুধ শরীরের ক্ষতি করছে কি না তা নিরাপদভাবে যাচাই করা।",
      directAnswerEn:
        "Blood tests are performed for four core clinical reasons: diagnosing infections or anemia (CBC, Widal, Dengue NS1), screening hidden chronic diseases early (FBS, HbA1c, Lipid Profile, TSH), evaluating vital organ function (Liver LFT, Kidney Creatinine/eGFR), and monitoring ongoing medication safety.",
      quickTakeawaysBn: [
        "রুটিন বার্ষিক হেলথ চেকআপে CBC, FBS/HbA1c, Lipid Profile, Serum Creatinine ও TSH মূল ভূমিকা রাখে।",
        "সঠিক প্রস্তুতি ছাড়া রক্ত দিলে রিপোর্টে বিভ্রান্তি আসতে পারে—যেমন চর্বিজাতীয় খাবারের পর Triglyceride বেড়ে যাওয়া।",
        "ফেনী সদরের পার্টনার ল্যাবে হেলথ ক্লাব কার্ডধারীরা ১০-৩০% মেম্বার ছাড়ে সকল রক্ত পরীক্ষা করাতে পারেন।",
      ],
      referenceFees: [
        {
          serviceNameBn: "CBC Blood Test with ESR",
          regularPriceRangeBn: "৳৪০০ - ৳৬০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "Liver Function Test (LFT / SGPT)",
          regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "Serum Creatinine & eGFR",
          regularPriceRangeBn: "৳৪০০ - ৳৬০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
        {
          serviceNameBn: "TSH Hormone Quantitative",
          regularPriceRangeBn: "৳৫০০ - ৳৮০০",
          discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
        },
      ],
      verifiedNoteBn:
        "ফেনী সদরের চুক্তিবদ্ধ পার্টনার ল্যাবে সকল প্রমিত প্যাথলজি টেস্টে হেলথ ক্লাব মেম্বারদের জন্য ১০-৩০% ছাড় প্রযোজ্য।",
    },
    introParagraphsBn: [
      "রক্ত পরীক্ষা কেন করা হয়—এই প্রশ্নের সহজ উত্তর হলো মানবদেহের ভেতরের প্রায় প্রতিটি অঙ্গ ও বিপাকীয় প্রক্রিয়ার প্রতিচ্ছবি রক্তে ধরা পড়ে। জ্বর হলে তা ভাইরাস, ডেঙ্গু, টাইফয়েড না কি ব্যাকটেরিয়াল ইনফেকশন তা বোঝা, শরীর দুর্বল লাগলে আয়রন বা হিমোগ্লোবিন ঘাটতি আছে কি না জানা এবং উপসর্গহীন অবস্থায় ডায়াবেটিস বা কোলেস্টেরল শনাক্ত করার প্রথম ধাপই হলো রক্ত পরীক্ষা।",
      "শুধুমাত্র রোগ ধরতেই নয়, বরং ওষুধের নিরাপত্তা নিশ্চিত করতেও নিয়মিত রক্ত পরীক্ষা অপরিহার্য। যেমন—দীর্ঘদিন ব্যথানাশক বা ব্লাড প্রেশারের ওষুধ খেলে কিডনির ক্রিয়েটিনিন ও ইলেক্ট্রোলাইটস ঠিক আছে কি না দেখা হয়, আবার থাইরয়েড বা রক্ত পাতলা করার ওয়ারফারিন ওষুধের ডোজ কমাতে-বাড়াতে যথাক্রমে TSH ও PT/INR পরীক্ষা করা হয়।",
      "অনেকের ধারণা সব রক্ত পরীক্ষাই খালি পেটে করতে হয়, যা সঠিক নয়। কেবল ফাস্টিং ব্লাড সুগার (FBS) এবং লিপিড প্রোফাইলের জন্য ৮-১২ ঘণ্টা খালি পেট (শুধু সাদা পানি খাওয়া যাবে) আবশ্যক; কিন্তু CBC, HbA1c, TSH, Creatinine, Widal বা ডেঙ্গু NS1 দিনের যেকোনো সময় করা যায়। ফেনী সদরের রোগীরা হেলথ ক্লাবের পার্টনার ডায়াগনস্টিক সেন্টারে ১০-৩০% মেম্বার ছাড়ে নির্ভুল অটোমেটেড ল্যাব পরীক্ষা করাতে পারেন।",
    ],
    introParagraphsEn: [
      "Doctors order blood tests because circulating blood reflects nearly every organ system and metabolic pathway in the body. A single venous sample allows physicians to distinguish viral vs bacterial infections (CBC, Blood Culture), measure oxygen-carrying hemoglobin, check kidney and liver enzymes, and uncover silent conditions such as diabetes or hypothyroidism.",
      "Beyond diagnosis, periodic blood panels verify treatment effectiveness and medication safety. Examples include monitoring HbA1c for diabetes control, checking SGPT/ALT before or during statin or tuberculosis therapy, tracking PT/INR on warfarin, and verifying kidney creatinine before adding blood pressure agents.",
      "Not every blood test requires fasting: while FBS and Lipid Profile require 8-12 hours overnight fasting (plain water allowed), CBC, HbA1c, TSH, Serum Creatinine, Uric Acid, and Dengue NS1 can be sampled any time of day. Health Club members receive 10-30% discounts strictly at verified partner labs in Feni Sadar.",
    ],
    diagnosticTestPricingBn: {
      titleBn: "প্রধান রক্ত পরীক্ষাসমূহ ও ফেনী সদর রেট চার্ট",
      subtitleBn: "হেলথ ক্লাব মেম্বারদের জন্য ফেনী সদরের চুক্তিবদ্ধ পার্টনার ল্যাবে ১০-৩০% ছাড়",
      tests: [
        {
          testNameBn: "সিবিসি উইথ ইএসআর (CBC with ESR)",
          regularPriceRangeBn: "৳৪০০ - ৳৬০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "১-২ ঘণ্টা",
        },
        {
          testNameBn: "ফাস্টিং ব্লাড সুগার (FBS)",
          regularPriceRangeBn: "৳১৫০ - ৳২৫০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "১-২ ঘণ্টা",
        },
        {
          testNameBn: "লিভার ফাংশন টেস্ট (LFT / SGPT / Bilirubin)",
          regularPriceRangeBn: "৳৮০০ - ৳১,২০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৩-৫ ঘণ্টা",
        },
        {
          testNameBn: "সিরাম ক্রিয়েটিনিন (Kidney Creatinine)",
          regularPriceRangeBn: "৳৪০০ - ৳৬০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "২-৪ ঘণ্টা",
        },
        {
          testNameBn: "লিপিড প্রোফাইল (Cholesterol Panel)",
          regularPriceRangeBn: "৳৯০০ - ৳১,৪০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৪-৬ ঘণ্টা",
        },
        {
          testNameBn: "টিএসএইচ (TSH Thyroid Screening)",
          regularPriceRangeBn: "৳৫০০ - ৳৮০০",
          memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
          turnaroundTimeBn: "৩-৫ ঘণ্টা",
        },
      ],
    },
    selectionGuideBn: {
      titleBn: "কোন রক্ত পরীক্ষা কখন এবং কীভাবে করবেন?",
      steps: [
        "জ্বর, দুর্বলতা ও রক্তশূন্যতায়: CBC with ESR (৩+ দিন জ্বরে Dengue NS1 এবং ৫-৭+ দিনে Widal/Blood Culture)।",
        "ডায়াবেটিস ও প্রি-ডায়াবেটিস স্ক্রিনিংয়ে: ৮-১২ ঘণ্টা খালি পেটে FBS এবং নন-ফাস্টিং HbA1c।",
        "জন্ডিস, ফ্যাটি লিভার বা পেটব্যথায়: Liver Function Test (SGPT, SGOT, Bilirubin, ALP) ও HBsAg।",
        "উচ্চ রক্তচাপ, পা ফোলা বা দীর্ঘমেয়াদী ওষুধে: Serum Creatinine, eGFR এবং Electrolytes।",
        "ওজন পরিবর্তন, চুল পড়া ও ক্লান্তিতে: TSH, Free T4, Serum Ferritin ও Vitamin D / B12।",
      ],
    },
    selectionGuideEn: {
      titleBn: "Quick Guide to Choosing Routine Blood Tests",
      steps: [
        "Fever & Fatigue: Complete Blood Count (CBC with ESR); add Dengue NS1 on Days 1-5 or Blood Culture/Widal after Day 5.",
        "Diabetes Screening: Morning 8-12h fasting FBS plus anytime HbA1c.",
        "Liver & Fatty Liver Check: Liver Function Test (SGPT/ALT, Bilirubin) and HBsAg viral screening.",
        "Kidney & Blood Pressure Follow-up: Serum Creatinine, eGFR, Serum Electrolytes, and Lipid Profile.",
        "Thyroid & Hair/Fatigue Issues: Morning TSH, Serum Ferritin, Vitamin D, and Vitamin B12.",
      ],
    },
    bookingGuideBn: {
      titleBn: "ল্যাবে রক্ত দেওয়ার আগে পালনীয় নিয়ম",
      steps: [
        "খালি পেটের টেস্ট থাকলে (FBS/Lipid) রাতে স্বাভাবিক খাবার খেয়ে সকাল ৮টা-৯টার মধ্যে শুধু পানি পান করে ল্যাবে যান।",
        "আগের রাতে অ্যালকোহল, ভারী তেল-চর্বিযুক্ত খাবার ও অতিরিক্ত ব্যায়াম এড়িয়ে চলুন।",
        "নিয়মিত কোনো ওষুধ (যেমন থাইরক্সিন বা অ্যান্টিকোয়াগুল্যান্ট) খেলে রক্ত দেওয়ার আগে টেকনিশিয়ান ও চিকিৎসককে জানান।",
      ],
    },
    bookingGuideEn: {
      titleBn: "Pre-Test Checklist Before Visiting a Diagnostic Lab",
      steps: [
        "Verify whether your doctor ordered fasting tests (8-12 hours without calories, plain water allowed) vs non-fasting panels.",
        "Avoid heavy fatty meals or strenuous workouts the evening before Lipid Profile or liver tests.",
        "Drink 1-2 glasses of plain water before sample draw so veins remain well hydrated and easy to sample.",
      ],
    },
    faqs: [
      {
        questionBn: "রক্ত পরীক্ষা করার আগে কি শুধু পানি খাওয়া যায়?",
        answerBn:
          "হ্যাঁ; ফাস্টিং ব্লাড সুগার (FBS) বা লিপিড প্রোফাইল টেস্টের আগে ৮ থেকে ১২ ঘণ্টা খাবার বন্ধ থাকলেও সাধারণ সাদা পানি পান করা সম্পূর্ণ নিরাপদ এবং শরীরকে হাইড্রেটেড রাখে।",
        questionEn: "Can I drink water before a fasting blood test?",
        answerEn:
          "Yes; drinking plain water is completely allowed and recommended before fasting blood sugar or lipid tests, while tea, coffee, milk, and juice must be avoided.",
      },
      {
        questionBn: "বছরে কতবার রুটিন হেলথ চেকআপ বা রক্ত পরীক্ষা করানো ভালো?",
        answerBn:
          "৩০ বছর বয়সের পর সুস্থ মানুষের বছরে অন্তত ১ বার মৌলিক রক্ত পরীক্ষা (CBC, FBS, Lipid Profile, Creatinine, SGPT, TSH) করানো উচিত; ডায়াবেটিস বা প্রেশার থাকলে প্রতি ৩-৬ মাসে ফলোআপ করা জরুরি।",
        questionEn: "How often should healthy adults get routine blood tests?",
        answerEn:
          "Healthy adults over 30 benefit from an annual baseline screening (CBC, FBS/HbA1c, Lipid, Creatinine, LFT, TSH), whereas chronic conditions require 3-6 month follow-ups.",
      },
      {
        questionBn: "রক্ত দিলে কি শরীর দুর্বল হয়ে যায়?",
        answerBn:
          "না; সাধারণ রক্ত পরীক্ষায় মাত্র ৩ থেকে ৫ মিলিলিটার (১ চা চামচেরও কম) রক্ত নেওয়া হয়, যা মানবদেহ কয়েক ঘণ্টার মধ্যেই পূরণ করে নেয়।",
        questionEn: "Does giving blood for a lab test cause weakness?",
        answerEn:
          "No; diagnostic draws require only 3-5 mL of blood (less than one teaspoon), which has no impact on physical strength or hemoglobin levels.",
      },
    ],
    relatedSlugs: [
      "complete-blood-count-cbc-report-parameters-guide",
      "feni-blood-test-cbc-cost-guide",
      "feni-medical-test-price-list",
      "diabetes-early-symptoms-warning-signs-guide-bangla",
    ],
    metaKeywords: [
      "রক্ত পরীক্ষা কেন করা হয়",
      "blood test keno kora hoy",
      "রক্ত পরীক্ষার তালিকা ও কাজ",
      "CBC FBS LFT test preparation bangla",
      "ফেনী রক্ত পরীক্ষা খরচ",
    ],
    tags: ["রক্ত পরীক্ষা", "CBC", "ডায়াগনস্টিক", "হেলথ চেকআপ", "প্যাথলজি"],
  },
];

const ALLOWED_PRISMA_FIELDS = new Set([
  "slug",
  "titleBn",
  "titleEn",
  "excerptBn",
  "excerptEn",
  "category",
  "categoryNameBn",
  "categoryNameEn",
  "publishedDate",
  "modifiedDate",
  "readTimeBn",
  "readTimeEn",
  "coverImage",
  "coverImageAlt",
  "author",
  "hospitalCount",
  "facilityCount",
  "facilityLabelBn",
  "facilityLabelEn",
  "keyHighlightsBn",
  "introParagraphsBn",
  "diagnosticComparisonTable",
  "diagnosticCenters",
  "diagnosticTestPricingBn",
  "bookingGuideBn",
  "selectionGuideBn",
  "faqs",
  "relatedSlugs",
  "metaKeywords",
  "tags",
]);

async function main() {
  const backupPath = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-10-18.json");
  const existingBackup = JSON.parse(fs.readFileSync(backupPath, "utf-8")) as Array<
    Record<string, unknown>
  >;

  const backupMap = new Map<string, number>();
  existingBackup.forEach((p, idx) => {
    if (typeof p.slug === "string") backupMap.set(p.slug.toLowerCase().trim(), idx);
  });

  const { prisma } = await import("../src/lib/prisma");

  for (const post of INFORMATIONAL_PILLAR_POSTS) {
    const slug = post.slug.toLowerCase().trim();

    // Update backup JSON cleanly
    if (backupMap.has(slug)) {
      existingBackup[backupMap.get(slug)!] = { ...existingBackup[backupMap.get(slug)!], ...post };
      console.log(`Updated backup JSON: ${slug}`);
    } else {
      existingBackup.push(post);
      console.log(`Appended to backup JSON: ${slug}`);
    }

    // Upsert directly in PostgreSQL DB via Prisma
    const prismaData: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(post)) {
      if (ALLOWED_PRISMA_FIELDS.has(k)) {
        prismaData[k] = v;
      }
    }
    prismaData.slug = slug;

    await prisma.blogPost.upsert({
      where: { slug },
      update: prismaData,
      create: {
        ...prismaData,
        slug,
      } as Parameters<typeof prisma.blogPost.create>[0]["data"],
    });
    console.log(`Upserted in live DB: ${slug}`);
  }

  fs.writeFileSync(backupPath, JSON.stringify(existingBackup, null, 2), "utf-8");
  console.log(`Saved backup JSON with total ${existingBackup.length} posts.`);

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Failed syncing informational guides:", err);
  process.exit(1);
});
