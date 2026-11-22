/**
 * Specialized Medical Synonym & Typo-Tolerant Search Dictionary
 * Supports English typos, cross-language Bengali <-> English mapping, Banglish, & Levenshtein.
 */

export interface CanonicalSpecialtyMapping {
  canonicalDept: string;
  nameBn: string;
  nameEn: string;
  terms: string[];
}

export const CANONICAL_SPECIALTIES: Record<string, CanonicalSpecialtyMapping> = {
  cardiology: {
    canonicalDept: "cardiology",
    nameBn: "কার্ডিওলজি (হৃদরোগ)",
    nameEn: "Cardiology",
    terms: [
      "cardiology", "cardiologist", "cardio", "কার্ডিওলজি", "কার্ডিওলজিস্ট", "হৃদরোগ",
      "হার্ট", "heart", "hart", "harte", "বুকে ব্যথা", "বুক ব্যথা", "chest pain",
      "বুক ধড়ফড়", "palpitation", "উচ্চ রক্তচাপ", "hypertension", "প্রেসার", "pressure", "ecg", "ইসিজি", "echo", "ইকো",
    ],
  },
  gynecology: {
    canonicalDept: "gynecology",
    nameBn: "গাইনী ও প্রসূতি",
    nameEn: "Gynecology & Obstetrics",
    terms: [
      "gynecology", "gynaecology", "gynecologist", "gynaecologist", "gynae", "obgyn", "obstetrics",
      "গাইনি", "গাইনী", "প্রসূতি", "গর্ভকালীন", "গর্ভবতী", "pregnancy", "pregnant", "প্রেগন্যান্সি",
      "নরমাল ডেলিভারি", "ডেলিভারি", "সিজার", "cesarean", "বন্ধ্যাত্ব", "infertility", "পিরিয়ড",
      "সাদাস্রাব", "জরায়ু", "uterus", "ওভারিয়ান সিস্ট", "পিসিওএস", "pcos", "gaini", "gyni", "gynee",
    ],
  },
  orthopedics: {
    canonicalDept: "orthopedics",
    nameBn: "অর্থোপেডিক সার্জারি (হাড় ও জোড়া)",
    nameEn: "Orthopedics & Trauma Surgery",
    terms: [
      "orthopedics", "orthopaedics", "orthopedic", "orthopaedic", "orthopedist", "ortho",
      "অর্থোপেডিক", "অর্থোপেডিক্স", "হাড়", "হাড়", "হাড় ভাঙা", "ভাঙা", "fracture", "জোড়া", "জয়েন্ট",
      "joint", "বাত", "বাতের ব্যথা", "কোমর ব্যথা", "back pain", "মেরুদণ্ড", "স্পাইন", "spine",
      "হাঁটু ব্যথা", "knee pain", "লিগামেন্ট", "bone", "har", "had", "batha", "betha", "bhanga", "komor",
    ],
  },
  dermatology: {
    canonicalDept: "dermatology",
    nameBn: "চর্ম, যৌন ও এলার্জি",
    nameEn: "Dermatology & Venereology",
    terms: [
      "dermatology", "dermatologist", "derma", "skin", "চর্ম", "চর্মরোগ", "ত্বক", "যৌন", "যৌনরোগ",
      "venereology", "এলার্জি", "allergy", "ব্রণ", "acne", "মেছতা", "দাদ", "ringworm", "একজিমা",
      "eczema", "সোরিয়াসিস", "psoriasis", "চুল পড়া", "hair loss", "খুশকি", "শ্বেতী", "chormo", "alergi", "daad", "bron",
    ],
  },
  pediatrics: {
    canonicalDept: "pediatrics",
    nameBn: "শিশু ও নবজাতক রোগ",
    nameEn: "Pediatrics & Neonatology",
    terms: [
      "pediatrics", "paediatrics", "pediatric", "paediatric", "pediatrician", "শিশু", "শিশুর",
      "বাচ্চা", "বাচ্চার", "নবজাতক", "infant", "newborn", "child", "baby", "নিউমোনিয়া", "pneumonia",
      "শিশুর জ্বর", "টিকা", "vaccination", "shishu", "sishu", "baccha", "bacha", "niomonia",
    ],
  },
  ent: {
    canonicalDept: "ent",
    nameBn: "ইএনটি (নাক, কান ও গলা)",
    nameEn: "ENT (Ear, Nose & Throat)",
    terms: [
      "ent", "ইএনটি", "নাক", "কান", "গলা", "ear", "nose", "throat", "সাইনোসাইটিস", "sinusitis",
      "সাইনাস", "sinus", "টনসিল", "tonsil", "tonsillitis", "কানের পর্দা", "নাক ডাকা", "snoring", "nak", "kan", "kaan", "gola",
    ],
  },
  eye: {
    canonicalDept: "eye",
    nameBn: "চক্ষু রোগ ও ফ্যাকো সার্জারি",
    nameEn: "Ophthalmology & Eye Care",
    terms: [
      "eye", "ophthalmology", "ophthalmologist", "চক্ষু", "চোখ", "দৃষ্টিশক্তি", "vision", "ছানি",
      "চোখের ছানি", "cataract", "গ্লুকোমা", "glaucoma", "চশমা", "glasses", "ফ্যাকো", "phaco", "রেটিনা", "chokh", "chok", "chani", "choshma",
    ],
  },
  dental: {
    canonicalDept: "dental",
    nameBn: "ডেন্টাল ও দন্ত চিকিৎসা",
    nameEn: "Dental Care & Surgery",
    terms: [
      "dental", "dentist", "dentistry", "ডেন্টাল", "দাঁত", "দাঁতের", "দাঁতের ব্যথা", "tooth", "teeth",
      "toothache", "রুট ক্যানেল", "root canal", "ফিলিং", "filling", "স্কেলিং", "scaling", "মাড়ি", "gums", "daat", "dat", "dant",
    ],
  },
  diabetes: {
    canonicalDept: "diabetes",
    nameBn: "ডায়াবেটিস, থাইরয়েড ও হরমোন",
    nameEn: "Diabetes & Endocrinology",
    terms: [
      "diabetes", "diabetic", "endocrinology", "endocrinologist", "ডায়াবেটিস", "ডায়াবেটিস", "সুগার",
      "blood sugar", "ইনসুলিন", "insulin", "হরমোন", "hormone", "থাইরয়েড", "থাইরয়েড", "thyroid", "diabates", "shugar", "sugar", "hormon",
    ],
  },
  neurology: {
    canonicalDept: "neurology",
    nameBn: "নিউরোলজি ও নিউরোসার্জারি",
    nameEn: "Neurology & Spine Care",
    terms: [
      "neurology", "neurologist", "neurosurgery", "neurosurgeon", "neuro", "নিউরো", "নিউরোলজি",
      "নিউরোমেডিসিন", "নিউরোসার্জারি", "ব্রেইন", "brain", "স্ট্রোক", "stroke", "প্যারালাইসিস", "paralysis",
      "মাথাব্যথা", "মাইগ্রেন", "headache", "migraine", "মৃগীরোগ", "epilepsy", "খিঁচুনি", "matha", "migren",
    ],
  },
  nephrology: {
    canonicalDept: "nephrology",
    nameBn: "কিডনি রোগ ও ডায়ালাইসিস",
    nameEn: "Nephrology & Renal Care",
    terms: [
      "nephrology", "nephrologist", "কিডনি", "kidney", "renal", "ডায়ালাইসিস", "dialysis", "কিডনিতে পাথর",
      "kidney stone", "ক্রিয়েটিনিন", "creatinine", "প্রস্রাবে ইনফেকশন", "uti", "ইউটিআই", "প্রস্রাব", "urine", "kidny", "prostab", "mutro",
    ],
  },
  urology: {
    canonicalDept: "urology",
    nameBn: "ইউরোলজি ও প্রস্টেট কেয়ার",
    nameEn: "Urology & Male Health",
    terms: [
      "urology", "urologist", "ইউরোলজি", "ইউরোলজিস্ট", "প্রস্টেট", "prostate", "প্রস্রাব আটকে যাওয়া", "মূত্রথলি", "ব্লাডার", "bladder",
    ],
  },
  hepatology: {
    canonicalDept: "hepatology",
    nameBn: "হেপাটোলজি (লিভার ও জন্ডিস)",
    nameEn: "Hepatology & Liver Care",
    terms: [
      "hepatology", "hepatologist", "gastroenterology", "লিভার", "liver", "জন্ডিস", "jaundice",
      "ফ্যাটি লিভার", "fatty liver", "সিরোসিস", "cirrhosis", "হেপাটাইটিস", "hepatitis", "পিত্তথলি", "gallbladder", "গ্যাস্ট্রো", "jondis", "libhar",
    ],
  },
  surgery: {
    canonicalDept: "surgery",
    nameBn: "জেনারেল ও ল্যাপারোস্কপিক সার্জারি",
    nameEn: "General & Laparoscopic Surgery",
    terms: [
      "surgery", "surgeon", "সার্জারি", "সার্জন", "অপারেশন", "operation", "ল্যাপারোস্কপিক", "laparoscopic",
      "অ্যাপেন্ডিক্স", "appendix", "হার্নিয়া", "hernia", "পিত্তথলির পাথর", "gallstone", "পাইলস", "piles", "ফিশার", "fissure", "ফিস্টুলা", "fistula", "operashon",
    ],
  },
  psychiatry: {
    canonicalDept: "psychiatry",
    nameBn: "মনোরোগ ও মানসিক স্বাস্থ্য",
    nameEn: "Psychiatry & Mental Health",
    terms: [
      "psychiatry", "psychiatrist", "psychology", "মনোরোগ", "মানসিক", "মানসিক সমস্যা", "ডিপ্রেশন",
      "depression", "বিষণ্ণতা", "উদ্বেগ", "anxiety", "প্যানিক অ্যাটাক", "অনিদ্রা", "insomnia", "ঘুম", "কাউন্সেলিং", "counseling", "ghoom", "mon",
    ],
  },
  medicine: {
    canonicalDept: "medicine",
    nameBn: "মেডিসিন ও সাধারণ স্বাস্থ্য",
    nameEn: "Internal Medicine",
    terms: [
      "medicine", "মেডিসিন", "ইন্টারনাল মেডিসিন", "internal medicine", "physician", "জ্বর", "fever",
      "কাশি", "cough", "সর্দি", "cold", "টাইফয়েড", "typhoid", "ডেঙ্গু", "dengue", "গ্যাস্ট্রিক", "gastric",
      "পেট ব্যথা", "বমি", "দুর্বলতা", "jor", "thanda", "kashi", "gastik", "gas", "pet",
    ],
  },
  nutrition: {
    canonicalDept: "nutrition",
    nameBn: "পুষ্টি ও ক্লিনিক্যাল ডায়েট",
    nameEn: "Clinical Nutrition & Dietetics",
    terms: [
      "nutrition", "nutritionist", "diet", "dietitian", "পুষ্টি", "ডায়েট", "ডায়েটিশিয়ান", "ওজন কমানো", "weight loss", "ওজন নিয়ন্ত্রণ", "ডায়েট চার্ট",
    ],
  },
  rheumatology: {
    canonicalDept: "rheumatology",
    nameBn: "রিউমাটোলজি ও বাত-ব্যথা",
    nameEn: "Rheumatology & Arthritis",
    terms: [
      "rheumatology", "rheumatologist", "বাত", "রিউমাটয়েড", "rheumatoid", "arthritis", "আর্থ্রাইটিস", "গাউট", "gout", "ইউরিক এসিড", "uric acid",
    ],
  },
};

