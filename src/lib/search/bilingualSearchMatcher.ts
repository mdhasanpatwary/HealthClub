import { transliterateBengaliToEnglish } from "@/lib/transliteration";

/**
 * Normalizes Bengali, English, and Romanized Bangla (Banglish) text for search:
 * - NFC Unicode normalization (unifies split nukta characters য়/ড়/ঢ়)
 * - Strips zero-width joiners/spaces
 * - Lowercases Latin text
 */
export function normalizeBilingualText(input?: string | null): string {
  if (!input) return "";
  return input
    .toLowerCase()
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\u09AF\u09BC/g, "য়")
    .replace(/\u09A1\u09BC/g, "ড়")
    .replace(/\u09A2\u09BC/g, "ঢ়")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Strips Bengali nasal Chandrabindu (`ঁ`) and Hasant variants for loose phonetic matching.
 */
function stripLooseBengaliMarks(normalized: string): string {
  return normalized.replace(/\u0981/g, "");
}

const QUERY_STOP_WORDS = new Set([
  // Banglish particles & filler words
  "er",
  "te",
  "ke",
  "ta",
  "ti",
  "r",
  "ki",
  "keno",
  "kothay",
  "kobe",
  "koto",
  "hole",
  "hoye",
  "hoy",
  "lokkhon",
  "lokhon",
  "somossa",
  "somosha",
  // Bengali filler words
  "এর",
  "তে",
  "কে",
  "কী",
  "কি",
  "কেন",
  "হলে",
  "হয়",
  "হয়",
  "লক্ষণ",
  "উপসর্গ",
  "সমস্যা",
  // English stop words
  "a",
  "an",
  "the",
  "is",
  "are",
  "in",
  "on",
  "at",
  "of",
  "to",
  "for",
  "and",
  "or",
  "with",
  "symptom",
  "symptoms",
  "sign",
  "signs",
  "guide",
]);

/**
 * Cross-lingual concept clusters bridging Banglish, Bengali, and English healthcare terms.
 * Enables queries like "jor", "জ্বর", "fever", or "buke betha" to match identically.
 */
