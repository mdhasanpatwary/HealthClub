/**
 * Doctor Name Phonetic Transliteration & Search Alias Engine
 * Supports Bengali <-> English transliteration, honorific prefixes, common abbreviations,
 * and high-intent local search combinations for Google, Bing, ChatGPT, and Perplexity.
 */

// Common honorific prefixes in Bengali
const BANGLA_PREFIX_REGEX = /^(ডা\.|ডাঃ|ডাক্তার|প্রফেসর\s+ডা\.|অধ্যাপক\s+ডা\.|সহযোগী\s+অধ্যাপক\s+ডা\.|সহকারী\s+অধ্যাপক\s+ডা\.|মেজর\s+ডা\.|কর্নেল\s+ডা\.|ব্রিগেডিয়ার\s+ডা\.|অধ্যাপক|প্রফেসর)\s*/i;

// Common honorific prefixes in English
const ENGLISH_PREFIX_REGEX = /^(dr\.|dr|doctor|prof\.\s+dr\.|prof\.\s+doctor|professor\s+dr\.|professor\s+doctor|assoc\.\s+prof\.\s+dr\.|asst\.\s+prof\.\s+dr\.|major\s+dr\.|col\.\s+dr\.|brig\.\s+dr\.|consultant)\s*/i;

/**
 * Strips doctor honorific prefixes from a Bengali name.
 */
export function stripDoctorPrefixBn(name: string): string {
  return (name || "").replace(BANGLA_PREFIX_REGEX, "").trim();
}

/**
 * Strips doctor honorific prefixes from an English name.
 */
export function stripDoctorPrefixEn(name: string): string {
  return (name || "").replace(ENGLISH_PREFIX_REGEX, "").trim();
}

/**
 * Common phonetic token dictionary for Bangladeshi doctor names.
 */
