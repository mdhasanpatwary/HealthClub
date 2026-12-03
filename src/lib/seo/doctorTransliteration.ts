/**
 * Doctor Name Phonetic Transliteration & Search Alias Engine
 * Supports Bengali <-> English transliteration, honorific prefixes, common abbreviations,
 * clinic/chamber brand associations, and high-intent local search combinations for Google, Bing, ChatGPT, and Perplexity.
 */

import {
  BN_TO_EN_TOKEN_MAP,
  EN_TO_BN_TOKEN_MAP,
  FENI_CHAMBER_BRANDS_MAP,
} from "./doctorPhoneticTokens";

// Common honorific prefixes in Bengali (match longer/punctuated forms first so "ডাক্তার" doesn't leave "ক্তার")
const BANGLA_PREFIX_REGEX =
  /^(?:(?:সহকারী|সহকারি|সহযোগী|সহ:|অধ্যাপক|অধ্যাপিকা|প্রফেসর|মেজর|কর্নেল|ব্রিগেডিয়ার|কনসালট্যান্ট|কনসালটেন্ট|সিনিয়র|জুনিয়র)[\s:,.-]*)*(?:\(?ডাক্তার\)?|\(?ডাঃ\)?|\(?ডা:\)?|\(?ডা\.\)?|\(?ডা\)?|প্রফেসর|অধ্যাপক|অধ্যাপিকা|কনসালট্যান্ট|কনসালটেন্ট)[\s:,.-]*/gi;

// Common honorific prefixes in English
const ENGLISH_PREFIX_REGEX =
  /^(?:(?:asst\.|assoc\.|asst|assoc|prof\.|prof|professor|major|col\.|col|brig\.|brig|senior|junior|consultant)\s+)*(?:dr\.|dr|doctor|consultant|physician)\s*/i;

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
 * Extracts recognized clinic/chamber brand aliases in Feni from chamber string.
 */
export function extractChamberBrands(raw?: string | null): string[] {
  if (!raw) return [];
  const clean = raw.replace(/^[:\s-]+/, "").trim();
  const brands: Set<string> = new Set();
  brands.add(clean);

  for (const [key, aliases] of Object.entries(FENI_CHAMBER_BRANDS_MAP)) {
    if (clean.includes(key)) {
      aliases.forEach((a) => brands.add(a));
    }
  }

  // Strip trailing descriptors like 'ডায়াগনস্টিক সেন্টার', 'হাসপাতাল', 'ক্লিনিক'
  const simplified = clean
    .replace(/(ডায়াগনস্টিক\s+সেন্টার|ডায়াগনস্টিক\s+সেন্টার|জেনারেল\s+হাসপাতাল|মেডিকেল\s+হল|হাসপাতাল|ক্লিনিক).*$/i, "")
    .trim();
  if (simplified && simplified.length >= 3) {
    brands.add(simplified);
  }

  return Array.from(brands);
}

/**
 * Generates transliterated English name candidates from a Bengali name.
 */
