/**
 * Central dictionary mapping legacy, review doctor variants, and English suffix slugs
 * to their verified canonical doctor slugs in Health Club database.
 */
export const DOCTOR_SLUG_ALIASES: Record<string, string> = {
  // Dental
  "dr-zahid-hossain-mojumder": "dr-jahid-hossain-mojumder",
  "dr-shuvo-mojumder": "dr-shuvo-majumder",
  "dr-md-kamal-uddin-mojumder": "dr-md-kamal-uddin-majumder",

  // Gynecology & Obstetrics
  "dr-kamrun-nahar-roli": "asst-prof-dr-kamrun-nahar-rli",
  "dr-salma-akter-gynecologist": "asst-prof-dr-kamrun-nahar-rli",
  "dr-rokeya-begum-gynecology": "asst-prof-dr-kamrun-nahar-rli",
  "dr-rokeya-begum-radiologist": "asst-prof-dr-kamrun-nahar-rli",
  "asst-prof-dr-asma-akter-2": "asst-prof-dr-asma-akter",
  "asst-prof-dr-mumtahena-amir-2": "asst-prof-dr-mumtahena-amir",

  // Orthopedics
  "dr-md-iqbal-hossain-orthopedic": "dr-md-iqbal-hossain",
  "dr-md-iqbal-hossain-2": "dr-md-iqbal-hossain",
  "dr-md-iqbal-hossain-nephrologist": "dr-saiful-ahsan-rana",
  "dr-md-mominul-islam-sohag-2": "dr-md-mominul-islam-sohag",

  // Medicine & Hepatology
  "dr-md-kamrul-hasan-medicine": "dr-md-kamrul-hasan",
  "dr-md-kamrul-hasan-2": "dr-md-kamrul-hasan",
  "dr-md-rashedul-hasan-2": "dr-md-rashedul-hasan",
  "dr-motaher-uddin-chowdhury-sumn": "dr-motaher-uddin-chowdhury-sumon",
  "doc_a5df5a14": "dr-motaher-uddin-chowdhury-sumon",
  "dr-motaher-uddin-chowdhury": "dr-motaher-uddin-chowdhury-sumon",
  "assoc-prof-dr-prshant-kumar-shil": "assoc-prof-dr-prashanta-kumar-shill",
  "doc_fenir_379": "assoc-prof-dr-prashanta-kumar-shill",
  "dr-prashanta-kumar-shill": "assoc-prof-dr-prashanta-kumar-shill",
  "dr-prashanta-kumar-shil": "assoc-prof-dr-prashanta-kumar-shill",
  "assoc-prof-dr-prashanta-kumar-shil": "assoc-prof-dr-prashanta-kumar-shill",

  // Diabetes & Endocrinology
  "dr-md-kabir-hossain-endocrinologist": "dr-md-kabir-hossain",

  // Urology
  "dr-md-fahmidul-haque-rion": "dr-md-fahmidul-hoque-rion",
  "dr-md-fahmidul-hoque-rion-2": "dr-md-fahmidul-hoque-rion",

  // Dermatology
  "dr-fatematuz-zohra-antara": "dr-fatematuj-johra-ontra",

  // Gastroenterology & Hepatology
  "dr-ashim-kumar-saha": "assoc-prof-dr-osim-kumar-saha",
  "dr-asim-kumar-saha": "assoc-prof-dr-osim-kumar-saha",
  "osim-kumar-saha": "assoc-prof-dr-osim-kumar-saha",

  // Medicine & Internal Care
  "dr-zobayer-hossain": "dr-jobayer-hossain-tarek",
  "dr-jobayer-hossain": "dr-jobayer-hossain-tarek",
  "dr-zobayer-hossain-tarek": "dr-jobayer-hossain-tarek",
  "zobayer-hossain": "dr-jobayer-hossain-tarek",

  // Gynecology
  "dr-nilufa-sultana-feni": "dr-nilufa-sultana",

  // Psychiatry
  "dr-mohammad-shahadat-hossain": "asst-prof-dr-mohammad-shahadat-hossain",
  "dr-mohammad-shahadat-hossain-psychiatrist": "asst-prof-dr-mohammad-shahadat-hossain",

  // Cardiology
  "dr-md-nizam-uddin-cardiologist": "dr-muhammad-belal-hossain",
  "doc_ddlab_35": "dr-md-nazmul-hasan-sammi",
  "dr-md-nazmul-hasan": "dr-md-nazmul-hasan-sammi",
  "dr-nazmul-hasan-sammi": "dr-md-nazmul-hasan-sammi",

  // Neurology
  "dr-md-nazmul-hasan-neurologist": "dr-osim-kumar-chowdhury",
  "dr-osim-kumar-chowdhury-2": "dr-osim-kumar-chowdhury",
  "asst-prof-dr-deoyan-mushfikur-rahman-2": "asst-prof-dr-deoyan-mushfikur-rahman",

  // Nephrology
  "dr-e-ke-em-saifur-rahman-2": "dr-e-ke-em-saifur-rahman",

  // Surgery
  "dr-md-saiful-islam-surgeon": "dr-md-harun-or-rshid",
  "dr-tanbhir-ahmed-snet-2": "dr-tanbhir-ahmed-snet",
  "asst-prof-dr-em-ke-em-fysl-kader-chowdhury-2": "asst-prof-dr-em-ke-em-fysl-kader-chowdhury",

  // ENT
  "dr-md-saiful-islam-ent": "dr-asif-uddin",
  "dr-mohammad-zahirul-islam-ent": "dr-asif-uddin",
  "asst-prof-dr-sirajul-munir-ohi-2": "asst-prof-dr-sirajul-munir-ohi",

  // Eye
  "dr-md-rafiqul-islam-eye": "dr-brj-gopal-pal",
  "dr-champa-kundu-2": "dr-champa-kundu",
  "dr-shmishtha-de-2": "dr-shmishtha-de",

  // Pediatrics
  // Dr. Gazi Golam Mostafa
  "dr-gazi-golam-mostafa": "asst-prof-dr-gaji-golam-mostfa",
  "gazi-golam-mostafa": "asst-prof-dr-gaji-golam-mostfa",
  "dr-golam-mostafa": "asst-prof-dr-gaji-golam-mostfa",
  "asst-prof-dr-gazi-golam-mostafa": "asst-prof-dr-gaji-golam-mostfa",
  "dr-gazi-golam-mostofa": "asst-prof-dr-gaji-golam-mostfa",
  "ali-newaz-dr-gazi-golam-mostafa": "asst-prof-dr-gaji-golam-mostfa",

  // Prof. Dr. Bimal Chandra Das
  "dr-bimal-chandra-das": "prof-dr-biml-chandra-das",
  "dr-bimal": "prof-dr-biml-chandra-das",
  "bimal-chandra-das": "prof-dr-biml-chandra-das",
  "dr-bimal-das": "prof-dr-biml-chandra-das",
  "prof-dr-bimal-chandra-das": "prof-dr-biml-chandra-das",
  "uposhom-dr-bimal": "prof-dr-biml-chandra-das",
  "uposhom-hospital-dr-bimal": "prof-dr-biml-chandra-das",

  // Prof. Dr. A.S.M. Waliullah
  "dr-waliullah": "prof-dr-e-es-em-oyali-ulyah",
  "dr-oliullah": "prof-dr-e-es-em-oyali-ulyah",
  "waliullah": "prof-dr-e-es-em-oyali-ulyah",
  "oliullah": "prof-dr-e-es-em-oyali-ulyah",
  "prof-dr-asm-waliullah": "prof-dr-e-es-em-oyali-ulyah",
  "dr-asm-waliullah": "prof-dr-e-es-em-oyali-ulyah",
  "dr-asm-wali-ullah": "prof-dr-e-es-em-oyali-ulyah",
  "dr-haidar-clinic-waliullah": "prof-dr-e-es-em-oyali-ulyah",

  // Dr. Md. Asiful Amin
  "dr-asiful-amin": "dr-md-asiful-amin",
  "asiful-amin": "dr-md-asiful-amin",
  "dr-asiful-amin-feni": "dr-md-asiful-amin",
  "dr-md-asiful-amin-feni": "dr-md-asiful-amin",
  "fmc-dr-asiful-amin": "dr-md-asiful-amin",

  // Other Pediatrics
  "dr-arman-bin-abdullah": "asst-prof-dr-arman-bin-abdullah",
  "arman-bin-abdullah": "asst-prof-dr-arman-bin-abdullah",
  "dr-jahangir-alam": "assoc-prof-dr-jahanggir-alam",
  "jahangir-alam": "assoc-prof-dr-jahanggir-alam",
  "concept-plus-dr-jahangir-alam": "assoc-prof-dr-jahanggir-alam",
  "dr-md-ziauddin-ahmed": "dr-piyas-kanti-pal",
  "dr-jannatul-ferdous-2": "dr-jannatul-ferdous",

  // Nutrition
  "sayma-akter-2": "sayma-akter",

  // Explicit Bengali Doctor Slugs (Google Indexed URL Deduplication & 301 Consolidation)
  "সহকারী-অধ্যাপিকা-ডা-আরেফিন-আরিফ-নিপা": "asst-odhyapika-dr-arefin-arif-nipa",
  "সহকারী-অধ্যাপিকা-ডাঃ-আরেফিন-আরিফ-নিপা": "asst-odhyapika-dr-arefin-arif-nipa",
  "সহকারী-অধ্যাপিকা-ডা-আরেফিন-আরিফ-(নিপা)": "asst-odhyapika-dr-arefin-arif-nipa",
  "সহকারী-অধ্যাপিকা-ডাঃ-আরেফিন-আরিফ-(নিপা)": "asst-odhyapika-dr-arefin-arif-nipa",
  "সহকারী-অধ্যাপিকা-ডা-আরেফিন-আরিফ": "asst-odhyapika-dr-arefin-arif-nipa",
  "সহকারী-অধ্যাপিকা-ডাঃ-আরেফিন-আরিফ": "asst-odhyapika-dr-arefin-arif-nipa",
  "ডা-রাজু-চন্দ্র-সরকার": "dr-raju-chandra-sarkar",
  "ডাঃ-রাজু-চন্দ্র-সরকার": "dr-raju-chandra-sarkar",
  "ডা-রাজু-চন্দ্র-সরকার-২": "dr-raju-chandra-sarkar",
  "ডাঃ-রাজু-চন্দ্র-সরকার-২": "dr-raju-chandra-sarkar",

  // Orthopedics - Dr. Md. Munir Hossain
  "ডা-মনির-হোসেন": "dr-md-munir-hossain",
  "ডাঃ-মনির-হোসেন": "dr-md-munir-hossain",
  "ডা-মুনির-হোসেন": "dr-md-munir-hossain",
  "ডাঃ-মুনির-হোসেন": "dr-md-munir-hossain",
  "ডাঃ-মোঃ-মুনির-হোসেন": "dr-md-munir-hossain",
  "ডা-মোঃ-মুনির-হোসেন": "dr-md-munir-hossain",
  "dr-mnir-hossain": "dr-md-munir-hossain",
  "dr-monir-hossain": "dr-md-munir-hossain",
  "dr-munir-hossain": "dr-md-munir-hossain",

  // Review & Cross-Reference Aliases
  "dr-joynob-akter-munny": "dr-joynab-akter-munni",
  "dr-md-harun-or-rashid": "dr-md-harun-or-rshid",
  "dr-md-abdul-kuddus-shohag": "dr-md-abdul-kuddus-sohag",
  "dr-md-morfudul-islam-maruf": "assoc-prof-dr-md-mrfudul-islam-maruf",
  "dr-moinul-mahmud": "dr-moinul-mahmud-sunny",
  "dr-s-m-riyasad-shahabuddin": "dr-es-em-riyasad-shahabuddin",
  "dr-mohammad-abdul-matin": "asst-prof-dr-mohammad-abdul-mtin",
  "assoc-prof-dr-asim-kumar-saha": "assoc-prof-dr-osim-kumar-saha",
  "asst-prof-dr-tahira-benzir": "asst-prof-dr-tahira-benjir",
  "dr-tahira-benzir": "asst-prof-dr-tahira-benjir",
  "dr-tahira-benjir": "asst-prof-dr-tahira-benjir",
  "doc_tahira_benazir": "asst-prof-dr-tahira-benjir",
  "dr-akm-shahjahan-eye": "/consultants/department/eye",
  "dr-farhana-sharmin-dental": "/consultants/department/dental",
  "dr-tareq-mahmud-surgeon": "/consultants/department/surgery",
  "dr-tahmina-sultana-nila": "/consultants/department/gynecology",
  "doc_fenir_320": "/consultants/department/gynecology",
  "doc_fenir_945": "/consultants/department/gynecology",
  "doc_fenir_901": "/consultants/department/gynecology",
  "dr-shamima-nasrin": "/consultants/department/gynecology",
  "dr-najnin-akter-rumi": "/consultants/department/gynecology",
  "dr-rashedul-islam-diabetic": "dr-rashedul-islam",
  "dr-nusrat-jahan-retina": "dr-nusrat-jahan",
  "dr-md-kamrul-hasan-pt": "dr-md-kamrul-hasan",
  "dr-md-kamrul-hasan-cardiology": "dr-md-kamrul-hasan",
  "rmo-dr-iqbal-hossain-bhuiyan": "dr-iqbal-hossain-bhuiyan",
  "asst-prof-dr-golam-sadruddin-shamim": "asst-prof-dr-golam-sdruddin-shamim",
  "doc_fenir_795_nila": "dr-nila-bhoumik",
  "doc_fenir_801_oni": "dr-nurul-huda-oni",

  // Pediatrics - Bengali Aliases & Search Intent Normalization
  "সহকারী-অধ্যাপক-ডাঃ-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "সহকারী-অধ্যাপক-ডা-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "ডাঃ-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "ডা-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "ডাক্তার-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "গাজী-গোলাম-মোস্তফা-ফেনী": "asst-prof-dr-gaji-golam-mostfa",
  "শিশু-ডাক্তার-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",
  "আলী-নেওয়াজ-মেডিকেল-হল-গাজী-গোলাম-মোস্তফা": "asst-prof-dr-gaji-golam-mostfa",

  "অধ্যাপক-ডাঃ-বিমল-চন্দ্র-দাস": "prof-dr-biml-chandra-das",
  "অধ্যাপক-ডা-বিমল-চন্দ্র-দাস": "prof-dr-biml-chandra-das",
  "ডাঃ-বিমল-চন্দ্র-দাস": "prof-dr-biml-chandra-das",
  "ডা-বিমল-চন্দ্র-দাস": "prof-dr-biml-chandra-das",
  "ডাক্তার-বিমল-চন্দ্র-দাস": "prof-dr-biml-chandra-das",
  "ডাক্তার-বিমল": "prof-dr-biml-chandra-das",
  "ডাঃ-বিমল": "prof-dr-biml-chandra-das",
  "ডা-বিমল": "prof-dr-biml-chandra-das",
  "উপশম-হাসপাতাল-ডাক্তার-বিমল": "prof-dr-biml-chandra-das",
  "উপশম-হাসপাতাল-ডাঃ-বিমল": "prof-dr-biml-chandra-das",

  "ডাক্তার-অলিউল্লাহ": "prof-dr-e-es-em-oyali-ulyah",
  "ডাঃ-অলিউল্লাহ": "prof-dr-e-es-em-oyali-ulyah",
  "ডা-অলিউল্লাহ": "prof-dr-e-es-em-oyali-ulyah",
  "অলিউল্লাহ-ফেনী": "prof-dr-e-es-em-oyali-ulyah",
  "ওয়ালী-উল্লাহ": "prof-dr-e-es-em-oyali-ulyah",
  "ওয়ালী-উল্যাহ্": "prof-dr-e-es-em-oyali-ulyah",
  "ডাঃ-ওয়ালী-উল্যাহ্": "prof-dr-e-es-em-oyali-ulyah",
  "ডা-ওয়ালী-উল্যাহ্": "prof-dr-e-es-em-oyali-ulyah",
  "অধ্যাপক-ডাঃ-এ-এস-এম-ওয়ালী-উল্যাহ্": "prof-dr-e-es-em-oyali-ulyah",
  "অধ্যাপক-ডা-এ-এস-এম-ওয়ালী-উল্যাহ্": "prof-dr-e-es-em-oyali-ulyah",

  "ডাঃ-আসিফুল-আমিন": "dr-md-asiful-amin",
  "ডা-আসিফুল-আমিন": "dr-md-asiful-amin",
  "ডাক্তার-আসিফুল-আমিন": "dr-md-asiful-amin",
  "আসিফুল-আমিন": "dr-md-asiful-amin",
  "আসিফুল-আমিন-ফেনী": "dr-md-asiful-amin",
  "শিশু-ডাক্তার-আসিফুল-আমিন": "dr-md-asiful-amin",
};

