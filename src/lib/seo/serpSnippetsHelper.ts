import type { Partner } from "@/services/db";
import type { BlogPost } from "@/types/blog";
import { stripDoctorPrefixBn, stripDoctorPrefixEn, transliterateBnToEn } from "@/lib/seo/doctorTransliteration";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";

export interface DoctorMetadataSource {
  name: string;
  nameEn?: string | null;
  specialty: string;
  degrees?: string | null;
  designation?: string | null;
  chamberName?: string | null;
  chamberAddress?: string | null;
  visitingDays?: string | null;
  visitingHours?: string | null;
  serialPhone?: string | null;
  department?: string | null;
  consultationFee?: string | null;
}

/**
 * Trims a text string to fit strictly within [min, max] characters,
 * ensuring words and Bengali punctuation (।) are preserved cleanly.
 */
function trimToMax(str: string, min: number, max: number): string {
  if (str.length <= max) return str;
  const slice = str.slice(0, max);
  const lastDanda = slice.lastIndexOf("।");
  if (lastDanda >= min - 8) return slice.slice(0, lastDanda + 1).trim();
  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace >= min - 15) {
    const trimmed = slice.slice(0, lastSpace).replace(/[,:; \-]+$/, "").trim();
    return trimmed.endsWith("।") ? trimmed : `${trimmed}।`;
  }
  return slice.replace(/[,:; \-]+$/, "").trim() + "।";
}

/**
 * Ensures meta description length is strictly between 140 and 155 characters
 * for optimal mobile SERP display without truncation.
 */
export function fitMetaDescription(text: string, min = 140, max = 155): string {
  let cleaned = text.replace(/\s+/g, " ").trim();
  if (cleaned.length >= min && cleaned.length <= max) return cleaned;

  const defaultAugments = [
    " ফেনী সদরে বিশেষজ্ঞ ডাক্তার ও ডায়াগনস্টিক টেস্টে হেলথ ক্লাব মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ০১৮৮৬৭৬৩৮৪৯।",
    " চেম্বার শিডিউল ও বিশেষজ্ঞ পরামর্শ পেতে হেলথ ক্লাব। টেস্টে মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ০১৮৮৬৭৬৩৮৪৯।",
    " সরাসরি সিরিয়াল হটলাইন: ০১৮৮৬৭৬৩৮৪৯। মেম্বার হলে ১০-৩০% ডিসকাউন্ট।",
  ];

  if (cleaned.length < min) {
    for (const aug of defaultAugments) {
      if (cleaned.length + aug.length >= min) {
        cleaned += aug;
        break;
      }
    }
  }

  if (cleaned.length >= min && cleaned.length <= max) return cleaned;
  if (cleaned.length > max) cleaned = trimToMax(cleaned, min, max);

  const finePads = [
    " বিস্তারিত তথ্য জেনে সরাসরি সিরিয়াল নিন।", " বিস্তারিত জানতে হটলাইনে কল করুন।",
    " সরাসরি সিরিয়াল পেতে কল করুন।", " সরাসরি হটলাইনে কল করুন।",
    " হটলাইনে কল করুন।", " বিস্তারিত জানুন।", " কল করুন।",
  ];

  if (cleaned.length < min) {
    for (const pad of finePads) {
      const candidate = cleaned + pad;
      if (candidate.length >= min && candidate.length <= max) {
        cleaned = candidate;
        break;
      }
    }
  }

  if (cleaned.length < min) {
    cleaned = trimToMax(cleaned + " সরাসরি হটলাইনে কল করুন।", min, max);
  }

  return cleaned;
}

/**
 * Strips unclosed brackets/parentheses and dangling trailing connectors or
 * orphan list numbers after truncating a title fragment.
 */