export function transliterateBnToEn(cleanBn: string): string[] {
  const normalized = cleanBn.replace(/[-_]/g, " ").trim();
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const candidates: string[][] = tokens.map((token) => {
    const mapped = BN_TO_EN_TOKEN_MAP[token];
    return mapped && mapped.length > 0 ? mapped : [token];
  });

  const result: string[] = [];
  const primaryEn = candidates.map((c) => c[0]).join(" ");
  result.push(primaryEn);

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
export function transliterateEnToBn(cleanEn: string): string[] {
  const tokens = cleanEn.toLowerCase().replace(/[.,-_]/g, " ").split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const candidates: string[][] = tokens.map((token) => {
    const mapped = EN_TO_BN_TOKEN_MAP[token];
    return mapped && mapped.length > 0 ? mapped : [token];
  });

  const result: string[] = [];
  const primaryBn = candidates.map((c) => c[0]).join(" ");
  result.push(primaryBn);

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

  // 1. Bengali Aliases & Shorthand Nicknames
  if (cleanBn) {
    aliases.add(nameBn.trim());
    aliases.add(cleanBn);
    aliases.add(`ডা. ${cleanBn}`);
    aliases.add(`ডাঃ ${cleanBn}`);
    aliases.add(`ডাক্তার ${cleanBn}`);

    // Handle hyphens in names (e.g. আরমান-বিন আবদুল্লাহ -> আরমান বিন আবদুল্লাহ)
    if (cleanBn.includes("-")) {
      const unhyphenated = cleanBn.replace(/-/g, " ").replace(/\s+/g, " ").trim();
      aliases.add(unhyphenated);
      aliases.add(`ডা. ${unhyphenated}`);
      aliases.add(`ডাঃ ${unhyphenated}`);
      aliases.add(`ডাক্তার ${unhyphenated}`);
    }

    // Handle য় vs য় character variations (e.g. জোবায়ের vs জোবায়ের)
    if (cleanBn.includes("য়")) {
      const altBn = cleanBn.replace(/য়/g, "য়");
      aliases.add(altBn);
      aliases.add(`ডা. ${altBn}`);
      aliases.add(`ডাঃ ${altBn}`);
      aliases.add(`ডাক্তার ${altBn}`);
    } else if (cleanBn.includes("য়")) {
      const altBn = cleanBn.replace(/য়/g, "য়");
      aliases.add(altBn);
      aliases.add(`ডা. ${altBn}`);
      aliases.add(`ডাঃ ${altBn}`);
      aliases.add(`ডাক্তার ${altBn}`);
    }

    // Shorthand Doctor Nicknames (e.g. জোবায়ের হোসেন তারেক -> জোবায়ের হোসেন; বিমল চন্দ্র দাস -> বিমল দাস, বিমল)
    const tokens = cleanBn.replace(/[-_]/g, " ").split(/\s+/).filter(Boolean);
    if (tokens.length >= 3) {
      // First 2 tokens (e.g. গাজী গোলাম মোস্তফা -> গোলাম মোস্তফা; জোবায়ের হোসেন তারেক -> জোবায়ের হোসেন)
      const firstTwo = `${tokens[0]} ${tokens[1]}`;
      aliases.add(firstTwo);
      aliases.add(`ডা. ${firstTwo}`);
      aliases.add(`ডাঃ ${firstTwo}`);
      aliases.add(`ডাক্তার ${firstTwo}`);

      const lastTwo = `${tokens[tokens.length - 2]} ${tokens[tokens.length - 1]}`;
      aliases.add(lastTwo);
      aliases.add(`ডা. ${lastTwo}`);
      aliases.add(`ডাঃ ${lastTwo}`);
      aliases.add(`ডাক্তার ${lastTwo}`);
    }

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
    } else if (/\b(mohammad|mohammed)\b/i.test(cleanEn)) {
      const contracted = cleanEn.replace(/\b(mohammad|mohammed)\b/gi, "Md.").replace(/\s+/g, " ").trim();
      const contractedNoDot = cleanEn.replace(/\b(mohammad|mohammed)\b/gi, "Md").replace(/\s+/g, " ").trim();
      aliases.add(contracted);
      aliases.add(`Dr. ${contracted}`);
      aliases.add(`Dr ${contractedNoDot}`);
    }

    // Phonetic variations: Hossain / Hussain
    if (/hossain/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/hossain/gi, "Hussain"));
      aliases.add(`Dr. ${cleanEn.replace(/hossain/gi, "Hussain")}`);
    } else if (/hussain/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/hussain/gi, "Hossain"));
      aliases.add(`Dr. ${cleanEn.replace(/hussain/gi, "Hossain")}`);
    }

    // Phonetic variations: Asim / Ashim / Osim
    if (/asim/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/asim/gi, "Ashim"));
      aliases.add(`Dr. ${cleanEn.replace(/asim/gi, "Ashim")}`);
      aliases.add(cleanEn.replace(/asim/gi, "Osim"));
    } else if (/ashim/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/ashim/gi, "Asim"));
      aliases.add(`Dr. ${cleanEn.replace(/ashim/gi, "Asim")}`);
    }

    // Zobayer / Jobayer
    if (/zobayer/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/zobayer/gi, "Jobayer"));
      aliases.add(`Dr. ${cleanEn.replace(/zobayer/gi, "Jobayer")}`);
    } else if (/jobayer/i.test(cleanEn)) {
      aliases.add(cleanEn.replace(/jobayer/gi, "Zobayer"));
      aliases.add(`Dr. ${cleanEn.replace(/jobayer/gi, "Zobayer")}`);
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

  return Array.from(aliases).filter((item) => item.length >= 3);
}

/**
 * Resolves a clean displayable English doctor name from existing `nameEn` or
 * Bengali phonetic transliteration (preserving academic titles & nicknames).
 */