/**
 * Dictionary mapping legacy English and Bengali department slugs
 * to their verified canonical department slugs in Health Club.
 */
export const DEPARTMENT_SLUG_ALIASES: Record<string, string> = {
  // ENT
  "ent-head-neck": "ent",
  "ইএনটি": "ent",
  "নাক-কান-গলা": "ent",
  "নাক-কান-গলা-ও-হেড-নেক-সার্জন": "ent",

  // Pediatrics
  "pediatric": "pediatrics",
  "pediatrics-child": "pediatrics",
  "শিশু": "pediatrics",
  "শিশু-রোগ": "pediatrics",
  "শিশু-ও-নবজাতক": "pediatrics",
  "শিশু-ও-নবজাতক-রোগ-বিশেষজ্ঞ": "pediatrics",

  // Gynecology
  "gynecology-obstetrics": "gynecology",
  "গাইনী": "gynecology",
  "গাইনি": "gynecology",
  "স্ত্রী-রোগ": "gynecology",
  "গাইনী-ও-প্রসূতি": "gynecology",
  "গাইনী-ও-প্রসূতি-বিশেষজ্ঞ": "gynecology",

  // Dermatology
  "dermatology-venereology": "dermatology",
  "চর্ম": "dermatology",
  "চর্ম-ও-যৌন": "dermatology",
  "চর্ম-এলার্জি-ও-যৌনরোগ": "dermatology",
  "চর্ম-এলার্জি-ও-যৌনরোগ-বিশেষজ্ঞ": "dermatology",

  // Medicine, Neurology & Pulmonology
  "general-medicine": "medicine",
  "internal-medicine": "medicine",
  "pulmonology": "medicine",
  "hematology": "medicine",
  "neurology": "medicine",
  "মেডিসিন": "medicine",
  "মেডিসিন-বিশেষজ্ঞ": "medicine",

  // Cardiology
  "cardiology-heart": "cardiology",
  "কার্ডিওলজি": "cardiology",
  "হৃদরোগ": "cardiology",
  "কার্ডিওলজি-ও-হৃদরোগ-বিশেষজ্ঞ": "cardiology",

  // Eye
  "ophthalmology": "eye",
  "ophthalmology-eye": "eye",
  "চক্ষু": "eye",
  "চোখ": "eye",
  "চক্ষু-বিশেষজ্ঞ": "eye",

  // Orthopedics
  "orthopedics-trauma": "orthopedics",
  "হাড়-জোড়া": "orthopedics",
  "অর্থোপেডিকস": "orthopedics",

  // Surgery
  "general-surgery": "surgery",
  "general-laparoscopic-surgery": "surgery",
  "সার্জারি": "surgery",
  "জেনারেল-সার্জারি": "surgery",

  // Nephrology & Urology
  "nephrology-kidney": "nephrology",
  "urology": "nephrology",
  "urology-care": "nephrology",
  "ইউরোলজি": "nephrology",
  "কিডনি": "nephrology",
  "কিডনি-রোগ": "nephrology",

  // Hepatology & Gastroenterology
  "gastroenterology": "hepatology",
  "gastroenterology-liver": "hepatology",
  "হেপাটোলজি": "hepatology",
  "লিভার": "hepatology",
  "গ্যাস্ট্রোএন্টারোলজি": "hepatology",

  // Dental
  "dental-care": "dental",
  "ডেন্টাল": "dental",
  "দাঁত": "dental",

  // Diabetes & Endocrinology
  "endocrinology": "diabetes",
  "diabetes-endocrinology": "diabetes",
  "diabetes-hormone": "diabetes",
  "thyroid": "diabetes",
  "thyroid-doctor": "diabetes",
  "thyroid-specialist": "diabetes",
  "ডায়াবেটিস": "diabetes",
  "ডায়াবেটিস": "diabetes",
  "থাইরয়েড": "diabetes",
  "থাইরয়েড": "diabetes",
  "হরমোন": "diabetes",

  // Physical Medicine & Rehabilitation
  "physical-medicine-rehabilitation": "physical-medicine",
  "physical-medicine-doctor-in-feni": "physical-medicine",
  "physical-medicine-feni": "physical-medicine",
  "rehabilitation": "physical-medicine",
  "pain-medicine": "physical-medicine",
  "ফিজিক্যাল-মেডিসিন": "physical-medicine",
  "বাত-ব্যথা-ও-ফিজিক্যাল-মেডিসিন": "physical-medicine",

  // Psychiatry
  "psychiatry-mental": "psychiatry",
  "মনোরোগ": "psychiatry",
  "মানসিক-রোগ": "psychiatry",

  // Nutrition
  "nutrition-diet": "nutrition",
  "পুষ্টি": "nutrition",
  "ডায়েট": "nutrition",
};

