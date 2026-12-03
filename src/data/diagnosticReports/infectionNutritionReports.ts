import { DiagnosticTestReport } from "./types";

export const INFECTION_NUTRITION_REPORTS: DiagnosticTestReport[] = [
  // 24. Widal Test (Typhoid Serology)
  {
    slug: "widal-test-typhoid-serology",
    testId: "widal-test-typhoid",
    nameBn: "উইডাল টেস্ট (Widal Test - টাইফয়েড জ্বর পরীক্ষা)",
    nameEn: "Widal Test (Typhoid & Paratyphoid Serology)",
    aliases: ["Widal Test", "Salmonella Typhi TO TH", "টাইফয়েড পরীক্ষা"],
    category: "blood",
    categoryNameBn: "রক্ত ও সংক্রমণ সেরোলজি",
    blufBn:
      "উইডাল টেস্ট জ্বরের ৫-৭ দিন পর রক্তে সালমোনেলা টাইফি (Salmonella Typhi) অ্যান্টিবডি (TO ও TH) শনাক্ত করে। সাধারণত ১:৮০ পর্যন্ত স্বাভাবিক বা পূর্ববর্তী সংক্রমণ হতে পারে, আর ১:১৬০ বা তার বেশি (১:৩২০) টাইটার জ্বরের সাথে মিললে টাইফয়েড সন্দেহ করা হয়।",
    blufEn:
      "The Widal Test detects Salmonella Typhi O and H agglutinin antibodies typically after day 5-7 of prolonged fever. Baseline titers up to 1:80 can occur in endemic regions, while titers >=1:160 or a four-fold serial rise suggest acute enteric fever alongside Blood Culture confirmation.",
    indicationOverviewBn:
      "৫ থেকে ৭ দিনের বেশি একটানা জ্বর, পেটব্যথা, কোষ্ঠকাঠিন্য বা ডায়রিয়া, দুর্বলতা এবং টাইফয়েড জ্বরের প্রাথমিক সেরোলজিক্যাল স্ক্রিনিংয়ে উইডাল টেস্ট করা হয়।",
    parameters: [
      {
        id: "widal-to",
        nameBn: "সালমোনেলা টাইফি O (S. Typhi 'TO' Titer)",
        nameEn: "Salmonella Typhi 'O' Agglutinin Titer",
        specimen: "Serum",
        maleRange: "< ১:৮০ (সাধারণ এনডেমিক রেঞ্জ)",
        femaleRange: "< ১:৮০ (সাধারণ এনডেমিক রেঞ্জ)",
        unit: "Titer (1:N)",
        normalMin: 0,
        normalMax: 80,
        criticalHigh: 320,
        lowMeaningBn: "স্বাভাবিক বা অ্যাকিউট O অ্যান্টিবডি তৈরি হয়নি।",
        highMeaningBn: "১:১৬০ বা ১:৩২০ হলে সক্রিয় টাইফয়েড জ্বরের প্রবল ইঙ্গিত (ব্লাড কালচারে নিশ্চিত করা উত্তম)।",
        presets: [
          { labelBn: "১:৪০ (স্বাভাবিক/নেগেটিভ)", value: 40, status: "normal" },
          { labelBn: "১:১৬০ (বর্ডারলাইন/সন্দেহজনক)", value: 160, status: "high" },
          { labelBn: "১:৩২০ (শক্তিশালী পজিটিভ ইঙ্গিত)", value: 320, status: "critical" },
        ],
      },
      {
        id: "widal-th",
        nameBn: "সালমোনেলা টাইফি H (S. Typhi 'TH' Titer)",
        nameEn: "Salmonella Typhi 'H' Agglutinin Titer",
        specimen: "Serum",
        maleRange: "< ১:৮০",
        femaleRange: "< ১:৮০",
        unit: "Titer (1:N)",
        normalMin: 0,
        normalMax: 80,
        criticalHigh: 320,
        lowMeaningBn: "স্বাভাবিক সীমা।",
        highMeaningBn: "১:১৬০ বা বেশি হলে সাম্প্রতিক টাইফয়েড বা পূর্বের টিকার অ্যান্টিবডি উপস্থিতি।",
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "২ – ৪ ঘণ্টা",
      patientInstructionsBn:
        "জ্বর শুরুর প্রথম ২-৩ দিনে উইডাল টেস্ট নেগেটিভ আসতে পারে; তাই ৫-৭ দিন জ্বরের পর এবং অ্যান্টিবায়োটিক শুরু করার তথ্য জানিয়ে টেস্ট করুন।",
    },
    causesOfAbnormal: {
      highTitleBn: "উইডাল টাইটার বেড়ে যাওয়ার কারণসমূহ",
      highPointsBn: [
        "সক্রিয় টাইফয়েড বা প্যারাটাইফয়েড (Enteric) জ্বর।",
        "অতীতে টাইফয়েড আক্রান্ত হওয়া, টাইফয়েড ভ্যাকসিন বা ক্রস-রিঅ্যাক্টিভ ভাইরাল সংক্রমণ।",
      ],
      lowTitleBn: "১:৮০ বা নিচে থাকলে",
      lowPointsBn: ["জ্বরের প্রথম কয়েক দিনে হলে ফলস-নেগেটিভ হতে পারে; ব্লাড কালচার সবচেয়ে নির্ভরযোগ্য।"],
    },
    redFlags: {
      warningTitleBn: "টাইফয়েড জটিলতা সতর্কতা",
      symptoms: ["৭ দিনের বেশি ১০৩-১০৪° ফারেনহাইট জ্বর", "তীব্র পেটব্যথা, কালো পায়খানা বা বিভ্রান্তি (Delirium)"],
      emergencyAdviceBn: "নিজে থেকে অ্যান্টিবায়োটিক না খেয়ে মেডিসিন বিশেষজ্ঞের তত্ত্বাবধানে ব্লাড কালচার (C/S) করিয়ে সঠিক কোর্স নিন।",
    },
    lifestyleAndDietTips: [
      "ফুটানো বিশুদ্ধ পানি পান করুন, রাস্তার খোলা খাবার এড়িয়ে চলুন এবং জ্বরের সময় সহজপাচ্য নরম খাবার খান।",
    ],
    regularPriceRangeBn: "৳৩০০ - ৳৫০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "medicine",
    relevantDepartmentNameBn: "মেডিসিন ও সংক্রামক রোগ বিভাগ",
    targetKeywords: ["Widal test titer 1:160", "Typhoid blood test Bangladesh", "উইডাল টেস্ট কত হলে টাইফয়েড"],
    faqs: [
      {
        qBn: "শুধুমাত্র উইডাল টেস্ট পজিটিভ হলেই কি টাইফয়েড নিশ্চিত হয়?",
        aBn: "না; ম্যালেরিয়া, ডেঙ্গু বা পূর্বের সংক্রমণেও উইডাল ১:৮০ বা ১:১৬০ আসতে পারে। তাই ক্লিনিক্যাল লক্ষণ এবং সম্ভব হলে অটোমেটেড ব্লাড কালচার (Blood C/S) সবচেয়ে নির্ভরযোগ্য।",
        qEn: "Is a Widal test alone sufficient to confirm typhoid?",
        aEn: "No; false positives can occur in endemic areas or other febrile illnesses. Correlating clinical fever duration and automated Blood Culture (C/S) provides definitive confirmation.",
      },
    ],
  },

  // 25. HBsAg Screening
  {
    slug: "hbsag-screening-hepatitis-b-serology",
    testId: "hbsag-hepatitis-screening",
    nameBn: "এইচবিএসএজি হেপাটাইটিস-বি স্ক্রিনিং (HBsAg Test)",
    nameEn: "HBsAg Screening (Hepatitis B Surface Antigen)",
    aliases: ["HBsAg", "Hepatitis B Test", "হেপাটাইটিস বি পরীক্ষা"],
    category: "culture_biopsy",
    categoryNameBn: "ভাইরাল সেরোলজি ও লিভার স্ক্রিনিং",
    blufBn:
      "এইচবিএসএজি (HBsAg) পরীক্ষা রক্তে হেপাটাইটিস-বি ভাইরাসের সারফেস অ্যান্টিজেন উপস্থিতি শনাক্ত করে। সুস্থ ব্যক্তির রিপোর্ট Non-Reactive (Negative) আসে; Reactive (Positive) হলে তা তীব্র বা দীর্ঘমেয়াদী (Chronic) হেপাটাইটিস-বি সংক্রমণ নির্দেশ করে।",
    blufEn:
      "HBsAg Screening detects Hepatitis B surface antigen to diagnose active or chronic Hepatitis B Virus (HBV) infection. Normal screening result is Non-Reactive (Negative); a Reactive result requires HBV DNA PCR and liver function evaluation.",
    indicationOverviewBn:
      "বিদেশ গমন মেডিকেল ফিটনেস, রক্তদান, অস্ত্রোপচারের পূর্বে, গর্ভকালীন রুটিন চেকআপ, জন্ডিস এবং হেপাটাইটিস-বি টিকা দেওয়ার পূর্বে স্ক্রিনিংয়ে HBsAg করা হয়।",
    parameters: [
      {
        id: "hbsag-cutoff",
        nameBn: "HBsAg ELISA / CMIA Index (S/CO)",
        nameEn: "HBsAg Screening Index (S/CO Ratio)",
        specimen: "Serum",
        maleRange: "Non-Reactive (< ০.৯ S/CO)",
        femaleRange: "Non-Reactive (< ০.৯ S/CO)",
        unit: "S/CO Index",
        normalMin: 0,
        normalMax: 0.9,
        criticalHigh: 1.0,
        lowMeaningBn: "Non-Reactive (হেপাটাইটিস-বি সারফেস অ্যান্টিজেন পাওয়া যায়নি)।",
        highMeaningBn: "Reactive (>=১.০ S/CO); সক্রিয় বা ক্রনিক হেপাটাইটিস-বি সংক্রমণ।",
        presets: [
          { labelBn: "০.২৫ (Non-Reactive / স্বাভাবিক)", value: 0.25, status: "normal" },
          { labelBn: "১২.৫ (Reactive / পজিটিভ)", value: 12.5, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "২ – ৪ ঘণ্টা",
      patientInstructionsBn: "খালি পেটের দরকার নেই। কনফার্মেটরি নির্ভুলতার জন্য র‍্যাপিড স্ট্রিপের বদলে ELISA/CMIA পদ্ধতি শ্রেয়।",
    },
    causesOfAbnormal: {
      highTitleBn: "HBsAg পজিটিভ হলে করণীয় ধাপ",
      highPointsBn: [
        "৬ মাসের বেশি পজিটিভ থাকলে ক্রনিক হেপাটাইটিস-বি বাহক বা সক্রিয় প্রদাহ (CHB)।",
        "HBeAg, HBV DNA Quantitative PCR এবং SGPT (ALT) ও লিভার আল্ট্রাসাউন্ড/ফাইব্রোস্ক্যান পরীক্ষা জরুরি।",
      ],
      lowTitleBn: "Non-Reactive (নেগেটিভ) থাকলে",
      lowPointsBn: ["বর্তমানে হেপাটাইটিস-বি সংক্রমণ নেই; প্রতিরক্ষার জন্য ৩ ডোজ হেপাটাইটিস-বি ভ্যাকসিন নেওয়া নিরাপদ।"],
    },
    redFlags: {
      warningTitleBn: "লিভার জটিলতা সতর্কতা",
      symptoms: ["চোখ হলুদ হওয়া, পেটে পানি জমা (Ascites)", "হঠাৎ রক্ত বমি বা প্রবল দুর্বলতা"],
      emergencyAdviceBn: "হেপাটোলজিস্ট (লিভার রোগ বিশেষজ্ঞ)-এর পরামর্শ ছাড়া কোনো ভেষজ বা হেপাটোটক্সিক ওষুধ খাবেন না।",
    },
    lifestyleAndDietTips: [
      "রেজার, টুথব্রাশ ও নিডল শেয়ার করবেন না; পরিবারের সদস্যদের Anti-HBs পরীক্ষা ও টিকা নিশ্চিত করুন।",
    ],
    regularPriceRangeBn: "৳৩০০ - ৳৫০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "hepatology",
    relevantDepartmentNameBn: "লিভার ও গ্যাস্ট্রোএন্টারোলজি বিভাগ",
    targetKeywords: ["HBsAg positive meaning", "Hepatitis B test price Feni", "HBsAg নন রিএক্টিভ মানে কী"],
    faqs: [
      {
        qBn: "HBsAg পজিটিভ হলে কি হেপাটাইটিস-বি সম্পূর্ণ সারে বা নিয়ন্ত্রণে থাকে?",
        aBn: "সঠিক পর্যবেক্ষণ ও প্রয়োজনে আধুনিক অ্যান্টিভাইরাল ওষুধে (যেমন Entecavir / Tenofovir) ভাইরাসকে সম্পূর্ণ নিয়ন্ত্রণে রেখে লিভার সিরোসিস ও ক্যান্সার প্রতিরোধ করা যায়।",
        qEn: "Can an HBsAg-positive patient lead a healthy life?",
        aEn: "Yes; with regular liver monitoring and modern antiviral therapy when indicated, viral replication stays suppressed and liver complications are prevented.",
      },
    ],
  },

  // 26. Urine Culture & Sensitivity (C/S)
  {
    slug: "urine-culture-and-sensitivity-cs",
    testId: "urine-culture-sensitivity-cs",
    nameBn: "ইউরিন কালচার ও সেন্সিটিভিটি (Urine C/S Test)",
    nameEn: "Urine Culture & Sensitivity (Aerobic Bacterial C/S)",
    aliases: ["Urine C/S", "UTI antibiotic test", "প্রস্রাবের কালচার পরীক্ষা"],
    category: "culture_biopsy",
    categoryNameBn: "মাইক্রোবায়োলজি ও কালচার পরীক্ষা",
    blufBn:
      "ইউরিন কালচার ও সেন্সিটিভিটি (Urine C/S) পরীক্ষায় প্রস্রাবের সংক্রমণ (UTI) সৃষ্টিকারী সুনির্দিষ্ট ব্যাকটেরিয়া (যেমন E. coli) চিহ্নিত করা হয় এবং কোন অ্যান্টিবায়োটিকে জীবাণু ধ্বংস হবে তা নির্ণয় করা হয়। >১,০০,০০০ CFU/mL ব্যাকটেরিয়া জন্মালে উল্লেখযোগ্য UTI ধরা হয়।",
    blufEn:
      "Urine Culture & Sensitivity (C/S) identifies the exact uropathogen causing urinary tract infection and determines antibiotic susceptibility. Growth of >=100,000 CFU/mL (>=10^5 CFU/mL) confirms significant bacterial UTI.",
    indicationOverviewBn:
      "প্রস্রাবে জ্বালাপোড়া, ঘন ঘন প্রস্রাব, তলপেটে ব্যথা, ইউরিন R/E রিপোর্টে বেশি Pus Cell (>৫/HPF) পাওয়া এবং অ্যান্টিবায়োটিক রেজিস্ট্যান্স এড়িয়ে সঠিক ওষুধ নির্ধারণে Urine C/S অপরিহার্য।",
    parameters: [
      {
        id: "urine-cfu",
        nameBn: "ব্যাকটেরিয়াল কলোনি কাউন্ট (Colony Count CFU/mL)",
        nameEn: "Bacterial Colony Count (CFU/mL)",
        specimen: "Midstream Clean-Catch Urine",
        maleRange: "No Growth / < ১০,০০০ CFU/mL",
        femaleRange: "No Growth / < ১০,০০০ CFU/mL",
        unit: "CFU/mL",
        normalMin: 0,
        normalMax: 10000,
        criticalHigh: 100000,
        lowMeaningBn: "No Growth (প্রস্রাবে ব্যাকটেরিয়াল সংক্রমণ নেই)।",
        highMeaningBn: ">=১,০০,০০০ CFU/mL হলে নিশ্চিত সক্রিয় UTI সংক্রমণ; সেন্সিটিভিটি চার্ট দেখে অ্যান্টিবায়োটিক প্রয়োজন।",
        presets: [
          { labelBn: "০ (No Growth / সুস্থ)", value: 0, status: "normal" },
          { labelBn: "১,০০,০০০+ (নিশ্চিত UTI)", value: 100000, status: "critical" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "ল্যাব প্রদত্ত স্টেরাইল পাত্রে মাঝখানের প্রস্রাব (Clean-Catch Midstream Urine)",
      deliveryTimeBn: "৪৮ – ৭২ ঘণ্টা",
      patientInstructionsBn:
        "অ্যান্টিবায়োটিক শুরু করার আগে প্রস্রাবের নমুনা দিন; জায়গাটি সাবান ও পরিষ্কার পানি দিয়ে ধুয়ে প্রথম ফোঁটা ফেলে মাঝখানের প্রস্রাব স্টেরাইল বোতলে নিন।",
    },
    causesOfAbnormal: {
      highTitleBn: "প্রস্রাবে ব্যাকটেরিয়া জন্মানোর প্রধান কারণ",
      highPointsBn: [
        "ই-কোলাই (E. coli), ক্লেবসিয়েলা বা প্রোটিয়াস ব্যাকটেরিয়া সংক্রমণ।",
        "অপর্যাপ্ত পানি পান, প্রস্রাব আটকে রাখা, ডায়াবেটিস বা ক্যাথেটার ব্যবহার।",
      ],
      lowTitleBn: "No Growth পাওয়া গেলে",
      lowPointsBn: ["ব্যাকটেরিয়া সংক্রমণ পাওয়া যায়নি (তবে আগে অ্যান্টিবায়োটিক খেয়ে থাকলে ফলস-নেগেটিভ হতে পারে)।"],
    },
    redFlags: {
      warningTitleBn: "কিডনি ইনফেকশন (পাইলোনেফ্রাইটিস) সতর্কতা",
      symptoms: ["কাঁপুনিসহ প্রবল জ্বর ও কোমরের একপাশে ব্যথা", "গর্ভাবস্থায় UTI অথবা প্রস্রাবের সাথে রক্ত"],
      emergencyAdviceBn: "দ্রুত চিকিৎসকের পরামর্শে কালচার রিপোর্ট অনুযায়ী নিরাপদ অ্যান্টিবায়োটিক শুরু করুন।",
    },
    lifestyleAndDietTips: [
      "দৈনিক ২.৫ থেকে ৩ লিটার পানি পান করুন এবং অ্যান্টিবায়োটিকের পূর্ণ কোর্স (মাঝপথে বন্ধ না করে) শেষ করুন।",
    ],
    regularPriceRangeBn: "৳৬০০ - ৳৯০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "nephrology",
    relevantDepartmentNameBn: "কিডনি, ইউরোলজি ও মেডিসিন বিভাগ",
    targetKeywords: ["Urine culture and sensitivity price", "Urine CS colony count 10^5", "ইউরিন কালচার রিপোর্ট"],
    faqs: [
      {
        qBn: "ইউরিন কালচার রিপোর্ট পেতে ৪৮-৭২ ঘণ্টা লাগে কেন?",
        aBn: "প্রস্রাবের ব্যাকটেরিয়াকে বিশেষ কালচার মিডিয়ায় ইনকিউবেট করে বড় করা হয় এবং পরবর্তীতে বিভিন্ন অ্যান্টিবায়োটিকের ডিস্ক দিয়ে প্রতিরোধ ক্ষমতা (Sensitivity) পরীক্ষা করতে ২-৩ দিন সময় লাগে।",
        qEn: "Why does a Urine C/S report take 48-72 hours?",
        aEn: "Bacteria require 24-48 hours of incubation to grow distinct colonies, followed by another day of antibiotic disc sensitivity testing.",
      },
    ],
  },

  // 27. Serum Vitamin B12
  {
    slug: "vitamin-b12-serum-test",
    testId: "vitamin-b12-cyanocobalamin",
    nameBn: "ভিটামিন বি-১২ টেস্ট (Serum Vitamin B12)",
    nameEn: "Serum Vitamin B12 (Cobalamin Quantitative)",
    aliases: ["Vitamin B12", "Cobalamin", "হাত-পা অবশ পরীক্ষা", "ভিটামিন বি১২"],
    category: "hormones",
    categoryNameBn: "ভিটামিন ও নিউরোলজিক্যাল প্রোফাইল",
    blufBn:
      "সিরাম ভিটামিন বি-১২ পরীক্ষা স্নায়ুর সুস্থতা ও লোহিত রক্তকণিকা তৈরিতে অপরিহার্য কোবালামিন মাত্রা যাচাই করে। স্বাভাবিক মাত্রা সাধারণত ২০০ থেকে ৯০০ pg/mL; ২০০-এর নিচে নামলে মেগালোব্লাস্টিক অ্যানিমিয়া এবং হাত-পা ঝিনঝিন (পেরিফেরাল নিউরোপ্যাথি) দেখা দেয়।",
    blufEn:
      "Serum Vitamin B12 measures cobalamin levels critical for red blood cell synthesis and peripheral nerve myelination. Normal adult levels fall within 200-900 pg/mL; <200 pg/mL indicates clinical deficiency linked to neuropathy, fatigue, and macrocytic anemia.",
    indicationOverviewBn:
      "হাত-পায়ের তালু জ্বালাপোড়া বা ঝিনঝিন করা, মেমোরি দুর্বলতা, সিবিসিতে MCV (>১০০ fL) বৃদ্ধি, দীর্ঘদিন মেটফরমিন বা গ্যাস্ট্রিকের পিপিআই ওষুধ সেবনকারীদের এই পরীক্ষা করা হয়।",
    parameters: [
      {
        id: "vit-b12",
        nameBn: "সিরাম ভিটামিন বি-১২ (Vitamin B12)",
        nameEn: "Serum Vitamin B12",
        specimen: "Serum",
        maleRange: "২০০ – ৯০০ pg/mL",
        femaleRange: "২০০ – ৯০০ pg/mL",
        unit: "pg/mL",
        normalMin: 200,
        normalMax: 900,
        criticalLow: 150,
        lowMeaningBn: "ভিটামিন বি-১২ ঘাটতি (<২০০ pg/mL); স্নায়বিক দুর্বলতা ও মেগালোব্লাস্টিক অ্যানিমিয়া।",
        highMeaningBn: "সাপ্লিমেন্ট গ্রহণের কারণে বা লিভার প্রদাহে বৃদ্ধি পেতে পারে।",
        presets: [
          { labelBn: "১৪০ (ঘাটতি / নিউরোপ্যাথি ঝুঁকি)", value: 140, status: "low" },
          { labelBn: "৪৫০ (স্বাভাবিক)", value: 450, status: "normal" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "২৪ ঘণ্টা",
      patientInstructionsBn: "খালি পেটের বিশেষ বাধ্যবাধকতা নেই; পরীক্ষা শুরুর ৪৮ ঘণ্টা আগে বি-কমপ্লেক্স ভিটামিন বন্ধ রাখা ভালো।",
    },
    causesOfAbnormal: {
      highTitleBn: "ভিটামিন বি-১২ ঘাটতির প্রধান কারণসমূহ",
      highPointsBn: [
        "ডায়াবেটিসের মেটফরমিন বা অ্যাসিডিটির ওমিপ্রাজল/ইসোমিপ্রাজল দীর্ঘদিন সেবন।",
        "শাকাহারী খাদ্যাভ্যাস বা পাকস্থলী থেকে Intrinsic Factor শোষণ কমে যাওয়া।",
      ],
      lowTitleBn: "স্বাভাবিক সীমা",
      lowPointsBn: ["স্নায়ুতন্ত্র ও রক্ত তৈরির জন্য ভিটামিন বি-১২ যথেষ্ট রয়েছে।"],
    },
    redFlags: {
      warningTitleBn: "স্নায়বিক জটিলতার সংকেত",
      symptoms: ["হাঁটার সময় ভারসাম্য হারানো", "তীব্র স্মৃতিভ্রম ও জিহ্বায় ব্যথা (Glossitis)"],
      emergencyAdviceBn: "দ্রুত মেডিসিন বা নিউরোলজি বিশেষজ্ঞের পরামর্শে মেকোবালামিন চিকিৎসা শুরু করুন।",
    },
    lifestyleAndDietTips: [
      "খাদ্যতালিকায় মাছ, ডিম, দুধ, দই ও কলিজা অন্তর্ভুক্ত করুন এবং বিনা প্রয়োজনে গ্যাস্ট্রিকের পিপিআই বছরের পর বছর খাবেন না।",
    ],
    regularPriceRangeBn: "৳১,৮০০ - ৳২,৫০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "medicine",
    relevantDepartmentNameBn: "মেডিসিন ও নিউরোলজি বিভাগ",
    targetKeywords: ["Vitamin B12 normal range", "B12 test cost Bangladesh", "ভিটামিন বি ১২ অভাবের লক্ষণ"],
    faqs: [
      {
        qBn: "মেটফরমিন খেলে কি ভিটামিন বি-১২ পরীক্ষা করানো জরুরি?",
        aBn: "হ্যাঁ, দীর্ঘদিন ডায়াবেটিসের মেটফরমিন সেবনে শরীরের ভিটামিন বি-১২ শোষণ কমে গিয়ে পায়ে ঝিনঝিন হতে পারে; তাই বছরে অন্তত একবার চেক করানো ভালো।",
        qEn: "Does long-term Metformin use lower Vitamin B12?",
        aEn: "Yes; prolonged metformin and PPI therapy can impair ileal Vitamin B12 absorption, so periodic screening is advisable.",
      },
    ],
  },

  // 28. Serum Ferritin (Body Iron Stores)
  {
    slug: "serum-ferritin-iron-test",
    testId: "serum-ferritin-iron-store",
    nameBn: "সিরাম ফেরিটিন টেস্ট (Serum Ferritin - শরীরের আয়রন সঞ্চয়)",
    nameEn: "Serum Ferritin (Body Iron Stores Biomarker)",
    aliases: ["Serum Ferritin", "Iron store test", "চুল পড়া ও আয়রন টেস্ট"],
    category: "hormones",
    categoryNameBn: "রক্তস্বল্পতা ও আয়রন প্যানেল",
    blufBn:
      "সিরাম ফেরিটিন হলো শরীরে সঞ্চিত মোট আয়রনের সবচেয়ে নিখুঁত পরিমাপক। প্রাপ্তবয়স্ক পুরুষের স্বাভাবিক মাত্রা ৩০-৪০০ ng/mL এবং নারীদের ১৫-১৫০ ng/mL; ফেরিটিন ৩০-এর নিচে নামলে হিমোগ্লোবিন স্বাভাবিক থাকা সত্ত্বেও চুল পড়া, ক্লান্তি ও আয়রন ঘাটতি শুরু হয়।",
    blufEn:
      "Serum Ferritin is the most reliable biomarker of stored body iron. Normal ranges are 30-400 ng/mL in adult men and 15-150 ng/mL in women; ferritin below 30 ng/mL often causes fatigue, restless legs, and hair shedding even before anemia develops.",
    indicationOverviewBn:
      "অতিরিক্ত চুল পড়া (বিশেষত নারীদের), দীর্ঘস্থায়ী দুর্বলতা, সিবিসি-তে মাইক্রোসাইটিক অ্যানিমিয়া, ও থ্যালাসেমিয়া বাহক থেকে প্রকৃত আয়রন ঘাটতি পৃথক করতে ফেরিটিন পরীক্ষা অত্যন্ত জরুরি।",
    parameters: [
      {
        id: "ferritin",
        nameBn: "সিরাম ফেরিটিন (Serum Ferritin)",
        nameEn: "Serum Ferritin",
        specimen: "Serum",
        maleRange: "৩০ – ৪০০ ng/mL",
        femaleRange: "১৫ – ১৫০ ng/mL (আদর্শ চুল ও শক্তির জন্য >= ৪০)",
        unit: "ng/mL",
        normalMin: 15,
        normalMax: 400,
        criticalLow: 10,
        criticalHigh: 1000,
        lowMeaningBn: "আয়রন ঘাটতি (<১৫-৩০ ng/mL); অ্যানিমিয়া ও চুল পড়ার অন্যতম প্রধান কারণ।",
        highMeaningBn: "শরীরে অতিরিক্ত আয়রন জমা, প্রদাহ, ফ্যাটি লিভার বা সংক্রমণ।",
        presets: [
          { labelBn: "৯ ng/mL (আয়রন ঘাটতি)", value: 9, status: "low" },
          { labelBn: "৬৫ ng/mL (স্বাভাবিক সঞ্চয়)", value: 65, status: "normal" },
        ],
      },
    ],
    samplePreparation: {
      fastingRequired: false,
      sampleTypeBn: "শিরাস্থ রক্ত (Serum Clot)",
      deliveryTimeBn: "৬ – ১২ ঘণ্টা",
      patientInstructionsBn: "খালি পেটের দরকার নেই। তবে আয়রন ট্যাবলেট খেলে আগের ২৪ ঘণ্টা বন্ধ রেখে দিলে ফলাফল স্থিতিশীল থাকে।",
    },
    causesOfAbnormal: {
      highTitleBn: "ফেরিটিন বেড়ে যাওয়ার কারণ",
      highPointsBn: [
        "তীব্র প্রদাহ, লিভার রোগ বা ফ্যাটি লিভার (কারণ ফেরিটিন একটি অ্যাকিউট-ফেজ রিঅ্যাক্ট্যান্ট)।",
        "হিমোক্রোমাটোসিস বা বারবার রক্ত সঞ্চালন (থ্যালাসেমিয়া রোগীদের ক্ষেত্রে)।",
      ],
      lowTitleBn: "ফেরিটিন কমে গেলে (<১৫-৩০ ng/mL)",
      lowPointsBn: ["মাসিকে অতিরিক্ত রক্তক্ষরণ, গর্ভাবস্থা, পাইলস/গ্যাস্ট্রিক রক্তক্ষরণ বা পুষ্টির ঘাটতি।"],
    },
    redFlags: {
      warningTitleBn: "তীব্র আয়রন ঘাটতি ও ওভারলোড সতর্কতা",
      symptoms: ["পুরুষ বা মেনোপজ পরবর্তী নারীদের ফেরিটিন <১৫ (গ্যাস্ট্রোইনটেস্টাইনাল রক্তক্ষরণ যাচাই জরুরি)", "ফেরিটিন ১০০০+ ছাড়িয়ে যাওয়া"],
      emergencyAdviceBn: "চিকিৎসকের পরামর্শে আয়রন ঘাটতির মূল উৎস (যেমন পাইলস বা পেপটিক আলসার) শনাক্ত করুন।",
    },
    lifestyleAndDietTips: [
      "কচুশাক, লালশাক, কলিজা, ডালিম ও আয়রনসমৃদ্ধ খাবারের সাথে লেবু/ভিটামিন-সি খান, এবং চা-কফি খাবারের ১ ঘণ্টা পর পান করুন।",
    ],
    regularPriceRangeBn: "৳১,০০০ - ৳১,৫০০",
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    relevantDepartmentSlug: "dermatology",
    relevantDepartmentNameBn: "মেডিসিন, গাইনি ও চর্ম বিভাগ",
    targetKeywords: ["Serum ferritin normal female", "Hair fall ferritin level", "ফেরিটিন কমলে কী হয়"],
    faqs: [
      {
        qBn: "হিমোগ্লোবিন স্বাভাবিক থাকলেও কি ফেরিটিন কম থাকতে পারে?",
        aBn: "হ্যাঁ; রক্তে হিমোগ্লোবিন কমার আগেই শরীরের জমা আয়রন (ফেরিটিন) ফুরিয়ে যায়, যার ফলে ক্লান্তি ও চুল পড়া শুরু হয়।",
        qEn: "Can ferritin be low even when Hemoglobin is normal?",
        aEn: "Yes; iron stores deplete before hemoglobin falls, causing non-anemic iron deficiency symptoms such as fatigue and hair thinning.",
      },
    ],
  },
];