const BN_TO_EN_TOKEN_MAP: Record<string, string[]> = {
  "মোঃ": ["Md.", "Md", "Mohammad", "Mohammed"],
  "মো:": ["Md.", "Md", "Mohammad", "Mohammed"],
  "মোহাম্মদ": ["Mohammad", "Mohammed", "Md.", "Md"],
  "মোহাম্মাদ": ["Mohammad", "Mohammed", "Md.", "Md"],
  "আহমেদ": ["Ahmed", "Ahamed", "Ahammad"],
  "আহমদ": ["Ahmed", "Ahamed"],
  "হোসেন": ["Hossain", "Hussain", "Hosen"],
  "হোসাইন": ["Hossain", "Hussain"],
  "রহমান": ["Rahman", "Rehman"],
  "রেহমান": ["Rahman", "Rehman"],
  "চৌধুরী": ["Chowdhury", "Choudhury", "Chowdhuri"],
  "চৌধুরি": ["Chowdhury", "Choudhury"],
  "মজুমদার": ["Mazumder", "Majumder", "Mazumdar", "Majumdar"],
  "খান": ["Khan"],
  "আলী": ["Ali"],
  "আলি": ["Ali"],
  "হাসান": ["Hasan", "Hassan"],
  "ইসলাম": ["Islam"],
  "আলম": ["Alam"],
  "উদ্দীন": ["Uddin"],
  "উদ্দিন": ["Uddin"],
  "হক": ["Haque", "Haq"],
  "খাতুন": ["Khatun"],
  "আক্তার": ["Akter", "Aktar", "Akhtar"],
  "আখতার": ["Akter", "Akhtar"],
  "সুলতana": ["Sultana"],
  "সুলতানা": ["Sultana"],
  "বেগম": ["Begum"],
  "সিদ্দিকী": ["Siddique", "Siddiqui", "Siddik"],
  "সিদ্দিক": ["Siddique", "Siddik"],
  "ভূঁইয়া": ["Bhuiyan", "Bhuya"],
  "পাটওয়ারী": ["Patwary", "Patwari"],
  "মাহমুদ": ["Mahmud", "Mahmood"],
  "ফারুক": ["Faruk", "Farooq"],
  "জসীম": ["Jasim", "Jashim"],
  "মিয়া": ["Miah", "Mian"],
  "মিঞা": ["Miah", "Mian"],
  "শাহ": ["Shah"],
  "তারেক": ["Tareq", "Tariq", "Tareque"],
  "আনোয়ার": ["Anwar", "Anowar"],
  "মোস্তফা": ["Mostafa", "Mustafa"],
  "কবির": ["Kabir"],
  "সাইফুল": ["Saiful"],
  "জাহিদ": ["Zahid"],
  "ইকবাল": ["Iqbal"],
  "নাজমুল": ["Nazmul"],
  "নজরুল": ["Nazrul"],
  "ফখরুল": ["Fakhrul"],
  "কামরুল": ["Kamrul"],
  "শামীম": ["Shamim"],
  "মুরাদ": ["Murad"],
  "মারুফ": ["Maruf", "Maroof"],
  "সাকিব": ["Sakib", "Shakib"],
  "সাদিয়া": ["Sadia"],
  "শারমিন": ["Sharmin"],
  "ইমরান": ["Imran"],
  "সুমন": ["Suman", "Sumon"],
  "রফিক": ["Rafiq", "Rafique"],
  "শফিক": ["Shafiq", "Shafique"],
  "ফরহাদ": ["Farhad"],
  "রশিদ": ["Rashid"],
  "রশীদ": ["Rashid"],
  "করিম": ["Karim"],
  "ফারহানা": ["Farhana"],
  "রোকেয়া": ["Rokeya"],
  "নাসরিন": ["Nasrin", "Nasreen"],
  "নাসরীন": ["Nasrin", "Nasreen"],
  "তাহমিনা": ["Tahmina"],
  "শরীফ": ["Sharif", "Shareef"],
  "শরিফ": ["Sharif", "Shareef"],
  "ফয়সাল": ["Faisal", "Faysal"],
  "মাসুদ": ["Masud", "Masood"],
  "খালেদ": ["Khaled"],
  "হাবিব": ["Habib"],
  "আরিফ": ["Arif"],
  "মনির": ["Monir"],
  "বেলাল": ["Belal"],
  "হারুন": ["Harun"],
  "সেলিম": ["Selim", "Salim"],
  "রুবেল": ["Rubel"],
  "জাহাঙ্গীর": ["Jahangir"],
  "শাহিন": ["Shahin", "Shaheen"],
  "শাহীন": ["Shahin", "Shaheen"],
  "মিজান": ["Mizan"],
  "নূর": ["Noor", "Nur"],
  "কাউসার": ["Kawsar", "Kausar"],
  "মাহবুব": ["Mahbub"],
  "এনামুল": ["Enamul"],
  "আতিক": ["Atik", "Ateeq"],
  "আশরাফ": ["Ashraf"],
  "বোরহান": ["Borhan", "Burhan"],
};

const EN_TO_BN_TOKEN_MAP: Record<string, string[]> = {
  md: ["মোঃ", "মোহাম্মদ"],
  mohammad: ["মোহাম্মদ", "মোঃ"],
  mohammed: ["মোহাম্মদ", "মোঃ"],
  ahmed: ["আহমেদ", "আহমদ"],
  ahamed: ["আহমেদ"],
  hossain: ["হোসেন", "হোসাইন"],
  hussain: ["হোসেন", "হোসাইন"],
  hosen: ["হোসেন"],
  rahman: ["রহমান"],
  rehman: ["রহমান"],
  chowdhury: ["চৌধুরী"],
  choudhury: ["চৌধুরী"],
  mazumder: ["মজুমদার"],
  majumder: ["মজুমদার"],
  khan: ["খান"],
  ali: ["আলী", "আলি"],
  hasan: ["হাসান"],
  hassan: ["হাসান"],
  islam: ["ইসলাম"],
  alam: ["আলম"],
  uddin: ["উদ্দীন", "উদ্দিন"],
  haque: ["হক"],
  haq: ["হক"],
  khatun: ["খাতুন"],
  akter: ["আক্তার"],
  aktar: ["আক্তার"],
  sultana: ["সুলতানা"],
  begum: ["বেগম"],
  siddique: ["সিদ্দিকী"],
  bhuiyan: ["ভূঁইয়া"],
  patwary: ["পাটওয়ারী"],
  patwari: ["পাটওয়ারী"],
  jasim: ["জসীম"],
  jashim: ["জসীম"],
  shah: ["শাহ"],
  tareq: ["তারেক"],
  anwar: ["আনোয়ার"],
  mostafa: ["মোস্তফা"],
  kabir: ["কবির"],
  saiful: ["সাইফুল"],
  zahid: ["জাহিদ"],
  iqbal: ["ইকবাল"],
  nazmul: ["নাজমুল"],
  nazrul: ["নজরুল"],
  shamim: ["শামীম"],
  murad: ["মুরাদ"],
  farhana: ["ফারহানা"],
  nasrin: ["নাসরিন"],
  tahmina: ["তাহমিনা"],
  sharif: ["শরীফ"],
  faisal: ["ফয়সাল"],
  masud: ["মাসুদ"],
  arif: ["আরিফ"],
  selim: ["সেলিম"],
  jahangir: ["জাহাঙ্গীর"],
  shahin: ["শাহিন"],
  mizan: ["মিজান"],
  mahbub: ["মাহবুব"],
  enamul: ["এনামুল"],
};

