import type { Metadata } from "next";
import type { MedicineCardItem, MedicineGuideItem } from "@/types/medicineGuide";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { fitEnTitle, fitEnDescription } from "@/lib/seo/enTestReportSeo";

export interface EnMedicineCardItem {
  slug: string;
  genericNameEn: string;
  genericNameBn: string;
  brandNamesEn: string[];
  brandNamesBn: string[];
  category: MedicineGuideItem["category"];
  therapeuticClassEn: string;
  pregnancyCategory: MedicineGuideItem["pregnancyCategory"];
  prescriptionRequired: boolean;
  indicationsBn: string[];
}

export function toEnMedicineCardItem(med: MedicineCardItem): EnMedicineCardItem {
  return {
    slug: med.slug,
    genericNameEn: med.genericNameEn,
    genericNameBn: med.genericNameBn,
    brandNamesEn: med.brandNamesEn,
    brandNamesBn: med.brandNamesBn,
    category: med.category,
    therapeuticClassEn: med.therapeuticClassEn,
    pregnancyCategory: med.pregnancyCategory,
    prescriptionRequired: med.prescriptionRequired,
    indicationsBn: med.indicationsBn.slice(0, 4),
  };
}

export const MEDICINE_CATEGORY_LABELS_EN: Record<MedicineGuideItem["category"], string> = {
  "fever-pain": "Fever & Pain Relief",
  "gastric-acid": "Gastric, Acidity & Ulcer",
  "respiratory-allergy": "Allergy, Asthma & Respiratory",
  hydration: "ORS & Hydration",
  antibiotic: "Antibiotics & Antimicrobials",
  diabetes: "Diabetes & Blood Sugar",
  hypertension: "Blood Pressure & Cardiac",
  "vitamins-minerals": "Vitamins & Supplements",
  "digestive-nausea": "Digestive, Nausea & Gut Care",
  "skin-antifungal": "Skin & Antifungal Care",
  "neuro-psychiatric": "Neurology & Mental Health",
  "hormone-endocrine": "Thyroid & Hormone Care",
  "eye-ent": "Eye, Ear, Nose & Throat",
  "mens-urology": "Urology & Kidney Care",
  "womens-health": "Women's Health & Gynecology",
};

export function getMedicineCategoryLabelEn(category: MedicineGuideItem["category"]): string {
  return MEDICINE_CATEGORY_LABELS_EN[category] || "Essential Medicines";
}

export function getPregnancySafetySummaryEn(
  category: MedicineGuideItem["pregnancyCategory"]
): string {
  switch (category) {
    case "A":
      return "Category A: Controlled studies show no demonstrated risk in the first trimester when used within recommended doses.";
    case "B":
      return "Category B / Generally Preferred: Animal reproduction studies show no fetal risk, though physician consultation is still advised before use during pregnancy or breastfeeding.";
    case "C":
      return "Category C (Use With Medical Supervision): Should only be used during pregnancy or lactation if the potential benefit justifies potential risks under a gynecologist's prescription.";
    case "D":
      return "Category D (Positive Evidence of Fetal Risk): Avoid during pregnancy unless prescribed by a specialist in a life-threatening situation with no safer alternative.";
    case "X":
      return "Category X (Strictly Contraindicated in Pregnancy): Never take during pregnancy or while planning conception; discuss safer alternatives with a qualified obstetrician.";
    default:
      return "Safe with Caution: Always confirm gestational trimester suitability and breastfeeding safety with a BMDC-registered doctor before taking this medicine.";
  }
}

export const EN_MEDICINES_HUB_FAQS = [
  {
    qEn: "Can I buy prescription antibiotics or painkillers without a doctor's consultation in Bangladesh?",
    aEn: "While many pharmacies dispense medicines easily, self-medicating antibiotics, strong NSAIDs, or steroids carries severe risks including kidney damage, gastric bleeding, and antibiotic resistance. Only simple OTC medicines like Paracetamol or Oral Rehydration Salts (ORS) should be used short-term without a prescription.",
  },
  {
    qEn: "What is the difference between generic and brand medicine names in Bangladesh?",
    aEn: "The generic name (such as Paracetamol, Esomeprazole, or Cetirizine) identifies the active chemical ingredient, whereas brand names (such as Napa, Sergel, or Alatrol) are manufacturer trade names. Approved brands sharing the same generic molecule and strength offer equivalent therapeutic action.",
  },
  {
    qEn: "Why must antibiotic courses always be completed even after fever or pain resolves?",
    aEn: "Stopping an antibiotic after 2 or 3 days kills only weaker bacteria while stronger bacteria survive and mutate into drug-resistant strains. Always finish the full duration prescribed by your physician.",
  },
  {
    qEn: "Where can Health Club members get discounts on medicines?",
    aEn: "Health Club members receive 5-10% instant pharmacy discounts and 10-30% diagnostic/hospital discounts strictly at contracted partner facilities located in Feni Sadar.",
  },
] as const;