const MEDICAL_SYNONYM_CLUSTERS: readonly (readonly string[])[] = [
  ["jor", "jwor", "jore", "জ্বর", "fever", "pyrexia", "temperature"],
  ["betha", "byatha", "batha", "bytha", "ব্যথা", "ব্যাথা", "pain", "ache", "aching", "cramp"],
  ["buke", "buk", "buker", "বুক", "বুকে", "বুকের", "chest", "thoracic"],
  ["hritpindo", "heart", "cardiac", "কার্ডিয়াক", "হৃদরোগ", "হার্ট", "বুক ধড়ফড়", "palpitation", "dhorfor"],
  ["matha", "mathay", "mathar", "মাথা", "মাথায়", "head", "headache", "migraine", "মাইগ্রেন", "মাথাব্যথা"],
  ["pet", "pete", "peter", "পেট", "পেটে", "পেটের", "তলপেট", "stomach", "abdomen", "abdominal", "tummy"],
  ["gastric", "acidity", "gas", "gastrik", "গ্যাস", "গ্যাস্ট্রিক", "এসিডিটি", "বুক জ্বালা", "heartburn", "gerd", "ulcer"],
  ["kashi", "kasi", "kash", "কাশি", "কফ", "cough", "sputum", "mucus"],
  ["shash", "shashkoshto", "shashkosto", "শ্বাসকষ্ট", "শ্বাস", "hapani", "হাঁপানি", "হাপানি", "breath", "breathing", "asthma", "dyspnea"],
  ["prosrab", "prosrav", "poshrab", "pishab", "প্রস্রাব", "urine", "urinary", "urination", "uti", "জ্বালাপোড়া"],
  ["bomi", "bomibhab", "বমি", "বমিভাব", "vomit", "vomiting", "nausea"],
  ["paykhana", "paikhana", "patla", "পায়খানা", "পায়খানা", "মল", "diarrhea", "diarrhoea", "dysentery", "stool"],
  ["koshtokathinno", "kasha", "কোষ্ঠকাঠিন্য", "constipation"],
  ["komor", "komore", "কোমর", "কোমরে", "পিঠ", "back", "lumbar", "spine", "sciatica", "সায়াটিকা"],
  ["hatu", "হাঁটু", "হাটু", "knee", "joint", "জয়েন্ট", "গাঁট", "arthritis", "গিঁট"],
  ["ghar", "ঘাড়", "ঘাড়", "neck", "cervical"],
  ["chokh", "chokhe", "চোখ", "চোখে", "eye", "eyes", "vision", "blurred", "দৃষ্টি"],
  ["kan", "kane", "কান", "কানে", "ear", "ears", "hearing"],
  ["gola", "golay", "গলা", "গলায়", "throat", "tonsil", "টনসিল"],
  ["nak", "nake", "নাক", "নাকে", "nose", "nasal", "sinus", "সাইনাস"],
  ["dat", "date", "দাঁত", "দাত", "tooth", "teeth", "dental", "মাড়ি", "gum"],
  ["chul", "chulpora", "চুল", "hair", "hairfall", "alopecia", "টাক", "খুশকি", "dandruff"],
  ["pora", "পড়া", "পোড়া", "fall", "falling", "burn"],
  ["tvok", "tok", "chamra", "chulkuni", "chulkani", "ত্বক", "চামড়া", "চুলকানি", "skin", "itch", "itching", "allergy", "এলার্জি", "অ্যালার্জি", "rash"],
  ["shishu", "baccha", "bachha", "বাচ্চা", "শিশু", "নবজাতক", "child", "baby", "infant", "pediatric", "newborn"],
  ["khichuni", "খিঁচুনি", "খিচুনি", "convulsion", "seizure", "fit", "epilepsy"],
  ["mathaghora", "ghurani", "চক্কর", "ঘোরা", "dizziness", "vertigo"],
  ["rokto", "rocto", "রক্ত", "blood", "bleeding", "রক্তক্ষরণ", "anemia", "রক্তশূন্যতা"],
  ["pressure", "preshar", "roktochap", "রক্তচাপ", "bp", "hypertension", "উচ্চ রক্তচাপ"],
  ["diabetes", "diabetis", "suger", "sugar", "ডায়াবেটিস", "ডায়াবেটিস", "pipasha", "পিপাসা", "thirst"],
  ["sordi", "shordi", "thanda", "সর্দি", "ঠান্ডা", "cold", "flu", "sneezing"],
  ["durbol", "durbolota", "klanti", "দুর্বলতা", "ক্লান্তি", "fatigue", "weakness", "tired"],
  ["ghum", "ghoom", "onidra", "ঘুম", "অনিদ্রা", "insomnia", "sleep"],
  ["ojon", "ojoin", "ওজন", "weight"],
  ["jondis", "jaundice", "holud", "জন্ডিস", "হলুদ", "liver", "লিভার", "যকৃৎ"],
  ["kidney", "kidni", "কিডনি", "renal", "stone", "পাথর"],
  ["masik", "mashik", "period", "মাসিক", "পিরিয়ড", "menstrual", "pcos"],
  ["gorvoboti", "garvoboti", "pregnancy", "pregnant", "গর্ভাবস্থা"],
  ["thyroid", "থাইরয়েড", "থাইরয়েড", "tsh", "goiter", "গলগণ্ড"],
  ["stroke", "স্ট্রোক", "প্যারালাইসিস", "অবশ", "paralysis", "numbness", "ঝিনঝিন"],
  ["feni", "pheni", "ফেনী", "ফেনি"],
  ["sadar", "sodor", "সদর"],
  ["doctor", "dr", "daktar", "specialist", "physician", "consultant", "ডাক্তার", "ডাঃ", "বিশেষজ্ঞ", "চিকিৎসক"],
  ["hospital", "clinic", "haspatal", "হাসপাতাল", "হসপিটাল", "ক্লিনিক"],
  ["diagnostic", "lab", "pathology", "center", "centre", "ডায়াগনস্টিক", "ডায়াগনস্টিক", "ল্যাব", "প্যাথলজি"],
  ["cost", "price", "fee", "fees", "rate", "rates", "charges", "taka", "খরচ", "ফি", "দাম", "মূল্য", "তালিকা", "চার্জ"],
  ["test", "tests", "porikkha", "parikkha", "checkup", "report", "পরীক্ষা", "টেস্ট", "রিপোর্ট"],
  ["discount", "char", "chhar", "offer", "savings", "ছাড়", "ছাড়", "ডিসকাউন্ট", "সাশ্রয়"],
  ["gynae", "gyne", "gynecologist", "gynocologist", "gynecology", "obgyn", "গাইনি", "গাইনী", "স্ত্রীরোগ", "প্রসূতি"],
  ["cardio", "cardiologist", "cardiology", "কার্ডিওলজি", "কার্ডিওলজিস্ট"],
  ["ortho", "orthopedic", "orthopedics", "bone", "fracture", "হাড়", "হাড়", "অর্থোপেডিক"],
  ["medicine", "oushod", "oshud", "medisin", "ওষুধ", "ঔষধ", "মেডিসিন"],
  ["neuro", "neurologist", "neurology", "brain", "নিউরো", "নিউরোমেডিসিন", "স্নায়ু"],
  ["surgery", "surgeon", "operation", "সার্জারি", "সার্জন", "অপারেশন"],
  ["pediatric", "pediatrician", "child", "শিশু"],
  ["cbc", "সিবিসি"],
  ["xray", "x-ray", "এক্সরে", "এক্স-রে"],
  ["ultrasound", "ultrasonography", "ultrasono", "usg", "আল্ট্রাসাউন্ড", "আল্ট্রাসনোগ্রাফি"],
  ["mri", "এমআরআই"],
  ["ecg", "ইসিজি"],
  ["ct", "ct-scan", "সিটি", "স্ক্যান"],
  ["echo", "echocardiogram", "ইকো"],
  ["creatinine", "rft", "ক্রিয়েটিনিন", "ক্রিয়েটিনিন"],
  ["lipid", "cholesterol", "triglyceride", "কোলেস্টেরল", "লিপিড"],
  ["lft", "bilirubin", "sgpt", "sgot", "বিলিরুবিন"],
  ["sugar", "glucose", "fbs", "rbs", "ogtt", "hba1c", "গ্লুকোজ", "সুগার", "এইচবিএ১সি"],
  ["dengue", "ns1", "ডেঙ্গু"],
  ["typhoid", "widal", "টাইফয়েড"],
  ["endoscopy", "colonoscopy", "এন্ডোস্কোপি", "কোলোনোস্কোপি"],
  ["vitamin", "vitamind", "ভিটামিন"],
  ["biopsy", "fnac", "বায়োপসি"],
  ["napa", "paracetamol", "acetaminophen", "ace", "নাপা", "এইস", "প্যারাসিটামল"],
  ["sergel", "seclo", "omeprazole", "esomeprazole", "pantoprazole", "সারজেল", "সেকলো", "ওমিপ্রাজল"],
  ["monas", "montelukast", "মোনাস"],
  ["fexo", "alatrol", "cetirizine", "fexofenadine", "antihistamine", "আলাট্রল", "ফেক্সো"],
  ["azithromycin", "azithro", "antibiotic", "এজিথ্রোমাইসিন", "অ্যান্টিবায়োটিক"],
  ["ors", "saline", "orsaline", "স্যালাইন"],
  ["snake", "sap", "shap", "sape", "সাপ", "সাপে", "দংশন"],
  ["burn", "agun", "আগুন", "দগ্ধ"],
  ["drowning", "pani", "panite", "পানি", "পানিতে", "ডোবা"],
  ["poison", "bish", "bishkriya", "harpic", "বিষ", "বিষক্রিয়া", "হারপিক"],
  ["dog", "kukur", "biral", "rabies", "কুকুর", "বিড়াল", "জলাতঙ্ক"],
  ["cpr", "electric", "bidyut", "বিদ্যুৎ", "সিপিআর"],
  ["islamia", "ইসলামিয়া", "ইসলামিয়া"],
  ["niramoy", "niramay", "নিরাময়", "নিরাময়"],
  ["mojumder", "mazumder", "mozumder", "majumder", "মজুমদার"],
  ["lifecare", "life care", "লাইফ কেয়ার", "লাইফ কেয়ার"],
  ["fenicare", "ফেনী কেয়ার", "ফেনী কেয়ার"],
  ["imperial", "ইম্পেরিয়াল", "ইম্পেরিয়াল"],
  ["pacific", "প্যাসিফিক"],
  ["al-aqsa", "aqsa", "আল আকসা", "আল-আকসা"],
  ["ddlab", "dd lab", "ডিডি ল্যাব"],
  ["physio", "physiotherapy", "rehabilitation", "ফিজিওথেরাপি"],
  ["dental", "ডেন্টাল"],
  ["icu", "nicu", "আইসিইউ", "এনআইসিইউ"],
  ["ambulance", "অ্যাম্বুলেন্স"],
  ["probashi", "expat", "nrb", "remittance", "প্রবাসী", "বিদেশ", "রেমিট্যান্স"],
  ["care", "seba", "sheba", "healthcare", "সেবা", "চিকিৎসা", "স্বাস্থ্যসেবা"],
];

