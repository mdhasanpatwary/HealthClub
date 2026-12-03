/**
 * Canonical Google Business Profile (GBP) alignment configuration for Health Club Feni.
 * Single source of truth consumed by root MedicalBusiness JSON-LD and the
 * monthly GSC/GBP optimization loop CLI (`scripts/gsc-monthly-ctr-loop.mjs`).
 */

export interface GbpServicePillar {
  id: string;
  gbpCategory: string;
  nameEn: string;
  nameBn: string;
  descriptionEn: string;
  path: string;
  inLanguage: ["bn-BD", "en-BD"];
}

export const GBP_SERVICE_CATEGORIES = [
  "Diagnostic Center",
  "Medical Clinic",
  "Medicine Specialist",
  "Doctor Referral Service",
  "Emergency Care Service",
  "Blood Bank",
] as const;

export const GBP_MEDICAL_SPECIALTIES = [
  "InternalMedicine",
  "Cardiovascular",
  "Gynecologic",
  "Pediatric",
  "Orthopedic",
  "DiagnosticRadiology",
] as const;

export const GBP_PRIMARY_PILLAR_SERVICES: readonly GbpServicePillar[] = [
  {
    id: "diagnostic-center",
    gbpCategory: "Diagnostic Center",
    nameEn: "Feni Sadar Partner Diagnostic Centers (10-30% Member Discount)",
    nameBn: "ফেনী সদর পার্টনার ডায়াগনস্টিক সেন্টার (১০-৩০% মেম্বার ছাড়)",
    descriptionEn:
      "Verified diagnostic labs in Feni Sadar offering 10-30% member discounts on pathology blood tests, CBC, MRI, CT scan, ultrasound, and ECG.",
    path: "/partner-hospitals/category/diagnostic",
    inLanguage: ["bn-BD", "en-BD"],
  },
  {
    id: "diagnostic-test-directory",
    gbpCategory: "Diagnostic Center",
    nameEn: "Diagnostic & Lab Test Price & Normal Range Directory (Bangladesh)",
    nameBn: "ডায়াগনস্টিক টেস্টের খরচ ও রিপোর্ট গাইড",
    descriptionEn:
      "Bilingual medical lab test catalog covering test prices, sample preparation, and reference ranges in Feni and Bangladesh.",
    path: "/en/tests",
    inLanguage: ["bn-BD", "en-BD"],
  },
  {
    id: "medical-clinic",
    gbpCategory: "Medical Clinic",
    nameEn: "Feni Sadar Partner Hospitals & Medical Clinics (10-30% Member Discount)",
    nameBn: "ফেনী সদর পার্টনার হাসপাতাল ও মেডিকেল ক্লিনিক (১০-৩০% মেম্বার ছাড়)",
    descriptionEn:
      "Contracted private hospitals and specialist clinics strictly inside Feni Sadar with 10-30% diagnostic, bed, and surgery package discounts for members.",
    path: "/partner-hospitals/category/hospital",
    inLanguage: ["bn-BD", "en-BD"],
  },
  {
    id: "medicine-specialist",
    gbpCategory: "Medicine Specialist",
    nameEn: "Medicine Specialist & Internal Medicine Doctors in Feni",
    nameBn: "ফেনীর সেরা মেডিসিন বিশেষজ্ঞ ডাক্তার তালিকা ও সিরিয়াল",
    descriptionEn:
      "BMDC-registered Medicine Specialist (FCPS, MD) doctors in Feni Sadar with verified chamber visiting hours and direct serial booking.",
    path: "/consultants/department/medicine",
    inLanguage: ["bn-BD", "en-BD"],
  },
  {
    id: "doctor-directory",
    gbpCategory: "Doctor Referral Service",
    nameEn: "Specialist Doctor Chambers & Serial Directory in Feni",
    nameBn: "ফেনীর বিশেষজ্ঞ ডাক্তার তালিকা ও চেম্বার শিডিউল",
    descriptionEn:
      "Complete directory of 300+ specialist doctors across Cardiology, Gynecology, Pediatrics, Orthopedics, Surgery, and ENT in Feni.",
    path: "/consultants",
    inLanguage: ["bn-BD", "en-BD"],
  },
  {
    id: "emergency-care",
    gbpCategory: "Emergency Care Service",
    nameEn: "24/7 Emergency Ambulance & Voluntary Blood Donor Network in Feni",
    nameBn: "২৪/৭ জরুরি অ্যাম্বুলেন্স ও স্বেচ্ছাসেবী রক্তদাতা সেবা",
    descriptionEn:
      "Round-the-clock ICU/AC ambulance contacts and verified emergency blood donor directory serving Feni District.",
    path: "/emergency/ambulances",
    inLanguage: ["bn-BD", "en-BD"],
  },
] as const;

/**
 * Builds Schema.org `medicalSpecialty` and `hasOfferCatalog` properties aligned
 * with Health Club's Google Business Profile (GBP) categories and primary pillar URLs.
 */
export function buildGbpMedicalBusinessExtensions(siteUrl: string) {
  const normalizedBase = siteUrl.replace(/\/$/, "");
  return {
    medicalSpecialty: [...GBP_MEDICAL_SPECIALTIES],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Health Club Feni Healthcare Services & Medical Directories",
      itemListElement: GBP_PRIMARY_PILLAR_SERVICES.map((pillar) => ({
        "@type": "Offer",
        url: `${normalizedBase}${pillar.path}`,
        itemOffered: {
          "@type": "Service",
          name: pillar.nameEn,
          alternateName: pillar.nameBn,
          serviceType: pillar.gbpCategory,
          description: pillar.descriptionEn,
          url: `${normalizedBase}${pillar.path}`,
          areaServed: {
            "@type": "City",
            name: "Feni Sadar, Bangladesh",
          },
        },
      })),
    },
  };
}
