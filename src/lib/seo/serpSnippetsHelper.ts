import type { Partner } from "@/services/db";
import type { BlogPost } from "@/types/blog";
import { stripDoctorPrefixBn, transliterateBnToEn } from "@/lib/seo/doctorTransliteration";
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
 * Constrains a meta title to <= max characters (default 60) for optimal Google & Ahrefs display,
 * trimming cleanly at delimiter or word boundaries.
 */
export function fitMetaTitle(title: string, max = 60): string {
  const cleaned = title.replace(/\s+/g, " ").trim();
  if (cleaned.length <= max) return cleaned;

  const slice = cleaned.slice(0, max);
  const lastDelimiter = Math.max(
    slice.lastIndexOf("|"),
    slice.lastIndexOf("["),
    slice.lastIndexOf("-"),
    slice.lastIndexOf("(")
  );
  if (lastDelimiter >= 35) {
    return slice.slice(0, lastDelimiter).trim();
  }

  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace >= 30) {
    return slice.slice(0, lastSpace).replace(/[,:; \-|]+$/, "").trim();
  }

  return slice.replace(/[,:; \-|]+$/, "").trim();
}

/**
 * 1. Systematic Doctor Profile Meta Title (Bilingual + High-CTR Hook <= 60 chars):
 * Pattern: [ডাক্তারের নাম] ([English]) - [স্পেশালিটি] | সিরিয়াল
 */
export function formatDoctorMetaTitle(
  name: string,
  specialty: string,
  nameEn?: string | null,
  consultationFee?: string | null
): string {
  void consultationFee;
  const cleanName = (name || "").trim();
  let cleanSpecialty = (specialty || "").split(",")[0].trim();
  cleanSpecialty = cleanSpecialty
    .replace(/\s+ও\s+.*$/, "")
    .replace(/\s+স্পেশালিস্ট.*$/, " বিশেষজ্ঞ")
    .trim();

  let cleanNameEn = (nameEn || "").trim();
  if (!cleanNameEn) {
    const strippedBn = stripDoctorPrefixBn(cleanName);
    const transliterated = transliterateBnToEn(strippedBn);
    if (transliterated.length > 0 && /[a-zA-Z]{3,}/.test(transliterated[0])) {
      cleanNameEn = `Dr. ${transliterated[0]}`;
    }
  }

  const enTag = cleanNameEn && !cleanName.toLowerCase().includes(cleanNameEn.toLowerCase())
    ? ` (${cleanNameEn})`
    : " (Doctor in Feni)";

  const c1 = `${cleanName}${enTag} - ${cleanSpecialty} | সিরিয়াল`;
  if (c1.length <= 60) return c1;

  const c2 = `${cleanName}${enTag} | ${cleanSpecialty}, ফেনী`;
  if (c2.length <= 60) return c2;

  const shortEn = cleanNameEn ? cleanNameEn.split(" ").slice(0, 2).join(" ") : "Feni";
  const c3 = `${cleanName} (${shortEn}) | ${cleanSpecialty}, ফেনী`;
  if (c3.length <= 60) return c3;

  const c4 = `${cleanName} | ${shortEn} - ${cleanSpecialty}`;
  if (c4.length <= 60) return c4;

  return fitMetaTitle(`${cleanName} (${shortEn}) | ফেনী চেম্বার ও সিরিয়াল`, 60);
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

  const suffix = `সরাসরি সিরিয়াল হটলাইন: ${phone}। টেস্টে মেম্বার হলে ১০-৩০% ডিসকাউন্ট।`;
  const maxPrefix = 155 - suffix.length;
  const minPrefix = 140 - suffix.length;

  let enTag = cleanNameEn && !cleanName.toLowerCase().includes(cleanNameEn.toLowerCase())
    ? ` (${cleanNameEn})`
    : " (Doctor in Feni)";

  let base = `${cleanName}${enTag}, ${cleanSpec}, ফেনী। `;

  const options = ["চেম্বার শিডিউল ও ", "ভিজিট ফি ও ", "শিডিউল ও ", ""];

  for (const opt of options) {
    if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
      return `${base}${opt}${suffix}`;
    }
  }

  // If base with full English tag is slightly long, balance cleanly
  if (base.length > maxPrefix) {
    enTag = " (Feni)";
    base = `${cleanName}${enTag}, ${cleanSpec}। `;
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
  return `${bnDisplay} | ${shortEn}`.slice(0, 60);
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

  const suffix = `সরাসরি সিরিয়াল হটলাইন: ${phone}। টেস্টে মেম্বার হলে ১০-৩০% ডিসকাউন্ট।`;
  const maxPrefix = 155 - suffix.length;
  const minPrefix = 140 - suffix.length;

  let enTag = cleanNameEn ? ` (${cleanNameEn}, Feni)` : " (Feni)";
  let base = `${cleanName}${enTag}: `;

  const options = [
    "বিশেষজ্ঞ ডাক্তার তালিকা ও চেম্বার শিডিউল। ",
    "বিশেষজ্ঞ ডাক্তার তালিকা ও সেবা। ",
    "ডাক্তার তালিকা ও শিডিউল। ",
    "বিশেষজ্ঞ ডাক্তার তালিকা। ",
    "ডাক্তার তালিকা ও সেবা। ",
    "চেম্বার শিডিউল ও সেবা। ",
  ];

  for (const opt of options) {
    if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
      return `${base}${opt}${suffix}`;
    }
  }

  // If base with long English name is slightly too long, shorten enTag
  if (base.length > maxPrefix - 20) {
    enTag = " (Feni)";
    base = `${cleanName}${enTag}: `;
    for (const opt of options) {
      if ((base + opt).length >= minPrefix && (base + opt).length <= maxPrefix) {
        return `${base}${opt}${suffix}`;
      }
    }
  }

  return fitMetaDescription(`${base}ডাক্তার তালিকা ও সেবা। ${suffix}`);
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