const TOKEN_TO_SYNONYMS: Map<string, string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const cluster of MEDICAL_SYNONYM_CLUSTERS) {
    const normalizedCluster = cluster.map((term) => normalizeBilingualText(term));
    for (const term of normalizedCluster) {
      const existing = map.get(term);
      if (existing) {
        map.set(term, Array.from(new Set([...existing, ...normalizedCluster])));
      } else {
        map.set(term, normalizedCluster);
      }
    }
  }
  return map;
})();

function tokenizeWords(normalized: string): string[] {
  return normalized
    .split(/[^a-z0-9\u0980-\u09FF]+/i)
    .map((t) => t.trim())
    .filter(Boolean);
}

/**
 * Checks whether two ASCII/Latin tokens are within Levenshtein distance 1.
 * Restricted to words >= 5 characters to avoid noisy false matches.
 */
function isWithinEditDistanceOne(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length < 4 || b.length < 4 || Math.max(a.length, b.length) < 5) return false;
  if (a[0] !== b[0]) return false;

  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) {
        i++;
      } else if (b.length > a.length) {
        j++;
      } else {
        i++;
        j++;
      }
    }
  }
  if (i < a.length || j < b.length) edits++;
  return edits <= 1;
}

export interface BilingualSearchIndex {
  primaryNorm: string;
  aliasesNorm: string;
  secondaryNorm: string;
  translitNorm: string;
  combinedLoose: string;
  primaryWords: Set<string>;
  aliasWords: Set<string>;
  latinWords: string[];
}