/**
 * Common English & Banglish spelling errors mapped directly to normalized equivalents.
 */
export const MEDICAL_TYPO_MAP: Record<string, string[]> = {
  dermatalogist: ["dermatologist", "dermatology", "চর্ম", "ত্বক", "skin"],
  dermatolgy: ["dermatology", "dermatologist", "চর্ম", "skin"],
  dermitologist: ["dermatologist", "dermatology", "চর্ম"],
  chormo: ["চর্ম", "dermatology", "skin"],
  chormorog: ["চর্ম", "dermatology"],
  alergi: ["এলার্জি", "allergy", "dermatology"],
  elargi: ["এলার্জি", "allergy"],
  daad: ["দাদ", "ringworm", "dermatology"],
  bron: ["ব্রণ", "acne", "dermatology"],
  skin: ["skin", "চর্ম", "ত্বক", "dermatology", "dermatologist"],
  eskine: ["skin", "চর্ম"],
  genecology: ["gynecology", "gynecologist", "গাইনি", "গাইনী"],
  gynechology: ["gynecology", "gynecologist", "গাইনি"],
  gynocology: ["gynecology", "gynecologist", "গাইনি"],
  gynacology: ["gynecology", "gynecologist", "গাইনি"],
  gyneclogist: ["gynecologist", "gynecology", "গাইনি"],
  gynocologist: ["gynecologist", "gynecology", "গাইনি"],
  gynae: ["gynecology", "gynecologist", "গাইনি", "গাইনী"],
  gaini: ["গাইনি", "গাইনী", "gynecology", "gynecologist"],
  gyni: ["গাইনি", "গাইনী", "gynecology"],
  gynee: ["গাইনি", "গাইনী", "gynecology"],
  preganancy: ["pregnancy", "গর্ভাবস্থা", "গর্ভকালীন", "gynecology"],
  pregnent: ["pregnant", "গর্ভবতী", "gynecology"],
  cesarean: ["সিজার", "cesarean", "gynecology"],
  sejar: ["সিজার", "cesarean"],
  cardiolgist: ["cardiology", "cardiologist", "কার্ডিওলজিস্ট", "হার্ট"],
  cardialogist: ["cardiology", "cardiologist", "হার্ট"],
  cadio: ["cardiology", "cardiologist", "হার্ট"],
  hart: ["হার্ট", "heart", "cardiology", "হৃদরোগ"],
  harte: ["হার্ট", "heart"],
  buk: ["বুক", "বুকে", "chest", "cardiology"],
  buke: ["বুকে", "বুক", "chest"],
  dhorfor: ["ধড়ফড়", "palpitation", "cardiology"],
  presar: ["প্রেসার", "pressure", "hypertension", "cardiology"],
  presure: ["pressure", "প্রেসার", "cardiology"],
  orthopedik: ["orthopedics", "orthopedic", "অর্থোপেডিক", "হাড়"],
  orthopaedics: ["orthopedics", "orthopedic", "অর্থোপেডিক", "হাড়"],
  orthopedist: ["orthopedics", "orthopedic", "অর্থোপেডিক", "হাড়"],
  ortho: ["orthopedics", "orthopedic", "অর্থোপেডিক", "হাড়"],
  har: ["হাড়", "হাড়", "bone", "orthopedics"],
  had: ["হাড়", "হাড়", "bone", "orthopedics"],
  batha: ["ব্যথা", "বাত", "pain", "orthopedics"],
  betha: ["ব্যথা", "pain"],
  bhanga: ["ভাঙা", "fracture", "orthopedics"],
  komor: ["কোমর", "কোমর ব্যথা", "back pain", "orthopedics"],
  merudondo: ["মেরুদণ্ড", "spine", "orthopedics"],
  paediatrics: ["pediatrics", "pediatric", "শিশু", "বাচ্চা"],
  paediatrician: ["pediatrics", "pediatrician", "শিশু", "বাচ্চা"],
  pedatric: ["pediatrics", "pediatric", "শিশু", "বাচ্চা"],
  pediatrition: ["pediatrician", "pediatrics", "শিশু"],
  pediatrices: ["pediatrics", "pediatric", "শিশু"],
  shishu: ["শিশু", "child", "pediatrics"],
  sishu: ["শিশু", "child", "pediatrics"],
  baccha: ["বাচ্চা", "baby", "child", "pediatrics"],
  bacha: ["বাচ্চা", "baby", "child", "pediatrics"],
  niomonia: ["নিউমোনিয়া", "pneumonia", "pediatrics"],
  opthalmology: ["ophthalmology", "eye", "চক্ষু", "চোখ"],
  opthalmologist: ["ophthalmologist", "ophthalmology", "চক্ষু", "চোখ"],
  chokh: ["চোখ", "চক্ষু", "eye", "vision"],
  chok: ["চোখ", "চক্ষু", "eye"],
  chani: ["ছানি", "cataract", "eye"],
  choshma: ["চশমা", "glasses", "eye"],
  nak: ["নাক", "nose", "ent"],
  kan: ["কান", "ear", "ent"],
  kaan: ["কান", "ear", "ent"],
  gola: ["গলা", "throat", "ent"],
  tonsil: ["টনসিল", "tonsillitis", "ent"],
  dentis: ["dentist", "dental", "ডেন্টাল", "দাঁত"],
  dentisty: ["dentistry", "dental", "ডেন্টাল", "দাঁত"],
  daat: ["দাঁত", "dental", "tooth"],
  dat: ["দাঁত", "dental", "tooth"],
  dant: ["দাঁত", "dental", "tooth"],
  diabates: ["diabetes", "ডায়াবেটিস", "সুগার"],
  diabities: ["diabetes", "ডায়াবেটিস", "সুগার"],
  diabetis: ["diabetes", "ডায়াবেটিস"],
  sugr: ["sugar", "সুগার", "diabetes"],
  shugar: ["সুগার", "sugar", "diabetes"],
  hormon: ["হরমোন", "hormone", "diabetes"],
  nurology: ["neurology", "neurologist", "নিউরোলজি", "ব্রেইন"],
  nurologist: ["neurology", "neurologist", "নিউরোলজি"],
  nerology: ["neurology", "neurologist", "নিউরোলজি"],
  nerologist: ["neurology", "neurologist", "নিউরোলজি"],
  matha: ["মাথাব্যথা", "headache", "neurology"],
  migren: ["মাইগ্রেন", "migraine", "neurology"],
  nefrology: ["nephrology", "nephrologist", "কিডনি"],
  nefrologist: ["nephrology", "nephrologist", "কিডনি"],
  kidny: ["কিডনি", "kidney", "nephrology"],
  prostab: ["প্রস্রাব", "urine", "nephrology"],
  mutro: ["মূত্র", "urine", "nephrology"],
  gastrologist: ["gastroenterology", "hepatology", "গ্যাস্ট্রো", "লিভার"],
  gastroentrology: ["gastroenterology", "hepatology", "গ্যাস্ট্রো", "লিভার"],
  gastik: ["গ্যাস্ট্রিক", "gastric", "medicine"],
  gas: ["গ্যাস্ট্রিক", "gastric", "medicine"],
  jondis: ["জন্ডিস", "jaundice", "hepatology"],
  liver: ["লিভার", "hepatology"],
  libhar: ["লিভার", "hepatology"],
  surgeron: ["surgeon", "surgery", "সার্জন", "সার্জারি"],
  surgary: ["surgery", "surgeon", "সার্জারি"],
  operashon: ["অপারেশন", "operation", "surgery"],
  piles: ["পাইলস", "surgery"],
  fissure: ["ফিশার", "surgery"],
  phychiatrist: ["psychiatrist", "psychiatry", "মনোরোগ", "মানসিক"],
  psychatrist: ["psychiatrist", "psychiatry", "মনোরোগ"],
  psycologist: ["psychologist", "psychiatry", "মনোরোগ"],
  ghoom: ["ঘুম", "অনিদ্রা", "insomnia", "psychiatry"],
  mon: ["মন", "মনোরোগ", "মানসিক", "psychiatry"],
  medecine: ["medicine", "মেডিসিন"],
  medisin: ["medicine", "মেডিসিন"],
  jor: ["জ্বর", "fever", "medicine"],
  thanda: ["ঠান্ডা", "cold", "flu", "medicine"],
  kashi: ["কাশি", "cough", "medicine"],
};