function cleanupTitleFragment(str: string): string {
  let res = str.replace(/\s+/g, " ").trim();

  const openParenCount = (res.match(/\(/g) || []).length;
  const closeParenCount = (res.match(/\)/g) || []).length;
  if (openParenCount > closeParenCount) {
    const lastOpen = res.lastIndexOf("(");
    if (lastOpen > 0) res = res.slice(0, lastOpen).trim();
  }

  const openBracketCount = (res.match(/\[/g) || []).length;
  const closeBracketCount = (res.match(/\]/g) || []).length;
  if (openBracketCount > closeBracketCount) {
    const lastOpen = res.lastIndexOf("[");
    if (lastOpen > 0) res = res.slice(0, lastOpen).trim();
  }

  return res
    .replace(/[,:;\-|&/]+\s*$/, "")
    .replace(/\s+(?:ও|এবং)\s+[০-৯0-9]+$/i, "")
    .replace(
      /\s+(?:ও|এবং|বা|কিংবা|সহ|থেকে|জন্য|vs|in|for|of|and|the|to|with|at|by|on|সঠিক|সহজ|বিশেষ|কঠোর|পুষ্টিকর|আধুনিক|অতিরিক্ত|সাধারণ|গুরুত্বপূর্ণ)$/i,
      ""
    )
    .replace(/[,:;\-|&/]+\s*$/, "")
    .trim();
}

/**
 * Constrains a meta title to <= max characters (default 60) for optimal Google & Ahrefs display,
 * trimming cleanly at spaced clause boundaries or word boundaries without leaving unclosed
 * parentheses, brackets, or dangling words.
 */
export function fitMetaTitle(title: string, max = 60): string {
  const cleaned = title.replace(/\s+/g, " ").trim();
  if (cleaned.length <= max) return cleanupTitleFragment(cleaned);

  const slice = cleaned.slice(0, max);
  const spacedDelimiters = [" | ", " — ", " – ", " - ", " [", " ("];
  let bestDelimiterIdx = -1;
  for (const delim of spacedDelimiters) {
    const idx = slice.lastIndexOf(delim);
    if (idx >= 28 && idx > bestDelimiterIdx) {
      bestDelimiterIdx = idx;
    }
  }

  if (bestDelimiterIdx >= 28) {
    const candidate = cleanupTitleFragment(slice.slice(0, bestDelimiterIdx));
    if (candidate.length <= max && candidate.length >= 20) return candidate;
  }

  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace >= 20) {
    const candidate = cleanupTitleFragment(slice.slice(0, lastSpace));
    if (candidate.length <= max && candidate.length > 0) return candidate;
  }

  return cleanupTitleFragment(slice).slice(0, max).trim();
}

/**
 * Builds a compact recognizable English alias without truncated honorifics like "(Dr. Md.)"
 * or redundant tags on English display names.
 */
function buildCompactDoctorEnTag(cleanName: string, cleanNameEn: string): string | null {
  if (!/[\u0980-\u09FF]/.test(cleanName)) return null;
  if (!cleanNameEn) return null;

  const stripped = stripDoctorPrefixEn(cleanNameEn)
    .replace(/\s*\([^)]*\)/g, "")
    .trim();
  if (!stripped || !/[a-zA-Z]{3,}/.test(stripped)) return null;

  const tokens = stripped.split(/\s+/).filter(Boolean);
  const meaningfulTokens = tokens.filter(
    (t) => !/^(?:md\.?|mohammad|muhammad|m\.?|a\.?|k\.?|s\.?|h\.?|r\.?)$/i.test(t)
  );
  const coreName = (meaningfulTokens.length >= 2 ? meaningfulTokens : tokens).join(" ");
  if (!coreName || coreName.length < 4) return null;

  const withDr = `Dr. ${coreName}`;
  if (withDr.length <= 24) return withDr;
  if (coreName.length <= 22) return coreName;

  const lastTwo = (meaningfulTokens.length >= 2 ? meaningfulTokens : tokens).slice(-2).join(" ");
  if (lastTwo.length <= 22 && /[a-zA-Z]{3,}/.test(lastTwo)) {
    return `Dr. ${lastTwo}`;
  }
  return null;
}

/**
 * 1. Systematic Doctor Profile Meta Title:
 * Natural Bengali display with clean specialty & optional recognizable English tag (no truncated
 * honorifics like "(Dr. Md.)" or "(Asst. Prof.)"). Strictly <= 60 characters.
 */
