import type { Metadata } from "next";
import type { SymptomItem } from "@/data/symptoms/types";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { fitEnTitle, fitEnDescription } from "@/lib/seo/enTestReportSeo";

export interface EnSymptomCardItem {
  id: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  popularQueryBn: string;
  queryAliases: string[];
  bodyPartCategory: SymptomItem["bodyPartCategory"];
  specialtyNameEn: string;
  blufAnswerEn?: string;
}

export function resolveSymptomBlufEn(item: SymptomItem): string {
  const existing = item.blufAnswerEn?.trim();
  if (existing) return existing;
  if (item.possibleCausesEn && item.possibleCausesEn.length > 0) {
    return `${item.titleEn}: common causes include ${item.possibleCausesEn.slice(0, 2).join(", ")}. Consult a ${item.specialtyNameEn} specialist for evaluation and treatment.`;
  }
  return `${item.titleEn}: check common medical causes, emergency red flags, recommended diagnostic tests, and when to consult a ${item.specialtyNameEn} specialist in Feni, Bangladesh.`;
}

export function toEnSymptomCardItem(item: SymptomItem): EnSymptomCardItem {
  const rawBluf = resolveSymptomBlufEn(item);
  return {
    id: item.id,
    slug: item.slug,
    titleEn: item.titleEn,
    titleBn: item.titleBn,
    popularQueryBn: item.popularQueryBn,
    queryAliases: item.queryAliases || [],
    bodyPartCategory: item.bodyPartCategory,
    specialtyNameEn: item.specialtyNameEn,
    blufAnswerEn:
      rawBluf.length > 180 ? `${rawBluf.slice(0, 177).trimEnd()}...` : rawBluf,
  };
}

export const SYMPTOM_BODY_PART_LABELS_EN: Record<SymptomItem["bodyPartCategory"], string> = {
  chest: "Chest, Heart & Breathing",
  head: "Head, Brain & Nerves",
  abdomen: "Abdomen, Liver & Digestion",
  urinary: "Kidney & Urinary Tract",
  pediatric: "Child & Newborn Health",
  skin: "Skin, Hair & Allergy",
  bones: "Bones, Joints & Spine",
  women: "Women's Health & Pregnancy",
  ent: "Eye, Ear, Nose & Throat (ENT)",
  general: "General Fever, Hormone & Metabolic",
};

export function getBodyPartLabelEn(cat: SymptomItem["bodyPartCategory"]): string {
  return SYMPTOM_BODY_PART_LABELS_EN[cat] || "Clinical Symptoms";
}

export const EN_SYMPTOMS_HUB_FAQS = [
  {
    qEn: "Which specialist doctor should I see first if I am unsure about a symptom?",
    aEn: "For undifferentiated fever, body ache, or fatigue, start with an Internal Medicine specialist (FCPS Medicine). For crushing chest pain or shortness of breath, go straight to a Cardiologist or hospital emergency. Children under 16 should see a Pediatrician.",
  },
  {
    qEn: "When should a symptom be treated as a medical emergency rather than waiting for an evening chamber?",
    aEn: "Sudden chest tightness radiating to the left arm or jaw, difficulty breathing at rest, slurred speech or one-sided weakness (stroke FAST signs), uncontrolled bleeding, high fever with seizures, or severe lower-right abdominal pain require immediate emergency care (call 999 or visit Feni 250-Bed General Hospital emergency at 0331-74011).",
  },
  {
    qEn: "Are Health Club member diagnostic discounts valid on symptom-related lab tests?",
    aEn: "Yes. Health Club members receive 10-30% instant discounts on doctor-recommended blood tests, ECG, X-ray, ultrasound, CT, and MRI scans strictly at contracted partner diagnostic centers in Feni Sadar.",
  },
] as const;

export function buildEnSymptomMetadata(symptom: SymptomItem): Metadata {
  const enUrl = `${SITE_URL}/en/symptoms/${symptom.slug}`;
  const bnUrl = `${SITE_URL}/symptoms/${symptom.slug}`;

  const c0 = `${symptom.titleEn}: Causes & Which Doctor | Health Club`;
  const c1 = `${symptom.titleEn} — Which Specialist Doctor to See | Health Club`;
  const c2 = `${symptom.titleEn} Causes, Red Flags & Doctor Guide`;
  const title = fitEnTitle([c0, c1, c2].find((c) => c.length <= 60) || c2, 60);

  const rawDesc =
    symptom.blufAnswerEn ||
    `${symptom.titleEn}: common medical causes, emergency red flags & when to consult a ${symptom.specialtyNameEn} specialist in Feni, Bangladesh.`;
  const description = fitEnDescription(rawDesc, 140, 155);

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "article",
      locale: "en_BD",
      alternateLocale: ["bn_BD"],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      symptom.titleEn,
      `${symptom.titleEn} causes`,
      `${symptom.titleEn} which doctor to consult`,
      `${symptom.specialtyNameEn} in feni`,
      ...symptom.queryAliases.slice(0, 4),
      "symptom checker bangladesh",
    ],
  };
}

export function buildEnSymptomsHubJsonLd(symptoms: SymptomItem[]) {
  const enUrl = `${SITE_URL}/en/symptoms`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Symptoms Guide (EN)", item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Clinical Symptom Checker & Specialist Triage Guide",
      description:
        "Evidence-based guide to 100 clinical symptoms in Bangladesh: potential causes, emergency red flags, diagnostic tests, and which specialist doctor to consult.",
      inLanguage: "en-BD",
      url: enUrl,
      publisher: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: symptoms.length,
        itemListElement: symptoms.slice(0, 30).map((s, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${s.titleEn} -> ${s.specialtyNameEn}`,
          url: `${enUrl}/${s.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en-BD",
      mainEntity: EN_SYMPTOMS_HUB_FAQS.map((f) => ({
        "@type": "Question",
        name: f.qEn,
        acceptedAnswer: { "@type": "Answer", text: f.aEn },
      })),
    },
  ];
}

export function buildEnSymptomJsonLd(symptom: SymptomItem) {
  const enUrl = `${SITE_URL}/en/symptoms/${symptom.slug}`;
  const enFaqs = symptom.faqs.filter((f) => f.qEn && f.aEn);

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Symptoms Guide (EN)", item: `${SITE_URL}/en/symptoms` },
        { "@type": "ListItem", position: 3, name: symptom.titleEn, item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: `${symptom.titleEn} — Causes, Red Flags & Specialist Doctor`,
      description:
        symptom.blufAnswerEn ||
        `Clinical triage guide for ${symptom.titleEn}, recommending ${symptom.specialtyNameEn} evaluation and urgent warning signs.`,
      inLanguage: "en-BD",
      url: enUrl,
      author: { "@type": "Organization", name: "Health Club Editorial Team", url: `${SITE_URL}/about-us` },
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        alternateName: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        url: `${SITE_URL}/about-us`,
      },
      publisher: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
      mainEntity: {
        "@type": "MedicalCondition",
        name: symptom.titleEn,
        possibleTreatment: {
          "@type": "MedicalSpecialty",
          name: symptom.specialtyNameEn,
        },
        ...(symptom.possibleCausesEn?.length
          ? {
              riskFactor: symptom.possibleCausesEn.slice(0, 6).map((c) => ({
                "@type": "MedicalRiskFactor",
                name: c,
              })),
            }
          : {}),
      },
    },
    ...(enFaqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "en-BD",
            mainEntity: enFaqs.map((f) => ({
              "@type": "Question",
              name: f.qEn,
              acceptedAnswer: { "@type": "Answer", text: f.aEn },
            })),
          },
        ]
      : []),
  ];
}
