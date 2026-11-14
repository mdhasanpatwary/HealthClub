import { BlogPost, SurgicalCarePackageItem } from "@/types/blog";
import { FENI_SURGERY_HUB_DATA } from "./feniSurgeryData";

const SURGICAL_PACKAGES: SurgicalCarePackageItem[] = [
  {
    procedureOrTestNameBn: "স্বাভাবিক প্রসব (নরমাল ডেলিভারি প্যাকেজ)",
    procedureOrTestNameEn: "Normal Vaginal Delivery Care Package",
    categoryBn: "প্রসূতি ও গাইনি",
    regularPriceRangeBn: "৳৮,০০০ - ৳১৫,০০০",
    durationOrTurnaroundBn: "২৪-৩৬ ঘণ্টা ভর্তি",
  },
  {
    procedureOrTestNameBn: "সিজারিয়ান সেকশন অপারেশন প্যাকেজ (LSCS)",
    procedureOrTestNameEn: "Caesarean Section (C-Section) OT Package",
    categoryBn: "প্রসূতি ও গাইনি সার্জারি",
    regularPriceRangeBn: "৳১৮,০০০ - ৳৩৫,০০০",
    durationOrTurnaroundBn: "৩-৪ দিন ভর্তি",
  },
  {
    procedureOrTestNameBn: "ল্যাপারোস্কোপিক পিত্তপাথরি অপসারণ (কলিসিস্টেক্টমি)",
    procedureOrTestNameEn: "Laparoscopic Cholecystectomy (Gallbladder)",
    categoryBn: "ল্যাপারোস্কোপিক সার্জারি",
    regularPriceRangeBn: "৳২৫,০০০ - ৳৪৫,০০০",
    durationOrTurnaroundBn: "২৪-৪৮ ঘণ্টা ভর্তি",
  },
  {
    procedureOrTestNameBn: "হার্নিয়া মেশ রিপেয়ার সার্জারি (ইনগুইনাল/নাভি)",
    procedureOrTestNameEn: "Inguinal / Ventral Hernia Mesh Repair",
    categoryBn: "জেনারেল সার্জারি",
    regularPriceRangeBn: "৳২০,০০০ - ৳৩৮,০০০",
    durationOrTurnaroundBn: "২৪-৪৮ ঘণ্টা ভর্তি",
  },
  {
    procedureOrTestNameBn: "জরুরি এপেন্ডিসাইটিস অপারেশন (ল্যাপারোস্কোপিক)",
    procedureOrTestNameEn: "Emergency Laparoscopic Appendectomy",
    categoryBn: "জরুরি ট্রমা ও ওটি",
    regularPriceRangeBn: "৳২৫,০০০ - ৳৩৮,০০০",
    durationOrTurnaroundBn: "২৪-৪৮ ঘণ্টা ভর্তি",
  },
  {
    procedureOrTestNameBn: "সেলাইবিহীন চোখের ছানি ফ্যাকো সার্জারি (আমেরিকান লেন্স)",
    procedureOrTestNameEn: "Phaco Cataract Surgery with Foldable IOL",
    categoryBn: "চক্ষু সার্জারি",
    regularPriceRangeBn: "৳১৫,০০০ - ৳৪৫,০০০",
    durationOrTurnaroundBn: "ডে-কেয়ার (২-৩ ঘণ্টা)",
  },
  {
    procedureOrTestNameBn: "পাইলস ও ফিশার লেজার অপারেশন (LHP / FiLaC)",
    procedureOrTestNameEn: "Laser Hemorrhoidoplasty & Fissurectomy",
    categoryBn: "কলোরেক্টাল লেজার সার্জারি",
    regularPriceRangeBn: "৳২৮,০০০ - ৳৫০,০০০",
    durationOrTurnaroundBn: "১২-২৪ ঘণ্টা ভর্তি",
  },
];