export function formatDoctorMetaTitle(
  name: string,
  specialty: string,
  nameEn?: string | null,
  consultationFee?: string | null
): string {
  void consultationFee;
  const cleanName = (name || "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
  let cleanSpecialty = (specialty || "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/নাক[\s,]+কান[\s,]*(?:ও\s*)?গলা/gi, "নাক-কান-গলা")
    .replace(/ear,\s*nose,?\s*(?:and|&)?\s*throat/gi, "ENT")
    .replace(/হাড়[\s,]+জোড়া(?:\s*(?:ও|,)\s*মেরুদণ্ড)?/gi, "অর্থোপেডিকস")
    .replace(/হাড়[\s,]+জোড়া(?:\s*(?:ও|,)\s*মেরুদণ্ড)?/gi, "অর্থোপেডিকস")
    .replace(/চর্ম[\s,]+এলার্জি(?:\s*(?:ও|,)\s*যৌন)?/gi, "চর্ম ও যৌন")
    .replace(/\s*\([^)]*\)/g, " ")
    .replace(/\s+/g, " ")
    .split(",")[0]
    .trim();

  cleanSpecialty = cleanSpecialty
    .replace(/\s+ও\s+.*$/, "")
    .replace(/\s+স্পেশালিস্ট.*$/, " বিশেষজ্ঞ")
    .replace(/\s+সার্জন\s+বিশেষজ্ঞ$/, " সার্জন")
    .trim();

  let cleanNameEn = (nameEn || "").replace(/\s+/g, " ").trim();
  if (!cleanNameEn && /[\u0980-\u09FF]/.test(cleanName)) {
    const strippedBn = stripDoctorPrefixBn(cleanName);
    const transliterated = transliterateBnToEn(strippedBn);
    if (transliterated.length > 0 && /[a-zA-Z]{3,}/.test(transliterated[0])) {
      cleanNameEn = `Dr. ${transliterated[0]}`;
    }
  }

  const compactEn = buildCompactDoctorEnTag(cleanName, cleanNameEn);
  const hasParenInBnName = cleanName.includes("(");

  if (cleanNameEn && /[\u0980-\u09FF]/.test(cleanName) && !hasParenInBnName) {
    const fullEnTag = ` (${cleanNameEn})`;
    const c1 = `${cleanName}${fullEnTag} - ${cleanSpecialty} | সিরিয়াল`;
    if (c1.length <= 60) return cleanupTitleFragment(c1);

    const c2 = `${cleanName}${fullEnTag} | ${cleanSpecialty}, ফেনী`;
    if (c2.length <= 60) return cleanupTitleFragment(c2);
  }

  if (compactEn && !hasParenInBnName) {
    const c3 = `${cleanName} (${compactEn}) | ${cleanSpecialty}, ফেনী`;
    if (c3.length <= 60) return cleanupTitleFragment(c3);
  }

  if (cleanSpecialty) {
    const bnSpec = `${cleanName} | ${cleanSpecialty}, ফেনী`;
    if (bnSpec.length <= 60) return cleanupTitleFragment(bnSpec);

    const bnSpecShort = `${cleanName} | ${cleanSpecialty}`;
    if (bnSpecShort.length <= 60) return cleanupTitleFragment(bnSpecShort);
  }

  const bnSerial = `${cleanName} | ফেনী চেম্বার ও সিরিয়াল`;
  if (bnSerial.length <= 60) return cleanupTitleFragment(bnSerial);

  const bnFeni = `${cleanName} | ফেনী`;
  if (bnFeni.length <= 60) return cleanupTitleFragment(bnFeni);

  const compactBnName = cleanName
    .replace(/\s*\([^)]{8,}\)/g, "")
    .replace(/^(?:সহকারী|সহযোগী|সিনিয়র|জুনিয়র)\s+অধ্যাপক\s+/i, "অধ্যাপক ")
    .trim();
  if (`${compactBnName} | ফেনী`.length <= 60) {
    return `${compactBnName} | ফেনী`;
  }

  return fitMetaTitle(`${compactBnName} | ফেনী`, 60);
}

/**
 * 2. Snippet Optimization for Doctor Meta Description:
 * Bilingual identification (Bengali + English transliteration) + Power phrases:
 * "সরাসরি সিরিয়াল হটলাইন", "চেম্বার শিডিউল", "মেম্বার হলে ১০-৩০% ডিসকাউন্ট".
 * Strict character length: 140–155 chars.
 */
