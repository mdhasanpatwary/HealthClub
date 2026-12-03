import { Doctor, Partner } from "@/services/db";
import { SITE_URL, SITE_NAP } from "@/lib/siteConfig";
import { CLINICAL_FOCUS_MAP } from "@/components/consultants/consultantData";
import {
  generateDoctorProfileFaqs,
  generateDoctorQuickSummary,
} from "@/data/doctorFaqData";

import {
  SCHEMA_SPECIALTY_MAP,
  getSemanticKnowledgeGraphForDoctor,
} from "./medicalEntityGraph";
import { generateDoctorSeoAliases, resolveDoctorEnglishName } from "./doctorTransliteration";
import { generateDoctorQuickSummaryEn } from "./bilingualProfileHelper";
import {
  formatBangladeshiPhoneIntl,
  extractVerifiedMedicalInstitutions,
  getDoctorBmdcRegistrationNumber,
  buildDoctorOpeningHoursSpecifications,
  buildDoctorSpecialOpeningHours,
} from "./doctorSchemaHelpers";
import type { DoctorRatingStats } from "./doctorRatingUtils";

export { SCHEMA_SPECIALTY_MAP } from "./medicalEntityGraph";
export type { SchemaDayOfWeek } from "./doctorSchemaHelpers";

/**
 * Generate Google-compliant Schema.org JSON-LD structured data for doctor profile pages.
 */