const STANDARD_MEDICAL_TERMS = [
  "cardiology", "cardiologist", "gynecology", "gynecologist", "orthopedics", "orthopedic",
  "dermatology", "dermatologist", "pediatrics", "pediatrician", "neurology", "neurologist",
  "nephrology", "nephrologist", "urology", "urologist", "ophthalmology", "ophthalmologist",
  "psychiatry", "psychiatrist", "gastroenterology", "hepatology", "surgery", "surgeon",
  "diabetes", "endocrinology", "rheumatology", "physiotherapy", "medicine", "physician", "dental", "dentist",
];

export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  const aLen = a.length, bLen = b.length;
  if (aLen === 0) return bLen;
  if (bLen === 0) return aLen;
  if (Math.abs(aLen - bLen) > 2) return Math.abs(aLen - bLen);

  let prev = Array.from({ length: bLen + 1 }, (_, i) => i);
  let curr = new Array(bLen + 1);

  for (let i = 1; i <= aLen; i++) {
    curr[0] = i;
    const aChar = a.charCodeAt(i - 1);
    for (let j = 1; j <= bLen; j++) {
      const cost = aChar === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    const temp = prev;
    prev = curr;
    curr = temp;
  }
  return prev[bLen];
}

export function findClosestMedicalTerm(token: string): string | null {
  const t = token.toLowerCase().trim();
  if (t.length < 4) return null;
  const maxDist = t.length >= 7 ? 2 : 1;
  let bestMatch: string | null = null, bestDist = maxDist + 1;

  for (const term of STANDARD_MEDICAL_TERMS) {
    const dist = levenshteinDistance(t, term);
    if (dist <= maxDist && dist < bestDist) {
      bestDist = dist;
      bestMatch = term;
      if (dist === 1) break;
    }
  }
  return bestMatch;
}