export function formatDoctorMetaDescription(doc: DoctorMetadataSource): string {
  const cleanName = (doc.name || "").trim();
  const cleanSpec = (doc.specialty || "").trim();
  let cleanNameEn = (doc.nameEn || "").trim();
  const phone = (doc.serialPhone || "০১৮৮৬৭৬৩৮৪৯").split(/[,/|]+/)[0].trim();

  if (!cleanNameEn) {
    const strippedBn = stripDoctorPrefixBn(cleanName);
    const transliterated = transliterateBnToEn(strippedBn);
    if (transliterated.length > 0 && /[a-zA-Z]{3,}/.test(transliterated[0])) {
      cleanNameEn = `Dr. ${transliterated[0]}`;
    }
  }

  const suffix = `সিরিয়াল: ${phone}। Chamber schedule & 10-30% test discount.`;
  const maxPrefix = 155 - suffix.length;
  const minPrefix = 140 - suffix.length;

  let enTag = cleanNameEn && !cleanName.toLowerCase().includes(cleanNameEn.toLowerCase())
    ? ` (${cleanNameEn})`
    : " (Doctor in Feni)";

  let base = `${cleanName}${enTag}, ${cleanSpec}, Feni. `;

  const options = ["চেম্বার ও ", "ভিজিট ফি ও ", "শিডিউল ও ", ""];

  for (const opt of options) {
    if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
      return `${base}${opt}${suffix}`;
    }
  }

  // If base with full English tag is slightly long, balance cleanly
  if (base.length > maxPrefix) {
    enTag = " (Feni)";
    base = `${cleanName}${enTag}, ${cleanSpec}. `;
    for (const opt of options) {
      if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
        return `${base}${opt}${suffix}`;
      }
    }
  }

  return fitMetaDescription(`${base}${suffix}`);
}

/**
 * 3. Systematic Hospital Directory Meta Title (Bilingual + High-CTR Bracket <= 60 chars):
 * Pattern: [হাসপাতালের নাম] | [English Name] [১০-৩০% ছাড়]
 */
export function formatPartnerMetaTitle(partner: {
  name: string;
  nameEn?: string | null;
  slug?: string | null;
  id?: string;
  category?: string;
}): string {
  const cleanName = partner.name.trim();
  const matchedDir = FENI_HOSPITALS_DIRECTORY.find(
    (item) => item.partnerSlug === partner.slug || item.id === partner.id || item.nameBn === cleanName
  );
  const cleanNameEn = partner.nameEn?.trim() || matchedDir?.nameEn || "";

  const shortEn = cleanNameEn
    ? cleanNameEn
        .replace(/\s+Feni.*$/i, "")
        .replace(/\s+(&|and)?\s*(Hospital|Diagnostic|Clinic|Rehabilitation|Center|Centre|Store|Stories|Mart|Consultation|Physiotherapy).*$/i, "")
        .trim()
    : "Feni";

  const shortBn =
    matchedDir?.shortNameBn ||
    cleanName
      .replace(/(অ্যান্ড\s*ডায়াগনস্টিক\s*সেন্টার|ডায়াগনস্টিক\s*এন্ড\s*কনসালটেশন\s*সেন্টার|ডায়াগনস্টিক\s*এন্ড\s*কনসালটেশন\s*সেন্টার|ফিজিওথেরাপি\s*এন্ড\s*রিহ্যাবিলিটেশন\s*সেন্টার|ফিজিওথেরাপি\s*অ্যান্ড\s*রিহ্যাবিলিটেশন\s*সেন্টার).*$/i, "")
      .trim();

  // 1. Full Bengali Name + English + [১০-৩০% ছাড়] (preferred when <= 60 chars)
  const c1 = `${cleanName} | ${shortEn} [১০-৩০% ছাড়]`;
  if (c1.length <= 60) return c1;

  // 2. Shortened Bengali Name + English + [১০-৩০% ছাড়]
  const bnDisplay = shortBn.startsWith("ফেনী") ? shortBn : `${shortBn} ফেনী`;
  const c2 = `${bnDisplay} | ${shortEn} [১০-৩০% ছাড়]`;
  if (c2.length <= 60) return c2;

  // 3. Shortened Bengali + English + টেস্ট ফি
  const c3 = `${bnDisplay} | ${shortEn} - টেস্ট ফি`;
  if (c3.length <= 60) return c3;

  // 4. Concise fallback guaranteed <= 60 chars
  return fitMetaTitle(`${bnDisplay} | ${shortEn}`, 60);
}

/**
 * 4. Snippet Optimization for Hospital Meta Description:
 * Bilingual identification (Bengali + English name) + Power phrases:
 * "সরাসরি সিরিয়াল হটলাইন", "চেম্বার শিডিউল", "মেম্বার হলে ১০-৩০% ডিসকাউন্ট".
 * Strict character length: 140–155 chars.
 */