export function buildEnMedicineMetadata(medicine: MedicineGuideItem): Metadata {
  const primaryBrandEn =
    medicine.brandNamesEn[0]?.split("(")[0]?.trim() ||
    medicine.genericNameEn.split("(")[0]?.trim();
  const cleanGenericEn = medicine.genericNameEn.split("(")[0]?.trim();

  const enUrl = `${SITE_URL}/en/medicines/${medicine.slug}`;
  const bnUrl = `${SITE_URL}/medicines/${medicine.slug}`;

  const c0 = `${primaryBrandEn} (${cleanGenericEn}) Uses & Dosage | Health Club BD`;
  const c1 = `${primaryBrandEn} Tablet Uses, Dose & Side Effects | Health Club`;
  const c2 = `${cleanGenericEn} Uses, Dosage & Safety in Bangladesh`;
  const title = fitEnTitle([c0, c1, c2].find((c) => c.length <= 60) || c2, 60);

  const rawDesc =
    medicine.blufAnswerEn ||
    `${primaryBrandEn} (${cleanGenericEn}): clinical indications, adult & pediatric dosage, side effects & pregnancy safety guide in Bangladesh.`;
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
      publishedTime: medicine.publishedDate,
      modifiedTime: medicine.lastUpdatedDate,
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      primaryBrandEn,
      cleanGenericEn,
      `${primaryBrandEn} uses`,
      `${primaryBrandEn} dosage`,
      `${primaryBrandEn} side effects`,
      `${primaryBrandEn} price in bangladesh`,
      `${cleanGenericEn} uses and dosage`,
      ...medicine.brandNamesEn.slice(0, 5),
      medicine.therapeuticClassEn,
      "Bangladesh medicine guide",
    ],
  };
}

export function buildEnMedicinesHubJsonLd(medicines: MedicineCardItem[]) {
  const enUrl = `${SITE_URL}/en/medicines`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Medicine Guide (EN)", item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Medicine Uses, Dosage & Side Effects Guide Bangladesh",
      description:
        "Evidence-based generic and brand medication directory in Bangladesh covering uses, adult/pediatric dosing, pregnancy categories, and side effects.",
      inLanguage: "en-BD",
      url: enUrl,
      publisher: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: medicines.length,
        itemListElement: medicines.slice(0, 30).map((m, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${m.genericNameEn} (${m.brandNamesEn.slice(0, 2).join(", ")})`,
          url: `${enUrl}/${m.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en-BD",
      mainEntity: EN_MEDICINES_HUB_FAQS.map((f) => ({
        "@type": "Question",
        name: f.qEn,
        acceptedAnswer: { "@type": "Answer", text: f.aEn },
      })),
    },
  ];
}

export function buildEnMedicineJsonLd(medicine: MedicineGuideItem) {
  const enUrl = `${SITE_URL}/en/medicines/${medicine.slug}`;
  const cleanGenericEn = medicine.genericNameEn.split("(")[0]?.trim();
  const enFaqs = medicine.faqs.filter((f) => f.questionEn && f.answerEn);

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Medicine Guide (EN)", item: `${SITE_URL}/en/medicines` },
        { "@type": "ListItem", position: 3, name: cleanGenericEn, item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Drug",
      name: cleanGenericEn,
      nonProprietaryName: medicine.genericNameEn,
      alternateName: medicine.brandNamesEn,
      drugClass: { "@type": "DrugClass", name: medicine.therapeuticClassEn },
      prescriptionStatus: medicine.prescriptionRequired ? "PrescriptionOnly" : "OTC",
      description:
        medicine.blufAnswerEn ||
        `${medicine.genericNameEn} (${medicine.therapeuticClassEn}) uses, dosing, and clinical safety profile in Bangladesh.`,
      url: enUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: `${cleanGenericEn} Uses, Dosage & Side Effects Guide`,
      inLanguage: "en-BD",
      url: enUrl,
      datePublished: medicine.publishedDate,
      dateModified: medicine.lastUpdatedDate,
      author: { "@type": "Organization", name: "Health Club Editorial Team", url: `${SITE_URL}/about-us` },
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        alternateName: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        url: `${SITE_URL}/about-us`,
      },
      publisher: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
    },
    ...(enFaqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "en-BD",
            mainEntity: enFaqs.map((f) => ({
              "@type": "Question",
              name: f.questionEn!,
              acceptedAnswer: { "@type": "Answer", text: f.answerEn! },
            })),
          },
        ]
      : []),
  ];
}