export function resolveCanonicalDepartment(query: string): string | null {
  if (!query) return null;
  const normalized = query.trim().toLowerCase();

  for (const [deptKey, spec] of Object.entries(CANONICAL_SPECIALTIES)) {
    if (deptKey === normalized || spec.terms.some((t) => t.toLowerCase() === normalized)) {
      return deptKey;
    }
  }
  if (MEDICAL_TYPO_MAP[normalized]) {
    for (const alt of MEDICAL_TYPO_MAP[normalized]) {
      for (const [deptKey, spec] of Object.entries(CANONICAL_SPECIALTIES)) {
        if (spec.terms.some((t) => t.toLowerCase() === alt.toLowerCase())) return deptKey;
      }
    }
  }
  const fuzzy = findClosestMedicalTerm(normalized);
  if (fuzzy) {
    for (const [deptKey, spec] of Object.entries(CANONICAL_SPECIALTIES)) {
      if (spec.terms.includes(fuzzy)) return deptKey;
    }
  }
  return null;
}

export function normalizeSearchString(str: string): string {
  return str.toLowerCase().normalize("NFC").replace(/\u09AF\u09BC/g, "য়").replace(/\u09A1\u09BC/g, "ড়").replace(/\u09A2\u09BC/g, "ঢ়");
}