export function formatPartnerMetaDescription(partner: Partner): string {
  const phone = (partner.phone || "০১৮৮৬৭৬৩৮৪৯").split(/[,/|]+/)[0].trim();
  const cleanName = partner.name.trim();

  const matchedDir = FENI_HOSPITALS_DIRECTORY.find(
    (item) => item.partnerSlug === partner.slug || item.id === partner.id || item.nameBn === cleanName
  );
  const cleanNameEn = matchedDir?.nameEn?.replace(/\s+Feni.*$/i, "").trim() || "";

  const suffix = `হটলাইন: ${phone}। Doctor list & 10-30% test discount.`;
  const maxPrefix = 155 - suffix.length;
  const minPrefix = 140 - suffix.length;

  let enTag = cleanNameEn ? ` (${cleanNameEn}, Feni)` : " (Feni)";
  let base = `${cleanName}${enTag}: `;

  const options = [
    "ডাক্তার তালিকা ও চেম্বার। ",
    "বিশেষজ্ঞ ডাক্তার তালিকা। ",
    "ডাক্তার ও টেস্ট সেবা। ",
    "চেম্বার শিডিউল ও সেবা। ",
    "",
  ];

  for (const opt of options) {
    if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
      return `${base}${opt}${suffix}`;
    }
  }

  // If base with long English name is slightly too long, shorten enTag
  if (base.length > maxPrefix - 15) {
    enTag = " (Feni)";
    base = `${cleanName}${enTag}: `;
    for (const opt of options) {
      if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
        return `${base}${opt}${suffix}`;
      }
    }
  }

  return fitMetaDescription(`${base}ডাক্তার তালিকা। ${suffix}`);
}

/**
 * Extracts a concise diagnostic test topic name from a blog title or slug.
 */