export function resolveDoctorEnglishName(nameBn: string, existingNameEn?: string | null): string {
  const existing = (existingNameEn || "").trim();
  if (existing && !/[\u0980-\u09FF]/.test(existing)) {
    return existing;
  }

  const rawBn = (nameBn || "").replace(/[।,]+/g, " ").replace(/\s+/g, " ").trim();
  if (!rawBn) return "";

  // Already pure English
  if (!/[\u0980-\u09FF]/.test(rawBn)) {
    return rawBn.replace(/^Asst\s+Prof\s+/i, "Asst. Prof. ");
  }

  const prefixes: string[] = [];
  if (/^(?:সহকারী|সহকারি|সহ:)\s*(?:অধ্যাপক|অধ্যাপিকা)/i.test(rawBn)) {
    prefixes.push("Asst. Prof.");
  } else if (/^সহযোগী\s*(?:অধ্যাপক|অধ্যাপিকা)/i.test(rawBn)) {
    prefixes.push("Assoc. Prof.");
  } else if (/^(?:অধ্যাপক|প্রফেসর)/i.test(rawBn)) {
    prefixes.push("Prof.");
  }
  if (/ডাঃ|ডা\.|ডা:|ডাক্তার/.test(rawBn)) {
    prefixes.push("Dr.");
  }

  // Strip outer academic/medical prefixes before mapping tokens
  let coreBn = rawBn
    .replace(/^(?:সহকারী|সহকারি|সহযোগী|সহ:)\s*(?:অধ্যাপক|অধ্যাপিকা)\s*/i, "")
    .replace(/^(?:অধ্যাপক|প্রফেসর)\s*/i, "")
    .replace(/\(?ডাঃ\)?|\(?ডা\.\)?|\(?ডা:\)?|\(?ডাক্তার\)?/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Extract trailing "(Retd.)" / "(অবঃ)"
  const isRetired = /\(অবঃ\)|অবঃ/.test(coreBn);
  coreBn = coreBn.replace(/\(অবঃ\)|অবঃ/g, " ").replace(/\s+/g, " ").trim();

  // Preserve parenthetical nickname tokens
  const mappedTokens = coreBn.split(/\s+/).filter(Boolean).map((tok) => {
    const parenMatch = tok.match(/^\((.+)\)$/);
    const inner = parenMatch ? parenMatch[1].trim() : tok;
    // Handle comma-separated initial clusters like এ,কে,এম or আ.স.
    const cleanInner = inner.replace(/,/g, ".").replace(/^[-]+/, "");
    const mapped =
      BN_TO_EN_TOKEN_MAP[inner]?.[0] ||
      BN_TO_EN_TOKEN_MAP[cleanInner]?.[0] ||
      BN_TO_EN_TOKEN_MAP[`-${inner}`]?.[0] ||
      inner;
    return parenMatch ? `(${mapped})` : mapped;
  });

  const joined = [
    ...prefixes,
    ...mappedTokens,
    ...(isRetired ? ["(Retd.)"] : []),
  ]
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return joined;
}

/**
 * Generates comprehensive localized transliteration search keywords.
 * Covers user typing patterns in Google, ChatGPT, Bing, and Perplexity:
 * e.g. "Dr. Mohammad Hossain", "কনসেপ্ট প্লাস ডাক্তার জাহাঙ্গীর আলম", "ডাঃ গাজী গোলাম মোস্তফা ভিজিট কত"
 */
export function generateDoctorTransliterationKeywords(doc: {
  name: string;
  nameEn?: string | null;
  specialty?: string | null;
  chamberName?: string | null;
}): string[] {
  const aliases = generateDoctorSeoAliases(doc.name, doc.nameEn);
  const keywords: Set<string> = new Set();
  const chamberBrands = extractChamberBrands(doc.chamberName);
  const cleanBn = stripDoctorPrefixBn(doc.name);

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

    // GSC High-Intent: Consultation Fee ("ভিজিট কত")
    keywords.add(`${alias} ভিজিট কত`);
    keywords.add(`${alias} visit fee`);
    keywords.add(`${alias} consultation fee`);
    keywords.add(`${alias} ফিস কত`);
    keywords.add(`${alias} রোগী দেখার ফি`);

    // Chamber Brand Associations (Both Normal and Inverted Orders)
    for (const ch of chamberBrands) {
      keywords.add(`${alias} ${ch}`);
      keywords.add(`${ch} ${alias}`); // e.g. "কনসেপ্ট প্লাস ডাক্তার জাহাঙ্গীর আলম"
      keywords.add(`${ch} ফেনী ${alias}`); // e.g. "কনসেপ্ট প্লাস ফেনী ডাক্তার জাহাঙ্গীর আলম"
      keywords.add(`${ch} Feni ${alias}`);
      keywords.add(`${alias} ${ch} ফেনী`);
      keywords.add(`${ch} ${alias} ভিজিট কত`);
    }

    if (doc.specialty) {
      keywords.add(`${alias} ${doc.specialty}`);
      keywords.add(`${doc.specialty} ${alias}`);
    }
  }

  // Pure name fee searches
  if (cleanBn) {
    keywords.add(`${cleanBn} ভিজিট কত`);
    keywords.add(`${cleanBn} visit fee`);
    keywords.add(`ডাক্তার ${cleanBn} ভিজিট কত`);
    keywords.add(`ডাঃ ${cleanBn} ভিজিট কত`);
  }

  return Array.from(keywords);
}