/**
 * Generates transliterated English name candidates from a Bengali name.
 */
function transliterateBnToEn(cleanBn: string): string[] {
  const tokens = cleanBn.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const candidates: string[][] = tokens.map((token) => {
    const mapped = BN_TO_EN_TOKEN_MAP[token];
    return mapped && mapped.length > 0 ? mapped : [token];
  });

  // Combine top choices
  const result: string[] = [];
  const primaryEn = candidates.map((c) => c[0]).join(" ");
  result.push(primaryEn);

  // If first token is Md/Mohammad, generate both Md and Mohammad versions
  if (candidates[0] && (candidates[0].includes("Md.") || candidates[0].includes("Mohammad"))) {
    const rest = candidates.slice(1).map((c) => c[0]).join(" ");
    result.push(`Md. ${rest}`);
    result.push(`Md ${rest}`);
    result.push(`Mohammad ${rest}`);
  }

  return Array.from(new Set(result));
}

/**
 * Generates transliterated Bengali name candidates from an English name.
 */
function transliterateEnToBn(cleanEn: string): string[] {
  const tokens = cleanEn.toLowerCase().replace(/[.,]/g, "").split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const candidates: string[][] = tokens.map((token) => {
    const mapped = EN_TO_BN_TOKEN_MAP[token];
    return mapped && mapped.length > 0 ? mapped : [token];
  });

  const result: string[] = [];
  const primaryBn = candidates.map((c) => c[0]).join(" ");
  result.push(primaryBn);

  // If first token has Md/Mohammad variants
  if (candidates[0] && candidates[0].includes("মোঃ") && candidates[0].includes("মোহাম্মদ")) {
    const rest = candidates.slice(1).map((c) => c[0]).join(" ");
    result.push(`মোঃ ${rest}`);
    result.push(`মোহাম্মদ ${rest}`);
  }

  return Array.from(new Set(result));
}

/**
 * Returns clean name aliases and transliterations for a doctor.
 * Suitable for Schema.org `alternateName` and entity linking.
 */