export function extractDiagnosticTestName(post: BlogPost): { bn: string; en: string } {
  const slug = post.slug || "";
  const titleBn = post.titleBn || "";

  if (slug === "feni-liver-function-sgpt-test-guide" || slug.includes("sgpt")) return { bn: "SGPT টেস্ট", en: "SGPT Test Bangla" };
  if (slug.includes("ct-scan") || slug.includes("mri")) return { bn: "সিটি স্ক্যান ও MRI", en: "CT Scan & MRI Price" };
  if (slug.includes("ultrasonography") || slug.includes("anomaly-scan") || slug.includes("pregnancy-usg")) return { bn: "আল্ট্রাসনোগ্রাম", en: "Ultrasound 4D Scan Price" };
  if (slug.includes("blood-test-cbc") || slug.includes("cbc")) return { bn: "সিবিসি টেস্ট", en: "CBC Blood Test Price" };
  if (slug.includes("lipid-profile") || slug.includes("cholesterol")) return { bn: "লিপিড প্রোফাইল", en: "Lipid Profile Test Price" };
  if (slug.includes("kidney") || slug.includes("creatinine")) return { bn: "কিডনি ও ক্রিয়েটিনিন", en: "Creatinine Test Price" };
  if (slug.includes("liver") || slug.includes("lft")) return { bn: "লিভার ফাংশন LFT", en: "Liver Function Test Price" };
  if (slug.includes("thyroid") || slug.includes("tsh")) return { bn: "থাইরয়েড ও TSH", en: "Thyroid TSH Test Price" };
  if (slug.includes("hba1c") || slug.includes("diabetes-test")) return { bn: "HbA1c ডায়াবেটিস", en: "HbA1c Test Bangla Price" };
  if (slug.includes("urine")) return { bn: "ইউরিন আর/ই টেস্ট", en: "Urine Routine Test Price" };
  if (slug.includes("x-ray") || slug.includes("xray")) return { bn: "ডিজিটাল এক্স-রে", en: "Digital X-Ray Price" };
  if (slug.includes("cardiac") || slug.includes("ecg-echo")) return { bn: "ইসিজি ও ইকো হার্ট", en: "ECG & Echo Test Price" };
  if (slug.includes("endoscopy") || slug.includes("colonoscopy")) return { bn: "এন্ডোস্কোপি টেস্ট", en: "Endoscopy Test Price" };
  if (slug.includes("full-body-health-checkup") || slug.includes("full-body")) return { bn: "হোল বডি চেকআপ", en: "Full Body Checkup Price" };
  if (slug.includes("hormone")) return { bn: "হরমোন টেস্ট", en: "Hormone Test Price" };
  if (slug.includes("pap-smear")) return { bn: "প্যাপ স্মিয়ার", en: "Pap Smear Test Price" };
  if (slug.includes("biopsy") || slug.includes("fnac")) return { bn: "বায়োপসি ও FNAC", en: "Biopsy FNAC Price" };
  if (slug.includes("semen")) return { bn: "সিমেন টেস্ট", en: "Semen Analysis Price" };
  if (slug.includes("allergy") || slug.includes("asthma-test")) return { bn: "এলার্জি টেস্ট", en: "Allergy Test Price" };
  if (slug.includes("medical-test-price")) return { bn: "মেডিকেল টেস্ট", en: "Medical Test Price List" };

  const cleanBn = titleBn.split(/[:|\[|–|-]/)[0].trim().replace(/^ফেনীতে\s+/, "").replace(/\s+খরচ\s+কত.*$/, "").trim() || "ডায়াগনস্টিক টেস্ট";
  return { bn: cleanBn, en: `${cleanBn} Price in Feni` };
}

function splitBeforeLateConjunction(str: string): string | null {
  const idxO = str.lastIndexOf(" ও ");
  const idxEbong = str.lastIndexOf(" এবং ");
  const cutIdx = Math.max(idxO, idxEbong);
  if (cutIdx >= 26 && cutIdx <= 58) {
    return str.slice(0, cutIdx).trim();
  }
  return null;
}

function compactBanglaBlogTitle(raw: string): string {
  const noLongParen = raw.replace(/\s*\([^)]{14,}\)/g, "").replace(/\s+/g, " ").trim();
  const noAnyParen = raw.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const primaryClause = raw.split(/[:—]| – /)[0].trim();
  const primaryNoLongParen = primaryClause.replace(/\s*\([^)]{14,}\)/g, "").replace(/\s+/g, " ").trim();
  const primaryNoParen = primaryClause.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();

  const lateConjCut = splitBeforeLateConjunction(noLongParen);
  const slimmedModifiers = noLongParen
    .replace(/\s*\b২০২\d\b/g, "")
    .replace(/\s+(?:সঠিক|সহজ|কঠোর|বিশেষ|মসলাহীন|পুষ্টিকর|দৈনিক|অতিরিক্ত|বিস্তারিত|সম্পূর্ণ|কার্যকর)\s+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const candidates = [
    raw,
    noLongParen,
    primaryClause,
    primaryNoLongParen,
    noAnyParen,
    primaryNoParen,
    raw.replace(/\s*\b২০২\d\b/g, "").replace(/\s+/g, " ").trim(),
    slimmedModifiers,
    raw.replace(/\s*,\s*[^,]+$/, "").trim(),
    noLongParen.replace(/\s*,\s*[^,]+$/, "").trim(),
    lateConjCut || "",
    raw.replace(/\s+(?:বোঝার\s+(?:সহজ\s+)?উপায়|বিস্তারিত\s+গাইড|ও\s+সতর্কতা)(?:\s+২০২৬)?$/, " ২০২৬").trim(),
    noAnyParen.replace(/\s*\b২০২\d\b/g, "").replace(/\s+/g, " ").trim(),
  ];

  for (const cand of candidates) {
    if (!cand || cand.length < 18) continue;
    const cleaned = cleanupTitleFragment(cand);
    if (cleaned.length <= 46 && !/হেলথ ক্লাব|Health Club/i.test(cleaned)) {
      return `${cleaned} | হেলথ ক্লাব`;
    }
    if (cleaned.length <= 60) {
      return cleaned;
    }
  }

  const baseForFit = primaryNoLongParen.length >= 24 ? primaryNoLongParen : raw;
  return fitMetaTitle(baseForFit, 60);
}

/**
 * 5. Systematic Blog Meta Title:
 * All `/blog/[slug]` articles have dedicated English mirrors at `/en/blog/[slug]`,
 * so Bengali SERP titles remain natural, complete Bangla (<= 60 chars, no mid-word
 * `trimWords` bilingual collisions or unclosed parentheses).
 */
