export type DiagnosticTestCategory =
  | "blood"
  | "pathology"
  | "radiology"
  | "ultrasound"
  | "cardiac"
  | "hormones"
  | "endoscopy"
  | "culture_biopsy";

export interface DiagnosticCategoryMeta {
  id: DiagnosticTestCategory;
  labelBn: string;
  labelEn: string;
  iconName: string;
  descriptionBn: string;
}

export interface DiagnosticTestItem {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  aliases: string[];
  category: DiagnosticTestCategory;
  categoryNameBn: string;
  categoryNameEn: string;
  indicationBn: string;
  indicationEn: string;
  preparationBn: string;
  preparationEn: string;
  fastingRequired: boolean;
  fastingDurationBn?: string;
  specimenTypeBn: string;
  regularPriceRangeBn: string;
  memberBenefitBn: string;
  turnaroundTimeBn: string;
  sampleLocationBn: string;
  relevantDepartmentSlug: string;
  relevantDepartmentNameBn: string;
  popular: boolean;
  guideSlug?: string;
  guideTitleBn?: string;
  faqs: {
    qBn: string;
    aBn: string;
    qEn: string;
    aEn: string;
  }[];
}

/**
 * Lightweight card projection DTO for /tests directory listing.
 * Strips unused English clinical texts (indicationEn, preparationEn, categoryNameEn, faqs[].qEn, faqs[].aEn)
 * to slash client RSC serialization payload.
 */
export interface DiagnosticTestCardItem {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  aliases: string[];
  category: DiagnosticTestCategory;
  categoryNameBn: string;
  indicationBn: string;
  preparationBn: string;
  fastingRequired: boolean;
  fastingDurationBn?: string;
  specimenTypeBn: string;
  regularPriceRangeBn: string;
  memberBenefitBn: string;
  turnaroundTimeBn: string;
  sampleLocationBn: string;
  relevantDepartmentSlug: string;
  relevantDepartmentNameBn: string;
  popular: boolean;
  guideSlug?: string;
  guideTitleBn?: string;
}

const clampCardText = (text: string, maxLen = 170) =>
  text.length > maxLen ? `${text.slice(0, maxLen - 3).trimEnd()}...` : text;

export function toDiagnosticTestCardItem(test: DiagnosticTestItem): DiagnosticTestCardItem {
  return {
    id: test.id,
    slug: test.slug,
    nameBn: test.nameBn,
    nameEn: test.nameEn,
    aliases: test.aliases,
    category: test.category,
    categoryNameBn: test.categoryNameBn,
    indicationBn: clampCardText(test.indicationBn, 170),
    preparationBn: clampCardText(test.preparationBn, 170),
    fastingRequired: test.fastingRequired,
    fastingDurationBn: test.fastingDurationBn,
    specimenTypeBn: test.specimenTypeBn,
    regularPriceRangeBn: test.regularPriceRangeBn,
    memberBenefitBn: test.memberBenefitBn,
    turnaroundTimeBn: test.turnaroundTimeBn,
    sampleLocationBn: test.sampleLocationBn,
    relevantDepartmentSlug: test.relevantDepartmentSlug,
    relevantDepartmentNameBn: test.relevantDepartmentNameBn,
    popular: test.popular,
    guideSlug: test.guideSlug,
    guideTitleBn: test.guideTitleBn,
  };
}

export const DIAGNOSTIC_CATEGORIES: DiagnosticCategoryMeta[] = [
  {
    id: "blood",
    labelBn: "রক্ত ও হেমাটোলজি",
    labelEn: "Blood & Hematology",
    iconName: "Droplet",
    descriptionBn: "সিবিসি, প্লেটলেট, রক্তের গ্রুপ, রক্ত জমাট বাঁধা ও থ্যালাসেমিয়া স্ক্রিনিং টেস্ট",
  },
  {
    id: "pathology",
    labelBn: "ক্লিনিক্যাল প্যাথলজি ও বায়োকেমিস্ট্রি",
    labelEn: "Pathology & Biochemistry",
    iconName: "FlaskConical",
    descriptionBn: "সুগার, ক্রিয়েটিনিন, ইউরিক এসিড, লিভার এলএফটি, লিপিড প্রোফাইল ও প্রস্রাবের রুটিন টেস্ট",
  },
  {
    id: "radiology",
    labelBn: "রেডিওলজি ও আধুনিক ইমেজিং",
    labelEn: "Radiology & Advanced Imaging",
    iconName: "Scan",
    descriptionBn: "ডিজিটাল এক্স-রে, ১.৫ টেসলা স্পাইন/ব্রেন এমআরআই, সিটি স্ক্যান ও বিএমডি ডেক্সা স্ক্যান",
  },
  {
    id: "ultrasound",
    labelBn: "আল্ট্রাসনোগ্রাফি (USG)",
    labelEn: "Ultrasound & Sonography",
    iconName: "Waves",
    descriptionBn: "হোল অ্যাবডোমেন, গর্ভকালীন ৪ডি কালার ডপলার অ্যানোমালি স্ক্যান, কেইউবি ও টিভিএস আল্ট্রাসাউন্ড",
  },
  {
    id: "cardiac",
    labelBn: "কার্ডিয়াক ও হৃদরোগ পরীক্ষা",
    labelEn: "Cardiac Investigations",
    iconName: "HeartPulse",
    descriptionBn: "১২-লিড ইসিজি, ২ডি ইকোকার্ডিওগ্রাফি, ইটিটি, ট্রপোনিন-আই ও হল্টার মনিটরিং",
  },
  {
    id: "hormones",
    labelBn: "হরমোন ও ভিটামিন প্রোফাইল",
    labelEn: "Hormones & Endocrinology",
    iconName: "Sparkles",
    descriptionBn: "থাইরয়েড টিএসএইচ, এইচবিএ১সি, ভিটামিন ডি, ফেরিটিন, টেস্টোস্টেরন ও প্রজনন হরমোন",
  },
  {
    id: "endoscopy",
    labelBn: "এন্ডোস্কোপি ও গ্যাস্ট্রো",
    labelEn: "Endoscopy & Gastroenterology",
    iconName: "Stethoscope",
    descriptionBn: "ভিডিও আপার জিআই এন্ডোস্কোপি, কোলনোস্কোপি ও খাদ্যনালীর মিউকোসাল হিস্টোপ্যাথলজি",
  },
  {
    id: "culture_biopsy",
    labelBn: "কালচার, বায়োপসি ও সেরোলজি",
    labelEn: "Culture, Biopsy & Serology",
    iconName: "Microscope",
    descriptionBn: "ইউরিন সি/এস, ব্লাড কালচার, এফএনএসি বায়োপসি, ডেঙ্গু এনএস১ ও হেপাটাইটিস স্ক্রিনিং",
  },
];