/**
 * Trims a string at word boundary to max characters without leaving dangling connectors.
 */
function trimWords(str: string, max: number): string {
  if (str.length <= max) return str;
  let res = "";
  for (const w of str.split(" ")) {
    const next = res ? `${res} ${w}` : w;
    if (next.length <= max) res = next;
    else break;
  }
  return res.replace(/[,:; \-|&\/]+$/, "").replace(/\s+(এবং|ও|বা|in|for|of|and|the|to|with)$/i, "").trim();
}

/**
 * 5. Systematic Blog Meta Title (Bilingual + High-CTR Hook <= 60 chars):
 * Pattern: [বাংলা বিষয়] খরচ ২০২৬ | [English Topic] Price [ল্যাব তালিকা]
 */
export function formatBlogMetaTitle(post: BlogPost): string {
  if (post.metaTitle?.trim()) {
    const custom = post.metaTitle.trim();
    return custom.length <= 60 ? custom : fitMetaTitle(custom, 60);
  }

  const cleanTitleBn = (post.titleBn || "")
    .replace(/\s*[|\-–]\s*হেলথ ক্লাব.*$/i, "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .replace(/\(202\d\)/g, "")
    .trim();

  const cleanTitleEn = (post.titleEn || "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .replace(/\(202\d\)/g, "")
    .split(" - ")[0]
    .split(":")[0]
    .trim();

  // Diagnostic Guides
  if (post.category === "diagnostic-guide" && !post.slug.includes("diagnostic-centers")) {
    const testNames = extractDiagnosticTestName(post);
    const rawEnTopic = cleanTitleEn
      ? cleanTitleEn.replace(/\s+in\s+.*$/i, "").replace(/\s+Price.*$/i, "").trim()
      : testNames.en.replace(/\s+Price\s+in\s+.*$/i, "").replace(/\s+in\s+.*$/i, "").trim();

    const enTopicPart = rawEnTopic.toLowerCase().includes("bangla") || rawEnTopic.toLowerCase().includes("price")
      ? rawEnTopic
      : `${rawEnTopic} Price`;

    const c1 = `${testNames.bn} খরচ ২০২৬ | ${enTopicPart} [ল্যাব তালিকা]`;
    if (c1.length <= 60) return c1;

    const c2 = `${testNames.bn} খরচ ২০২৬ | ${enTopicPart}`;
    if (c2.length <= 60) return c2;

    const c3 = `${testNames.bn} খরচ | ${enTopicPart}`;
    if (c3.length <= 60) return c3;

    const shortBn = trimWords(testNames.bn, 30);
    const shortEn = trimWords(enTopicPart, 57 - shortBn.length);
    return `${shortBn} | ${shortEn}`;
  }

  // If cleanTitleBn already has a pipe with English keywords
  if (cleanTitleBn.includes("|")) {
    const parts = cleanTitleBn.split("|").map((s) => s.trim());
    if (parts[1] && /[a-zA-Z]{2,}/.test(parts[1])) {
      const candidate = `${parts[0]} | ${parts[1]}`;
      if (candidate.length <= 60) return candidate;
      const sBn = trimWords(parts[0], 32);
      const sEn = trimWords(parts[1], 57 - sBn.length);
      return `${sBn} | ${sEn}`;
    }
  }

  // If cleanTitleBn already has English keywords and fits <= 60 chars
  if (/[a-zA-Z]{2,}/.test(cleanTitleBn) && cleanTitleBn.length <= 60) {
    return cleanTitleBn;
  }

  // General Blog Guides: combine cleanTitleBn and cleanTitleEn cleanly
  const shortBn = trimWords(cleanTitleBn.split("|")[0].trim(), 32);
  const maxEn = 57 - shortBn.length;
  const shortEn = trimWords(cleanTitleEn, maxEn);
  const candidate = `${shortBn} | ${shortEn}`;
  if (candidate.length <= 60) return candidate;

  return `${trimWords(shortBn, 28)} | ${trimWords(shortEn, 26)}`.slice(0, 60);
}

/**
 * 6. Snippet Optimization for Blog Meta Description:
 * Bilingual identification (Bengali + English keyword) + Power phrases:
 * "সরাসরি সিরিয়াল হটলাইন", "চেম্বার শিডিউল", "মেম্বার হলে ১০-৩০% ডিসকাউন্ট".
 * Strict character length: 140–155 chars.
 */
export function formatBlogMetaDescription(post: BlogPost): string {
  if (post.metaDescription?.trim()) {
    const custom = post.metaDescription.trim();
    if (custom.length >= 135 && custom.length <= 160) return fitMetaDescription(custom);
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

  if (category === "doctor-directory" || post.slug.includes("doctor") || post.slug.includes("specialist")) {
    const topic = post.titleBn.split(/[:|\[|–|-]/)[0].trim().replace(/^ফেনী\s+/, "");
    const candidate = `${topic} বিশেষজ্ঞ ডাক্তার তালিকা, চেম্বার শিডিউল, শুক্রবার চেম্বার ও ভিজিট ফি। মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ${hotline}।`;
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