export function formatBlogMetaTitle(post: BlogPost): string {
  if (post.metaTitle?.trim()) {
    const custom = post.metaTitle.trim();
    return custom.length <= 60 ? cleanupTitleFragment(custom) : fitMetaTitle(custom, 60);
  }

  const cleanedRawBn = (post.titleBn || "")
    .replace(/\s*[|\-–—]\s*(?:হেলথ ক্লাব|Health Club).*$/i, "")
    .replace(/\s*\[[^\]]*\]\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const pipeSegments = cleanedRawBn.split("|").map((s) => s.trim()).filter(Boolean);
  const bnPrimary =
    pipeSegments.find((seg) => /[\u0980-\u09FF]/.test(seg)) ||
    cleanedRawBn ||
    (post.titleEn || "হেলথ ক্লাব ব্লগ").trim();

  return compactBanglaBlogTitle(bnPrimary);
}

/**
 * 6. Snippet Optimization for Blog Meta Description:
 * Bilingual identification (Bengali + English keyword) + Power phrases:
 * "সরাসরি সিরিয়াল হটলাইন", "চেম্বার শিডিউল", "মেম্বার হলে ১০-৩০% ডিসকাউন্ট".
 * Strict character length: 140–155 chars.
 */
export function formatBlogMetaDescription(post: BlogPost): string {
  if (post.metaDescription?.trim()) {
    return fitMetaDescription(post.metaDescription.trim());
  }

  // If author provided an intentional, compliant excerpt, preserve it
  const explicitExcerpt = (post.excerptBn || "").replace(/\s+/g, " ").trim();
  if (
    explicitExcerpt.length >= 135 &&
    explicitExcerpt.length <= 160 &&
    (explicitExcerpt.includes("১০-৩০%") || explicitExcerpt.includes("মেম্বার"))
  ) {
    return fitMetaDescription(explicitExcerpt);
  }

  const hotline = "০১৮৮৬৭৬৩৮৪৯";
  const category = post.category;

  if (category === "diagnostic-guide" && !post.slug.includes("diagnostic-centers")) {
    const testNames = extractDiagnosticTestName(post);
    const enShort = testNames.en.replace(/\s+Price\s+in\s+.*$/i, "").replace(/\s+in\s+.*$/i, "").trim();
    const enTopic = testNames.en.toLowerCase().includes("bangla")
      ? `${testNames.en}, Feni`
      : `${enShort} Price in Bangladesh & Feni`;
    const candidate = `${testNames.bn} (${enTopic}): টেস্ট রিপোর্ট, খরচ ও নরমাল রেঞ্জ ২০২৬। মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ${hotline}।`;
    return fitMetaDescription(candidate);
  }

  if (category === "doctor-directory" || category === "doctor-guide" || post.slug.includes("doctor") || post.slug.includes("specialist")) {
    const rawTopic = post.titleBn.split(/[:|\[|–|-]/)[0].trim().replace(/^ফেনী\s+/, "");
    const shortTopic = rawTopic.replace(/\s*(ডাক্তার\s*)?তালিকা.*$/, "").trim() || rawTopic;
    const enClean = (post.titleEn || "")
      .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
      .replace(/\(202\d\)/g, "")
      .split(" - ")[0]
      .split(":")[0]
      .trim();
    const enTag = enClean ? ` (${enClean})` : "";
    const candidate = `${shortTopic}${enTag}: চেম্বার শিডিউল, শুক্রবার ভিজিট ও সিরিয়াল। টেস্টে ১০-৩০% ছাড়। হটলাইন: ${hotline}।`;
    return fitMetaDescription(candidate);
  }

  if (category === "hospital-review" || post.slug.includes("hospital")) {
    const topic = post.titleBn.split(/[:|\[|–|-]/)[0].trim();
    const candidate = `${topic} বিশেষজ্ঞ ডাক্তার তালিকা, ইনডোর-আউটডোর সেবা ও চেম্বার শিডিউল। টেস্টে মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ${hotline}।`;
    return fitMetaDescription(candidate);
  }

  // General blog post: clean excerpt and ensure power phrase is appended
  let baseExcerpt = (post.excerptBn || "").replace(/\s+/g, " ").trim();
  if (baseExcerpt.length >= 135 && baseExcerpt.length <= 160) {
    return fitMetaDescription(baseExcerpt);
  }
  if (baseExcerpt.length > 75) {
    baseExcerpt = baseExcerpt.slice(0, 75).replace(/\s+\S*$/, "").replace(/[,:; \-]+$/, "").trim() + "।";
  }

  const generalCandidate = `${baseExcerpt} চেম্বার শিডিউল ও টেস্টে হেলথ ক্লাব মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ${hotline}।`;
  return fitMetaDescription(generalCandidate);
}
