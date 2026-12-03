import type { Metadata } from "next";
import type { Doctor } from "@/services/db";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { fitEnTitle, fitEnDescription } from "@/lib/seo/enTestReportSeo";
import { resolveDoctorEnglishName } from "@/lib/seo/doctorTransliteration";
import { translateBengaliProfileTextToEn, toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { DOCTOR_DEPARTMENTS_SEO, type DepartmentSeoConfig } from "@/data/doctorSeoData";

export interface EnDoctorCardItem {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  department: string;
  departmentNameEn: string;
  designationEn: string;
  chamberNameEn: string;
  chamberAddressEn: string;
  visitingDaysEn: string;
  visitingHoursEn: string;
  serialPhone: string;
  isPartnerChamber: boolean;
  upazila: string;
}

const DEPT_LABEL_EN_MAP = new Map<string, string>(
  DEPARTMENTS.filter((d) => d.id !== "all").map((d) => [
    d.id,
    DOCTOR_DEPARTMENTS_SEO[d.id]?.nameEn || d.id,
  ])
);

/**
 * Projects a Doctor record into an English directory card DTO for `/en/consultants`,
 * keeping RSC serialization slim and English-first.
 */
export function toEnDoctorCardItem(doc: Doctor): EnDoctorCardItem {
  const nameEn = resolveDoctorEnglishName(doc.name, doc.nameEn) || doc.name;
  const deptId = doc.department || "other";
  const departmentNameEn = DEPT_LABEL_EN_MAP.get(deptId) || "Specialist Physician";
  const chamberNameEn =
    translateBengaliProfileTextToEn(doc.chamberName) || "Feni Sadar Chamber";
  const chamberAddressEn =
    translateBengaliProfileTextToEn(doc.chamberAddress) || "Feni Sadar, Bangladesh";
  const designationEn =
    translateBengaliProfileTextToEn(doc.designation) || departmentNameEn;
  const visitingDaysEn =
    translateBengaliProfileTextToEn(doc.visitingDays) || "Check chamber schedule";
  const visitingHoursEn =
    translateBengaliProfileTextToEn(doc.visitingHours) || "By appointment";

  return {
    id: doc.id,
    slug: doc.slug || doc.id,
    nameEn,
    nameBn: doc.name,
    department: deptId,
    departmentNameEn,
    designationEn,
    chamberNameEn,
    chamberAddressEn,
    visitingDaysEn,
    visitingHoursEn,
    serialPhone: toAsciiDigits(doc.serialPhone || SITE_NAP.hotlineLocal),
    isPartnerChamber: Boolean(doc.partnerId),
    upazila: doc.upazila || "feni_sadar",
  };
}

export const EN_CONSULTANTS_HUB_FAQS = [
  {
    qEn: "How can I book a specialist doctor appointment or serial in Feni?",
    aEn: "Browse the Feni Specialist Doctor Directory by specialty or hospital chamber, open the doctor profile, and call the listed serial helpline or use Health Club's 3-step Appointment Desk (+8801886763849).",
  },
  {
    qEn: "Do Health Club members get discounts on lab tests prescribed by these doctors?",
    aEn: "Yes. When your prescribed pathology blood tests, ultrasound, ECG, X-ray, or MRI are performed at contracted partner diagnostic centers strictly inside Feni Sadar, showing your digital QR card unlocks 10-30% member discounts.",
  },
  {
    qEn: "Are specialist doctors available in Feni on Fridays?",
    aEn: "Yes. Dozens of visiting Medicine, Cardiology, Gynecology, Pediatrics, Orthopedics, and Surgery specialists from Dhaka and Chattogram hold Friday chambers in Feni Sadar.",
  },
] as const;

export function getEnConsultantsHubMetadata(): Metadata {
  const enUrl = `${SITE_URL}/en/consultants`;
  const bnUrl = `${SITE_URL}/consultants`;
  const title = "Best Specialist Doctors in Feni | Chamber List - Health Club";
  const description = fitEnDescription(
    "Complete directory of 250+ BMDC specialist doctors in Feni: Medicine, Cardiology, Gynecology, Pediatrics & Surgery chamber timings, serial phones & 10-30% test discounts."
  );

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export function generateEnConsultantsHubJsonLd(doctors: EnDoctorCardItem[]) {
  const pageUrl = `${SITE_URL}/en/consultants`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Specialist Doctors in Feni (EN)", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Specialist Doctors & Chamber Directory in Feni, Bangladesh",
      description:
        "Verified directory of BMDC specialist doctors practicing in Feni Sadar hospitals and diagnostic centers with chamber timings and appointment hotlines.",
      url: pageUrl,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: doctors.length,
        itemListElement: doctors.slice(0, 30).map((d, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Physician",
            name: d.nameEn,
            medicalSpecialty: d.departmentNameEn,
            url: `${SITE_URL}/consultants/${encodeURIComponent(d.slug)}`,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_CONSULTANTS_HUB_FAQS.map((f) => ({
        "@type": "Question",
        name: f.qEn,
        acceptedAnswer: { "@type": "Answer", text: f.aEn },
      })),
    },
  ];
}

export function getEnDepartmentMetadata(deptSeo: DepartmentSeoConfig): Metadata {
  const enUrl = `${SITE_URL}/en/consultants/department/${deptSeo.slug}`;
  const bnUrl = `${SITE_URL}/consultants/department/${deptSeo.slug}`;
  const title = fitEnTitle(deptSeo.metaTitleEn || `Best ${deptSeo.nameEn} Doctors in Feni`);
  const description = fitEnDescription(deptSeo.metaDescriptionEn || deptSeo.introDescriptionEn);

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export function generateEnDepartmentJsonLd(
  deptSeo: DepartmentSeoConfig,
  doctors: EnDoctorCardItem[]
) {
  const pageUrl = `${SITE_URL}/en/consultants/department/${deptSeo.slug}`;
  const enFaqs = deptSeo.faqs.filter((f) => f.qEn && f.aEn);

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Doctors in Feni",
          item: `${SITE_URL}/en/consultants`,
        },
        { "@type": "ListItem", position: 3, name: deptSeo.nameEn, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: deptSeo.heroHeadlineEn,
      description: deptSeo.introDescriptionEn,
      url: pageUrl,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#en-dept-summary", "#en-dept-faq"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${deptSeo.nameEn} Specialists in Feni`,
      numberOfItems: doctors.length,
      itemListElement: doctors.slice(0, 25).map((d, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Physician",
          name: d.nameEn,
          medicalSpecialty: deptSeo.medicalSpecialtySchema || deptSeo.nameEn,
          url: `${SITE_URL}/consultants/${encodeURIComponent(d.slug)}`,
        },
      })),
    },
    ...(enFaqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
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