export function expandSearchQuery(query: string): string[] {
  const normalized = normalizeSearchString(query.trim());
  if (!normalized) return [];

  const rawTokens = normalized
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 0 && t !== "dr" && t !== "ডাঃ" && t !== "ডা." && t !== "doctor");

  const expandedTokens = new Set<string>();

  for (const token of rawTokens) {
    expandedTokens.add(token);
    if (MEDICAL_TYPO_MAP[token]) {
      for (const term of MEDICAL_TYPO_MAP[token]) expandedTokens.add(normalizeSearchString(term));
    }
    for (const spec of Object.values(CANONICAL_SPECIALTIES)) {
      const isMatch = spec.terms.some((t) => {
        const normT = normalizeSearchString(t);
        return normT === token || normT.includes(token) || token.includes(normT);
      });
      if (isMatch) {
        for (const term of spec.terms) expandedTokens.add(normalizeSearchString(term));
        break;
      }
    }
    if (/^[a-z]+$/.test(token) && token.length >= 4) {
      const closest = findClosestMedicalTerm(token);
      if (closest) {
        expandedTokens.add(closest);
        for (const spec of Object.values(CANONICAL_SPECIALTIES)) {
          if (spec.terms.includes(closest)) {
            for (const t of spec.terms) expandedTokens.add(normalizeSearchString(t));
            break;
          }
        }
      }
    }
  }
  return Array.from(expandedTokens);
}