export interface BilingualSearchFields {
  primary?: string[];
  aliases?: string[];
  secondary?: string[];
}

/**
 * Precomputes a compact normalized & transliterated search index for a directory item.
 */
export function buildBilingualSearchIndex(fields: BilingualSearchFields): BilingualSearchIndex {
  const primaryNorm = normalizeBilingualText((fields.primary || []).join(" "));
  const aliasesNorm = normalizeBilingualText((fields.aliases || []).join(" "));
  const secondaryNorm = normalizeBilingualText((fields.secondary || []).join(" "));
  const combinedRaw = `${primaryNorm} ${aliasesNorm} ${secondaryNorm}`.trim();
  const translitNorm = normalizeBilingualText(transliterateBengaliToEnglish(combinedRaw));
  const combinedLoose = stripLooseBengaliMarks(`${combinedRaw} ${translitNorm}`);
  const primaryWords = new Set(tokenizeWords(primaryNorm));
  const aliasWords = new Set(tokenizeWords(aliasesNorm));
  const latinWords = Array.from(
    new Set(
      tokenizeWords(`${primaryNorm} ${aliasesNorm} ${secondaryNorm} ${translitNorm}`).filter((w) =>
        /^[a-z0-9]{5,}$/.test(w)
      )
    )
  );

  return {
    primaryNorm,
    aliasesNorm,
    secondaryNorm,
    translitNorm,
    combinedLoose,
    primaryWords,
    aliasWords,
    latinWords,
  };
}