import { generateDoctorSlug } from "../lib/slugify";

/**
 * Resolves a requested doctor slug (which may be a legacy alias, Bengali-encoded string,
 * or raw Bengali name) to its verified canonical English slug.
 * Returns the canonical slug if a redirect is required, or null if the slug is already canonical.
 */
export function resolveCanonicalDoctorSlug(rawSlug: string): string | null {
  if (!rawSlug) return null;

  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    // Keep raw
  }

  const normalizedDecoded = decoded.toLowerCase().trim();
  const normalizedRaw = rawSlug.toLowerCase().trim();

  // 1. Direct dictionary match in DOCTOR_SLUG_ALIASES
  const directMatch =
    DOCTOR_SLUG_ALIASES[normalizedDecoded] ||
    DOCTOR_SLUG_ALIASES[normalizedRaw];
  if (directMatch) {
    return directMatch !== normalizedRaw && directMatch !== normalizedDecoded
      ? directMatch
      : null;
  }

  // 2. Check for Bengali characters or Bengali URL encoding
  const hasBengali = /[\u0980-\u09FF]/.test(decoded) || /%E0%A[67]/i.test(rawSlug);
  if (hasBengali) {
    const transliterated = generateDoctorSlug(decoded);
    if (transliterated) {
      const aliasTarget = DOCTOR_SLUG_ALIASES[transliterated] || transliterated;
      return aliasTarget !== normalizedRaw && aliasTarget !== normalizedDecoded
        ? aliasTarget
        : null;
    }
  }

  return null;
}

/**
 * Resolves a requested department slug to its canonical English slug.
 * Returns the canonical department slug if a redirect is required, or null if already canonical.
 */
export function resolveCanonicalDepartmentSlug(rawSlug: string): string | null {
  if (!rawSlug) return null;

  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    // Keep raw
  }

  const normalizedDecoded = decoded.toLowerCase().trim();
  const normalizedRaw = rawSlug.toLowerCase().trim();

  const match =
    DEPARTMENT_SLUG_ALIASES[normalizedDecoded] ||
    DEPARTMENT_SLUG_ALIASES[normalizedRaw];
  if (match) {
    return match !== normalizedRaw && match !== normalizedDecoded ? match : null;
  }

  return null;
}