export function getDoctorSearchSynonyms(specialty?: string | null, department?: string | null): string {
  const text = `${specialty || ""} ${department || ""}`.trim();
  if (!text) return "";
  const synonyms = new Set<string>();
  const normalized = normalizeSearchString(text);

  for (const spec of Object.values(CANONICAL_SPECIALTIES)) {
    const matchesDept = department && spec.canonicalDept === department.toLowerCase();
    const matchesTerm = spec.terms.some((t) => normalized.includes(normalizeSearchString(t)));
    if (matchesDept || matchesTerm) {
      for (const t of spec.terms) synonyms.add(t);
    }
  }
  return Array.from(synonyms).join(" ");
}

export function matchDoctorQuery(searchIndex: string, query: string): boolean {
  if (!query || !query.trim()) return true;
  const normalizedQuery = normalizeSearchString(query.trim());
  if (searchIndex.includes(normalizedQuery)) return true;

  const expandedTokens = expandSearchQuery(normalizedQuery);
  if (expandedTokens.length === 0) return false;

  for (const token of expandedTokens) {
    if (token.length > 1 && searchIndex.includes(token)) return true;
  }

  const rawWords = normalizedQuery
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && w !== "dr" && w !== "ডাঃ" && w !== "doctor");

  if (rawWords.length > 1) {
    const allWordsMatch = rawWords.every((word) => {
      if (searchIndex.includes(word)) return true;
      const wordExpansions = expandSearchQuery(word);
      return wordExpansions.some((exp) => exp.length > 1 && searchIndex.includes(exp));
    });
    if (allWordsMatch) return true;
  }

  return false;
}