export function generateDoctorSeoAliases(
  nameBn: string,
  nameEn?: string | null
): string[] {
  const cleanBn = stripDoctorPrefixBn(nameBn);
  const cleanEn = nameEn ? stripDoctorPrefixEn(nameEn) : "";

  const aliases: Set<string> = new Set();

  // 1. Bengali Aliases
  if (cleanBn) {
    aliases.add(nameBn.trim());
    aliases.add(cleanBn);
    aliases.add(`ডা. ${cleanBn}`);
    aliases.add(`ডাঃ ${cleanBn}`);
    aliases.add(`ডাক্তার ${cleanBn}`);

    // Prefix variations for abbreviations
    if (cleanBn.includes("মোঃ")) {
      const expanded = cleanBn.replace(/মোঃ/g, "মোহাম্মদ").trim();
      aliases.add(expanded);
      aliases.add(`ডা. ${expanded}`);
      aliases.add(`ডাঃ ${expanded}`);
      aliases.add(`ডাক্তার ${expanded}`);
    } else if (cleanBn.includes("মোহাম্মদ")) {
      const contracted = cleanBn.replace(/মোহাম্মদ/g, "মোঃ").trim();
      aliases.add(contracted);
      aliases.add(`ডা. ${contracted}`);
    }
  }

  // 2. English Aliases
  if (cleanEn) {
    aliases.add(nameEn!.trim());
    aliases.add(cleanEn);
    aliases.add(`Dr. ${cleanEn}`);
    aliases.add(`Dr ${cleanEn}`);
    aliases.add(`Doctor ${cleanEn}`);

    // Handle Mohammad vs Md / Md. variations
    if (/\b(md\.|md)\b/i.test(cleanEn)) {
      const expanded = cleanEn.replace(/\b(md\.|md)\b/gi, "Mohammad").replace(/\s+/g, " ").trim();
      aliases.add(expanded);
      aliases.add(`Dr. ${expanded}`);
      aliases.add(`Dr ${expanded}`);
      aliases.add(`Doctor ${expanded}`);
    } else if (/\b(mohammad|mohammed)\b/i.test(cleanEn)) {
      const contracted = cleanEn.replace(/\b(mohammad|mohammed)\b/gi, "Md.").replace(/\s+/g, " ").trim();
      const contractedNoDot = cleanEn.replace(/\b(mohammad|mohammed)\b/gi, "Md").replace(/\s+/g, " ").trim();
      aliases.add(contracted);
      aliases.add(`Dr. ${contracted}`);
      aliases.add(`Dr ${contractedNoDot}`);
      aliases.add(`Dr. ${contractedNoDot}`);
    }

    // Phonetic variations: Hossain / Hussain / Hosen
    if (/hossain/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/hossain/gi, "Hussain"));
      aliases.add(`Dr. ${cleanEn.replace(/hossain/gi, "Hussain")}`);
      aliases.add(`Dr ${cleanEn.replace(/hossain/gi, "Hussain")}`);
    } else if (/hussain/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/hossain/gi, "Hossain"));
      aliases.add(`Dr. ${cleanEn.replace(/hussain/gi, "Hossain")}`);
    }

    // Ahmed variations
    if (/ahmed/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/ahmed/gi, "Ahamed"));
    }

    // Mazumder / Majumder
    if (/mazumder/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/mazumder/gi, "Majumder"));
    } else if (/majumder/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/majumder/gi, "Mazumder"));
    }
  } else if (cleanBn) {
    // If no English name provided, synthesize from dictionary
    const transliteratedList = transliterateBnToEn(cleanBn);
    for (const trans of transliteratedList) {
      aliases.add(trans);
      aliases.add(`Dr. ${trans}`);
      aliases.add(`Dr ${trans}`);
    }
  }

  // If Bengali name is provided and we also derived Bengali from English
  if (cleanEn && !cleanBn) {
    const transliteratedBn = transliterateEnToBn(cleanEn);
    for (const trans of transliteratedBn) {
      aliases.add(trans);
      aliases.add(`ডা. ${trans}`);
      aliases.add(`ডাঃ ${trans}`);
    }
  }

  return Array.from(aliases).filter((item) => item.length >= 3);
}

/**
 * Generates comprehensive localized transliteration search keywords.
 * Covers user typing patterns in Google, ChatGPT, Bing, and Perplexity:
 * e.g. "Dr. Mohammad Hossain", "ডা. মোহাম্মদ হোসেন", "Dr Md Hossain Feni", etc.
 */
export function generateDoctorTransliterationKeywords(doc: {
  name: string;
  nameEn?: string | null;
  specialty?: string | null;
  chamberName?: string | null;
}): string[] {
  const aliases = generateDoctorSeoAliases(doc.name, doc.nameEn);
  const keywords: Set<string> = new Set();
  const chamber = doc.chamberName?.trim();

  for (const alias of aliases) {
    keywords.add(alias);

    // Local intent combinations
    keywords.add(`${alias} Feni`);
    keywords.add(`${alias} ফেনী`);
    keywords.add(`${alias} doctor`);
    keywords.add(`${alias} ডাক্তার`);
    keywords.add(`${alias} serial`);
    keywords.add(`${alias} সিরিয়াল`);
    keywords.add(`${alias} chamber`);
    keywords.add(`${alias} চেম্বার`);
    keywords.add(`${alias} appointment`);
    keywords.add(`${alias} visiting time`);
    keywords.add(`${alias} রোগী দেখার সময়`);

    if (chamber) {
      keywords.add(`${alias} ${chamber}`);
    }

    if (doc.specialty) {
      keywords.add(`${alias} ${doc.specialty}`);
    }
  }

  return Array.from(keywords);
}
