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
  if (lastDanda >= min - 8) {
    return slice.slice(0, lastDanda + 1).trim();
  }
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

  // If already within optimal length, return directly
  if (cleaned.length >= min && cleaned.length <= max) {
    return cleaned;
  }

  // If too short, augment with meaningful health intent phrases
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

  if (cleaned.length >= min && cleaned.length <= max) {
    return cleaned;
  }

  // If too long, trim cleanly
  if (cleaned.length > max) {
    cleaned = trimToMax(cleaned, min, max);
  }

  // Fine-tuning pads if still slightly below min
  const finePads = [
    " বিস্তারিত তথ্য জেনে সরাসরি সিরিয়াল নিন।",
    " বিস্তারিত জানতে হটলাইনে কল করুন।",
    " সরাসরি সিরিয়াল পেতে কল করুন।",
    " সরাসরি হটলাইনে কল করুন।",
    " হটলাইনে কল করুন।",
    " বিস্তারিত জানুন।",
    " কল করুন।",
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
 * 1. Systematic Doctor Profile Meta Title (Bilingual + High-CTR Hook):
 * Pattern: [ডাক্তারের নাম] ([Dr. English Name]) - [স্পেশালিটি] ফেনী | চেম্বার, ভিজিট ফি ও সিরিয়াল নম্বর ২০২৬
 */
export function formatDoctorMetaTitle(
  name: string,
  specialty: string,
  nameEn?: string | null,
  consultationFee?: string | null
): string {
  void consultationFee;
  const cleanName = (name || "").trim();
  const cleanSpecialty = (specialty || "").trim();
  let cleanNameEn = (nameEn || "").trim();

  if (!cleanNameEn) {
    const strippedBn = stripDoctorPrefixBn(cleanName);
    const transliterated = transliterateBnToEn(strippedBn);
    if (transliterated.length > 0 && /[a-zA-Z]{3,}/.test(transliterated[0])) {
      cleanNameEn = `Dr. ${transliterated[0]}`;
    }
  }

  // Bilingual pairing: preserves English transliteration for English search queries
  const enTag = cleanNameEn && !cleanName.toLowerCase().includes(cleanNameEn.toLowerCase())
    ? ` (${cleanNameEn})`
    : " (Doctor in Feni)";

  return `${cleanName}${enTag} - ${cleanSpecialty} ফেনী | চেম্বার, ভিজিট ফি ও সিরিয়াল নম্বর ২০২৬`;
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

  const options = [
    "চেম্বার শিডিউল ও ",
    "ভিজিট ফি ও ",
    "শিডিউল ও ",
    "",
  ];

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
 * 3. Systematic Hospital Directory Meta Title (Bilingual + High-CTR Bracket):
 * Pattern: [হাসপাতালের নাম] ফেনী | [English Name] - ডাক্তার তালিকা ও টেস্ট ফি [১০-৩০% মেম্বার ছাড়]
 */
export function formatPartnerMetaTitle(partner: {
  name: string;
  nameEn?: string | null;
  slug?: string | null;
  id?: string;
  category?: string;
}): string {
  const cleanName = partner.name.trim();
  let cleanNameEn = partner.nameEn?.trim() || "";

  if (!cleanNameEn) {
    const matchedDir = FENI_HOSPITALS_DIRECTORY.find(
      (item) => item.partnerSlug === partner.slug || item.id === partner.id || item.nameBn === cleanName
    );
    cleanNameEn = matchedDir?.nameEn || "";
  }

  const enPart = cleanNameEn || `${cleanName} Feni`;
  const partnerDisplayName = cleanName.startsWith("ফেনী") ? cleanName : `${cleanName} ফেনী`;

  return `${partnerDisplayName} | ${enPart} - ডাক্তার তালিকা ও টেস্ট ফি [১০-৩০% মেম্বার ছাড়]`;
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

  if (slug.includes("ct-scan") || slug.includes("mri")) {
    return { bn: "সিটি স্ক্যান ও এমআরআই টেস্ট", en: "CT Scan & MRI Price in Bangladesh & Feni" };
  }
  if (slug.includes("ultrasonography") || slug.includes("anomaly-scan") || slug.includes("pregnancy-usg")) {
    return { bn: "আল্ট্রাসনোগ্রাম ও ৪ডি স্ক্যান", en: "Pregnancy Ultrasound & 4D Scan Price in Bangladesh & Feni" };
  }
  if (slug.includes("blood-test-cbc") || slug.includes("cbc")) {
    return { bn: "সিবিসি রক্ত পরীক্ষা", en: "CBC Blood Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("lipid-profile") || slug.includes("cholesterol")) {
    return { bn: "লিপিড প্রোফাইল টেস্ট", en: "Lipid Profile Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("kidney") || slug.includes("creatinine")) {
    return { bn: "কিডনি ও ক্রিয়েটিনিন টেস্ট", en: "Creatinine & Kidney Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("liver") || slug.includes("sgpt") || slug.includes("lft")) {
    return { bn: "লিভার ফাংশন ও SGPT টেস্ট", en: "SGPT & Liver Function Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("thyroid") || slug.includes("tsh")) {
    return { bn: "থাইরয়েড ও TSH টেস্ট", en: "Thyroid & TSH Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("hba1c") || slug.includes("diabetes-test")) {
    return { bn: "HbA1c ডায়াবেটিস টেস্ট", en: "HbA1c Diabetes Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("urine")) {
    return { bn: "ইউরিন আর/ই টেস্ট", en: "Urine Test & Pus Cells Price in Bangladesh & Feni" };
  }
  if (slug.includes("x-ray") || slug.includes("xray")) {
    return { bn: "ডিজিটাল এক্স-রে টেস্ট", en: "Digital X-Ray Price in Bangladesh & Feni" };
  }
  if (slug.includes("cardiac") || slug.includes("ecg-echo")) {
    return { bn: "ইসিজি ও ইকো হার্ট টেস্ট", en: "ECG & Echo Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("endoscopy") || slug.includes("colonoscopy")) {
    return { bn: "এন্ডোস্কোপি ও কোলনোস্কোপি", en: "Endoscopy & Colonoscopy Price in Bangladesh & Feni" };
  }
  if (slug.includes("full-body-health-checkup") || slug.includes("full-body")) {
    return { bn: "হোল বডি চেকআপ প্যাকেজ", en: "Full Body Health Checkup Price in Bangladesh & Feni" };
  }
  if (slug.includes("hormone")) {
    return { bn: "হরমোন ও ফার্টিলিটি টেস্ট", en: "Hormone Fertility Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("pap-smear")) {
    return { bn: "প্যাপ স্মিয়ার টেস্ট", en: "Pap Smear Cervical Cancer Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("biopsy") || slug.includes("fnac")) {
    return { bn: "বায়োপসি ও এফএনএসি টেস্ট", en: "Biopsy & FNAC Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("semen")) {
    return { bn: "সিমেন অ্যানালাইসিস টেস্ট", en: "Semen Analysis Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("allergy") || slug.includes("asthma-test")) {
    return { bn: "এলার্জি ও অ্যাজমা টেস্ট", en: "Allergy & Asthma Test Price in Bangladesh & Feni" };
  }
  if (slug.includes("medical-test-price")) {
    return { bn: "মেডিকেল ও প্যাথলজি টেস্ট", en: "Medical Test Price List in Bangladesh & Feni" };
  }

  const cleanBn = titleBn
    .split(/[:|\[|–|-]/)[0]
    .trim()
    .replace(/^ফেনীতে\s+/, "")
    .replace(/\s+খরচ\s+কত.*$/, "")
    .trim() || "ডায়াগনস্টিক টেস্ট";

  return { bn: cleanBn, en: `${cleanBn} Price in Bangladesh & Feni` };
}

/**
 * 5. Systematic Blog Meta Title (Bilingual + High-CTR Bracket):
 * Pattern: [বাংলা বিষয়] খরচ কত ২০২৬ | [English Keywords Price in Bangladesh & Feni] [ল্যাব তালিকা]
 */
export function formatBlogMetaTitle(post: BlogPost): string {
  const cleanTitleBn = (post.titleBn || "")
    .replace(/\s*[|\-–]\s*হেলথ ক্লাব.*$/i, "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .trim();

  // If titleBn already contains both Bengali and English alongside bracket hook, return directly
  const hasEnglishInTitle = /[a-zA-Z]{3,}/.test(cleanTitleBn);
  const hasBracketInTitle = /\[.+\]/.test(cleanTitleBn);
  if (hasEnglishInTitle && hasBracketInTitle) {
    return cleanTitleBn;
  }

  const cleanTitleEn = (post.titleEn || "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .replace(/\(202\d\)/g, "")
    .split(" - ")[0]
    .split(":")[0]
    .trim();

  // Diagnostic Guides: [বাংলা টেস্ট] খরচ কত ২০২৬ | [English Topic] Price in Bangladesh & Feni [ল্যাব তালিকা]
  if (post.category === "diagnostic-guide" && !post.slug.includes("diagnostic-centers")) {
    const testNames = extractDiagnosticTestName(post);
    const rawEnTopic = cleanTitleEn
      ? cleanTitleEn.replace(/\s+in\s+.*$/i, "").replace(/\s+Price.*$/i, "").trim()
      : testNames.en.replace(/\s+Price\s+in\s+.*$/i, "").replace(/\s+in\s+.*$/i, "").trim();
    return `${testNames.bn} খরচ কত ২০২৬ | ${rawEnTopic} Price in Bangladesh & Feni [ল্যাব তালিকা]`;
  }

  // Other Blog Guides: preserve bilingual pairing
  if (!hasEnglishInTitle && cleanTitleEn) {
    const primaryBnPart = cleanTitleBn.split(/[:|।]/)[0].trim();
    return `${primaryBnPart} | ${cleanTitleEn}`;
  }

  return cleanTitleBn;
}

/**
 * 6. Snippet Optimization for Blog Meta Description:
 * Bilingual identification (Bengali + English keyword) + Power phrases:
 * "সরাসরি সিরিয়াল হটলাইন", "চেম্বার শিডিউল", "মেম্বার হলে ১০-৩০% ডিসকাউন্ট".
 * Strict character length: 140–155 chars.
 */
export function formatBlogMetaDescription(post: BlogPost): string {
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
    const candidate = `${testNames.bn} (${enShort} Price in Bangladesh & Feni): টেস্ট রিপোর্ট, খরচ ও নরমাল রেঞ্জ ২০২৬। মেম্বার হলে ১০-৩০% ডিসকাউন্ট। সরাসরি সিরিয়াল হটলাইন: ${hotline}।`;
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