function getExpandedCandidates(token: string): string[] {
  const candidates = new Set<string>([token, stripLooseBengaliMarks(token)]);
  const directCluster = TOKEN_TO_SYNONYMS.get(token);
  if (directCluster) {
    for (const term of directCluster) {
      candidates.add(term);
      candidates.add(stripLooseBengaliMarks(term));
    }
  }
  const translitToken = normalizeBilingualText(transliterateBengaliToEnglish(token));
  if (translitToken && translitToken !== token) {
    candidates.add(translitToken);
    const translitCluster = TOKEN_TO_SYNONYMS.get(translitToken);
    if (translitCluster) {
      for (const term of translitCluster) {
        candidates.add(term);
      }
    }
  }
  return Array.from(candidates);
}

/**
 * Scores a precomputed `BilingualSearchIndex` against a user query.
 * Returns 0 if the item does not match; higher scores indicate stronger relevance.
 */
export function scoreBilingualSearch(index: BilingualSearchIndex, rawQuery: string): number {
  const queryNorm = normalizeBilingualText(rawQuery);
  if (!queryNorm) return 1;

  let score = 0;
  if (index.primaryNorm.includes(queryNorm)) score += 120;
  else if (index.aliasesNorm.includes(queryNorm)) score += 100;
  else if (index.secondaryNorm.includes(queryNorm)) score += 60;
  else if (index.translitNorm.includes(queryNorm)) score += 45;

  const rawTokens = tokenizeWords(queryNorm);
  if (rawTokens.length === 0) return score;

  const meaningfulTokens = rawTokens.filter((t) => !QUERY_STOP_WORDS.has(t));
  const activeTokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  let totalTokenScore = 0;
  for (const token of activeTokens) {
    const candidates = getExpandedCandidates(token);
    let bestForToken = 0;

    for (const cand of candidates) {
      if (!cand) continue;
      const wholeBonus = index.primaryWords.has(cand) ? 14 : index.aliasWords.has(cand) ? 10 : 0;
      if (index.primaryNorm.includes(cand)) {
        bestForToken = Math.max(bestForToken, (cand === token ? 40 : 32) + wholeBonus);
      } else if (index.aliasesNorm.includes(cand)) {
        bestForToken = Math.max(bestForToken, (cand === token ? 35 : 28) + wholeBonus);
      } else if (index.secondaryNorm.includes(cand)) {
        bestForToken = Math.max(bestForToken, cand === token ? 22 : 18);
      } else if (index.translitNorm.includes(cand) || index.combinedLoose.includes(cand)) {
        bestForToken = Math.max(bestForToken, 16);
      }
    }

    // Typo tolerance fallback (Levenshtein-1 on >= 4 char Latin words matching >= 5 char indexed words)
    if (bestForToken === 0 && /^[a-z]{4,}$/.test(token)) {
      if (index.latinWords.some((word) => isWithinEditDistanceOne(token, word))) {
        bestForToken = 12;
      }
    }

    if (bestForToken === 0) {
      return 0; // All meaningful tokens must match
    }
    totalTokenScore += bestForToken;
  }

  return score + totalTokenScore;
}