export const FENI_SURGERY_GUIDE: BlogPost = {
  slug: "feni-surgery-operation-cost-and-preparation-guide",
  titleBn:
    "ফেনীতে সাধারণ সার্জারি ও অপারেশন খরচ ২০২৬ | Surgery & Operation Guide in Feni [হাসপাতাল, ওটি ও প্রস্তুতি]",
  titleEn:
    "Surgery and Operation Cost in Feni (2026) - OT Packages, Pre-Op PAC Preparation & Surgeon Guide",
  excerptBn:
    "ফেনীতে সিজার, গলব্লাডার, হার্নিয়া, ফ্যাকো ও পাইলস অপারেশনের খরচ (Surgery in Feni), প্রি-অ্যানেসথেটিক প্রস্তুতি এবং হেলথ ক্লাব মেম্বার হলে ১০-৩০% ডিসকাউন্ট।",
  excerptEn:
    "Comprehensive guide to general surgery in Feni: Caesarean delivery, laparoscopic gallbladder, hernia, appendicitis, PAC prep, and 10-30% Health Club member discounts.",
  category: "surgery-guide",
  categoryNameBn: "জেনারেল ও ল্যাপারোস্কোপিক সার্জারি গাইড",
  categoryNameEn: "General & Laparoscopic Surgery",
  publishedDate: "2026-03-28",
  modifiedDate: "2026-11-01",
  readTimeBn: "১৫ মিনিট পাঠ",
  readTimeEn: "15 min read",
  author: {
    nameBn: "মেডিকেল এডিটোরিয়াল টিম",
    nameEn: "Medical Editorial Team",
    roleBn: "হেলথ ক্লাব সার্জিক্যাল ও ক্লিনিক্যাল রিসার্চ",
    roleEn: "Health Club Surgical & Clinical Research",
    avatarUrl: "/images/member-card-logo.webp",
  },
  reviewedBy: {
    doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    doctorNameEn: "Health Club Editorial Team",
    degreesBn: "মেডিকেল কনটেন্ট, সার্জিক্যাল প্রটোকল ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
    reviewDateBn: "১ নভেম্বর, ২০২৬",
  },
  coverImage: "/images/blog/best-surgeons-in-feni.webp",
  coverImageAlt: "Feni Surgery and Operational Procedures Guide 2026 - Health Club",
  tags: [
    "ফেনীতে সার্জারি খরচ",
    "অপারেশন খরচ ফেনী",
    "ল্যাপারোস্কোপিক অপারেশন ফেনী",
    "সিজার খরচ ফেনী",
    "পিত্তপাথরি অপারেশন ফেনী",
    "হার্নিয়া অপারেশন খরচ",
    "ফ্যাকো ছানি অপারেশন ফেনী",
    "Surgery cost in Feni",
    "Operation packages Feni",
    "Health Club Feni Surgery",
  ],
  metaKeywords: [
    "ফেনীতে সার্জারি খরচ",
    "অপারেশন খরচ ফেনী",
    "ল্যাপারোস্কোপিক অপারেশন ফেনী",
    "সিজার খরচ ফেনী",
    "পিত্তপাথরি অপারেশন ফেনী",
    "হার্নিয়া অপারেশন খরচ",
    "ফ্যাকো ছানি অপারেশন ফেনী",
    "surgery cost in feni",
    "operation packages feni",
    "laparoscopic cholecystectomy cost feni",
    "c-section cost feni",
    "pre-op pac test feni",
    "npo fasting guidelines bangla",
    "general surgeons in feni",
  ],
  geoAnswerCapsule: {
    directAnswerBn:
      "ফেনীতে সাধারণ সার্জারির মধ্যে ল্যাপারোস্কোপিক পিত্তপাথরি (গলব্লাডার), সিজারিয়ান ডেলিভারি, হার্নিয়া মেশ রিপেয়ার, এপেনডেক্টমি, ছানি ফ্যাকো ও লেজার পাইলস প্রধান। ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে নামমাত্র খরচে ওটি সুবিধা এবং বেসরকারি হাসপাতালে মানসম্মত প্যাকেজে অপারেশন হয়। অপারেশনের আগে প্রি-অ্যানেসথেটিক চেকআপ (PAC) ও ৬-৮ ঘণ্টা খালি পেটে (NPO) থাকা বাধ্যতামূলক। ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাবে টেস্ট ও কেবিনে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    directAnswerEn:
      "High-demand surgical procedures in Feni include laparoscopic cholecystectomy, caesarean delivery, inguinal hernia mesh repair, appendectomy, phaco cataract surgery, and laser piles treatment. Feni 250-Bed General Hospital provides nominal-fee government operations, alongside private modular OTs. Mandatory pre-op prep includes PAC screening and 6-8 hours NPO fasting. Health Club members receive 10-30% discounts at Feni Sadar partner hospitals.",
    quickTakeawaysBn: [
      "ল্যাপারোস্কোপিক গলব্লাডার ও হার্নিয়া মেশ রিপেয়ারে পেট না কেটে ৩-৪টি ছোট ছিদ্রের মাধ্যমে দ্রুত আরোগ্য নিশ্চিত করা হয়।",
      "সিজারিয়ান সেকশন শুধুমাত্র মা বা গর্ভস্থ শিশুর জরুরি ক্লিনিক্যাল ঝুঁকিতে চিকিৎসকের নির্দেশনায় পরিচালিত হওয়া উচিত।",
      "অ্যানেসথেসিয়ার পূর্বে পালমোনারি অ্যাসপিরেশন প্রতিরোধে কঠিন খাদ্যের ক্ষেত্রে অন্তত ৬-৮ ঘণ্টা সম্পূর্ণ খালি পেটে (NPO) থাকা আবশ্যক।",
      "প্রি-অ্যানেসথেটিক চেকআপে (PAC) ইসিজি, সিবিসি, ব্লাড সুগার, ক্রিয়েটিনিন ও ক্রস-ম্যাচিং টেস্ট বাধ্যতামূলক।",
      "হেলথ ক্লাব কার্ডে ফেনী সদরের চুক্তিভুক্ত পার্টনার হাসপাতালে প্রি-ওপি টেস্ট, ওটি ও কেবিনে ১০-৩০% মেম্বার ছাড় পাওয়া যায়।",
    ],
    referenceFees: [
      {
        serviceNameBn: "ল্যাপারোস্কোপিক গলব্লাডার অপারেশন (Cholecystectomy)",
        regularPriceRangeBn: "৳২৫,০০০ - ৳৪৫,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সিজারিয়ান প্রসূতি অপারেশন (LSCS Package)",
        regularPriceRangeBn: "৳১৮,০০০ - ৳৩৫,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "ইনগুইনাল হার্নিয়া মেশ রিপেয়ার (Hernia Mesh Repair)",
        regularPriceRangeBn: "৳২০,০০০ - ৳৩৮,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "জরুরি ৩-পোর্ট এপেনডেক্টমি (Laparoscopic Appendectomy)",
        regularPriceRangeBn: "৳২৫,০০০ - ৳৩৮,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "সেলাইবিহীন ছানি ফ্যাকো অপারেশন (Phaco with Foldable IOL)",
        regularPriceRangeBn: "৳১৫,০০০ - ৳৪৫,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
      {
        serviceNameBn: "পাইলস লেজার অপারেশন (Laser Hemorrhoidoplasty LHP)",
        regularPriceRangeBn: "৳২৮,০০০ - ৳৫০,০০০",
        discountBadgeBn: "১০-৩০% মেম্বার ছাড়",
      },
    ],
  },
  keyHighlightsBn: [
    "ফেনী জেলা সদরে সরকারি ও বেসরকারি পর্যায়ে উন্নত ল্যাপারোস্কোপিক, লেজার ও মাইক্রোসার্জিক্যাল ওটি অবকাঠামো বিদ্যমান।",
    "সিজারিয়ান অপারেশনের চেয়ে স্বাভাবিক প্রসবকে (Normal Delivery) প্রাধান্য দিয়ে জটিল প্রসূতি জটিলতায় সিজার প্যাকেজ বেছে নেওয়া নিরাপদ।",
    "প্রি-অ্যানেসথেটিক চেকআপ (PAC) রোগী ও অ্যানেসথেটিস্টের জন্য জীবনরক্ষাকারী নিরাপত্তা বেষ্টনী।"
  ],
  introParagraphsBn: [
    "অস্ত্রোপচার বা সার্জারি প্রতিটি রোগীর ও তার পরিবারের জন্য একটি গুরুত্বপূর্ণ স্বাস্থ্যগত সিদ্ধান্ত। সঠিক প্রস্তুতি, অভিজ্ঞ বিএমডিসি নিবন্ধিত সার্জন নির্বাচন, আধুনিক অ্যানেসথেসিয়া সুরক্ষা এবং হাসপাতালের ওটি মান নিশ্চিত করার মাধ্যমে অস্ত্রোপচারের ঝুঁকি প্রায় শূন্যের কোঠায় নামিয়ে আনা সম্ভব। বর্তমানে ফেনী সদর উপজেলার এসএসকে রোড, ট্রাঙ্ক রোড এবং হাসপাতাল রোড এলাকায় উন্নত ল্যাপারোস্কোপিক টাওয়ার, লেজার মেশিন এবং দক্ষ প্রসূতি ওটি ব্যবস্থা গড়ে উঠেছে।",
    "সরকারি পর্যায়ে [ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে](/blog/feni-sadar-hospital-guide) আধুনিক ওটি কমপ্লেক্স, আইসিইউ এবং নবজাতক কেয়ার রয়েছে, যেখানে নামমাত্র সরকারি ফিতে সাধারণ ও জরুরি অপারেশন সম্পন্ন হয়। অন্যদিকে শহরের শীর্ষস্থানীয় বেসরকারি হাসপাতালগুলোতে বিশেষায়িত প্যাকেজ মডেলে সিজারিয়ান সেকশন, ল্যাপারোস্কোপিক পিত্তথলির পাথর অপসারণ, হার্নিয়া মেশ রিপেয়ার এবং কলোরেক্টাল লেজার অপারেশন নিয়মিত পরিচালিত হচ্ছে।",
    "যেকোনো অস্ত্রোপচারের পূর্বে প্রি-অ্যানেসথেটিক চেকআপ (PAC) এবং খালি পেটে থাকার নিয়মাবলি (NPO Guidelines) সঠিকভাবে পালন না করলে রোগীর জীবননাশের ঝুঁকি দেখা দিতে পারে। রোগীর শারীরিক অবস্থা অনুযায়ী রক্তচাপ, ডায়াবেটিস এবং কিডনি কার্যক্ষমতা আগে থেকেই নিয়ন্ত্রণ করা জরুরি।",
    "হেলথ ক্লাবের ডিজিটাল মেম্বারশিপ থাকলে ফেনী সদরের নিবন্ধিত পার্টনার হাসপাতাল ও ডায়াগনস্টিক ল্যাবগুলোতে প্রি-অপারেটিভ প্যাথলজি টেস্ট, রক্ত পরীক্ষা, আল্ট্রাসাউন্ড এবং পোস্ট-অপারেটিভ কেবিন ভাড়ায় ১০-৩০% বিশেষ ছাড় নিশ্চিত থাকে।",
  ],
  surgicalCarePricingBn: {
    titleBn: "ফেনীর শীর্ষ অপারেশন ও সার্জিক্যাল প্রসিডিউরের ব্যয় প্যাকেজ ২০২৬",
    subtitleBn: "সাধারণ বাজার ফি এবং ফেনী সদরের পার্টনার হাসপাতালে হেলথ ক্লাবের মেম্বার সুবিধার স্বচ্ছ বিবরণ",
    packages: SURGICAL_PACKAGES,
  },
  surgeryGuideBn: FENI_SURGERY_HUB_DATA,
  faqs: [
    {
      questionBn: "ফেনীতে ল্যাপারোস্কোপিক পিত্তপাথরি (গলব্লাডার) অপারেশনের সুবিধা ও খরচ কত?",
      questionEn: "What are the advantages and cost of laparoscopic gallbladder surgery in Feni?",
      answerBn:
        "ল্যাপারোস্কোপিক কলিসিস্টেক্টমি পদ্ধতিতে পেট না কেটে ৩-৪টি ছোট ছিদ্র করে পিত্তথলির পাথর অপসারণ করা হয়। এর ফলে রক্তপাত ও অপারেশনের ব্যথা ন্যূনতম হয় এবং রোগী ২৪-৪৮ ঘণ্টার মধ্যে বাড়ি ফিরতে পারেন। ফেনী সদরের বেসরকারি হাসপাতালে সাধারণ বাজার প্যাকেজ খরচ ২৫,০০০ থেকে ৪৫,০০০ টাকার মধ্যে। হেলথ ক্লাব মেম্বাররা ফেনীর পার্টনার হাসপাতালে টেস্ট ও কেবিনে ১০-৩০% মেম্বার ছাড় পান।",
      answerEn:
        "Laparoscopic cholecystectomy removes the gallbladder through 3-4 tiny ports without large abdominal cuts, ensuring minimal blood loss, low postoperative pain, and discharge within 24-48 hours. Costs in Feni range from ৳25,000 to ৳45,000, with 10-30% member discounts at Health Club partner hospitals.",
    },
    {
      questionBn: "সিজারিয়ান বনাম নরমাল ডেলিভারি: কখন সিজার জরুরি এবং ফেনীতে কী সুবিধা রয়েছে?",
      questionEn: "Normal Delivery vs Cesarean: When is C-section medically indicated in Feni?",
      answerBn:
        "প্রসূতি চিকিৎসায় স্বাভাবিক প্রসব (নরমাল ডেলিভারি) সবসময় প্রথম অগ্রাধিকার। তবে ফিটাল ডিসট্রেস (বাচ্চার হৃদস্পন্দন কমে যাওয়া), উল্টো অবস্থান (ব্রীচ), প্লাসেন্টা প্রিভিয়া অথবা পূর্ববর্তী একাধিক সিজারের ক্ষেত্রে মা ও শিশুর জীবন রক্ষায় সিজার অপরিহার্য। ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সরকারিভাবে এবং এসএসকে রোডের পার্টনার হাসপাতালে আধুনিক এনআইসিইউ ব্যাকআপসহ সিজার প্যাকেজ পাওয়া যায়।",
      answerEn:
        "Normal vaginal delivery remains the first clinical choice. Cesarean section is life-saving during fetal distress, breech presentation, placenta previa, or prior repeat C-sections. Both nominal-fee Sadar Hospital OT and private packages with modern NICU support are available in Feni.",
    },
    {
      questionBn: "অপারেশনের আগে প্রি-অ্যানেসথেটিক চেকআপ (PAC) কেন বাধ্যতামূলক এবং কী কী টেস্ট করতে হয়?",
      questionEn: "Why is a Pre-Anesthetic Checkup (PAC) mandatory before surgery in Feni?",
      answerBn:
        "অ্যানেসথেসিয়ার ওষুধ নিরাপদভাবে রোগীর দেহে প্রয়োগ করার জন্য PAC স্ক্রিনিং বাধ্যতামূলক। এতে ইসিজি (হৃদরোগ যাচাই), সিবিসি (রক্তাল্পতা ও ইনফেকশন), ব্লাড সুগার, ক্রিয়েটিনিন (কিডনি ফাংশন), চেস্ট এক্স-রে এবং রক্ত গ্রুপিং ও ক্রস-ম্যাচিং করা হয়। এর ফলে ওটিতে অপ্রত্যাশিত জটিলতা এড়ানো যায়।",
      answerEn:
        "Pre-anesthetic evaluation (PAC) is vital to verify anesthesia tolerance. Core investigations include ECG, CBC, fasting blood sugar, serum creatinine, chest X-ray, and blood cross-matching to prevent intraoperative cardiopulmonary or renal surprises.",
    },
    {
      questionBn: "অপারেশনের পূর্বে খালি পেটে (NPO) থাকার বৈজ্ঞানিক নিয়ম কী এবং পানি খাওয়া যাবে কি?",
      questionEn: "What are the scientific NPO fasting rules before surgery regarding food and water?",
      answerBn:
        "আমেরিকান সোসাইটি অব অ্যানেসথেসিওলজিস্টস (ASA) গাইডলাইন অনুযায়ী, সাধারণ শক্ত ও চর্বিযুক্ত খাবার অপারেশনের অন্তত ৮ ঘণ্টা আগে বন্ধ করতে হয় এবং হালকা খাবারে ৬ ঘণ্টা। তবে অপারেশনের ২ ঘণ্টা পূর্ব পর্যন্ত বিশুদ্ধ পানি বা ডাবের পানির মতো স্বচ্ছ তরল সামান্য পান করা যায়। পাকস্থলীতে খাদ্য থাকলে অ্যানেসথেসিয়ার সময় তা ফুসফুসে ঢুকে মারাত্মক নিউমোনাইটিস ঘটাতে পারে।",
      answerEn:
        "Under ASA guidelines, heavy and fried meals require at least 8 hours of fasting, and light meals require 6 hours. Clear liquids like plain water are permissible up to 2 hours before induction to prevent aspiration pneumonitis while minimizing dehydration.",
    },
    {
      questionBn: "হার্নিয়া অপারেশনে প্রোলিন মেশ লাগানো কেন জরুরি এবং কতদিন বিশ্রাম নিতে হয়?",
      questionEn: "Why is synthetic prolene mesh necessary for hernia repair and recovery timeline?",
      answerBn:
        "হার্নিয়া অপারেশনে পেটের দুর্বল পেশির প্রাচীরে সিন্থেটিক 'মেশ' স্থাপন করলে হার্নিয়া পুনরায় ফিরে আসার (Recurrence) ঝুঁকি থাকে না বললেই চলে। অপারেশনের পর ২-৩ দিন হালকা বিশ্রাম নিয়ে স্বাভাবিক হাঁটাচলা করা যায়, তবে অন্তত ৩ মাস কোনো ভারী বস্তু তোলা বা অতিরিক্ত পেট ও কুঁচকিতে চাপ দেওয়া থেকে বিরত থাকতে হবে।",
      answerEn:
        "Prolene mesh reinforces the weakened abdominal muscular wall, drastically reducing hernia recurrence compared to simple suture repair. Patients resume light walking in 2-3 days but must avoid heavy weight lifting for at least 3 months.",
    },
    {
      questionBn: "চোখের ছানি ফ্যাকো অপারেশন ও পাইলস লেজার সার্জারিতে ডে-কেয়ার সুবিধার অর্থ কী?",
      questionEn: "What is day-care surgery for cataract phaco and laser piles treatment?",
      answerBn:
        "আধুনিক ফ্যাকো ও লেজার প্রযুক্তিতে কোনো বড় ধরনের কাটাছেঁড়া ও সেলাই লাগে না। ফলে রোগীকে হাসপাতালে কয়েক দিন ভর্তি থাকতে হয় না। অপারেশনের পর মাত্র ২-৩ ঘণ্টা পোস্ট-অপারেটিভ কেয়ারে রেখে চিকিৎসক নিশ্চিত হয়ে রোগীকে সেদিনই বাড়ি পাঠিয়ে দেন, যাকে ডে-কেয়ার সার্জারি বলা হয়।",
      answerEn:
        "Minimally invasive phacoemulsification and diode laser piles procedures require no surgical incisions or sutures. Patients are observed for only 2-3 hours post-op before returning home the very same day.",
    },
  ],
  clinicalSources: [
    {
      titleBn: "বিশ্ব স্বাস্থ্য সংস্থা: নিরাপদ সার্জারি চেকলিস্ট ও আন্তর্জাতিক প্রটোকল",
      titleEn: "WHO Guidelines for Safe Surgery: Safe Surgery Saves Lives",
      organization: "World Health Organization (WHO)",
      url: "https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery",
      type: "guideline",
    },
    {
      titleBn: "আমেরিকান সোসাইটি অব অ্যানেসথেসিওলজিস্টস: প্রি-অপারেটিভ ফাস্টিং ও অ্যানেসথেসিয়া নিরাপত্তা",
      titleEn: "ASA Practice Guidelines for Preoperative Fasting and Pulmonary Aspiration Prevention",
      organization: "American Society of Anesthesiologists (ASA)",
      url: "https://pubs.asahq.org/anesthesiology/article/126/3/376/19472/Practice-Guidelines-for-Preoperative-Fasting-and",
      type: "protocol",
    },
    {
      titleBn: "বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল: সার্জিক্যাল কোড অব কন্ডাক্ট",
      titleEn: "BMDC Code of Medical Ethics and Surgical Practice Regulations",
      organization: "Bangladesh Medical & Dental Council (BMDC)",
      url: "https://www.bmdc.org.bd",
      type: "regulatory",
    },
  ],
  relatedSlugs: [
    "feni-normal-delivery-and-cesarean-cost-guide",
    "laparoscopic-gallstone-and-hernia-surgery-guide-feni",
    "laser-piles-fissure-fistula-treatment-cost-in-feni",
    "feni-appendix-appendectomy-surgery-cost-guide",
    "feni-cataract-phaco-eye-surgery-cost-guide",
    "best-surgeons-in-feni",
    "feni-sadar-hospital-guide",
  ],
};