export function generateDoctorJsonLd(
  doctor: Doctor & { partner?: Partner | null },
  reviewStats?: DoctorRatingStats | null
): Record<string, unknown>[] {
  const doctorSlugOrId = doctor.slug ? encodeURIComponent(doctor.slug) : doctor.id;
  const profileUrl = `${SITE_URL}/consultants/${doctorSlugOrId}`;
  const specialtyInfo = SCHEMA_SPECIALTY_MAP[doctor.department] || SCHEMA_SPECIALTY_MAP.other;
  const clinicalFocus = CLINICAL_FOCUS_MAP[doctor.department] || CLINICAL_FOCUS_MAP.other;
  const semanticGraph = getSemanticKnowledgeGraphForDoctor(doctor);
  const resolvedNameEn = resolveDoctorEnglishName(doctor.name, doctor.nameEn);
  const doctorWithResolvedEn = resolvedNameEn ? { ...doctor, nameEn: resolvedNameEn } : doctor;
  const transliterationAliases = generateDoctorSeoAliases(doctor.name, resolvedNameEn);

  // Format absolute image URL
  const rawImage = doctor.imageUrl?.trim();
  const imageUrl = rawImage
    ? rawImage.startsWith("http")
      ? rawImage
      : `${SITE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`
    : `${SITE_URL}/og-image.png`;

  // Parse phone numbers with international prefix (falls back to official Health Club hotline, never lab-specific numbers)
  const phoneList = (doctor.serialPhone || SITE_NAP.hotlineLocal)
    .split(/[,/|]+/)
    .map((p: string) => p.trim())
    .filter(Boolean);
  const primaryPhoneIntl = formatBangladeshiPhoneIntl(phoneList[0] || SITE_NAP.hotlineLocal);
  const allPhonesIntl = phoneList.map(formatBangladeshiPhoneIntl);

  const hospitalAffiliationName = doctor.partner?.name || doctor.chamberName || "ফেনী স্বাস্থ্যসেবা প্রতিষ্ঠান";

  const alumniOfValue = extractVerifiedMedicalInstitutions(
    doctor.degrees,
    doctor.designation
  );

  // Parse consultation fee for numerical price offer
  const numericFeeMatch = doctor.consultationFee?.match(/(\d+[\d,]*)/);
  const numericFee = numericFeeMatch ? numericFeeMatch[1].replace(/,/g, "") : undefined;

  // Parse opening hours specification across all chambers (TODO-617)
  const openingHoursSpecs = buildDoctorOpeningHoursSpecifications(doctor);
  const specialHoursSpec = buildDoctorSpecialOpeningHours(doctor);

  // Format rich street address with room number and chamber building
  const chamberBuilding = doctor.chamberName ? doctor.chamberName.trim() : "";
  const roomInfo = doctor.roomNo ? `রুম নং: ${doctor.roomNo.trim()}` : "";
  const chamberDetail = doctor.chamberAddress ? doctor.chamberAddress.trim() : "";
  const fullStreetAddress = [chamberBuilding, roomInfo, chamberDetail].filter(Boolean).join(", ") || "Feni Sadar, Feni";

  const partnerUrl = doctor.partner?.slug
    ? `${SITE_URL}/partner-hospitals/${encodeURIComponent(doctor.partner.slug)}`
    : doctor.partner?.id
      ? `${SITE_URL}/partner-hospitals/${encodeURIComponent(doctor.partner.id)}`
      : undefined;

  const affiliatedHospitalNode: Record<string, unknown> = {
    "@type": doctor.partner?.category === "diagnostic" ? "DiagnosticLab" : "Hospital",
    ...(partnerUrl ? { "@id": `${partnerUrl}#organization` } : {}),
    name: hospitalAffiliationName,
    ...(doctor.partner?.logoText ? { alternateName: doctor.partner.logoText } : {}),
    ...(partnerUrl ? { url: partnerUrl } : {}),
    telephone: doctor.partner?.phone ? formatBangladeshiPhoneIntl(doctor.partner.phone) : primaryPhoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress: doctor.chamberAddress || doctor.partner?.address || "Feni Sadar, Feni",
      addressLocality: "Feni Sadar",
      addressRegion: "Chittagong Division",
      postalCode: "3900",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.0159",
      longitude: "91.3976",
    },
  };

  const bmdcRegNo = getDoctorBmdcRegistrationNumber(doctor);

  // 1. Breadcrumb Schema
  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "হোম",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "বিশেষজ্ঞ ডাক্তারগণ",
        item: `${SITE_URL}/consultants`,
      },
      ...(doctor.department && doctor.department !== "other" && doctor.department !== "all"
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: specialtyInfo.nameBn,
              item: `${SITE_URL}/consultants/department/${doctor.department}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: resolvedNameEn ? `${doctor.name} (${resolvedNameEn})` : doctor.name,
              item: profileUrl,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 3,
              name: resolvedNameEn ? `${doctor.name} (${resolvedNameEn})` : doctor.name,
              item: profileUrl,
            },
          ]),
    ],
  };

  // 2. Comprehensive Physician Schema (Google Rich Snippets & LocalBusiness compliant)
  const physicianSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${profileUrl}#physician`,
    name: resolvedNameEn ? `${doctor.name} (${resolvedNameEn})` : doctor.name,
    alternateName: Array.from(
      new Set(
        [
          doctor.name,
          ...(resolvedNameEn ? [resolvedNameEn] : []),
          ...transliterationAliases,
        ].filter((item): item is string => Boolean(item && item.trim().length > 0))
      )
    ),
    url: profileUrl,
    image: imageUrl,
    telephone: primaryPhoneIntl,
    jobTitle: doctor.designation || doctor.specialty,
    description: `${generateDoctorQuickSummary(doctorWithResolvedEn)} ${generateDoctorQuickSummaryEn(doctorWithResolvedEn)}`,
    priceRange: doctor.consultationFee || "৳৳",
    feesAndCommissionsSpecification: doctor.consultationFee
      ? `নতুন রোগী ও ফলোআপ কনসালটেশন ফি: ${doctor.consultationFee}`
      : "চেম্বারের নিয়মিত নির্ধারিত ভিজিট ফি প্রযোজ্য",
    currenciesAccepted: "BDT",
    paymentAccepted: "Cash, bKash, Nagad, Rocket, Mobile Banking",
    isAcceptingNewPatients: doctor.isActive !== false,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Feni Sadar, Feni District, Chittagong Division, Bangladesh",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: fullStreetAddress,
      addressLocality: "Feni Sadar",
      addressRegion: "Chittagong Division",
      postalCode: "3900",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.0159",
      longitude: "91.3976",
    },
    ...(bmdcRegNo
      ? {
          identifier: {
            "@type": "PropertyValue",
            name: "BMDC Registration Number",
            propertyID: "https://www.bmdc.org.bd",
            value: bmdcRegNo,
          },
        }
      : {}),
    // Schema.org MedicalSpecialty linkage
    medicalSpecialty: [
      specialtyInfo.uri,
      {
        "@type": "MedicalSpecialty",
        name: specialtyInfo.nameEn,
        alternateName: [doctor.specialty, specialtyInfo.nameBn],
        description: clinicalFocus.bn,
        relevantSpecialty: specialtyInfo.uri,
        sameAs: specialtyInfo.uri,
      },
    ],
    recognizingAuthority: [semanticGraph.recognizingAuthority],
    knowsAbout: semanticGraph.knowsAbout,
    ...(alumniOfValue ? { alumniOf: alumniOfValue } : {}),
    // Hospital Affiliations & Parent Organizations (TODO-337)
    hospitalAffiliation: [affiliatedHospitalNode],
    parentOrganization: affiliatedHospitalNode,
    worksFor: affiliatedHospitalNode,
    memberOf: {
      "@type": "MedicalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Health Club (হেলথ ক্লাব)",
      alternateName: "Health Club Feni",
      url: SITE_URL,
    },
    // Educational & Official Clinical License Credentials (BMDC & DGHS)
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "Bangladesh Medical & Dental Council (BMDC) Registered Medical Practitioner",
        recognizedBy: {
          "@type": "Organization",
          name: "Bangladesh Medical and Dental Council (BMDC)",
          url: "https://www.bmdc.org.bd",
          sameAs: "https://en.wikipedia.org/wiki/Bangladesh_Medical_and_Dental_Council",
        },
        ...(bmdcRegNo ? { identifier: bmdcRegNo } : {}),
      },
      ...(doctor.degrees
        ? [
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "degree",
              name: doctor.degrees,
              recognizedBy: {
                "@type": "Organization",
                name: "Bangladesh Medical and Dental Council (BMDC)",
                url: "https://www.bmdc.org.bd",
              },
            },
          ]
        : []),
    ],
    permit: {
      "@type": "GovernmentPermit",
      name: "BMDC Clinical Practice Registration",
      issuedBy: {
        "@type": "Organization",
        name: "Bangladesh Medical and Dental Council (BMDC)",
        url: "https://www.bmdc.org.bd",
      },
      ...(bmdcRegNo ? { identifier: bmdcRegNo } : {}),
      validIn: {
        "@type": "AdministrativeArea",
        name: "Bangladesh",
      },
    },
    // Opening Hours Specification synchronized across all chambers (TODO-337, TODO-617)
    openingHoursSpecification: openingHoursSpecs,
    ...(specialHoursSpec ? { specialOpeningHoursSpecification: specialHoursSpec } : {}),
    // Available Medical Consultation Service & Pricing Offer
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: `${doctor.specialty} বিশেষজ্ঞ স্বাস্থ্য পরামর্শ ও কনসাল্টেশন`,
        serviceType: doctor.department || doctor.specialty,
        description: `${doctor.name} (${doctor.degrees}) কর্তৃক ${doctor.specialty} বিশেষজ্ঞ চিকিৎসা ও স্বাস্থ্য পরামর্শ সেবা। চেম্বার: ${doctor.chamberName}, ${doctor.chamberAddress}। রোগী দেখার সময়: ${doctor.visitingDays} (${doctor.visitingHours})।`,
        provider: {
          "@id": `${profileUrl}#physician`,
        },
        areaServed: "Feni District, Bangladesh",
        ...(numericFee
          ? {
              offers: {
                "@type": "Offer",
                price: numericFee,
                priceCurrency: "BDT",
                description: doctor.consultationFee
                  ? `Consultation fee: ${doctor.consultationFee}`
                  : "Doctor consultation fee",
                availability:
                  doctor.isActive !== false
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                validFrom: "2026-01-01",
                seller: {
                  "@type": "Organization",
                  name: hospitalAffiliationName,
                  ...(partnerUrl ? { url: partnerUrl } : {}),
                },
              },
            }
          : {}),
      },
      ...semanticGraph.availableService,
    ],
    // Contact Point for serial booking with all hotline lines
    contactPoint: allPhonesIntl.map((phone, idx) => ({
      "@type": "ContactPoint",
      telephone: phone,
      contactType: idx === 0 ? "Appointment and Serial Booking" : "Alternative Serial Desk",
      areaServed: "Feni Sadar, Feni District, Bangladesh",
      availableLanguage: ["bn", "en"],
    })),
    // Patient Satisfaction Rating & Verified Review Rich Snippets (Only if genuine reviews exist)
    ...(reviewStats && reviewStats.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: reviewStats.rating.toFixed(1),
            reviewCount: reviewStats.reviewCount,
            bestRating: "5",
            worstRating: "1",
          },
          ...(reviewStats.reviews && reviewStats.reviews.length > 0
            ? {
                review: reviewStats.reviews.map((r) => ({
                  "@type": "Review",
                  author: {
                    "@type": "Person",
                    name: r.authorName,
                  },
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: r.rating,
                    bestRating: 5,
                    worstRating: 1,
                  },
                  reviewBody: r.comment,
                  datePublished: r.datePublished,
                })),
              }
            : {}),
        }
      : {}),
  };

  // 3. MedicalWebPage Schema (High relevance for Google AI & Medical search)
  const medicalWebPageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": profileUrl,
    url: profileUrl,
    image: imageUrl,
    name: `${doctor.name}${resolvedNameEn ? ` (${resolvedNameEn})` : ""} - ${doctor.specialty} (Feni) | Health Club`,
    alternateName: resolvedNameEn ? `${resolvedNameEn} — ${specialtyInfo.nameEn} Chamber in Feni` : undefined,
    inLanguage: ["bn-BD", "en-BD"],
    description: `${generateDoctorQuickSummary(doctorWithResolvedEn)} ${generateDoctorQuickSummaryEn(doctorWithResolvedEn)}`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [
        "#doctor-quick-summary",
        ".geo-answer-capsule",
        "#when-to-consult-bluf",
        "#faq-section",
        ".faq-answer",
        "#doctor-profile-header",
      ],
    },
    mainEntity: {
      "@id": `${profileUrl}#physician`,
    },
    about: {
      "@id": `${profileUrl}#physician`,
    },
    aspect: [
      "Consultation",
      "Doctor Profile",
      "Chamber Schedule",
      "Serial Phone",
      "Prescription & Medical Services",
    ],
  };

  // 4. Doctor-Specific High-Density FAQPage Schema for Direct Google & Voice SERP Answers
  const doctorFaqs = generateDoctorProfileFaqs(doctor);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: ["bn-BD", "en-BD"],
    mainEntity: doctorFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [breadcrumbsSchema, physicianSchema, medicalWebPageSchema, faqSchema];
}

